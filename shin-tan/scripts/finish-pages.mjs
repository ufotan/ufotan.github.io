import assert from "node:assert/strict";
import { copyFile, mkdir, readdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import config from "../github-pages/next.config.mjs";

const out = "github-pages/out";
// Publish only explicitly selected artwork and documents, not the working tree.
const assets = new Set([
  "Shin-Tan-Resume.pdf", "credits.txt", "favicon.svg", "matterhorn.webp", "matterhorn-wide.webp", "shin-tan.jpg",
]);
// Only three covers are in the initial carousel HTML. Include every published
// thumbnail, even if it's first shown when the visitor changes the filter.
const { reviews } = JSON.parse(await readFile("github-pages/published.json", "utf8"));
for (const { coverUrl } of reviews) {
  if (!coverUrl.startsWith("/")) continue;
  assert(/^\/shelf\/[a-z0-9-]+\.webp$/.test(coverUrl), `Invalid shelf asset: ${coverUrl}`);
  assets.add(coverUrl.slice(1));
}
await mkdir(path.join(out, "shelf"), { recursive: true });
for (const asset of assets) {
  await copyFile(path.join("public", asset), path.join(out, asset));
}
await writeFile(path.join(out, ".nojekyll"), "");

const files = new Set((await readdir(out, { recursive: true })).map((p) => p.split(path.sep).join("/")));
for (const file of ["index.html", "404.html", "dashboard/index.html", "privacy/index.html", "_next/static"]) {
  assert(files.has(file), `Missing ${file}`);
}
const prefix = config.basePath + "/";
const home = await readFile(path.join(out, "index.html"), "utf8");
assert(home.includes(`${config.env.PAGES_ORIGIN}${prefix}shin-tan.jpg`), "Incorrect sharing image URL");
const websiteId = process.env.UMAMI_WEBSITE_ID?.trim();
if (websiteId) {
  assert(home.includes(websiteId), "Configured analytics ID missing from the Pages export");
  assert(home.includes(`href="${prefix}privacy/"`), "Missing visitor opt-out link");
}
const dashboard = await readFile(path.join(out, "dashboard/index.html"), "utf8");
assert(dashboard.includes("noindex") && dashboard.includes("https://cloud.umami.is/"), "Missing private login shortcut");
assert(!dashboard.includes("<script") && !dashboard.includes("/share/"), "Dashboard must not embed analytics or a public report");

let pages = 0;
for (const file of files) {
  assert(!/^(editor|api|\.wrangler|\.openai|\.env|published\.json)(\/|$)/.test(file), `Unexpected output: ${file}`);
  if (!file.endsWith(".html")) continue;
  const html = await readFile(path.join(out, file), "utf8");
  assert(!/\/signin-with-chatgpt|\/api\/auth\/github|GITHUB_CLIENT_SECRET|EDITOR_SESSION_SECRET/.test(html),
    `Unexpected sign-in or private setting in ${file}`);
  assert(!html.includes(`href="${prefix}editor`), `Editor linked in ${file}`);
  assert(!html.includes(`href="${prefix}dashboard/`), `Dashboard shortcut linked in ${file}`);
  assert(!html.includes('src="https://cloud.umami.is/script.js"'), `Tracker loaded before privacy checks in ${file}`);
  for (const [, ref] of html.matchAll(/\s(?:href|src)="(\/(?!\/)[^"]*)"/g)) {
    const pathname = decodeURIComponent(new URL(ref, config.env.PAGES_ORIGIN).pathname);
    assert(pathname.startsWith(prefix), `Link outside the Pages path: ${ref} in ${file}`);
    const local = pathname.slice(prefix.length);
    const target = pathname.endsWith("/") ? `${local}index.html` : local;
    assert(files.has(target), `Broken local link: ${ref} in ${file}`);
  }
  pages++;
}
console.log(`Verified ${pages} HTML files and their local links for ${config.env.PAGES_ORIGIN}${prefix}`);

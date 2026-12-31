import assert from "node:assert/strict";
import { copyFile, mkdir, readdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import config from "../github-pages/next.config.mjs";

const out = "github-pages/out";
// Publish only explicitly selected artwork and documents, not the working tree.
const assets = [
  "Shin-Tan-Resume.pdf", "credits.txt", "favicon.svg", "matterhorn.webp", "matterhorn-wide.webp", "shin-tan.jpg",
  "shelf/the-chip-age.webp", "shelf/the-edge-of-space-time.webp", "shelf/the-infinity-machine.webp",
  "shelf/project-hail-mary.webp", "shelf/the-odyssey.webp", "shelf/goat.webp",
];
await mkdir(path.join(out, "shelf"), { recursive: true });
for (const asset of assets) {
  await copyFile(path.join("public", asset), path.join(out, asset));
}
await writeFile(path.join(out, ".nojekyll"), "");

const files = new Set((await readdir(out, { recursive: true })).map((p) => p.split(path.sep).join("/")));
for (const file of ["index.html", "404.html", "_next/static"]) {
  assert(files.has(file), `Missing ${file}`);
}
const prefix = config.basePath + "/";
const home = await readFile(path.join(out, "index.html"), "utf8");
assert(home.includes(`${config.env.PAGES_ORIGIN}${prefix}shin-tan.jpg`), "Incorrect sharing image URL");

let pages = 0;
for (const file of files) {
  assert(!/^(editor|api|\.wrangler|\.openai|\.env|published\.json)(\/|$)/.test(file), `Unexpected output: ${file}`);
  if (!file.endsWith(".html")) continue;
  const html = await readFile(path.join(out, file), "utf8");
  assert(!html.includes("/signin-with-chatgpt"), `Unexpected sign-in route in ${file}`);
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

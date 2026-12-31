import { fileURLToPath } from "node:url";

// A separate route tree keeps the Worker, editor and request-based auth out of Pages.
const site = new URL(process.env.PAGES_URL || "https://ufotan.github.io/");
const basePath = site.pathname.replace(/\/+$/, "");

/** @type {import('next').NextConfig} */
const config = {
  output: "export",
  outputFileTracingRoot: fileURLToPath(new URL("../", import.meta.url)),
  trailingSlash: true,
  images: { unoptimized: true },
  basePath,
  env: {
    NEXT_PUBLIC_PAGES_BASE_PATH: basePath,
    PAGES_ORIGIN: site.origin,
  },
  experimental: { externalDir: true, cpus: 2 },
};

export default config;

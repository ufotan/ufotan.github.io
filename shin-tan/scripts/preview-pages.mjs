import { preview } from "vite";
import config from "../github-pages/next.config.mjs";

// Serve the built files as a multi-page site with no Worker or SPA fallback.
const server = await preview({
  configFile: false,
  appType: "mpa",
  base: config.basePath + "/",
  build: { outDir: "github-pages/out" },
  preview: { host: "127.0.0.1", port: 4174, strictPort: true },
});
server.printUrls();

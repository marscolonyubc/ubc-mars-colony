import { fileURLToPath } from "node:url";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vitest/config";
import contentPlugin from "./vite-content-plugin.mjs";

export default defineConfig({
  base: "/",
  plugins: [react(), contentPlugin(fileURLToPath(new URL("./content", import.meta.url)))],
  server: {
    open: true,
  },
  build: {
    outDir: "build",
    assetsDir: "static",
  },
  test: {
    environment: "jsdom",
    setupFiles: ["./src/setupTests.js"],
  },
});

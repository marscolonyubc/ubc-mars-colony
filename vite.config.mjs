import { defineConfig } from "vitest/config";
import { transformWithOxc } from "vite";
import react from "@vitejs/plugin-react";

const transformJsxInJs = () => ({
  name: "transform-jsx-in-js",
  enforce: "pre",
  async transform(code, id) {
    const filePath = id.split("?")[0].replace(/\\/g, "/");
    if (!filePath.includes("/src/") || !filePath.endsWith(".js")) {
      return null;
    }

    return transformWithOxc(code, id, { lang: "jsx" });
  },
});

export default defineConfig({
  base: "/",
  plugins: [react(), transformJsxInJs()],
  server: {
    open: true,
  },
  build: {
    outDir: "build",
    assetsDir: "static",
  },
  optimizeDeps: {
    entries: ["index.html"],
    rolldownOptions: {
      plugins: [transformJsxInJs()],
    },
  },
  test: {
    environment: "jsdom",
    setupFiles: ["./src/setupTests.js"],
  },
});

import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Relative base ensures all static assets work on GitHub Pages repository subpaths.
export default defineConfig({
  base: "./",
  plugins: [react()],
  server: {
    watch: {
      ignored: ["**/raw-assets/**"],
    },
  },
  build: {
    outDir: "dist",
    assetsDir: "assets",
  },
});

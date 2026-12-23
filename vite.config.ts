import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";
import { viteSingleFile } from "vite-plugin-singlefile";

// The production build is a single self-contained HTML file: it can be
// opened directly from disk, dropped on any static host, or copied to
// docs/index.html for GitHub Pages. No backend, ever.
export default defineConfig({
  base: "./",
  plugins: [react(), tailwindcss(), viteSingleFile()],
});

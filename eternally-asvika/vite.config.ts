import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// base "./" keeps every asset path relative, so the built site works on
// GitHub Pages (project sites live in a sub-folder), Cloudflare Pages and Netlify.
export default defineConfig({
  base: "./",
  plugins: [react()],
  build: {
    target: "es2020",
    sourcemap: false,
  },
});

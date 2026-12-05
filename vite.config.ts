import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  // Cloudflare Pages serves the project from the hostname root.
  base: "/",
  plugins: [react()],
  build: {
    outDir: "dist",
    sourcemap: true,
    emptyOutDir: true,
  },
});

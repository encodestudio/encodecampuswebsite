import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Client build  -> dist/          (hashed assets + template index.html)
// SSR build     -> dist-server/   (used only by scripts/prerender.mjs to emit static HTML)
export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    // `npm run cf:dev:proxy` (wrangler) serves /api on 8788 while Vite serves the UI.
    proxy: { "/api": { target: "http://127.0.0.1:8788", changeOrigin: true } },
  },
  build: {
    target: "es2020",
    cssCodeSplit: false,
    assetsInlineLimit: 2048,
  },
  ssr: {
    noExternal: ["react-router-dom"],
  },
});

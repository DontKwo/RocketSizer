import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  base: process.env.VITE_BASE_PATH || "/",
  plugins: [react()],
  server: {
    port: 5173,
    strictPort: true,
    proxy: {
      "/api": {
        target: "http://127.0.0.1:1420", // noqa: 26
        changeOrigin: true,
        configure: (proxy): void => {
          proxy.on("proxyReq", (proxyReq): void => {
            proxyReq.setHeader("origin", "http://127.0.0.1:1420"); // noqa: 26
          });
        },
      },
    },
  },
  build: {
    outDir: process.env.VITE_OUT_DIR || "dist-pages",
  },
  worker: {
    format: "es",
    rollupOptions: {
      external: process.env.VITE_WASM_DEMO === "true" ? [] : [/rocket_sizer_wasm/],
    },
  },
});

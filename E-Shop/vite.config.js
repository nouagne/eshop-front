// vite.config.js
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      // Tout ce qui commence par /bff sera proxifié vers ta BFF
      "/bff": {
        target: "http://localhost:5010",
        changeOrigin: true,
      },
    },
  },
});

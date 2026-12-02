import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

// En desarrollo, las llamadas a /api se redirigen al backend NestJS.
// El puerto del backend se puede cambiar con la variable API_PROXY_TARGET.
const apiTarget = process.env.API_PROXY_TARGET ?? "http://localhost:8081";

export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    port: 5173,
    proxy: {
      "/api": {
        target: apiTarget,
        changeOrigin: true,
      },
    },
  },
});

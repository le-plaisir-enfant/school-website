import { fileURLToPath, URL } from "node:url";
import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig, loadEnv } from "vite";

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), "");
  // While developing, the admission form's /api calls are forwarded to the MIS backend.
  const proxy = { "/api": { target: env.BACKEND_URL || "http://localhost:4000", changeOrigin: true } };
  return {
    plugins: [react(), tailwindcss()],
    resolve: { alias: { "@": fileURLToPath(new URL("./src", import.meta.url)) } },
    server: { port: 3001, proxy },
    preview: { port: 3001, proxy },
  };
});

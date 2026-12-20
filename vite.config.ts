import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// The website runs on :5173. Requests to /api are forwarded to the Node server on :4000.
export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    proxy: { "/api": "http://localhost:4000" },
  },
});

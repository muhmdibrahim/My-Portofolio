import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  server: {
    // `npm run dev` talks to the local Django server on :8000
    proxy: {
      "/api": "http://127.0.0.1:8000",
    },
  },
  preview: {
    // `npm run preview` serves the production build against the same API
    proxy: {
      "/api": "http://127.0.0.1:8000",
    },
  },
});

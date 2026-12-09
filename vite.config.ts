import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    proxy: {
      // python 서버로 요청할 주소
      "/api": "http://127.0.0.1:8000",
    },
  },
});

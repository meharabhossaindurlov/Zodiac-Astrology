import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  server: {
    allowedHosts: [
      "localhost",
      ".ngrok-free.dev", // covers all ngrok-free.dev subdomains
      ".ngrok.io", // covers all ngrok.io subdomains
    ],
  },
});

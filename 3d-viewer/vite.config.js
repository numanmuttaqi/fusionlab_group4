import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// https://vite.dev/config/
export default defineConfig({
  build: {
    target: "esnext", // Use 'esnext' to ensure modern build
  },
  server: {
    fs: {
      allow: [".."], // Allow access to files outside the public directory
    },
  },
  plugins: [react()],
});

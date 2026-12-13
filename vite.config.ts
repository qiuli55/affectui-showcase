import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { fileURLToPath } from "node:url";

export default defineConfig({
  base: "./",
  plugins: [react()],
  resolve: {
    alias: {
      "@affectui": fileURLToPath(new URL("../affectui", import.meta.url)),
    },
  },
  build: {
    outDir: "dist",
    assetsInlineLimit: 8192,
    cssCodeSplit: false,
    target: "es2018",
  },
});

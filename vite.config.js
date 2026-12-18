import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import copy from "rollup-plugin-copy";

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    copy({
      targets: [{ src: "src/assets/**/*", dest: "dist/assets" }],
      verbose: true,
    }),
  ],
});

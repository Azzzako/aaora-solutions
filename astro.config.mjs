import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  site: "https://aaora-solutions.com",
  vite: {
    plugins: [tailwindcss()],
  },
});

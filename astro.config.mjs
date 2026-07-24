import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://Azzzako.github.io',
  base: '/aaora-solutions',
  integrations: [],
  vite: {
    plugins: [tailwindcss()],
  },
});

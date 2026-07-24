import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://Azzzako.github.io',
  base: '/',
  integrations: [],
  vite: {
    plugins: [tailwindcss()],
  },
});

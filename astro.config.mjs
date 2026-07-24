import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://Azzzako.github.io',
  base: '/aaora-solutions',
  integrations: [react()],
  vite: {
    plugins: [tailwindcss()],
  },
});

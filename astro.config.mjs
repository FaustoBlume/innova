// @ts-check
import { defineConfig } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  // Publicado en GitHub Pages: https://faustoblume.github.io/innova/
  site: 'https://faustoblume.github.io',
  base: '/innova',
  vite: {
    plugins: [tailwindcss()]
  }
});

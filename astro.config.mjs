// @ts-check
import { defineConfig } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';

import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  // Publicado en GitHub Pages: https://faustoblume.github.io/innova/
  site: 'https://faustoblume.github.io',

  base: '/innova',

  vite: {
    plugins: [tailwindcss()]
  },

  // El filtro evita que la portada aparezca duplicada (con y sin "/" final)
  integrations: [sitemap({ filter: (page) => page.endsWith('/') })]
});
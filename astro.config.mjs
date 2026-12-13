// @ts-check
import { defineConfig } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';

import react from '@astrojs/react';

import sitemap from '@astrojs/sitemap';

import netlify from '@astrojs/netlify';

// https://astro.build/config
export default defineConfig({
  // `site` is what @astrojs/sitemap needs to know the origin. Without it the
  // integration logs a warning and emits nothing, which is why the domain had
  // no sitemap for Google to read.
  site: 'https://thelewddudes.com',

  redirects: {
    // Netlify serves the built home page from `index.html`, but the file path
    // also answers 200 on its own: a second copy of the only page on the site.
    '/index.html': {
      destination: '/',
      status: 301,
    },
  },

  vite: {
    plugins: [tailwindcss()]
  },

  integrations: [react(), sitemap()],
  adapter: netlify()
});

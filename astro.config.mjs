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

  vite: {
    plugins: [tailwindcss()]
  },

  integrations: [react(), sitemap()],
  adapter: netlify()
});

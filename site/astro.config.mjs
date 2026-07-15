// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://www.crievehallbagel.co',
  // Hidden/noindex pages stay out of the sitemap:
  // /store (no products yet) and /bagel-cam (no feed, unlinked).
  integrations: [sitemap({ filter: (page) => !/\/(store|bagel-cam)/.test(page) })],
  build: { inlineStylesheets: 'auto' },
  // /home duplicated / on the reference site — a live duplicate-content problem.
  redirects: { '/home': '/' },
});

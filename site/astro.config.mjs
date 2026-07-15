// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://www.crievehallbagel.co',
  integrations: [sitemap()],
  build: { inlineStylesheets: 'auto' },
  // /home duplicated / on the reference site — a live duplicate-content problem.
  redirects: { '/home': '/' },
});

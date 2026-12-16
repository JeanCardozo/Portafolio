import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// SITE_URL is the canonical production origin used by metadata and the sitemap.
export default defineConfig({
  site: process.env.SITE_URL ?? 'https://jeancrg.vercel.app',
  integrations: [sitemap()],
});

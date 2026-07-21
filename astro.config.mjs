import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';
import sitemap from '@astrojs/sitemap';

// If deploying to a user/org site (acha-bill.github.io), set BASE=/ and SITE to that URL.
// If deploying to a project site (acha-bill.github.io/personal-website), keep defaults below.
const SITE = process.env.SITE ?? 'https://acha-bill.github.io';
const BASE = process.env.BASE ?? '/personal-website';

export default defineConfig({
  site: SITE,
  base: BASE,
  trailingSlash: 'ignore',
  integrations: [tailwind({ applyBaseStyles: false }), sitemap()],
  build: {
    assets: 'assets',
    format: 'file',
  },
});

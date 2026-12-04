import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// A static "coming soon" site. Same layout as the NVHA site, so the journal pages can be added later.
export default defineConfig({
  site: 'https://blackpebblehaiku.org',
  output: 'static',
  trailingSlash: 'always',
  integrations: [sitemap()],
});

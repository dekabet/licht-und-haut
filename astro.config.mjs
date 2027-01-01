import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://lichtundhaut.de',
  trailingSlash: 'always',
  integrations: [
    sitemap({
      filter: (page) => !/\/(warenkorb|danke)\/$/.test(page),
    }),
  ],
});

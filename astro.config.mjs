import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://lichtroutine.de',
  trailingSlash: 'always',
  integrations: [
    sitemap({
      filter: (page) => !/\/(warenkorb|danke)\/$/.test(page),
    }),
  ],
});

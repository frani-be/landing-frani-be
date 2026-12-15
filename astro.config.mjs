// @ts-check
import { defineConfig } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://frani.be',
  integrations: [sitemap({
    i18n: {
      defaultLocale: 'es',
      locales: { es: 'es-CL', en: 'en' },
    },
    serialize(item) {
      const links = item.links ?? [];
      const spanish = links.find(({ lang }) => lang === 'es-CL');
      if (!spanish) return item;
      return {
        ...item,
        links: [
          ...links,
          { lang: 'es', url: spanish.url },
          { lang: 'x-default', url: spanish.url },
        ],
      };
    },
  })],
  vite: {
    plugins: [tailwindcss()]
  }
});
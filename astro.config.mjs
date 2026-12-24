// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://feifeirong.com',
  i18n: {
    defaultLocale: 'en',
    locales: ['en', 'zh'],
    routing: { prefixDefaultLocale: false },
  },
  redirects: {
    '/en': '/',
    '/en/about': '/about/',
    '/en/blog': '/blog/',
    '/en/news': '/news/',
    '/en/projects': '/projects/',
  },
  markdown: {
    shikiConfig: {
      themes: { light: 'github-light', dark: 'github-dark-dimmed' },
      defaultColor: false,
    },
  },
  integrations: [
    sitemap({
      filter: (page) => {
        const { pathname } = new URL(page);
        return pathname !== '/en' && !pathname.startsWith('/en/') && !pathname.startsWith('/news-fragments/');
      },
    }),
  ],
});

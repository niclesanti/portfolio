// @ts-check
import { defineConfig, fontProviders } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

// Production origin (GitHub Pages) and the repository sub-path the site is
// served from. Together they power the sitemap and the canonical / Open Graph
// URLs in BaseHead. Internal links must go through the helpers in
// src/i18n/ui.ts (localizePath / withBase) so they include BASE_PATH.
const SITE_URL = 'https://niclesanti.github.io';
const BASE_PATH = '/portfolio';

export default defineConfig({
  site: SITE_URL,
  base: BASE_PATH,

  // Spanish at the root (LATAM audience), English under /en/.
  i18n: {
    locales: ['es', 'en'],
    defaultLocale: 'es',
    routing: { prefixDefaultLocale: false },
  },

  integrations: [
    sitemap({
      i18n: { defaultLocale: 'es', locales: { es: 'es', en: 'en' } },
      // The English 404 (/en/404/) is a regular page; keep it out like /404.html.
      filter: (page) => !/\/404\/?$/.test(page),
    }),
  ],

  // Prefetches internal links on hover/viewport entry for near-instant navigation.
  prefetch: true,

  vite: {
    plugins: [tailwindcss()],
  },

  // Astro's built-in Fonts API: self-hosts and optimizes these at build time
  // (no Google-hosted requests, no extra npm packages, automatic preloading).
  // Each cssVariable below is consumed in src/styles/global.css inside the
  // Tailwind @theme block (--font-body / --font-display and --font-mono).
  fonts: [
    {
      provider: fontProviders.google(),
      name: 'Geist',
      cssVariable: '--ff-body',
      weights: ['400', '500', '600'],
      styles: ['normal'],
      subsets: ['latin'],
    },
    {
      provider: fontProviders.google(),
      name: 'Geist Mono',
      cssVariable: '--ff-mono',
      weights: ['400', '500'],
      styles: ['normal'],
      subsets: ['latin'],
    },
  ],
});

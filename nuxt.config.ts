import tailwindcss from '@tailwindcss/vite'

export default defineNuxtConfig({
  compatibilityDate: '2026-12-03',
  ssr: true,
  devtools: { enabled: true },

  modules: [
    '@nuxt/eslint',
    '@nuxtjs/color-mode',
    '@nuxtjs/i18n',
    '@nuxtjs/seo',
    '@nuxt/image',
    '@nuxt/fonts',
    '@nuxt/icon',
  ],

  css: ['~/assets/css/main.css'],

  vite: {
    plugins: [tailwindcss()],
  },

  app: {
    head: {
      title: 'Full Stack Developer',
      meta: [{ name: 'theme-color', content: '#f6f4ef' }],
    },
  },

  colorMode: {
    classSuffix: '',
    preference: 'system',
    fallback: 'light',
  },

  i18n: {
    strategy: 'prefix_except_default',
    defaultLocale: 'en',
    locales: [
      { code: 'en', name: 'English', language: 'en-US', file: 'en.json' },
      { code: 'pt', name: 'Português', language: 'pt-BR', file: 'pt.json' },
    ],
    langDir: 'locales',
    detectBrowserLanguage: false,
  },

  icon: {
    serverBundle: 'local',
    clientBundle: {
      scan: true,
      sizeLimitKb: 256,
    },
  },

  site: {
    url: 'https://williammeier.github.io',
    name: 'William Meier',
    description:
      'Portfolio of William Meier, a full stack developer building thoughtful, fast and accessible web products.',
    defaultLocale: 'en',
  },

  // A GitHub Pages project site is served from /portfolio/, where a root-level
  // robots.txt cannot be generated. Enable robotsTxt again when using a custom domain.
  robots: {
    robotsTxt: false,
  },

  sitemap: {
    // Nuxt also prerenders the base URL as a route; do not list it twice.
    exclude: ['/portfolio', '/portfolio/', '/portfolio/**'],
  },

  // Extras from the @nuxtjs/seo bundle that a portfolio does not need yet.
  aiReady: { enabled: false },
  skewProtection: { enabled: false },
  // Enable once OG image generation is implemented and NUXT_APP_SECRET is configured.
  ogImage: { enabled: false },

  nitro: {
    prerender: {
      crawlLinks: true,
      // Nuxt adds the deployment base URL as a prerender route; it is not a page.
      ignore: ['/portfolio', '/portfolio/'],
    },
  },

  typescript: {
    strict: true,
  },
})

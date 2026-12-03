import tailwindcss from '@tailwindcss/vite'

export default defineNuxtConfig({
  compatibilityDate: '2026-12-03',
  ssr: true,
  devtools: { enabled: true },

  modules: ['@nuxt/eslint', '@nuxtjs/i18n', '@nuxtjs/seo', '@nuxt/fonts', '@nuxt/icon'],

  css: ['~/assets/css/main.css'],

  vite: {
    plugins: [tailwindcss()],
  },

  app: {
    head: {
      title: 'William Meier — Full Stack Developer',
      titleTemplate: '%s',
      meta: [{ name: 'theme-color', content: '#04070d' }],
    },
  },

  i18n: {
    strategy: 'prefix_except_default',
    defaultLocale: 'en',
    locales: [
      { code: 'en', name: 'English', language: 'en-US' },
      { code: 'pt', name: 'Português', language: 'pt-BR' },
    ],
    detectBrowserLanguage: false,
  },

  icon: {
    serverBundle: 'local',
    clientBundle: {
      scan: true,
      sizeLimitKb: 256,
    },
  },

  fonts: {
    defaults: {
      preload: { subsets: ['latin'], styles: ['normal'], weights: [400] },
    },
    families: [
      {
        name: 'Instrument Serif',
        provider: 'google',
        weights: [400],
        styles: ['normal', 'italic'],
        subsets: ['latin', 'latin-ext'],
      },
      {
        name: 'Manrope',
        provider: 'google',
        weights: [400, 500, 600],
        styles: ['normal'],
        subsets: ['latin', 'latin-ext'],
      },
      {
        name: 'JetBrains Mono',
        provider: 'google',
        weights: [400, 500],
        styles: ['normal'],
        subsets: ['latin', 'latin-ext'],
      },
    ],
  },

  site: {
    url: 'https://williammeier.github.io',
    name: 'William Meier',
    description:
      'Full stack developer with 5+ years of experience building robust, scalable web applications — from back-end to front-end, specializing in PHP and Laravel.',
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
    // Image sitemap URLs are generated without app.baseURL; skip them for now.
    discoverImages: false,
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

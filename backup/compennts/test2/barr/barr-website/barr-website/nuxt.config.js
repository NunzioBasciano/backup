import { global } from './constants/global'

/** global constants **/
const { title, description, lang } = global

export default {
  // Target: https://go.nuxtjs.dev/config-target
  target: 'static',
  publicRuntimeConfig: {
    env: process.env.ENV,
    baseUrl: process.env.BASE_URL
  },
  // Global page headers: https://go.nuxtjs.dev/config-head
  head: {
    title,
    description,
    htmlAttrs: {
      lang
    },
    meta: [
      { charset: 'utf-8' },
      { name: 'viewport', content: 'width=device-width, initial-scale=1' },
      { hid: 'keywords', name: 'keywords', content: 'development, design, user interface, web, digital, studio, società benefit' },
      { name: 'apple-mobile-web-app-title', content: 'BARR' }
    ],
    script: [
      { src: 'https://plausible.io/js/script.tagged-events.js', 'data-domain': process.env.PLAUSIBLE_DOMAIN, defer: true },
      { src: '/iubenda.js' },
      { src: '//cdn.iubenda.com/cs/gpp/stub.js', async: true },
      { src: '//cdn.iubenda.com/cs/iubenda_cs.js', async: true }
    ],
    link: [
      { rel: 'icon', type: 'image/png', sizes: '16x16', href: '/favicon-16x16.png' },
      { rel: 'icon', type: 'image/png', sizes: '32x32', href: '/favicon-32x32.png' },
      { rel: 'icon', type: 'image/png', sizes: '48x48', href: '/favicon-48x48.png' },
      { rel: 'icon', type: 'image/png', sizes: '96x96', href: '/favicon-96x96.png' },
      { rel: 'apple-touch-icon', href: '152x152.png' },
      { rel: 'apple-touch-icon', sizes: '152x152', href: '152x152.png' },
      { rel: 'apple-touch-icon', sizes: '180x180', href: '180x180' },
      { rel: 'apple-touch-icon', sizes: '167x167', href: '167x167.png' }
    ]
  },

  /*
  ** Customize the progress-bar color
  */
  loading: { color: '#1A1A1A' },

  // Global CSS: https://go.nuxtjs.dev/config-css
  css: [
    '@/assets/scss/style.scss'
  ],

  // Plugins to run before rendering page: https://go.nuxtjs.dev/config-plugins
  plugins: [
  ],

  // Auto import components: https://go.nuxtjs.dev/config-components
  components: false,

  // Modules for dev and build (recommended): https://go.nuxtjs.dev/config-modules
  buildModules: [
    // https://go.nuxtjs.dev/eslint
    '@nuxtjs/eslint-module'
  ],

  // Modules: https://go.nuxtjs.dev/config-modules
  modules: [
    // https://go.nuxtjs.dev/axios
    '@nuxtjs/sitemap',
    'nuxt-i18n',
    '@nuxtjs/style-resources',
    ['nuxt-svg-sprite-module', {
      directory: 'assets/svg',
      // Optional template location: defaults to __dirname + /app.html
      templateLocation: 'app.html'
    }],
    '@nuxt/content',
    '@nuxtjs/redirect-module',
    '@nuxtjs/axios'
  ],

  redirect: [
    { from: '/about-us', to: '/studio', statusCode: 301 },
    { from: '/about', to: '/studio', statusCode: 301 },
    { from: '/contact-us', to: '/contact', statusCode: 301 },
    { from: '/services', to: '/studio/#services', statusCode: 301 }
  ],

  content: {
    liveEdit: false
  },

  styleResources: {
    scss: [
      '@/assets/scss/core/mixins/_breakpoint.scss',
      '@/assets/scss/core/function/_utilities.scss',
      '@/assets/scss/theme/_variables.scss'
    ]
  },

  // Configurazione build per sass
  build: {
    loaders: {
      sass: {
        sassOptions: {
          quietDeps: true,
          verbose: false,
          silenceDeprecations: ['legacy-js-api', 'import', 'global-builtin', 'slash-div']
        }
      },
      scss: {
        sassOptions: {
          quietDeps: true,
          verbose: false,
          silenceDeprecations: ['legacy-js-api', 'import', 'global-builtin', 'slash-div']
        }
      }
    }
  },

  i18n: {
    baseUrl: process.env.BASE_URL,
    seo: false,
    locales: [
      {
        name: 'Italiano',
        code: 'it',
        iso: 'it-IT',
        file: 'it.js'
      },
      {
        name: 'English',
        code: 'en',
        iso: 'en-GB',
        file: 'en.js'
      }
    ],
    detectBrowserLanguage: false,
    defaultLocale: 'it',
    // strategy: 'no_prefix',
    // lazy: true,
    langDir: '@/langs/'
  },

  sitemap: {
    hostname: process.env.BASE_URL,
    gzip: true,
    routes: [
      {
        url: '/',
        priority: 1,
        lastmod: new Date()
      },
      {
        url: '/works',
        priority: 1,
        lastmod: new Date()
      },
       {
        url: '/works/living-pantalica',
        priority: 1,
        lastmod: new Date()
      },
      {
        url: '/works/foundasy',
        priority: 1,
        lastmod: new Date()
      },
      {
        url: '/works/quvita',
        priority: 1,
        lastmod: new Date()
      },
      {
        url: '/works/despe',
        priority: 1,
        lastmod: new Date()
      },
      {
        url: '/works/farmaka',
        priority: 1,
        lastmod: new Date()
      },
      {
        url: '/works/hoop',
        priority: 1,
        lastmod: new Date()
      },
      {
        url: '/works/jest',
        priority: 1,
        lastmod: new Date()
      },
      {
        url: '/studio',
        priority: 1,
        lastmod: new Date()
      },
      {
        url: '/contact',
        priority: 1,
        lastmod: new Date()
      },
      {
        url: '/blog',
        priority: 1,
        lastmod: new Date()
      },
      {
        url: '/blog/il-potere-di-restare',
        priority: 1,
        lastmod: new Date()
      },
      {
        url: '/blog/cms-headless-caratteristiche-tecniche-e-vantaggi',
        priority: 1,
        lastmod: new Date()
      },
      {
        url: '/blog/perche-un-design-system-e-fondamentale-per-i-prodotti-digitali',
        priority: 1,
        lastmod: new Date()
      },
      {
        url: '/blog/come-abbiamo-sfruttato-python-per-analizzare-i-dati-della-comunicazione',
        priority: 1,
        lastmod: new Date()
      },
      {
        url: '/blog/come-abbiamo-ottimizzato-i-test-di-accessibilita-e-performance-nello-sviluppo',
        priority: 1,
        lastmod: new Date()
      },
      {
        url: '/blog/vantaggi-e-sfide-del-software-custom-per-le-aziende',
        priority: 1,
        lastmod: new Date()
      },
      {
        url: '/blog/strategia-aziendale-come-e-perche-e-importante-definirla',
        priority: 1,
        lastmod: new Date()
      },
      {
        url: '/blog/discovery-perche-farla-vantaggi-e-benefici-per-azienda-e-cliente',
        priority: 1,
        lastmod: new Date()
      },
      {
        url: '/blog/importanza-della-ux-research-come-fase-precedente-al-design-perche-sono-legate',
        priority: 1,
        lastmod: new Date()
      },
      {
        url: '/blog/la-nostra-nuova-realta-una-societa-benefit',
        priority: 1,
        lastmod: new Date()
      },
      {
        url: '/blog/tag/strategy',
        priority: 1,
        lastmod: new Date()
      },
      {
        url: '/blog/tag/benefit',
        priority: 1,
        lastmod: new Date()
      },
      {
        url: '/blog/tag/ux-design',
        priority: 1,
        lastmod: new Date()
      },
      {
        url: '/blog/tag/ux-research',
        priority: 1,
        lastmod: new Date()
      },
      {
        url: '/blog/tag/development',
        priority: 1,
        lastmod: new Date()
      }
    ]
  },

  generate: {
    routes: [
      '/works/jest',
      '/works/quvita',
      '/works/foundasy',
      '/works/living-pantalica',
      '/works/farmaka',
      '/works/despe',
      '/works/hoop',
      '/blog',
      '/blog/cms-headless-caratteristiche-tecniche-e-vantaggi',
      '/blog/perche-un-design-system-e-fondamentale-per-i-prodotti-digitali',
      '/blog/come-abbiamo-sfruttato-python-per-analizzare-i-dati-della-comunicazione',
      '/blog/discovery-perche-farla-vantaggi-e-benefici-per-azienda-e-cliente',
      '/blog/importanza-della-ux-research-come-fase-precedente-al-design-perche-sono-legate',
      '/blog/strategia-aziendale-come-e-perche-e-importante-definirla',
      '/blog/la-nostra-nuova-realta-una-societa-benefit',
      '/blog/come-abbiamo-ottimizzato-i-test-di-accessibilita-e-performance-nello-sviluppo',
      '/blog/vantaggi-e-sfide-del-software-custom-per-le-aziende',
      '/blog/tag/strategy',
      '/blog/tag/benefit',
      '/blog/tag/ux-design',
      '/blog/tag/ux-research',
      '/blog/tag/development'
    ]
  },
  router: {
    extendRoutes (routes, resolve) {
      routes.push({
        name: 'custom',
        path: '*',
        component: resolve('@/pages/404.vue')
      })
    }
  },
  axios: {
    baseURL: process.env.BASE_URL
  }
}

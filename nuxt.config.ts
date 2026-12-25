import { HELP_TOPICS } from './utils/help-topics'

export default defineNuxtConfig({
  compatibilityDate: '2026-12-01',
  telemetry: false,
  devtools: { enabled: false },

  // Yayındaki sürüm değişikliğini izler; bu projede gerekmez ve geliştirme sırasında
  // "#app-manifest" hatası yazdırır.
  experimental: { appManifest: false },
  modules: ['@pinia/nuxt'],
  css: ['@fontsource-variable/figtree', '~/assets/css/main.css'],

  spaLoadingTemplate: 'assets/spa-loading.html',

  // Klasör adı bileşen adına eklenmez: components/atoms/BrandLogo.vue -> <BrandLogo>
  components: [{ path: '~/components', pathPrefix: false }],

  typescript: { strict: true },

  app: {
    head: {
      htmlAttrs: { lang: 'tr' },
      titleTemplate: '%s | Gratis (Öğrenci Projesi)',
      meta: [
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { name: 'robots', content: 'noindex, nofollow' },
      ],
    },
  },

  runtimeConfig: {
    public: {
      // .env içindeki NUXT_PUBLIC_* değişkenleri bu değerlerin yerine geçer.
      apiBase: 'http://localhost:3001/api',
      firebase: {
        apiKey: '',
        authDomain: '',
        projectId: '',
        appId: '',
      },
    },
  },

  // `nuxt generate` yalnızca burada ve routeRules'ta seçilen sayfaları üretir;
  // bağlantıları izleyip yüzlerce SSR sayfasını statik dosyaya çevirmez.
  nitro: { prerender: { crawlLinks: false, routes: ['/', ...HELP_TOPICS.map(topic => `/yardim-ve-destek/${topic.slug}`)] } },

  // Seçimlerin listesi ve gerekçesi: README.md, docs/sayfa-envanteri.md
  routeRules: {
    // SSR: herkese açık, içeriği değişen ve arama motorlarında bulunması gereken sayfalar
    '/': { ssr: true },
    '/kategori/**': { ssr: true },
    '/urun/**': { ssr: true },
    '/arama': { ssr: true },
    '/markalar/**': { ssr: true },
    '/kampanyalar/**': { ssr: true },
    '/giris': { ssr: true },
    '/kayit': { ssr: true },
    '/sifre-sifirla': { ssr: true },
    // SSG: içeriği nadiren değişen bilgi sayfaları; HTML derleme sırasında üretilir
    '/hakkimizda': { prerender: true },
    '/iletisim': { prerender: true },
    '/yardim-ve-destek': { prerender: true },
    '/yardim-ve-destek/**': { prerender: true },
    '/gizlilik-ve-cerez': { prerender: true },
    '/kullanim-kosullari': { prerender: true },
    '/iade-ve-degisim': { prerender: true },
    '/kvkk': { prerender: true },
    '/gratis-kart-sozlesmesi': { prerender: true },
    '/yorum-esaslari': { prerender: true },
    '/sadakat-programi': { prerender: true },
    '/magazalarimiz': { prerender: true },
    '/katalog': { prerender: true },
    '/kurumsal-satis': { prerender: true },
    '/site-haritasi': { prerender: true },
    // CSR: kullanıcıya özel sayfalar
    '/sepet': { ssr: false },
    '/odeme': { ssr: false },
    '/odeme/**': { ssr: false },
    '/hesabim': { ssr: false },
    '/hesabim/**': { ssr: false },
  },
})

export default defineNuxtConfig({
  compatibilityDate: "2025-03-01",
  devtools: { enabled: false },
  modules: ["@nuxt/eslint"],
  css: ["@fontsource-variable/manrope", "~/assets/css/main.css", "~/assets/css/frame.css"],
  typescript: {
    strict: true,
    typeCheck: false,
  },
  app: {
    head: {
      htmlAttrs: { lang: "en" },
      charset: "utf-8",
      viewport: "width=device-width, initial-scale=1",
      link: [{ rel: "icon", type: "image/svg+xml", href: "/favicon.svg" }],
      noscript: [
        {
          innerHTML:
            "<style>.mw{opacity:1!important;transform:none!important}.dxj-ribbon{transform:none!important}.hero-anim,.cs-reveal,.stagger-item,.hl-draw{opacity:1!important;transform:none!important;filter:none!important}</style>",
        },
      ],
      meta: [
        { name: "theme-color", content: "#F4F5F7" },
        { property: "og:type", content: "website" },
        { property: "og:site_name", content: "DXJ Labs" },
        { name: "twitter:card", content: "summary_large_image" },
      ],
    },
  },
  nitro: {
    prerender: {
      routes: ["/og.png"],
    },
  },
});

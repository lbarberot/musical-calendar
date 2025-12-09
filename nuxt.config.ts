export default defineNuxtConfig({
  modules: [
    "@pinia/nuxt",
    "@nuxtjs/color-mode",
    "@nuxtjs/google-fonts",
    "@vesp/nuxt-fontawesome",
  ],

  runtimeConfig: {
    youtubeApiKey: process.env.YOUTUBE_API_KEY,

    public: {
      apiBaseUrl: process.env.API_BASE_URL || "http://localhost:3000",
    },
  },

  ssr: true,

  app: {
    baseURL: "/",
    head: {
      title: "Calendrier musical 2025",
      charset: "utf-8",
      viewport: "width=device-width, initial-scale=1",
      meta: [{ name: "description", content: "Calendrier musical 2025" }],
    },
  },

  nitro: {
    preset: "node-server",
  },

  compatibilityDate: "2024-04-03",
  devtools: { enabled: true },

  css: ["~/assets/css/app.scss"],

  colorMode: {
    classSuffix: "",
    preference: "system",
    fallback: "light",
  },

  googleFonts: {
    display: "swap",
    families: {
      "Signika Negative": {
        wght: [400, 500, 600, 700],
      },
      "Lobster Two": {
        wght: [400],
      },
    },
  },

  fontawesome: {
    component: "fa",
    icons: {
      solid: [
        "quote-left",
        "quote-right",
        "circle-check",
        "moon",
        "xmark",
        "circle-exclamation",
        "circle-info",
        "triangle-exclamation",
        "power-off",
        "user-group",
        "gift",
        "star",
        "moon",
        "trophy",
        "award",
        "user-group",
        "circle-plus",
        "calendar-day",
        "calendar-days",
        "caret-left",
        "caret-right",
        "caret-up",
        "caret-down",
        "angle-up",
        "angle-down",
        "heart",
        "hand-holding-heart",
        "medal",
        "lightbulb",
        "border-all",
        "border-none",
        "icons",
        "cat",
        "paw",
        "cake-candles",
        "holly-berry",
        "heart",
        "mug-hot",
        "gift",
        "crown",
        "champagne-glasses",
        "wand-sparkles",
        "bell",
        "socks",
        "gem",
        "igloo",
        "star",
        "snowman",
        "music",
        "snowflake",
        "sleigh",
        "cookie-bite",
        "candy-cane",
        "tree",
        "gifts",
        "medal",
        "grip",
        "grip-vertical",
        "swatchbook",
        "wand-magic-sparkles",
        "shuffle",
        "arrows-rotate",
        "gear",
        "magnifying-glass",
        "arrow-up-long",
        "arrow-down-long",
        "comment-dots",
        "sun",
        "eye",
        "eye-slash",
        "plus",
        "trash",
        "bug",
        "hand-sparkles",
        "wand-sparkles",
        "arrow-up-wide-short",
        "arrow-down-wide-short",
        "chevron-up",
        "chevron-down",
      ],
      regular: ["star", "heart", "lightbulb", "calendar", "comment-dots"],
    },
  },

  vite: {
    optimizeDeps: {
      exclude: ["@prisma/client"],
    },
  },
});

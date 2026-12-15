import tailwindcss from "@tailwindcss/vite";

// 站点基础路径。Nuxt 不会自动为静态 head link 加 baseURL，
// 因此 favicon 等引用需基于此常量拼接，切换部署路径时只需改这里。
const baseURL = "/Ruaeva-Blog/";

// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  modules: ["@nuxt/icon", "@nuxt/image", "@nuxt/content"],
  css: ["~/assets/css/main.css"],
  vite: {
    plugins: [tailwindcss()],
  },
  app: {
    baseURL,
    head: {
      title: "Ruaeva's Blog", // default fallback title
      htmlAttrs: {
        lang: "en",
      },
      link: [
        {
          rel: "icon",
          type: "image/x-icon",
          href: `${baseURL.replace(/\/+$/, "")}/favicon.ico`,
        },
      ],
    },
    layoutTransition: { name: "layout", mode: "out-in" },
    rootId: "__root",
    rootTag: "root",
    teleportTag: "teleport",
  },
   content: {
    build: {
      markdown: {
        toc: {
          depth: 5,
          searchDepth: 5,
        },
        remarkPlugins: {},
        rehypePlugins: {},
        contentHeading: true,
        highlight: {
           theme: {
            default: 'github-dark',
            dark: 'github-dark',
            light: 'github-light',
            sepia: 'monokai'
           },
           langs: []
        },


      }
    }
  },
  
  runtimeConfig: {
    deepseekApiKey: '',
    apiPersona:'',
    public: {
       apiBase: '/api',
    },
  },
  nitro: {
    routeRules: {
      // 为所有 API 接口统一处理 CORS（含预检请求与错误响应）
      // 注意：cors: true 会让 Nitro 自动应答 OPTIONS 预检并注入响应头，
      // 不要手动再写 Access-Control-* 头，否则会与内置 cors handler 冲突。
      '/api/**': {
        cors: true,
      },
    },
  },
  devServer: {
    host: "localhost",
    https: false,
    port: 3000,
    url: "http://localhost:3000",
  },
  compatibilityDate: "2025-07-15",
  devtools: { enabled: true },
});

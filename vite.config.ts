import path from "path"
import react from "@vitejs/plugin-react"
import { defineConfig, loadEnv, type Plugin } from "vite"
import { inspectAttr } from 'kimi-plugin-inspect-react'

function injectGtm(gtmId: string): Plugin {
  if (!gtmId) {
    return { name: "inject-gtm" };
  }

  const headScript = `<script>(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','${gtmId}');</script>`;

  const bodyNoscript = `<noscript><iframe src="https://www.googletagmanager.com/ns.html?id=${gtmId}"
height="0" width="0" style="display:none;visibility:hidden"></iframe></noscript>`;

  return {
    name: "inject-gtm",
    transformIndexHtml(html) {
      return html
        .replace(/(<meta charset="UTF-8"\s*\/>)/i, `$1\n    ${headScript}`)
        .replace(/(<body[^>]*>)/i, `$1\n    ${bodyNoscript}`);
    },
  };
}

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), "");
  const gtmId = env.VITE_GTM_ID?.trim() ?? "";

  return {
    base: './',
    plugins: [
      mode === 'development' ? inspectAttr() : null,
      react(),
      injectGtm(gtmId),
    ].filter(Boolean),
    resolve: {
      alias: {
        "@": path.resolve(__dirname, "./src"),
      },
    },
    build: {
      rollupOptions: {
        input: {
          main: path.resolve(__dirname, "index.html"),
          ar: path.resolve(__dirname, "ar/index.html"),
          whoIsEn: path.resolve(__dirname, "who-is-mohammed-al-adeeb/index.html"),
          whoIsAr: path.resolve(
            __dirname,
            "ar/who-is-mohammed-al-adeeb/index.html",
          ),
        },
        output: {
          manualChunks(id) {
            if (id.includes("node_modules/three") || id.includes("@react-three")) {
              return "three-vendor";
            }
          },
        },
      },
    },
  };
});

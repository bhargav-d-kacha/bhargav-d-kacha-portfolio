import { defineConfig } from 'vite'
import path from 'path'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'


function figmaAssetResolver() {
  return {
    name: 'figma-asset-resolver',
    resolveId(id) {
      if (id.startsWith('figma:asset/')) {
        const filename = id.replace('figma:asset/', '')
        return path.resolve(__dirname, 'src/assets', filename)
      }
    },
  }
}

// Canonical and og:url need the real public domain. Set SITE_URL in Vercel to a custom
// domain; otherwise Vercel's production domain is used. Tags are omitted when neither exists.
function siteUrlMeta() {
  const raw =
    process.env.SITE_URL ||
    (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : '')
  const siteUrl = raw.replace(/\/+$/, '')
  return {
    name: 'site-url-meta',
    transformIndexHtml(html: string) {
      const tags = siteUrl
        ? `<link rel="canonical" href="${siteUrl}/" />\n    <meta property="og:url" content="${siteUrl}/" />`
        : ''
      return html.replace('<!-- seo:site-url -->', tags)
    },
  }
}

export default defineConfig({
  plugins: [
    figmaAssetResolver(),
    siteUrlMeta(),
    // The React and Tailwind plugins are both required for Make, even if
    // Tailwind is not being actively used – do not remove them
    react(),
    tailwindcss(),
  ],
  resolve: {
    alias: {
      // Alias @ to the src directory
      '@': path.resolve(__dirname, './src'),
    },
  },

  server: {
    allowedHosts: ['sb-4d6zit18clss.vercel.run'],
  },

  // File types to support raw imports. Never add .css, .tsx, or .ts files to this.
  assetsInclude: ['**/*.svg', '**/*.csv'],
})

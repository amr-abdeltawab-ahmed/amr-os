import { existsSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig, type Plugin } from 'vite'
import { portfolio } from './src/content/portfolio.ts'
import { escapeHtml, renderSimple } from './src/simple/render.ts'

/** Fills both HTML pages from the content file, and warns when the CV is missing from public/. */
function content(): Plugin {
  const { site, profile, resume } = portfolio
  const values: Record<string, string> = {
    siteName: site.name,
    siteUrl: site.url,
    pageTitle: site.pageTitle,
    description: site.description,
    ogDescription: site.ogDescription,
    ogImageAlt: site.ogImageAlt,
    name: profile.name,
    title: profile.title,
    intro: profile.intro,
  }
  return {
    name: 'portfolio-content',
    buildStart() {
      const file = resume?.file
      if (file?.startsWith('/') && !existsSync(fileURLToPath(new URL(`./public${file}`, import.meta.url))))
        this.warn(`[content] missing file in public/: ${file}`)
    },
    transformIndexHtml: {
      order: 'pre',
      handler: (html) =>
        html
          .replace('{{simple}}', () => renderSimple(portfolio))
          .replace(/\{\{(\w+)\}\}/g, (match, key: string) => (key in values ? escapeHtml(values[key]) : match)),
    },
  }
}

export default defineConfig({
  plugins: [content(), react(), tailwindcss()],
  build: { rolldownOptions: { input: ['index.html', 'simple/index.html'] } },
})

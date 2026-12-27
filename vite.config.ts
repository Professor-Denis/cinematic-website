import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

function readSiteField(field: 'name' | 'tagline' | 'description') {
  const source = readFileSync(
    fileURLToPath(new URL('./src/config/site.ts', import.meta.url)),
    'utf8',
  )
  const match = source.match(new RegExp(`${field}:\\s*'([^']*)'`))
  return match?.[1] ?? ''
}

export default defineConfig({
  plugins: [
    react(),
    {
      name: 'inject-site-meta',
      transformIndexHtml(html) {
        const name = readSiteField('name')
        const tagline = readSiteField('tagline')
        const description = readSiteField('description')
        return html
          .replace(/<title>.*?<\/title>/, `<title>${name} — ${tagline}</title>`)
          .replace(
            /<meta\s+name="description"\s+content="[^"]*"\s*\/>/,
            `<meta name="description" content="${description}" />`,
          )
      },
    },
  ],
  server: {
    host: '127.0.0.1',
    port: 5173,
  },
})

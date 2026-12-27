import { mkdir, readFile, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { createServer, defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { seo, siteUrl } from './src/jardim/content/seo.js'

const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')

const organization = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'Ervas do Sol',
  url: `${siteUrl}/`,
  logo: `${siteUrl}/favicon.svg`,
  image: `${siteUrl}/partilha.jpg`,
  description: seo['/'].description,
  address: { '@type': 'PostalAddress', addressLocality: 'Leiria', addressCountry: 'PT' },
  sameAs: ['https://www.instagram.com/ervasdosol.pt/'],
}

function head(route) {
  const { title, description, image = '/partilha.jpg', published } = seo[route]
  const url = siteUrl + route
  return [
    `<meta name="description" content="${esc(description)}" />`,
    '<meta name="robots" content="index, follow" />',
    `<link rel="canonical" href="${url}" />`,
    `<meta property="og:type" content="${published ? 'article' : 'website'}" />`,
    '<meta property="og:locale" content="pt_PT" />',
    '<meta property="og:site_name" content="Ervas do Sol" />',
    `<meta property="og:title" content="${esc(title)}" />`,
    `<meta property="og:description" content="${esc(description)}" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:image" content="${siteUrl}${image}" />`,
    '<meta name="twitter:card" content="summary_large_image" />',
    ...(published ? [`<script type="application/ld+json">${JSON.stringify({
      '@context': 'https://schema.org', '@type': 'BlogPosting', headline: title.split(' | ')[0], description,
      image: siteUrl + image, datePublished: published, inLanguage: 'pt-PT', mainEntityOfPage: url,
      author: { '@type': 'Organization', name: 'Ervas do Sol', url: `${siteUrl}/` },
      publisher: { '@type': 'Organization', name: 'Ervas do Sol', url: `${siteUrl}/` },
    })}</script>`] : []),
    ...(route === '/' ? [`<script type="application/ld+json">${JSON.stringify(organization)}</script>`] : []),
  ].join('\n    ')
}

// Depois do build: uma página HTML completa por endereço, sitemap.xml e robots.txt.
function prerender() {
  let outDir
  return {
    name: 'prerender',
    apply: 'build',
    configResolved(config) { outDir = path.resolve(config.root, config.build.outDir) },
    async closeBundle() {
      const template = await readFile(path.join(outDir, 'index.html'), 'utf8')
      const server = await createServer({
        configFile: false, plugins: [react()], appType: 'custom', logLevel: 'error', mode: 'production',
        server: { middlewareMode: true, hmr: false, ws: false }, define: { 'import.meta.env.DEV': 'false' },
        optimizeDeps: { noDiscovery: true, include: [] },
      })
      try {
        const { render } = await server.ssrLoadModule('/src/entry-server.jsx')
        for (const route of Object.keys(seo)) {
          const html = template
            .replace('<title>Ervas do Sol</title>', () => `<title>${esc(seo[route].title)}</title>`)
            .replace('<!--seo-->', () => head(route))
            .replace('<!--app-->', () => render(route))
          const dir = path.join(outDir, route)
          await mkdir(dir, { recursive: true })
          await writeFile(path.join(dir, 'index.html'), html)
        }
      } finally {
        await server.close()
      }
      const urls = Object.keys(seo).map((r) => `  <url><loc>${siteUrl}${r}</loc></url>`).join('\n')
      await writeFile(path.join(outDir, 'sitemap.xml'),
        `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`)
      await writeFile(path.join(outDir, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${siteUrl}/sitemap.xml\n`)
    },
  }
}

// https://vite.dev/config/
export default defineConfig({ plugins: [react(), prerender()] })

import process from 'node:process'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// A imagem de partilha precisa do endereço completo; a Vercel indica-o durante o build.
const host = process.env.VERCEL_PROJECT_PRODUCTION_URL
const siteUrl = host ? `https://${host}` : ''

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    { name: 'site-url', transformIndexHtml: (html) => html.replaceAll('__SITE_URL__', siteUrl) },
  ],
})

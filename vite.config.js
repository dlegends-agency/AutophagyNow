import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import content from './scripts/content-plugin.js'

const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL
const siteUrl = (process.env.SITE_URL || (vercel && `https://${vercel}`) || process.env.URL || '').replace(/\/+$/, '')

export default defineConfig({ define: { __SITE_URL__: JSON.stringify(siteUrl) },
  plugins: [react(), tailwindcss(), content()] })

import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    // Allow Cloudflare quick tunnels (subdomain changes each run)
    allowedHosts: ['.trycloudflare.com'],
  },
})


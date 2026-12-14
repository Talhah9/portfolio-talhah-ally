import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Trois pages : le studio vidéo (accueil), le portfolio d'applications et les mentions légales.
export default defineConfig({
  plugins: [react()],
  build: { rollupOptions: { input: { studio: 'index.html', applis: 'applis/index.html', mentions: 'mentions/index.html' } } },
})

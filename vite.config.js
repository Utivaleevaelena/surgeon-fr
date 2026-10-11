import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  // three.js est chargé à la demande (Hand3D), d'où un chunk volumineux attendu
  build: { chunkSizeWarningLimit: 800 },
})

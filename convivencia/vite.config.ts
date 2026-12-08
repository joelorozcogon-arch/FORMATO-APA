import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { VitePWA } from 'vite-plugin-pwa';

// base './' permite publicar en cualquier subcarpeta (GitHub Pages, servidor escolar, etc.)
export default defineConfig({
  base: './',
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['icon.svg'],
      workbox: { globPatterns: ['**/*.{js,css,html,svg,png,woff2}'] },
      manifest: {
        name: 'Ruta de Convivencia y Protección Escolar · Chihuahua',
        short_name: 'Ruta Escolar',
        description:
          'Guía de consulta para docentes y colectivos de educación básica de Chihuahua, basada en la normativa publicada el 17 de octubre de 2026.',
        lang: 'es-MX',
        theme_color: '#0f3d3e',
        background_color: '#f7f4ee',
        display: 'standalone',
        start_url: './',
        icons: [{ src: 'icon.svg', sizes: 'any', type: 'image/svg+xml', purpose: 'any maskable' }],
      },
    }),
  ],
  test: { environment: 'node' },
});

import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Configuración de Vite para el proyecto
export default defineConfig({
  plugins: [react()],
  server: {
    port: 3000,
    open: true,
    // PROXY: Redirige /api/* al servidor de FreeToGame para evitar el bloqueo CORS.
    // SEGURIDAD: El proxy corre en el servidor de Node.js (no en el navegador),
    // por lo que la política CORS del navegador no aplica.
    proxy: {
      '/api': {
        target: 'https://www.freetogame.com',
        changeOrigin: true,
        secure: true,
      },
    },
  },
})

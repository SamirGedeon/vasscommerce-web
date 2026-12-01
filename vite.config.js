import path from 'node:path'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

const origemApi = 'http://localhost:8080'
const proxy = {
  '/api': {
    target: origemApi,
    changeOrigin: true,
    configure(proxyServer) {
      proxyServer.on('proxyReq', (saida, entrada) => {
        // O Spring deve receber a origem da API nas chamadas de mesma origem do Vite.
        if (entrada.headers.origin === 'http://' + entrada.headers.host) {
          saida.setHeader('Origin', origemApi)
        }
      })
    },
  },
}

export default defineConfig({
  plugins: [react()],
  resolve: { alias: { '@': path.resolve(import.meta.dirname, 'src') } },
  server: { proxy },
  preview: { proxy },
})

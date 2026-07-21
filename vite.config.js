import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  base: '/dio-desafio-react3/', // <--- Coloque exatamente o nome do repositório
})
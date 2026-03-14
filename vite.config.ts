import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

// https://vite.dev/config/
export default defineConfig({
  plugins: [vue()],
  base: '/student_web1.github.io/',
  build: {
    outDir: 'dist',
    assetsDir: 'assets'
  }
})

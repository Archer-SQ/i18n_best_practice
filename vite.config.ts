import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  css: {
    // 使用自定义的 PostCSS 配置
    postcss: './postcss.config.js',
  },
})

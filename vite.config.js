import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    watch: {
      ignored: ['**/ffmpeg_temp.zip', '**/ffmpeg-temp/**', '**/ffmpeg_bin/**'],
    },
  },
  build: {
    // 大文件分割，避免单个 chunk 过大
    chunkSizeWarningLimit: 1000,
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules/three')) return 'three';
          if (id.includes('node_modules/react') || id.includes('node_modules/react-dom') || id.includes('node_modules/react-router')) return 'react-vendor';
          if (id.includes('node_modules/framer-motion')) return 'framer-motion';
          if (id.includes('node_modules/@react-three')) return 'r3f';
        },
      },
    },
    // 小于 4KB 的图片内联为 base64，减少 HTTP 请求
    assetsInlineLimit: 4096,
  },
})

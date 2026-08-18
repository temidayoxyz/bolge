import { defineConfig } from 'vite'
import { resolve } from 'path'

export default defineConfig({
  base: '/bolge/',
  build: {
    rollupOptions: {
      input: {
        index: resolve(__dirname, 'index.html'),
        lessons: resolve(__dirname, 'lessons.html'),
        spots: resolve(__dirname, 'spots.html'),
        contact: resolve(__dirname, 'contact.html'),
      },
    },
  },
})

import { defineConfig } from 'vite'

export default defineConfig({
  base: '/elf-trivia/',
  build: {
    outDir: 'dist',
    emptyOutDir: true
  }
})

import tailwindcss from '@tailwindcss/vite'
import { tanstackRouter } from '@tanstack/router-plugin/vite'
import react from '@vitejs/plugin-react'
import { defineConfig, externalizeDepsPlugin } from 'electron-vite'
import { resolve } from 'path'

export default defineConfig({
  main: {
    plugins: [externalizeDepsPlugin()]
  },
  preload: {
    plugins: [externalizeDepsPlugin()]
  },
  renderer: {
    resolve: {
      alias: {
        '@renderer': resolve('src/renderer/src')
      }
    },
    optimizeDeps: {
      include: ['@mikan/ui'] // added to fix the error: "Cannot find module '@mikan/ui' or its corresponding type declarations."
    },
    plugins: [
      // Please make sure that '@tanstack/router-plugin' is passed before '@vitejs/plugin-react'
      tanstackRouter({
        target: 'react',
        autoCodeSplitting: true,
        routesDirectory: 'src/renderer/src/routes',
        enableRouteGeneration: false // TODO: re-enable this file based routing
      }),
      react(),
      tailwindcss()
    ] // added tailwindcss to fix the error: "Cannot find module '@mikan/tailwind-config' or its corresponding type declarations."
  }
})

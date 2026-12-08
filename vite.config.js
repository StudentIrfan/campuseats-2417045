import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

function inlineEntryCss() {
  return {
    name: 'inline-entry-css',
    apply: 'build',
    enforce: 'post',
    transformIndexHtml: {
      order: 'post',
      handler(html, ctx) {
        if (!ctx.bundle) return html
        return html.replace(
          /<link\s+rel="stylesheet"[^>]*href="([^"]+)"[^>]*>/g,
          (tag, href) => {
            const key = href.replace(/^\//, '')
            const asset = ctx.bundle[key]
            if (asset && asset.type === 'asset' && typeof asset.source === 'string') {
              delete ctx.bundle[key]
              return `<style>${asset.source}</style>`
            }
            return tag
          },
        )
      },
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), inlineEntryCss()],
  build: {
    sourcemap: true,
    rolldownOptions: {
      output: {
        codeSplitting: {
          groups: [
            {
              name: 'react-vendor',
              test: /node_modules[\\/](react|react-dom|react-router|scheduler)[\\/]/,
            },
            {
              name: 'firebase-auth',
              test: /node_modules[\\/]@?firebase[\\/](app|auth|component|logger|util)[\\/]/,
            },
            {
              name: 'firebase-firestore',
              test: /node_modules[\\/](@?firebase[\\/]firestore|@grpc|idb)[\\/]/,
            },
          ],
        },
      },
    },
  },
  test: {
    environment: 'jsdom',
    setupFiles: ['./src/setupTests.js'],
  },
})

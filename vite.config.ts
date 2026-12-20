import { defineConfig } from 'vite'

export default defineConfig({
  base: '/HBL-University/',
  publicDir: false,
  server: {
    port: 5173,
    strictPort: true,
    fs: {
      deny: [
        '.env', '.env.*', '*.{crt,pem,key}', '**/.git/**',
        '**/{private,backups,imports,exports}/**', '**/*.local.json', '**/*.private.*',
      ],
    },
  },
  preview: { port: 4173, strictPort: true },
})

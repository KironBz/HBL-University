import { defineConfig, type Plugin } from 'vite'
import { relative, sep } from 'node:path'
import { generate } from './scripts/resources.mjs'

function resourceCatalog(): Plugin {
  const prefix = 'resource-data/'
  return {
    name: 'qampus-resources',
    generateBundle() {
      for (const [name, source] of generate().files) {
        this.emitFile({ type: 'asset', fileName: prefix + name, source })
      }
    },
    configureServer(server) {
      let files = generate().files
      let timer: ReturnType<typeof setTimeout>
      server.watcher.on('all', (_, file) => {
        const path = relative(process.cwd(), file).split(sep).join('/')
        if (!/^(apps|resources|prompts)\//.test(path) && path !== 'curriculum/catalog.json') return
        clearTimeout(timer)
        timer = setTimeout(() => {
          try {
            files = generate().files
            server.ws.send({ type: 'full-reload' })
          } catch (error) {
            files.clear()
            const message = String(error)
            server.config.logger.error(message)
            server.ws.send({ type: 'error', err: { message, stack: '' } })
          }
        }, 200)
      })
      server.middlewares.use((req, res, next) => {
        const path = req.url?.split('?')[0] ?? ''
        const route = server.config.base + prefix
        if (!path.startsWith(route)) return next()
        const text = files.get(path.slice(route.length))
        res.setHeader('Cache-Control', 'no-store')
        res.setHeader('Content-Type', 'application/json; charset=utf-8')
        res.statusCode = text === undefined ? 404 : 200
        res.end(text ?? '{}')
      })
    },
  }
}

export default defineConfig({
  base: '/HBL-University/',
  publicDir: false,
  plugins: [resourceCatalog()],
  server: {
    port: 5173,
    strictPort: true,
    fs: {
      deny: [
        '.env',
        '.env.*',
        '*.{crt,pem,key}',
        '**/.git/**',
        '**/{apps,resources,prompts}/**',
        '**/{private,backups,imports,exports}/**',
        '**/*.local.json',
        '**/*.private.*',
      ],
    },
  },
  preview: { port: 4173, strictPort: true },
})

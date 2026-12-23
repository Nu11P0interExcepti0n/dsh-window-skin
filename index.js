/**
 * Host half of the window skin. Routes (inside Connection's authentication fence):
 *   GET  /api/window-skin/state     settings and image list
 *   GET  /api/window-skin/image?id=<id>
 *   POST /api/window-skin/image     picture bytes; file name in x-skin-name
 *   POST /api/window-skin/remove-image {id}
 *   POST /api/window-skin/settings {settings}
 * Data lives in <DSH home>/storages/window-skin. Chat content is never read.
 */
import { homedir } from 'node:os'
import { join, resolve } from 'node:path'
import { MAX_IMAGE_BYTES, SkinError, SkinStore } from './host/store.js'

export const inject = ['connection']

const BASE = '/api/window-skin'
const NO_STORE = { 'cache-control': 'no-store' }
const json = (status, body) => Response.json(body, { status, headers: NO_STORE })

const publicDoc = doc => ({ revision: doc.revision, settings: doc.settings, images: doc.images })

function errorStatus(error) {
  if (!(error instanceof SkinError)) return 500
  if (error.code === 'not-found') return 404
  if (error.code === 'too-large') return 413
  return 400
}

function tildify(path) {
  const home = homedir()
  return path === home ? '~' : path.startsWith(`${home}/`) ? `~${path.slice(home.length)}` : path
}

async function readJson(request) {
  try {
    const body = await request.json()
    return body !== null && typeof body === 'object' ? body : {}
  } catch {
    return {}
  }
}

export function apply(ctx) {
  const dshHome = resolve(process.env.DSH_HOME || join(homedir(), '.dsh'))
  const storageDir = join(dshHome, 'storages', 'window-skin')
  const store = new SkinStore(storageDir)
  void store.reconcileImages().catch(error => {
    ctx.logger?.warn?.('window-skin: could not clean unused images', error)
  })

  async function image(request) {
    const id = new URL(request.url).searchParams.get('id') ?? ''
    const found = await store.image(id)
    if (found === undefined) return json(404, { error: { code: 'not-found', message: 'No such image.' } })
    return new Response(found.bytes, {
      status: 200,
      headers: {
        'content-type': found.type,
        'cache-control': 'private, max-age=31536000, immutable',
        'x-content-type-options': 'nosniff',
      },
    })
  }

  const routes = [
    ['state', 'GET', async () => ({ doc: publicDoc(await store.read()), storageDir: tildify(storageDir) })],
    ['image', 'GET', image],
    ['image', 'POST', async (request) => {
      const declared = Number(request.headers.get('content-length') ?? '')
      if (Number.isSafeInteger(declared) && declared > MAX_IMAGE_BYTES) {
        return json(413, { error: { code: 'too-large', message: `Images can be at most ${MAX_IMAGE_BYTES / 1024 / 1024} MB.` } })
      }
      let name = ''
      try { name = decodeURIComponent(request.headers.get('x-skin-name') ?? '') } catch { /* unnamed */ }
      const bytes = Buffer.from(await request.arrayBuffer())
      const { doc, result } = await store.addImage(bytes, name)
      return { doc: publicDoc(doc), image: result }
    }],
    ['remove-image', 'POST', async (request) => {
      const body = await readJson(request)
      const { doc } = await store.removeImage(body.id)
      return { doc: publicDoc(doc) }
    }],
    ['settings', 'POST', async (request) => {
      const body = await readJson(request)
      const { doc } = await store.updateSettings(body.settings)
      return { doc: publicDoc(doc) }
    }],
  ]

  const byPath = new Map()
  for (const [name, method, handler] of routes) {
    if (!byPath.has(name)) byPath.set(name, new Map())
    byPath.get(name).set(method, handler)
  }
  for (const [name, handlers] of byPath) {
    ctx.effect(() => ctx.connection.fetch.register({
      path: `${BASE}/${name}`,
      methods: [...handlers.keys()],
      requestBody: 'buffered',
      fetch: async (request) => {
        const handler = handlers.get(request.method)
        if (handler === undefined) return json(405, { error: { code: 'method', message: 'Method not allowed.' } })
        try {
          const result = await handler(request)
          return result instanceof Response ? result : json(200, result)
        } catch (error) {
          if (!(error instanceof SkinError)) ctx.logger?.warn?.(`window-skin: ${request.method} ${name} failed`, error)
          return json(errorStatus(error), {
            error: { code: error?.code ?? 'failed', message: error instanceof Error ? error.message : String(error) },
          })
        }
      },
    }), `window-skin: ${name} route`)
  }
}
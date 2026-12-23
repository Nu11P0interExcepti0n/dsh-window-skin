/**
 * Window skin data on this computer: skin.json plus images/<id>.
 * Image ids are content hashes, so uploading the same picture twice stores one file.
 */
import { createHash, randomBytes } from 'node:crypto'
import { mkdir, readFile, readdir, rename, rm, writeFile } from 'node:fs/promises'
import { join } from 'node:path'

export const MAX_IMAGE_BYTES = 12 * 1024 * 1024
export const MAX_IMAGES = 30
export const DEFAULT_SETTINGS = Object.freeze({
  enabled: true,
  intervalMin: 1,
  opacity: 0.45,
  fit: 'cover',
  order: 'sequential',
  autoRotate: true,
})

const ID_PATTERN = /^[a-f0-9]{24}\.(png|jpg|gif|webp)$/u
const TYPES = { png: 'image/png', jpg: 'image/jpeg', gif: 'image/gif', webp: 'image/webp' }
const FITS = new Set(['cover', 'contain', 'fill'])
const MAX_NAME_CHARS = 120

export class SkinError extends Error {
  constructor(code, message) {
    super(message)
    this.code = code
  }
}

export const isImageId = id => typeof id === 'string' && ID_PATTERN.test(id)
export const typeOfId = id => TYPES[id.slice(id.lastIndexOf('.') + 1)]

/** The format from the file's first bytes; the file name and declared type are not trusted. */
export function sniffImage(bytes) {
  const b = bytes
  if (b.length >= 8 && b[0] === 0x89 && b[1] === 0x50 && b[2] === 0x4e && b[3] === 0x47
    && b[4] === 0x0d && b[5] === 0x0a && b[6] === 0x1a && b[7] === 0x0a) return 'png'
  if (b.length >= 3 && b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff) return 'jpg'
  if (b.length >= 6) {
    const head = b.subarray(0, 6).toString('latin1')
    if (head === 'GIF87a' || head === 'GIF89a') return 'gif'
  }
  if (b.length >= 12 && b.subarray(0, 4).toString('latin1') === 'RIFF'
    && b.subarray(8, 12).toString('latin1') === 'WEBP') return 'webp'
  return undefined
}

function cleanName(name) {
  if (typeof name !== 'string') return ''
  // eslint-disable-next-line no-control-regex
  return name.replace(/[\u0000-\u001f\u007f]/gu, '').trim().slice(0, MAX_NAME_CHARS)
}

function normalizeSettings(raw) {
  const source = raw !== null && typeof raw === 'object' ? raw : {}
  const settings = { ...DEFAULT_SETTINGS }
  if (typeof source.enabled === 'boolean') settings.enabled = source.enabled
  if (Number.isSafeInteger(source.intervalMin)) {
    settings.intervalMin = Math.min(1440, Math.max(1, source.intervalMin))
  } else if (Number.isSafeInteger(source.intervalSec)) {
    // Migrate the old seconds setting to whole minutes, rounding up so an old
    // 30-second interval never turns into an unintended fast rotation.
    settings.intervalMin = Math.min(1440, Math.max(1, Math.ceil(source.intervalSec / 60)))
  }
  if (typeof source.opacity === 'number' && Number.isFinite(source.opacity)) {
    settings.opacity = Math.min(1, Math.max(0, source.opacity))
  }
  if (FITS.has(source.fit)) settings.fit = source.fit
  if (source.order === 'sequential' || source.order === 'shuffle') settings.order = source.order
  if (typeof source.autoRotate === 'boolean') settings.autoRotate = source.autoRotate
  return settings
}

/** A document of the current shape from whatever was read; unknown fields are dropped. */
export function normalize(raw) {
  const source = raw !== null && typeof raw === 'object' ? raw : {}
  const images = []
  const seen = new Set()
  for (const image of Array.isArray(source.images) ? source.images : []) {
    if (!isImageId(image?.id) || seen.has(image.id)) continue
    seen.add(image.id)
    images.push({
      id: image.id,
      name: cleanName(image.name),
      bytes: Number.isSafeInteger(image.bytes) && image.bytes >= 0 ? image.bytes : 0,
    })
    if (images.length >= MAX_IMAGES) break
  }
  const revision = Number.isSafeInteger(source.revision) && source.revision >= 0 ? source.revision : 0
  return { version: 1, revision, settings: normalizeSettings(source.settings), images }
}

export class SkinStore {
  /** @param {string} dir - directory that holds skin.json and images/ */
  constructor(dir, { onChange } = {}) {
    this.dir = dir
    this.imagesDir = join(dir, 'images')
    this.file = join(dir, 'skin.json')
    this.onChange = onChange
    this.queue = Promise.resolve()
    this.cached = undefined
    this.loading = undefined
  }

  async read() {
    if (this.cached !== undefined) return this.cached
    if (this.loading !== undefined) return this.loading
    const load = (async () => {
      let text
      try {
        text = await readFile(this.file, 'utf8')
      } catch (error) {
        if (error?.code !== 'ENOENT') throw error
        return normalize({})
      }
      try {
        return normalize(JSON.parse(text))
      } catch {
        // Keep the unreadable file beside the fresh one instead of overwriting it.
        await rename(this.file, `${this.file}.unreadable-${Date.now()}`).catch(() => {})
        return normalize({})
      }
    })()
    this.loading = load
    try {
      const doc = await load
      // A mutation may have completed while this read was in flight. Never
      // overwrite its newer cached document with this older snapshot.
      this.cached ??= doc
      return this.cached
    } finally {
      if (this.loading === load) this.loading = undefined
    }
  }

  /** Run one whole operation at a time so the image files and the document cannot interleave. */
  enqueue(operation) {
    const run = this.queue.then(operation)
    this.queue = run.catch(() => {})
    return run
  }

  async applyChange(change) {
    const current = await this.read()
    const draft = structuredClone(current)
    const result = await change(draft)
    const next = normalize({ ...draft, revision: current.revision + 1 })
    await this.write(next)
    this.cached = next
    this.onChange?.(next)
    return { doc: next, result }
  }

  update(change) {
    return this.enqueue(() => this.applyChange(change))
  }

  async write(doc) {
    await mkdir(this.dir, { recursive: true })
    const temporary = `${this.file}.${randomBytes(4).toString('hex')}.tmp`
    await writeFile(temporary, `${JSON.stringify(doc, null, 2)}\n`, { mode: 0o600 })
    try {
      await rename(temporary, this.file)
    } catch (error) {
      await rm(temporary, { force: true }).catch(() => {})
      throw error
    }
  }

  async addImage(bytes, name) {
    if (!Buffer.isBuffer(bytes) || bytes.length === 0) throw new SkinError('empty', 'The file is empty.')
    if (bytes.length > MAX_IMAGE_BYTES) {
      throw new SkinError('too-large', `Images can be at most ${MAX_IMAGE_BYTES / 1024 / 1024} MB.`)
    }
    const ext = sniffImage(bytes)
    if (ext === undefined) throw new SkinError('bad-type', 'Only PNG, JPEG, GIF and WebP images are supported.')
    const id = `${createHash('sha256').update(bytes).digest('hex').slice(0, 24)}.${ext}`
    const path = join(this.imagesDir, id)
    return this.enqueue(async () => {
      try {
        return await this.applyChange(async (doc) => {
          const existing = doc.images.find(item => item.id === id)
          if (existing !== undefined) return { ...existing, duplicate: true }
          if (doc.images.length >= MAX_IMAGES) throw new SkinError('too-many', `The skin can hold at most ${MAX_IMAGES} images.`)
          await mkdir(this.imagesDir, { recursive: true })
          const temporary = `${path}.${randomBytes(4).toString('hex')}.tmp`
          try {
            await writeFile(temporary, bytes, { mode: 0o600 })
            await rename(temporary, path)
          } catch (error) {
            await rm(temporary, { force: true }).catch(() => {})
            throw error
          }
          const image = { id, name: cleanName(name), bytes: bytes.length }
          doc.images.push(image)
          return image
        })
      } catch (error) {
        const doc = await this.read()
        if (!doc.images.some(image => image.id === id)) await rm(path, { force: true }).catch(() => {})
        throw error
      }
    })
  }

  async removeImage(id) {
    if (!isImageId(id)) throw new SkinError('bad-id', 'Unknown image.')
    return this.enqueue(async () => {
      const outcome = await this.applyChange((doc) => {
        const index = doc.images.findIndex(image => image.id === id)
        if (index < 0) throw new SkinError('not-found', 'That image is not in the skin.')
        doc.images.splice(index, 1)
        return { removed: id }
      })
      if (!outcome.doc.images.some(item => item.id === id)) {
        await rm(join(this.imagesDir, id), { force: true }).catch(() => {})
      }
      return outcome
    })
  }

  async updateSettings(patch) {
    if (patch === null || typeof patch !== 'object') throw new SkinError('bad-settings', 'settings must be an object')
    const allowed = ['enabled', 'intervalMin', 'opacity', 'fit', 'order', 'autoRotate']
    for (const key of Object.keys(patch)) {
      if (!allowed.includes(key)) throw new SkinError('bad-settings', `Unknown setting ${key}.`)
    }
    return this.update((doc) => {
      doc.settings = normalizeSettings({ ...doc.settings, ...patch })
      return { settings: doc.settings }
    })
  }

  async image(id) {
    if (!isImageId(id)) return undefined
    try {
      return { bytes: await readFile(join(this.imagesDir, id)), type: typeOfId(id) }
    } catch (error) {
      if (error?.code === 'ENOENT') return undefined
      throw error
    }
  }

  /** Remove files no document references, such as interrupted uploads. */
  async reconcileImages() {
    // Serialize with addImage: a newly written file is not referenced by the
    // document until the same queued operation commits it.
    await this.enqueue(async () => {
      const doc = await this.read()
      const referenced = new Set(doc.images.map(image => image.id))
      let names
      try {
        names = await readdir(this.imagesDir)
      } catch (error) {
        if (error?.code === 'ENOENT') return
        throw error
      }
      await Promise.all(names.map(async name => {
        if (referenced.has(name)) return
        await rm(join(this.imagesDir, name), { force: true }).catch(() => {})
      }))
    })
  }
}

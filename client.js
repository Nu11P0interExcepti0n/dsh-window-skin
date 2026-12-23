window.__ModuleLoader__.load({
  id: '@local/dsh-window-skin',
  factory(require) {
    const React = require('react')
    const h = React.createElement
    const NS = 'window-skin'
    const API = '/api/window-skin'
    const MAX_IMAGES = 30
    const FADE_MS = 800

    const DICTS = {
      zh: {
        'meta.title': '窗口皮肤',
        'nav': '窗口皮肤',
        'settings.title': '窗口皮肤',
        'settings.subtitle': '给整个窗口铺一张背景，可放多张图自动轮播。',
        'settings.enable': '启用皮肤',
        'settings.enableDesc': '关闭后窗口恢复原样，图片和设置会保留。',
        'settings.opacity': '皮肤透明度',
        'settings.opacityDesc': '数值越高皮肤越清晰，越低越淡。建议 20%–50%，文字更清楚。',
        'settings.fit': '图片填充',
        'settings.fitDesc': '覆盖会裁掉多余部分；完整显示会留出空白；拉伸会变形。',
        'fit.cover': '覆盖',
        'fit.contain': '完整显示',
        'fit.fill': '拉伸',
        'settings.rotate': '自动切换',
        'settings.rotateDesc': '有多张图片时，按下面的间隔轮播。',
        'settings.interval': '切换间隔（分钟）',
        'settings.minutes': '{n} 分钟',
        'settings.minuteOne': '{n} 分钟',
        'settings.order': '切换顺序',
        'order.sequential': '顺序',
        'order.shuffle': '随机',
        'settings.images': '皮肤图片',
        'settings.imagesHint': '点一张图可立即显示。支持 PNG、JPEG、GIF、WebP，单张不超过 12 MB，最多 30 张，也可以拖到这里。',
        'settings.add': '添加图片',
        'settings.remove': '删除图片 {name}',
        'settings.unnamed': '图片',
        'settings.current': '当前显示',
        'settings.empty': '还没有图片。添加几张后，皮肤就会显示出来。',
        'settings.storage': '图片和设置保存在本机 {dir}，所有窗口共用。',
        'settings.saving': '保存中…',
        'settings.saved': '已保存',
        'settings.saveFailed': '保存失败：{message}',
        'settings.retrySave': '重试保存',
        'settings.loadFailed': '读取皮肤设置失败：{message}',
        'settings.retry': '重试',
        'settings.loading': '正在读取皮肤设置…',
        'settings.rotateOn': '自动切换图片',
        'settings.removeFailed': '删除失败：{message}',
        'settings.uploading': '上传中…',
        'settings.duplicate': '{name} 已经在列表里了',
        'settings.delete': '删除',
        'settings.cancel': '取消',
        'settings.confirmDelete': '确定删除这张图片吗？',
        'settings.imageCount': '已添加 {n}/{max} 张',
        'settings.uploadProgress': '正在上传 {n} 张…',
        'settings.deleting': '删除中…',
        'error.empty': '文件是空的',
        'error.too-large': '图片不能超过 12 MB',
        'error.bad-type': '只支持 PNG、JPEG、GIF、WebP 图片',
        'error.too-many': '最多只能放 30 张图片',
        'error.offline': '连不上皮肤服务',
        'error.timeout': '上传超时，请稍后重试',
        'error.failed': '操作失败：{message}',
        'error.not-found': '找不到这张图片',
      },
      en: {
        'meta.title': 'Window skin',
        'nav': 'Window skin',
        'settings.title': 'Window skin',
        'settings.subtitle': 'A background for the whole window, with automatic rotation across several pictures.',
        'settings.enable': 'Enable skin',
        'settings.enableDesc': 'Turn it off to restore the normal window. Pictures and settings stay.',
        'settings.opacity': 'Skin opacity',
        'settings.opacityDesc': 'Higher values show the picture more clearly; lower values fade it. 20%–50% keeps text readable.',
        'settings.fit': 'Image fit',
        'settings.fitDesc': 'Cover crops the edges; Contain shows the whole picture with empty bands; Stretch fills and distorts.',
        'fit.cover': 'Cover',
        'fit.contain': 'Contain',
        'fit.fill': 'Stretch',
        'settings.rotate': 'Automatic rotation',
        'settings.rotateDesc': 'With more than one picture, rotate at the interval below.',
        'settings.interval': 'Rotation interval (minutes)',
        'settings.minutes': '{n} minutes',
        'settings.minuteOne': '{n} minute',
        'settings.order': 'Order',
        'order.sequential': 'In order',
        'order.shuffle': 'Shuffle',
        'settings.images': 'Pictures',
        'settings.imagesHint': 'Click a picture to show it now. PNG, JPEG, GIF and WebP, up to 12 MB each and 30 pictures. You can also drop files here.',
        'settings.add': 'Add pictures',
        'settings.remove': 'Remove {name}',
        'settings.unnamed': 'picture',
        'settings.current': 'Showing now',
        'settings.empty': 'No pictures yet. Add a few and the skin appears.',
        'settings.storage': 'Pictures and settings stay on this computer in {dir}, shared by every window.',
        'settings.saving': 'Saving…',
        'settings.saved': 'Saved',
        'settings.saveFailed': 'Could not save: {message}',
        'settings.retrySave': 'Retry save',
        'settings.loadFailed': 'Could not read the skin settings: {message}',
        'settings.retry': 'Retry',
        'settings.loading': 'Loading skin settings…',
        'settings.rotateOn': 'Rotate pictures automatically',
        'settings.removeFailed': 'Could not remove the picture: {message}',
        'settings.uploading': 'Uploading…',
        'settings.duplicate': '{name} is already in the list',
        'settings.delete': 'Delete',
        'settings.cancel': 'Cancel',
        'settings.confirmDelete': 'Delete this picture?',
        'settings.imageCount': '{n}/{max} pictures',
        'settings.uploadProgress': 'Uploading {n} pictures…',
        'settings.deleting': 'Deleting…',
        'error.empty': 'The file is empty',
        'error.too-large': 'Pictures can be at most 12 MB',
        'error.bad-type': 'Only PNG, JPEG, GIF and WebP pictures are supported',
        'error.too-many': 'The skin can hold at most 30 pictures',
        'error.offline': 'Cannot reach the skin service',
        'error.timeout': 'The upload timed out. Try again.',
        'error.failed': 'Something went wrong: {message}',
        'error.not-found': 'No such picture',
      },
    }

    const CSS = `
    .dws-layer{position:fixed;inset:0;z-index:0;pointer-events:none;overflow:hidden;contain:strict}
    .dws-layer .dws-image{position:absolute;inset:0;background-position:center;background-repeat:no-repeat;animation:dws-fade-in .8s ease both}
    @keyframes dws-fade-in{from{opacity:0}to{opacity:var(--dws-opacity)}}
    .dws-section{display:flex;flex-direction:column;gap:22px;width:100%;min-width:0;padding:8px 0;color:var(--dsw-alias-label-primary)}
    .dws-section *,.dws-section *::before,.dws-section *::after{box-sizing:border-box}
    .dws-title{margin:0;font-size:18px;line-height:28px;font-weight:500}
    .dws-subtitle{margin:-14px 0 0;font-size:13px;line-height:20px;color:var(--dsw-alias-label-secondary)}
    .dws-group{display:flex;flex-direction:column;gap:10px;min-width:0}
    .dws-group-title{margin:0;font-size:13px;line-height:22px;font-weight:550;color:var(--dsw-alias-label-primary)}
    .dws-card{min-width:0;padding:4px 16px;border:.5px solid var(--dsw-alias-settings-card-stroke,var(--dsw-alias-border-l2));border-radius:var(--dsw-radius-xl,16px);background:var(--dsw-alias-settings-card-fill,var(--dsw-alias-bg-layer-1))}
    .dws-row{display:flex;align-items:center;gap:16px;min-height:56px;padding:12px 0;border-bottom:.5px solid var(--dsw-alias-border-l1)}
    .dws-row:last-child{border-bottom:none}
    .dws-row-text{flex:1;min-width:0;display:flex;flex-direction:column;gap:3px}
    .dws-row-title{font-weight:500}
    .dws-desc{margin:0;font-size:12px;line-height:18px;color:var(--dsw-alias-label-secondary)}
    .dws-control{flex:none;display:flex;align-items:center;gap:10px}
    .dws-switch{position:relative;width:36px;height:20px;padding:0;border:none;border-radius:99px;background:var(--dsw-alias-border-l3,var(--dsw-alias-border-l2));cursor:pointer;transition:background .15s}
    .dws-switch::after{content:'';position:absolute;top:2px;left:2px;width:16px;height:16px;border-radius:50%;background:var(--dsw-alias-switch-thumb,#fff);box-shadow:0 1px 3px rgba(0,0,0,.28);transition:transform .15s}
    .dws-switch[aria-checked=true]{background:var(--dsw-alias-brand-primary)}
    .dws-switch[aria-checked=true]::after{transform:translateX(16px)}
    .dws-switch:focus-visible{outline:2px solid var(--dsw-alias-brand-primary);outline-offset:2px}
    .dws-segmented{display:inline-flex;padding:3px;border-radius:11px;background:var(--dsw-alias-bg-layer-2);border:.5px solid var(--dsw-alias-border-l1)}
    .dws-segmented button{min-width:62px;padding:5px 12px;border:none;border-radius:8px;background:transparent;color:var(--dsw-alias-label-secondary);font:inherit;font-size:12px;cursor:pointer}
    .dws-segmented button[aria-pressed=true]{background:var(--dsw-alias-bg-layer-1);color:var(--dsw-alias-label-primary);box-shadow:0 1px 3px rgba(0,0,0,.12)}
    .dws-range{display:flex;align-items:center;gap:12px}
    .dws-range input{width:170px;accent-color:var(--dsw-alias-brand-primary)}
    .dws-range output{min-width:46px;text-align:right;font-variant-numeric:tabular-nums;color:var(--dsw-alias-label-secondary)}
    .dws-stepper{display:flex;align-items:center;gap:8px}
    .dws-stepper button{width:30px;height:30px;padding:0;border:.5px solid var(--dsw-alias-border-l2);border-radius:9px;background:var(--dsw-alias-bg-layer-2);color:var(--dsw-alias-label-primary);font:inherit;font-size:16px;line-height:1;cursor:pointer}
    .dws-stepper button:hover:not(:disabled),.dws-stepper button:focus-visible{border-color:var(--dsw-alias-brand-primary);color:var(--dsw-alias-brand-primary);outline:none}
    .dws-stepper button:disabled{opacity:.4;cursor:default}
    .dws-number{width:70px;text-align:center;height:32px;padding:0 8px;border:.5px solid var(--dsw-alias-border-l2);border-radius:9px;background:var(--dsw-alias-bg-layer-2);color:var(--dsw-alias-label-primary);font:inherit;font-size:13px}
    .dws-number:disabled{opacity:.5}
    .dws-images-card{padding:16px;transition:border-color .15s,background .15s}
    .dws-images-card[data-drop]{border-color:var(--dsw-alias-brand-primary);background:var(--dsw-alias-bg-layer-2)}
    .dws-images-head{display:flex;align-items:center;gap:10px;margin-bottom:6px}
    .dws-images-title{font-weight:550}
    .dws-status{margin-left:auto;min-width:0;max-width:70%;overflow:hidden;text-overflow:ellipsis;font-size:12px;color:var(--dsw-alias-label-secondary);white-space:nowrap}
    .dws-status[data-error]{color:var(--dsw-alias-state-error-primary)}
    .dws-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(104px,1fr));gap:12px;margin:12px 0 0;padding:0;list-style:none}
    .dws-grid[data-drop]{outline:2px dashed var(--dsw-alias-brand-primary);outline-offset:6px;border-radius:12px}
    .dws-tile{position:relative;aspect-ratio:4/3;border:.5px solid var(--dsw-alias-border-l2);border-radius:12px;overflow:hidden;background:var(--dsw-alias-bg-layer-2);box-shadow:0 1px 2px rgba(0,0,0,.04)}
    .dws-tile img{width:100%;height:100%;object-fit:cover;display:block;pointer-events:none}
    .dws-tile[data-selected]{outline:2px solid var(--dsw-alias-brand-primary);outline-offset:2px}
    .dws-tile-select{position:absolute;inset:0;width:100%;height:100%;padding:0;border:0;background:transparent;cursor:pointer;text-align:left}
    .dws-tile-select:focus-visible{outline:2px solid var(--dsw-alias-brand-primary);outline-offset:-3px}
    .dws-tile-badge{position:absolute;left:6px;bottom:6px;padding:2px 7px;border-radius:7px;background:rgba(0,0,0,.62);color:#fff;font-size:10px;line-height:16px;pointer-events:none}
    .dws-tile-remove{position:absolute;top:5px;right:5px;display:flex;align-items:center;justify-content:center;width:26px;height:26px;padding:0;border:none;border-radius:50%;background:rgba(0,0,0,.62);color:#fff;cursor:pointer;opacity:.9;transition:opacity .12s,transform .12s}
    .dws-tile-remove:hover,.dws-tile-remove:focus-visible{opacity:1;transform:scale(1.06)}
    .dws-tile-remove:focus-visible{outline:2px solid #fff;outline-offset:1px}
    .dws-confirm{display:flex;align-items:center;gap:12px;margin-top:12px;padding:12px 14px;border:.5px solid var(--dsw-alias-border-l2);border-radius:12px;background:var(--dsw-alias-bg-layer-2)}
    .dws-confirm-text{flex:1;min-width:0;font-size:13px}
    .dws-confirm-actions{display:flex;gap:8px;flex:none}
    .dws-confirm button{min-height:30px;padding:4px 12px;border:.5px solid var(--dsw-alias-border-l2);border-radius:9px;background:var(--dsw-alias-bg-layer-1);color:var(--dsw-alias-label-primary);font:inherit;font-size:12px;cursor:pointer}
    .dws-confirm button:first-child{background:var(--dsw-alias-state-error-primary);border-color:transparent;color:#fff}
    .dws-link{min-height:28px;padding:2px 8px;border:none;background:transparent;color:var(--dsw-alias-brand-primary);font:inherit;font-size:12px;cursor:pointer;text-decoration:underline}
    .dws-retry{aspect-ratio:auto;min-height:34px;margin-top:12px;padding:6px 14px;border-style:solid}
    .dws-add-item{display:flex;min-width:0}
    .dws-add-item .dws-add{width:100%}
    .dws-add{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:5px;aspect-ratio:4/3;border:1px dashed var(--dsw-alias-border-l2);border-radius:12px;background:transparent;color:var(--dsw-alias-label-secondary);font:inherit;font-size:12px;cursor:pointer}
    .dws-add:hover{border-color:var(--dsw-alias-brand-primary);color:var(--dsw-alias-brand-primary);background:var(--dsw-alias-bg-layer-2)}
    .dws-add:focus-visible{border-color:var(--dsw-alias-brand-primary);color:var(--dsw-alias-brand-primary);background:var(--dsw-alias-bg-layer-2);outline:2px solid var(--dsw-alias-brand-primary);outline-offset:2px}
    .dws-add[data-drop]{border-color:var(--dsw-alias-brand-primary);background:var(--dsw-alias-bg-layer-2)}
    .dws-empty{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;padding:24px;border:1px dashed var(--dsw-alias-border-l2);border-radius:12px;text-align:center;color:var(--dsw-alias-label-secondary);font-size:12px;background:var(--dsw-alias-bg-layer-2);margin-top:12px}
    .dws-empty-add{aspect-ratio:auto;min-height:34px;padding:6px 14px;border-style:solid}
    .dws-note{margin:4px 0 0;font-size:12px;color:var(--dsw-alias-label-secondary)}
    .dws-error{margin:8px 0 0;color:var(--dsw-alias-state-error-primary);font-size:12px}
    @media (max-width:600px){.dws-row{align-items:flex-start;flex-direction:column;gap:8px}.dws-control{width:100%}.dws-range input{flex:1;width:auto}.dws-confirm{align-items:flex-start;flex-direction:column}.dws-confirm-actions{width:100%}.dws-confirm button{flex:1}}
    @media (prefers-reduced-motion:reduce){.dws-layer .dws-image{animation:none;opacity:var(--dws-opacity)}}
    `
    const HOST_CSS = '#root{position:relative;z-index:1}body{background:transparent}'
    const THEME_TOKENS = {
      '--dsw-alias-bg-base': { light: 'rgba(255,255,255,0.20)', dark: 'rgba(21,21,23,0.25)' },
      '--dsw-alias-bg-layer-1': { light: 'rgba(255,255,255,0.78)', dark: 'rgba(35,35,36,0.76)' },
      '--dsw-alias-bg-layer-2': { light: 'rgba(255,255,255,0.70)', dark: 'rgba(44,44,46,0.70)' },
      '--dsw-alias-bg-layer-3': { light: 'rgba(255,255,255,0.70)', dark: 'rgba(44,44,46,0.70)' },
      '--dsw-specific-sidebar-fill': { light: 'rgba(249,250,251,0.35)', dark: 'rgba(27,27,28,0.40)' },
      '--dsw-specific-sidebar-tint': { light: 'rgba(249,250,251,0.35)', dark: 'rgba(27,27,28,0.40)' },
      '--dsw-specific-sidebar-wash-top': { light: 'rgba(122,155,240,0.06)', dark: 'rgba(122,155,240,0.06)' },
      '--dsw-specific-sidebar-wash-top-clear': { light: 'rgba(122,155,240,0)', dark: 'rgba(122,155,240,0)' },
      '--dsw-specific-sidebar-wash-bottom': { light: 'rgba(122,155,240,0.04)', dark: 'rgba(122,155,240,0.04)' },
      '--dsw-specific-sidebar-wash-bottom-clear': { light: 'rgba(122,155,240,0)', dark: 'rgba(122,155,240,0)' },
    }

    const imageUrl = id => `${API}/image?id=${encodeURIComponent(id)}`

    function errorText(t, error, name = '') {
      const code = error?.code ?? 'failed'
      const key = `error.${code}`
      const text = t(key, { name: name || t('settings.unnamed'), message: error?.message ?? String(error) })
      return text === key ? (error?.message ?? String(error)) : text
    }

    function createSkinClient() {
      const listeners = new Set()
      let snapshot = { doc: null, storageDir: '', loaded: false, error: null, saving: 0, saveError: null, savedAt: 0, activeIndex: 0, activeId: null }
      let pendingSettings = null
      let saveTimer
      let savedTimer
      let saveInFlight = false
      let activeSave = null
      let saveFailed = false
      let disposed = false
      const channel = typeof BroadcastChannel === 'function' ? new BroadcastChannel('window-skin') : null
      if (channel !== null) {
        channel.onmessage = event => {
          if (event?.data?.type === 'doc') setDoc(event.data.doc)
        }
      }

      const publish = patch => {
        snapshot = { ...snapshot, ...patch }
        for (const listener of [...listeners]) listener()
      }
      const setDoc = (doc, { force = false } = {}) => {
        if (doc === null || typeof doc !== 'object' || !Array.isArray(doc.images)) return
        const current = snapshot.doc
        if (!force) {
          if (current !== null && doc.revision < current.revision) return
          if (current !== null && doc.revision === current.revision && snapshot.error === null) return
        }
        const next = pendingSettings === null || current === null
          ? doc
          : { ...doc, settings: { ...doc.settings, ...pendingSettings } }
        const ids = next.images.map(image => image.id)
        const activeId = snapshot.activeId
        const index = activeId === null ? -1 : ids.indexOf(activeId)
        publish({
          doc: next,
          error: null,
          activeIndex: index >= 0 ? index : Math.min(snapshot.activeIndex, Math.max(0, ids.length - 1)),
          activeId: index >= 0 ? activeId : (ids[Math.min(snapshot.activeIndex, Math.max(0, ids.length - 1))] ?? null),
        })
      }
       async function request(path, { method = 'GET', body, headers, timeoutMs = 10_000, keepalive = false } = {}) {
        let response
        try {
          response = await fetch(`${API}/${path}`, {
             method, body, headers, cache: 'no-store', keepalive, signal: AbortSignal.timeout(timeoutMs),
           })
        } catch (error) {
          const failure = new Error(error instanceof Error ? error.message : String(error))
          failure.code = error?.name === 'TimeoutError' || error?.name === 'AbortError' ? 'timeout' : 'offline'
          throw failure
        }
        let data = null
        try { data = await response.json() } catch { /* empty */ }
        if (!response.ok) {
          const failure = new Error(data?.error?.message ?? `HTTP ${response.status}`)
          failure.code = data?.error?.code ?? 'failed'
          throw failure
        }
        return data
      }
      const postJson = body => ({ method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(body) })

      async function load() {
        try {
          const data = await request('state')
          setDoc(data?.doc ?? null)
          publish({ loaded: true, storageDir: typeof data?.storageDir === 'string' ? data.storageDir : '' })
        } catch (error) {
          if (!disposed) publish({ error, loaded: true })
        }
      }

      const postDoc = doc => {
        try { channel?.postMessage({ type: 'doc', doc }) } catch { /* channel already closed */ }
      }

      async function flushSettings() {
        clearTimeout(saveTimer)
        if (saveInFlight) return
        const patch = pendingSettings
        if (patch === null) return
        saveInFlight = true
        publish({ saving: snapshot.saving + 1, saveError: null })
        const run = (async () => {
          try {
            const data = await request('settings', { ...postJson({ settings: patch }), keepalive: true })
            if (pendingSettings === patch) pendingSettings = null
            saveFailed = false
            setDoc(data?.doc ?? null)
            postDoc(data?.doc ?? null)
            if (!disposed) publish({ saving: Math.max(0, snapshot.saving - 1), savedAt: Date.now() })
            clearTimeout(savedTimer)
            savedTimer = setTimeout(() => { if (!disposed) publish({ savedAt: 0 }) }, 2000)
          } catch (error) {
            saveFailed = true
            if (!disposed) publish({ saving: Math.max(0, snapshot.saving - 1), saveError: error })
          }
        })()
        activeSave = run
        try {
          await run
        } finally {
          saveInFlight = false
          if (activeSave === run) activeSave = null
          // A failed save waits for an explicit retry or the next user edit;
          // retrying here would spin forever while the Host is unavailable.
          if (pendingSettings !== null && !saveFailed) void flushSettings()
        }
      }

      return {
        getSnapshot: () => snapshot,
        subscribe(listener) {
          listeners.add(listener)
          return () => listeners.delete(listener)
        },
        start() { void load() },
        dispose() {
          disposed = true
          clearTimeout(saveTimer)
          clearTimeout(savedTimer)
          const finalSave = (async () => {
            // Wait for an in-flight response before deciding whether a newer
            // patch still needs to be sent.
            if (activeSave !== null) await activeSave
            if (pendingSettings !== null) await flushSettings()
          })().catch(() => {})
          listeners.clear()
          void finalSave.finally(() => { channel?.close() })
        },
        reload: load,
        retrySave: () => {
          saveFailed = false
          void flushSettings()
        },
        setActive(id) {
          const index = snapshot.doc?.images.findIndex(image => image.id === id) ?? -1
          if (index >= 0) publish({ activeIndex: index, activeId: id })
        },
        setActiveIndex(index) {
          const count = snapshot.doc?.images.length ?? 0
          if (count === 0) return
          const next = Math.min(count - 1, Math.max(0, index))
          publish({ activeIndex: next, activeId: snapshot.doc.images[next]?.id ?? null })
        },
        updateSettings(patch) {
          const doc = snapshot.doc
          if (doc !== null) publish({ doc: { ...doc, settings: { ...doc.settings, ...patch } } })
          pendingSettings = { ...(pendingSettings ?? {}), ...patch }
          saveFailed = false
          clearTimeout(saveTimer)
          saveTimer = setTimeout(() => { void flushSettings() }, 300)
        },
        async addImages(files) {
          const errors = []
          const duplicates = []
          for (const file of files) {
            try {
              if (file.size > 12 * 1024 * 1024) {
                const error = new Error('too large')
                error.code = 'too-large'
                throw error
              }
              const data = await request('image', {
                method: 'POST',
                body: file,
                headers: {
                  'content-type': 'application/octet-stream',
                  'x-skin-name': encodeURIComponent(file.name ?? ''),
                },
                timeoutMs: 60_000,
              })
              if (data?.image?.duplicate === true) duplicates.push(file.name)
              setDoc(data?.doc ?? null)
              postDoc(data?.doc ?? null)
            } catch (error) {
              errors.push({ error, name: file.name })
              if (error?.code === 'too-many' || error?.code === 'offline' || error?.code === 'timeout') break
            }
          }
          return { errors, duplicates }
        },
        async removeImage(id) {
          const data = await request('remove-image', postJson({ id }))
          setDoc(data?.doc ?? null)
           postDoc(data?.doc ?? null)
        },
      }
    }

    let client = null
    let T = null
    const useSkin = () => React.useSyncExternalStore(
      listener => client.subscribe(listener),
      () => client.getSnapshot(),
      () => client.getSnapshot(),
    )

    function SkinLayers({ settings, activeIndex, onIndex }) {
      const images = settings.images
      const count = images.length
      const safeIndex = count === 0 ? 0 : Math.min(activeIndex, count - 1)
      const currentId = count === 0 ? null : images[safeIndex].id
      const [display, setDisplay] = React.useState(() => ({ current: currentId, previous: null }))
      const [reduceMotion, setReduceMotion] = React.useState(() => (
        typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches
      ))
      React.useEffect(() => {
        if (typeof matchMedia !== 'function') return undefined
        const query = matchMedia('(prefers-reduced-motion: reduce)')
        const update = () => setReduceMotion(query.matches)
        update()
        query.addEventListener('change', update)
        return () => query.removeEventListener('change', update)
      }, [])
      const rotate = settings.settings.enabled && settings.settings.autoRotate !== false && !reduceMotion && count > 1
      const interval = settings.settings.intervalMin
      const shuffle = settings.settings.order === 'shuffle'
      const onIndexRef = React.useRef(onIndex)
      onIndexRef.current = onIndex

      React.useEffect(() => {
        if (!rotate) return undefined
        const timer = setInterval(() => {
          const previous = safeIndex
          const next = !shuffle ? (previous + 1) % count
            : (() => {
              const pick = Math.floor(Math.random() * (count - 1))
              return pick >= previous ? pick + 1 : pick
            })()
          onIndexRef.current(next)
        }, Math.max(1, interval) * 60_000)
        return () => clearInterval(timer)
      }, [rotate, interval, shuffle, count, safeIndex])

      React.useEffect(() => {
        if (currentId === null) {
          setDisplay({ current: null, previous: null })
          return undefined
        }
        setDisplay(current => current.current === currentId ? current : { current: currentId, previous: current.current })
        const timer = setTimeout(() => setDisplay(current => ({ ...current, previous: null })), FADE_MS)
        return () => clearTimeout(timer)
      }, [currentId])

      if (!settings.settings.enabled || currentId === null) return null
      const size = settings.settings.fit === 'fill' ? '100% 100%' : settings.settings.fit
      const opacity = Math.min(1, Math.max(0, settings.settings.opacity))
      const styleFor = id => ({
        '--dws-opacity': opacity,
        backgroundImage: `url("${imageUrl(id)}")`,
        backgroundSize: size,
      })
      return h('div', { className: 'dws-layer', 'aria-hidden': true, style: { pointerEvents: 'none' } },
        display.previous !== null && h('div', {
          key: `previous-${display.previous}`,
          className: 'dws-image',
          style: { ...styleFor(display.previous), animation: 'none', opacity },
        }),
        h('div', {
          key: `current-${display.current ?? currentId}`,
          className: 'dws-image',
          style: { ...styleFor(display.current ?? currentId), animation: reduceMotion ? 'none' : undefined },
        }))
    }

    const CLOSE_ICON = h('svg', { width: 16, height: 16, viewBox: '0 0 16 16', 'aria-hidden': true },
      h('path', { d: 'M4 4l8 8M12 4l-8 8', fill: 'none', stroke: 'currentColor', strokeWidth: 1.5, strokeLinecap: 'round' }))
    const PLUS_ICON = h('svg', { width: 18, height: 18, viewBox: '0 0 20 20', 'aria-hidden': true },
      h('path', { d: 'M10 4v12M4 10h12', fill: 'none', stroke: 'currentColor', strokeWidth: 1.6, strokeLinecap: 'round' }))

    function Switch({ label, checked, onChange }) {
      return h('button', {
        type: 'button', className: 'dws-switch', role: 'switch', 'aria-checked': checked, 'aria-label': label,
        onClick: () => onChange(!checked),
      })
    }

    function Segmented({ label, value, options, onChange }) {
      return h('div', { className: 'dws-segmented', role: 'group', 'aria-label': label },
        options.map(([optionValue, text]) => h('button', {
          key: String(optionValue), type: 'button', 'aria-pressed': value === optionValue,
          onClick: () => onChange(optionValue),
        }, text)))
    }

    /** The Window skin page inside DSH Settings. */
    function SettingsSection() {
      const t = T ?? (key => key)
      const snapshot = useSkin()
      const [uploadErrors, setUploadErrors] = React.useState([])
      const [removeError, setRemoveError] = React.useState(null)
      const [notice, setNotice] = React.useState('')
      const [uploading, setUploading] = React.useState(0)
      const [dropping, setDropping] = React.useState(false)
      const [removing, setRemoving] = React.useState(null)
      const [confirming, setConfirming] = React.useState(null)
      const input = React.useRef(null)
      const confirmTrigger = React.useRef(null)

      React.useEffect(() => { void client.reload() }, [])
      const removeImage = async id => {
        const name = images.find(image => image.id === id)?.name ?? ''
        try {
          await client.removeImage(id)
          setRemoveError(null)
        } catch (error) {
          setRemoveError({ error, name })
          // The host may already have removed it (another window or a prior
          // failed request). Reconcile so the stale thumbnail disappears.
          await client.reload()
        }
      }
      React.useEffect(() => {
        if (confirming === null) return undefined
        const onKeyDown = event => {
          if (event.key === 'Escape') {
            event.preventDefault()
            setConfirming(null)
            confirmTrigger.current?.focus()
          }
        }
        window.addEventListener('keydown', onKeyDown)
        return () => window.removeEventListener('keydown', onKeyDown)
      }, [confirming])

      const upload = async files => {
        const list = [...files].filter(file => file && file.size !== undefined)
        if (list.length === 0) return
        setUploadErrors([])
        setNotice('')
        setUploading(count => count + list.length)
        try {
          const { errors, duplicates } = await client.addImages(list)
          setUploadErrors(errors)
          if (duplicates.length > 0) {
            setNotice(duplicates.map(name => t('settings.duplicate', { name: name || t('settings.unnamed') })).join(' · '))
          }
        } catch (error) {
          setUploadErrors([{ error, name: '' }])
        } finally {
          setUploading(count => Math.max(0, count - list.length))
        }
      }
      const dropProps = {
        onDragOver: event => {
          if (![...(event.dataTransfer?.types ?? [])].includes('Files')) return
          event.preventDefault()
          event.dataTransfer.dropEffect = uploading > 0 ? 'none' : 'copy'
          setDropping(uploading === 0)
        },
        onDragLeave: event => { if (!event.currentTarget.contains(event.relatedTarget)) setDropping(false) },
        onDrop: event => {
          if (![...(event.dataTransfer?.types ?? [])].includes('Files')) return
          event.preventDefault()
          event.stopPropagation()
          setDropping(false)
          if (uploading === 0) void upload(event.dataTransfer.files)
        },
      }

      const doc = snapshot.doc
      const settings = doc?.settings
      const images = doc?.images ?? []
      const row = (title, desc, control) => h('div', { className: 'dws-row' },
        h('div', { className: 'dws-row-text' },
          h('span', { className: 'dws-row-title' }, title),
          desc && h('p', { className: 'dws-desc' }, desc)),
        h('div', { className: 'dws-control' }, control))
      const status = uploading > 0 ? { text: t('settings.uploadProgress', { n: uploading }), error: false }
        : snapshot.saving > 0 ? { text: t('settings.saving'), error: false }
          : snapshot.saveError !== null ? { text: t('settings.saveFailed', { message: errorText(t, snapshot.saveError) }), error: true }
            : removing !== null ? { text: t('settings.deleting'), error: false }
              : snapshot.savedAt > 0 ? { text: t('settings.saved'), error: false }
                : { text: t('settings.imageCount', { n: images.length, max: MAX_IMAGES }), error: false }
      const statusText = status.text

      let content
      if (!snapshot.loaded) {
        content = h('p', { className: 'dws-desc', role: 'status' }, t('settings.loading'))
      } else if (doc === null) {
        content = h('div', null,
          h('p', { className: 'dws-desc', role: 'alert' }, t('settings.loadFailed', { message: errorText(t, snapshot.error) })),
          h('button', { type: 'button', className: 'dws-add dws-retry', onClick: () => { void client.reload() } }, t('settings.retry')))
      } else {
        content = h(React.Fragment, null,
          h('section', { className: 'dws-group', 'aria-label': t('settings.title') },
            h('div', { className: 'dws-card' },
              row(t('settings.enable'), t('settings.enableDesc'),
                h(Switch, { label: t('settings.enable'), checked: settings.enabled, onChange: enabled => client.updateSettings({ enabled }) })),
              row(t('settings.opacity'), t('settings.opacityDesc'),
                h('div', { className: 'dws-range' },
                  h('input', {
                    type: 'range', min: 0, max: 100, step: 1, value: Math.round(settings.opacity * 100),
                    'aria-label': t('settings.opacity'),
                    onChange: event => client.updateSettings({ opacity: Number(event.target.value) / 100 }),
                  }),
                  h('output', null, `${Math.round(settings.opacity * 100)}%`))),
              row(t('settings.fit'), t('settings.fitDesc'),
                h(Segmented, {
                  label: t('settings.fit'), value: settings.fit, onChange: fit => client.updateSettings({ fit }),
                  options: [['cover', t('fit.cover')], ['contain', t('fit.contain')], ['fill', t('fit.fill')]],
                })),
              row(t('settings.rotate'), t('settings.rotateDesc'),
                h('div', { className: 'dws-control' },
                  h(Switch, {
                    label: t('settings.rotateOn'), checked: settings.autoRotate !== false,
                    onChange: autoRotate => client.updateSettings({ autoRotate }),
                  }),
                  h('div', { className: 'dws-stepper' },
                    h('button', {
                      type: 'button',
                      'aria-label': `${t('settings.interval')} −1`,
                      disabled: settings.autoRotate === false || settings.intervalMin <= 1,
                      onClick: () => client.updateSettings({ intervalMin: Math.max(1, settings.intervalMin - 1) }),
                    }, '−'),
                    h('input', {
                      className: 'dws-number', type: 'number', min: 1, max: 1440, step: 1,
                      value: settings.intervalMin, 'aria-label': t('settings.interval'),
                      disabled: settings.autoRotate === false,
                      onChange: event => {
                        const value = Math.min(1440, Math.max(1, Math.round(Number(event.target.value) || 1)))
                        client.updateSettings({ intervalMin: value })
                      },
                    }),
                    h('button', {
                      type: 'button',
                      'aria-label': `${t('settings.interval')} +1`,
                      disabled: settings.autoRotate === false || settings.intervalMin >= 1440,
                      onClick: () => client.updateSettings({ intervalMin: Math.min(1440, settings.intervalMin + 1) }),
                    }, '+'),
                    h('span', { className: 'dws-desc' }, t(settings.intervalMin === 1 ? 'settings.minuteOne' : 'settings.minutes', { n: settings.intervalMin }))))),
              row(t('settings.order'), null,
                h(Segmented, {
                  label: t('settings.order'), value: settings.order,
                  onChange: order => client.updateSettings({ order }),
                  options: [['sequential', t('order.sequential')], ['shuffle', t('order.shuffle')]],
                })))),
          h('section', { className: 'dws-group', 'aria-label': t('settings.images') },
            h('h3', { className: 'dws-group-title' }, t('settings.images')),
            h('div', { className: 'dws-card dws-images-card', 'data-drop': dropping ? '' : undefined, ...dropProps },
              h('div', { className: 'dws-images-head' },
                h('span', {
                  className: 'dws-status', 'data-error': status.error ? '' : undefined,
                  role: 'status', title: statusText,
                },
                  statusText),
                status.error && h('button', {
                  type: 'button', className: 'dws-link',
                  onClick: () => client.retrySave(),
                }, t('settings.retrySave'))),
              h('p', { className: 'dws-desc' }, t('settings.imagesHint')),
              images.length === 0
                ? h('div', { className: 'dws-empty' },
                  h('p', { className: 'dws-desc' }, t('settings.empty')),
                  h('button', {
                    type: 'button', className: 'dws-add dws-empty-add',
                    disabled: uploading > 0, onClick: () => input.current?.click(),
                  }, PLUS_ICON, t('settings.add')))
                : h('ul', { className: 'dws-grid' },
                  images.map((image, index) => h('li', {
                    key: image.id,
                    className: 'dws-tile',
                    'data-selected': index === snapshot.activeIndex ? '' : undefined,
                    title: image.name,
                  },
                    h('img', { src: imageUrl(image.id), alt: '', draggable: false, loading: 'lazy', decoding: 'async' }),
                    h('button', {
                      type: 'button', className: 'dws-tile-select',
                      'aria-label': image.name || t('settings.unnamed'),
                      'aria-pressed': index === snapshot.activeIndex,
                      onClick: () => client.setActive(image.id),
                    }),
                    settings.enabled && settings.opacity > 0 && index === snapshot.activeIndex
                      && h('span', { className: 'dws-tile-badge' }, t('settings.current')),
                    h('button', {
                      type: 'button', className: 'dws-tile-remove',
                      'aria-label': t('settings.remove', { name: image.name || t('settings.unnamed') }),
                      disabled: removing === image.id,
                      onClick: event => {
                        confirmTrigger.current = event.currentTarget
                        setConfirming(image.id)
                      },
                    }, CLOSE_ICON))),
                  images.length < MAX_IMAGES && h('li', { className: 'dws-add-item' },
                    h('button', {
                      type: 'button', className: 'dws-add',
                      disabled: uploading > 0, onClick: () => input.current?.click(),
                    }, PLUS_ICON, t('settings.add')))),
              confirming !== null && h('div', { className: 'dws-confirm', role: 'alertdialog', 'aria-label': t('settings.confirmDelete') },
                h('span', { className: 'dws-confirm-text' }, t('settings.confirmDelete')),
                h('div', { className: 'dws-confirm-actions' },
                  h('button', {
                    type: 'button',
                    onClick: () => {
                      const id = confirming
                      setConfirming(null)
                      setUploadErrors([])
                      setRemoving(id)
                      void removeImage(id)
                        .finally(() => {
                          setRemoving(null)
                          const trigger = confirmTrigger.current
                          const target = trigger?.isConnected ? trigger : input.current
                          target?.focus()
                        })
                    },
                  }, t('settings.delete')),
                  h('button', {
                    type: 'button',
                    autoFocus: true,
                    onClick: () => {
                      setConfirming(null)
                      confirmTrigger.current?.focus()
                    },
                  }, t('settings.cancel')))),
              h('input', {
                ref: input, type: 'file', hidden: true, multiple: true,
                accept: 'image/png,image/jpeg,image/gif,image/webp',
                onChange: event => {
                  const files = [...event.target.files]
                  event.target.value = ''
                  void upload(files)
                },
              }),
              notice && h('p', { className: 'dws-note', role: 'status' }, notice),
              removeError !== null && h('p', { className: 'dws-error', role: 'alert' },
                `${removeError.name ? `${removeError.name}: ` : ''}${t('settings.removeFailed', {
                  message: errorText(t, removeError.error),
                })}`),
              uploadErrors.length > 0 && h('div', { role: 'alert' }, uploadErrors.map((entry, index) =>
                h('p', { key: index, className: 'dws-error' }, `${entry.name ? `${entry.name}: ` : ''}${errorText(t, entry.error)}`))))),
          h('p', { className: 'dws-note' }, t('settings.storage', { dir: snapshot.storageDir || '~/.dsh/storages/window-skin' })))
      }

      return h('div', { className: 'dws-section' },
        h('style', null, CSS),
        h('h2', { className: 'dws-title' }, t('settings.title')),
        h('p', { className: 'dws-subtitle' }, t('settings.subtitle')),
        content)
    }

    /** Small image glyph for the Settings navigation row. */
    function SettingsIcon({ size = 20 }) {
      return h('svg', { width: size, height: size, viewBox: '0 0 20 20', 'aria-hidden': true },
        h('rect', { x: 2.5, y: 3, width: 15, height: 14, rx: 3, fill: 'none', stroke: 'currentColor', strokeWidth: 1.4 }),
        h('circle', { cx: 7, cy: 8, r: 1.5, fill: 'currentColor' }),
        h('path', { d: 'M3.5 15l4.2-4.2 2.8 2.8 2.3-2.3 3.7 3.7', fill: 'none', stroke: 'currentColor', strokeWidth: 1.4, strokeLinecap: 'round', strokeLinejoin: 'round' }))
    }

    /** Background renderer kept in shell.overlay; it never intercepts input. */
    function SkinRoot({ useDocumentPortal }) {
      const snapshot = useSkin()
      const Portal = useDocumentPortal()
      const doc = snapshot.doc
      const settings = doc?.settings
      const active = doc !== null && settings.enabled && settings.opacity > 0 && doc.images.length > 0
      return h(React.Fragment, null,
        h('style', null, CSS + (active ? HOST_CSS : '')),
        active && h(Portal, null,
          h('div', {
            // The full-window decoration must not become a direct portal child:
            // macOS marks every direct child no-drag, which would swallow every
            // window drag row. This wrapper has no box, so it has no region.
            style: { display: 'contents' },
          },
            h(SkinLayers, {
              settings: doc,
              activeIndex: snapshot.activeIndex,
              onIndex: index => client.setActiveIndex(index),
            }))))
    }

    return {
      inject: ['slots', 'locale', 'theme'],
      apply(ctx) {
        for (const [locale, dict] of Object.entries(DICTS)) {
          ctx.effect(() => ctx.locale.register(NS, locale, dict), `window-skin: ${locale} dictionary`)
        }
        T = ctx.locale.bind(NS)
        client = createSkinClient()
        ctx.effect(() => {
          let disposeTokens = null
          const sync = () => {
            const doc = client.getSnapshot().doc
            const active = doc !== null && doc.settings.enabled && doc.settings.opacity > 0 && doc.images.length > 0
            if (active && disposeTokens === null) {
              disposeTokens = ctx.theme.overrideTokens('@local/dsh-window-skin', THEME_TOKENS)
            } else if (!active && disposeTokens !== null) {
              disposeTokens()
              disposeTokens = null
            }
          }
          sync()
          const unsubscribe = client.subscribe(sync)
          return () => {
            unsubscribe()
            disposeTokens?.()
          }
        }, 'window-skin: theme')
        ctx.effect(() => {
          client.start()
          const onFocus = () => { void client.reload() }
          window.addEventListener('focus', onFocus)
          return () => {
            window.removeEventListener('focus', onFocus)
            client.dispose()
            T = null
          }
        }, 'window-skin: data')
        ctx.slots.inject('shell.overlay', () => ctx.slots.register({
          name: 'shell.overlay', id: 'window-skin', order: 1,
        }, SkinRoot))
        ctx.slots.inject('settings.section', () => ctx.slots.register({
          name: 'settings.section', id: 'window-skin', order: 30, label: () => T?.('nav') ?? 'Window skin',
        }, SettingsSection))
        ctx.slots.inject('settings.section.icon', () => ctx.slots.register({
          name: 'settings.section.icon', id: 'window-skin',
        }, SettingsIcon))
      },
    }
  },
})

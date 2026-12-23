// Holy Moo service worker: the whole app works with no connection (HANDOVER "Install as an app, offline").
// The page is fetched fresh when online, so updates arrive, and comes from the store when offline.
// After each start the page asks this worker to store the build it runs, file by file (keep below).
// The stored page changes only once every file it needs is in, so a cut-off update leaves the old copy whole.
const CACHE = 'destiny-atlas-v1'
/** What is stored: { build, all, files }. `all` is true once every file of the build is in. */
const NOTE = './stored.json'

const at = (path) => new URL(path, self.registration.scope).href

/** True for the app's one page. Any other page on this address (an icon opened by itself, next/index.html) is not the app. */
function isAppPage(url) {
  const { origin, pathname } = new URL(self.registration.scope)
  return url.origin === origin && (url.pathname === pathname || url.pathname === pathname + 'index.html')
}

/** The fingerprint version.json gives each file (vite.config.ts). */
async function fingerprint(res) {
  const sum = await crypto.subtle.digest('SHA-256', await res.arrayBuffer())
  return Array.from(new Uint8Array(sum).slice(0, 8), (b) => b.toString(16).padStart(2, '0')).join('')
}

/** Fetches a file and checks it. An answer from the browser's own store may be old, so a wrong one is asked for again. */
async function fetchChecked(url, hash) {
  for (const cache of ['default', 'no-cache', 'reload']) {
    const res = await fetch(url, { cache, priority: 'low' })
    if (res.ok && (await fingerprint(res.clone())) === hash) return res
  }
  throw new Error(`${url} did not arrive whole`)
}

/** A file's name without its fingerprint: the same part of the app in two builds. */
const part = (path) => path.replace(/-[\w-]{8}(?=\.\w+$)/, '')

/**
 * Stores the site's newest build. `opened` are the files the page has loaded so far, so it opens offline
 * first; the rest follow unless `all` is false (data saving). Files that are there already are not
 * fetched again, so a store that was cut off goes on where it stopped.
 */
async function keep({ build, opened, all }, sender) {
  const cache = await caches.open(CACHE)
  const read = async () => (await cache.match(NOTE))?.json()
  const tell = async (state) => (await self.clients.matchAll({ type: 'window', includeUncontrolled: true })).forEach((c) => c.postMessage({ stored: state }))
  let had = await read()
  let cut = true
  try {
    if (had?.build !== build || (all && !had.all)) {
      const site = await (await fetch('./version.json', { cache: 'no-store' })).json()
      const files = site.files.filter((f) => !['index.html', 'sw.js', 'next/index.html'].includes(f.path)).sort((a, b) => a.size - b.size)
      const total = files.reduce((n, f) => n + f.size, 0)
      let done = 0
      let told = -1
      const store = async (list) => {
        const queue = [...list]
        let failed = null
        const worker = async () => {
          for (let f = queue.shift(); f; f = queue.shift()) {
            const url = at(f.path)
            try {
              const have = await cache.match(url, { ignoreVary: true })
              if (!have || (await fingerprint(have)) !== f.hash) await cache.put(url, await fetchChecked(url, f.hash))
              done += f.size
              const percent = Math.floor((100 * done) / total)
              if (percent !== told) await tell({ all: !!had?.all, percent: (told = percent), size: site.zipped })
            } catch (e) {
              failed = e
            }
          }
        }
        await Promise.all([worker(), worker()])
        if (failed) throw failed
      }
      const page = await fetchChecked(at('./'), site.files.find((f) => f.path === 'index.html').hash)
      // Everything this phone could already open offline must still open, so those parts come before the new page.
      const stored = new Set((await cache.keys()).map((r) => part(r.url)))
      const wanted = new Set(opened)
      const first = files.filter((f) => had?.all || !f.path.startsWith('assets/') || wanted.has(at(f.path)) || stored.has(part(at(f.path))))
      const rest = files.filter((f) => !first.includes(f))
      const note = async (whole) => {
        had = { build: site.build, all: whole, files: files.map((f) => f.path) }
        await cache.put(NOTE, new Response(JSON.stringify(had)))
      }
      await store(first)
      await cache.put('./', page)
      await note(!rest.length)
      if (all && rest.length) {
        await store(rest)
        await note(true)
      }
    }
    cut = false
  } finally {
    await tell({ all: !!had?.all, resting: true, cut })
  }
  // Files of older builds go once no open page can still ask for one: the only page open is this one, on the build stored.
  const open = (await self.clients.matchAll({ type: 'window', includeUncontrolled: true })).filter((c) => c.url.startsWith(self.registration.scope))
  if (had.build !== build || open.length !== 1 || open[0].id !== sender) return
  const own = new Set(had.files.map(at))
  for (const req of await cache.keys()) {
    const outside = new URL(req.url).origin !== self.location.origin // Google's fonts, which the app no longer uses
    if (outside || (req.url.startsWith(at('assets/')) && !own.has(req.url))) await cache.delete(req)
  }
}

self.addEventListener('install', () => self.skipWaiting())

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches
      .keys()
      // Only the app's own old caches: the address holds other sites too.
      .then((keys) => Promise.all(keys.filter((k) => k.startsWith('destiny-atlas-') && k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
  )
})

/** One store at a time: a second page's wish waits for the first. */
let line = Promise.resolve()
self.addEventListener('message', (e) => {
  if (!e.data?.keep) return
  line = line.then(() => keep(e.data.keep, e.source.id)).catch(() => {}) // cut off: the page asks again
  e.waitUntil(line)
})

self.addEventListener('fetch', (e) => {
  const req = e.request
  if (req.method !== 'GET') return
  const url = new URL(req.url)
  if (url.origin !== self.location.origin) return
  const stored = (what) => caches.open(CACHE).then((c) => c.match(what, { ignoreSearch: what === './', ignoreVary: true }))
  if (req.mode === 'navigate') {
    if (!isAppPage(url)) return
    e.respondWith(
      fetch(req).then(
        async (res) => (res.ok ? res : (await stored('./')) || res),
        async () => (await stored('./')) || Response.error(),
      ),
    )
    return
  }
  // The newest build's stamp ("Check for a new version"): always from the network.
  if (url.pathname.endsWith('/version.json')) return
  // Built files have a fingerprint in their name, so a stored one is never out of date.
  e.respondWith(
    stored(req).then(
      (hit) =>
        hit ||
        fetch(req).then((res) => {
          if (res.ok) {
            const copy = res.clone()
            e.waitUntil(caches.open(CACHE).then((c) => c.put(req, copy)).catch(() => {}))
          }
          return res
        }),
    ),
  )
})

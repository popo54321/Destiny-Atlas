// @vitest-environment happy-dom
// The Android app's own updates, on a stand-in phone: only whole, right files are ever started, and a
// version that can't start is given up at once.
import { createHash } from 'node:crypto'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import page from '../../index.html?raw'

const RUNNING = '20261220T000000-aaaaaaa'
const LATER = '20261221T000000-bbbbbbb'
const phone = vi.hoisted(() => ({ base: 'public', persisted: '', fs: new Map<string, string>(), site: {} as Record<string, string>, downloads: [] as string[] }))
const WEB = '/data/files/web/'

vi.mock('./native.ts', () => ({ isNative: () => true }))
vi.mock('./updates.ts', () => ({ BUILD: { time: '', commit: '', build: '20261220T000000-aaaaaaa' } }))
vi.mock('@capacitor/app', () => ({ App: { getInfo: async () => ({ version: '2.1.0' }), addListener: () => {} } }))
vi.mock('@capacitor/core', () => ({
  WebView: {
    getServerBasePath: async () => ({ path: phone.base }),
    setServerBasePath: async ({ path }: { path: string }) => void (phone.base = path),
    setServerAssetPath: async () => void (phone.base = 'public'),
    persistServerBasePath: async () => void (phone.persisted = phone.base),
  },
}))
vi.mock('@capacitor/filesystem', () => {
  const read = (path: string) => {
    if (!phone.fs.has(path)) throw new Error('no such file')
    return phone.fs.get(path)!
  }
  return {
    Directory: { Data: 'DATA' },
    Encoding: { UTF8: 'utf8' },
    Filesystem: {
      mkdir: async () => {},
      stat: async ({ path }: { path: string }) => ({ size: read(path).length }),
      readFile: async ({ path, encoding }: { path: string; encoding?: string }) => ({ data: encoding ? read(path) : btoa(read(path)) }),
      writeFile: async ({ path, data }: { path: string; data: string }) => void phone.fs.set(path, data),
      copy: async ({ from, to }: { from: string; to: string }) => void phone.fs.set(to, read(from)),
      readdir: async () => ({ files: [...new Set([...phone.fs.keys()].map((k) => k.split('/')[1]))].map((name) => ({ name })) }),
      rmdir: async ({ path }: { path: string }) => [...phone.fs.keys()].filter((k) => k.startsWith(path + '/')).forEach((k) => phone.fs.delete(k)),
      getUri: async ({ path }: { path: string }) => ({ uri: `file:///data/files/${path}` }),
      downloadFile: async ({ url, path }: { url: string; path: string }) => {
        const f = url.replace(/^.*Destiny-Atlas\//, '').split('?')[0]
        phone.downloads.push(f)
        phone.fs.set(path, phone.site[f])
      },
    },
  }
})

const GOOD = { 'index.html': 'main=new.js', 'assets/new.js': 'new start', 'assets/same.js': 'the same as before' }
const hash = (s: string) => createHash('sha256').update(s).digest('hex').slice(0, 16)
const bad = () => JSON.parse(localStorage.getItem('holy-moo.update.bad') ?? '[]') as string[]
const folders = () => [...new Set([...phone.fs.keys()].map((k) => k.split('/')[1]))].sort()
/** Opens the app again: the module starts afresh, as in a new page. */
const opened = async () => {
  vi.resetModules()
  return import('./androidUpdate.ts')
}

beforeEach(() => {
  localStorage.clear()
  Object.assign(phone, { base: 'public', persisted: '', site: { ...GOOD }, downloads: [] })
  phone.fs.clear()
  document.body.innerHTML = '<div id="root"><p>the app</p></div>'
  const manifest = { build: LATER, minNative: '2.1.0', files: Object.entries(GOOD).map(([path, s]) => ({ path, size: s.length, hash: hash(s) })) }
  vi.stubGlobal('fetch', async () => new Response(JSON.stringify(manifest)))
})
afterEach(() => void vi.unstubAllGlobals())

describe('a new version for the Android app', () => {
  it('is downloaded and started', async () => {
    expect(await (await opened()).checkNativeUpdate(true)).toBe('ready')
    await vi.waitFor(() => expect(phone.base).toBe(WEB + LATER))
  })

  it('is never started with a wrong file, even one of the right size', async () => {
    phone.site['index.html'] = 'main=xxx.js'
    const m = await opened()
    expect(await m.checkNativeUpdate(true)).toBe('error')
    m.tryApplyNative(true)
    expect(phone.base).toBe('public')
    // The next check fetches that file only.
    phone.site = { ...GOOD }
    phone.downloads = []
    expect(await m.checkNativeUpdate(true)).toBe('ready')
    expect(phone.downloads).toEqual(['index.html'])
  })

  it('takes unchanged files from the version in use, unless they are damaged there', async () => {
    phone.base = WEB + RUNNING
    const old = `web/${RUNNING}/`
    phone.fs.set(old + 'files.json', JSON.stringify({ 'assets/same.js': hash(GOOD['assets/same.js']), 'assets/new.js': hash(GOOD['assets/new.js']) }))
    phone.fs.set(old + 'assets/same.js', GOOD['assets/same.js'])
    phone.fs.set(old + 'assets/new.js', 'rubbish!!')
    expect(await (await opened()).checkNativeUpdate(true)).toBe('ready')
    expect(phone.downloads.sort()).toEqual(['assets/new.js', 'index.html'])
  })

  it('clears downloads that were never finished', async () => {
    phone.fs.set('web/20261220T120000-ccccccc/index.html', 'half')
    await (await opened()).checkNativeUpdate(true)
    expect(folders()).toEqual([LATER])
  })

  it('is given up at once when it runs but draws nothing', async () => {
    vi.useFakeTimers()
    phone.base = WEB + RUNNING // the page now running came from this download
    phone.fs.set(`web/${RUNNING}/index.html`, 'x')
    localStorage.setItem('holy-moo.update.trying', RUNNING)
    document.body.innerHTML = '<div id="root"><div id="late" hidden></div></div>'
    const start = (await opened()).startNativeUpdates()
    await vi.advanceTimersByTimeAsync(25_000)
    await start
    vi.useRealTimers()
    expect(phone.base).toBe('public')
    expect(phone.persisted).toBe('')
    expect(bad()).toEqual([RUNNING])
  })
})

describe('index.html, when the app’s main file doesn’t start', () => {
  let opening = new AbortController()
  const run = (path: string | null) => {
    document.body.innerHTML = page.match(/<body>([\s\S]*)<script type="module"/)![1]
    const asked: [string, unknown][] = []
    if (path)
      vi.stubGlobal('Capacitor', {
        isNativePlatform: () => true,
        nativePromise: async (_: string, method: string, options: unknown) => (asked.push([method, options]), { path }),
      })
    vi.useFakeTimers()
    opening = new AbortController()
    const listen = (type: string, f: () => void, capture: boolean) => window.addEventListener(type, f, { capture, signal: opening.signal })
    new Function('addEventListener', page.match(/<script>([\s\S]*?)<\/script>/)![1])(listen)
    return asked
  }
  const late = () => document.getElementById('late')!
  afterEach(() => {
    opening.abort()
    vi.useRealTimers()
  })

  it('says so in both languages, soon after the error', async () => {
    run(null)
    expect(late().hidden).toBe(true)
    window.dispatchEvent(new ErrorEvent('error', { message: 'Unexpected token' }))
    await vi.advanceTimersByTimeAsync(2000)
    expect(late().hidden).toBe(false)
    expect(late().textContent).toMatch(/ลองใหม่.*Try again/s)
  })

  it('says so after a while when nothing arrives, and not once the app is there', async () => {
    run(null)
    await vi.advanceTimersByTimeAsync(19_000)
    expect(late().hidden).toBe(true)
    await vi.advanceTimersByTimeAsync(2000)
    expect(late().hidden).toBe(false)
  })

  it('in the Android app, gives the downloaded version up and goes back to the APK’s files', async () => {
    const asked = run(WEB + LATER)
    localStorage.setItem('holy-moo.update.trying', LATER)
    window.dispatchEvent(new ErrorEvent('error', { message: 'Unexpected token' }))
    await vi.advanceTimersByTimeAsync(2000)
    expect(asked.map((a) => a[0])).toEqual(['getServerBasePath', 'setServerAssetPath'])
    expect(bad()).toEqual([LATER])
    vi.useRealTimers()
    // The app then runs from the APK, and doesn't take that version again.
    vi.unstubAllGlobals()
    vi.stubGlobal('fetch', async () => new Response(JSON.stringify({ build: LATER, minNative: '2.1.0', files: [] })))
    expect(await (await opened()).checkNativeUpdate(true)).toBe('none')
  })
})

// The offline worker, public/sw.js, run with a stand-in for the browser, and public/next/index.html,
// the page left where the test version was: it must bring back the people saved there.
import { createHash } from 'node:crypto'
import swText from '../../public/sw.js?raw'
import { describe, expect, it } from 'vitest'
import nextPage from '../../public/next/index.html?raw'
import { KEYS } from '../core/store/index.ts'

const SITE = 'https://popo54321.github.io/Destiny-Atlas/'

type Handler = (e: unknown) => void
interface Phone {
  /** What the store holds, by address. */
  store: Map<string, Response>
  /** The pages open, as addresses; the first one is the one that asks. */
  open: string[]
  cacheNames?: string[]
}
/** The site's files, by path; one missing here can't be fetched, as when the connection drops. */
type Site = Record<string, string>

const hash = (body: string) => createHash('sha256').update(body).digest('hex').slice(0, 16)
/** A site with version.json made from its files; `lost` are listed there but don't arrive. */
const siteOf = (build: string, files: Site, lost: string[] = []): Site => ({
  ...Object.fromEntries(Object.entries(files).filter(([f]) => !lost.includes(f))),
  'version.json': JSON.stringify({ build, zipped: 5, files: Object.entries(files).map(([path, body]) => ({ path, size: body.length, hash: hash(body) })) }),
})
const phone = (open = ['']): Phone => ({ store: new Map(), open: open.map((p) => SITE + p) })

/** Loads sw.js as the browser would, on a phone and with a site. */
function loadWorker(on: Phone = phone(), site: Site = {}) {
  const location = new URL('sw.js', SITE)
  const handlers = new Map<string, Handler>()
  const deleted: string[] = []
  const said: { all: boolean; percent?: number; resting?: boolean; cut?: boolean }[] = []
  const clients = on.open.map((url, id) => ({ url, id, postMessage: (m: { stored: (typeof said)[number] }) => id === 0 && said.push(m.stored) }))
  const self = {
    location,
    registration: { scope: new URL('./', location).href },
    addEventListener: (type: string, h: Handler) => handlers.set(type, h),
    skipWaiting: () => Promise.resolve(),
    clients: { claim: () => Promise.resolve(), matchAll: async () => clients },
  }
  const full = (at: string | { url: string }) => new URL(typeof at === 'string' ? at : at.url, SITE).href
  const cache = {
    match: async (at: string) => on.store.get(full(at))?.clone(),
    // As in a browser: a response already read can't be stored.
    put: async (at: string, res: Response) => {
      if (res.bodyUsed) throw new TypeError('Response body is already used')
      on.store.set(full(at), new Response(await res.arrayBuffer()))
    },
    keys: async () => [...on.store.keys()].map((url) => ({ url })),
    delete: async (at: { url: string }) => on.store.delete(full(at)),
  }
  const caches = {
    open: async () => cache,
    keys: async () => on.cacheNames ?? [],
    delete: async (n: string) => (deleted.push(n), true),
  }
  const fetched: string[] = []
  const fetch = async (at: string | { url: string }) => {
    const path = full(at).slice(SITE.length)
    fetched.push(path)
    const body = site[path || 'index.html']
    if (body === undefined) throw new TypeError('Failed to fetch')
    return new Response(body)
  }
  new Function('self', 'caches', 'fetch', swText)(self, caches, fetch)
  const waited = async (type: string, e: object) => {
    let done: Promise<unknown> = Promise.resolve()
    handlers.get(type)!({ ...e, waitUntil: (p: Promise<unknown>) => (done = p) })
    await done
  }
  /** What the worker answers itself; undefined when it lets the browser go to the network. */
  const ask = async (url: string, mode: 'navigate' | 'no-cors' = 'no-cors') => {
    let answer: Promise<Response> | undefined
    handlers.get('fetch')!({ request: { url: new URL(url, SITE).href, method: 'GET', mode }, respondWith: (r: Promise<Response>) => (answer = r), waitUntil: () => {} })
    return answer && (await answer.catch(() => Response.error()))
  }
  const handles = async (url: string, mode?: 'navigate') => (await ask(url, mode)) !== undefined
  /** The page of `build` asks for the app to be stored; `opened` are the files it has loaded. */
  const keep = (build: string, { opened = [] as string[], all = true } = {}) =>
    waited('message', { data: { keep: { build, opened: opened.map((f) => SITE + f), all } }, source: { id: 0 } })
  const offline = () => void Object.keys(site).forEach((f) => delete site[f])
  return { ask, handles, keep, offline, fetched, said, activate: async () => (await waited('activate', {}), deleted) }
}

const held = (p: Phone) => [...p.store.keys()].map((u) => u.slice(SITE.length)).filter((f) => f.startsWith('assets/')).sort()
const pageOf = async (p: Phone) => p.store.get(SITE)?.clone().text()

const ONE = { 'index.html': 'page one', 'assets/index-aaaaaaaa.js': 'start 1', 'assets/Home-aaaaaaaa.js': 'home', 'assets/Dreams-aaaaaaaa.js': 'dreams 1' }
const TWO = { 'index.html': 'page two', 'assets/index-bbbbbbbb.js': 'start 2', 'assets/Home-aaaaaaaa.js': 'home', 'assets/Dreams-bbbbbbbb.js': 'dreams 2' }

describe('offline worker', () => {
  it('answers its own page and files', async () => {
    const { handles } = loadWorker()
    expect(await handles('./', 'navigate')).toBe(true)
    expect(await handles('./?x=1#today', 'navigate')).toBe(true)
    expect(await handles('index.html', 'navigate')).toBe(true)
    expect(await handles('assets/index-abc.js')).toBe(true)
    expect(await handles('https://example.com/x.js')).toBe(false)
  })

  it('always fetches version.json from the network, so "Check for a new version" sees the newest build', async () => {
    expect(await loadWorker().handles('version.json?t=1')).toBe(false)
  })

  it('leaves any other page to the browser, so it is never kept as the app itself', async () => {
    const { handles } = loadWorker()
    expect(await handles('icons/icon-512.png', 'navigate')).toBe(false)
    expect(await handles('next/', 'navigate')).toBe(false)
    expect(await handles('next/index.html', 'navigate')).toBe(false)
  })

  it('deletes only the app\'s own old caches', async () => {
    const on = { ...phone(), cacheNames: ['destiny-atlas-v0', 'destiny-atlas-v1', 'holy-moo-next-v1', 'something-else'] }
    expect(await loadWorker(on).activate()).toEqual(['destiny-atlas-v0'])
  })
})

describe('the whole app, stored for use with no connection', () => {
  it('is there after one visit, and opens', async () => {
    const on = phone()
    const w = loadWorker(on, siteOf('one', ONE))
    await w.keep('one')
    w.offline()
    expect(await (await w.ask('./', 'navigate'))!.text()).toBe('page one')
    expect(await (await w.ask('assets/Dreams-aaaaaaaa.js'))!.text()).toBe('dreams 1')
    expect(w.said.at(-1)).toMatchObject({ all: true, resting: true })
  })

  it('keeps the old copy whole until the new one is in, and then clears it', async () => {
    const on = phone()
    await loadWorker(on, siteOf('one', ONE)).keep('one')
    // The new version is cut off: one of its files doesn't arrive.
    const cut = loadWorker(on, siteOf('two', TWO, ['assets/Dreams-bbbbbbbb.js']))
    await cut.keep('two')
    expect(cut.said.at(-1)).toEqual({ all: true, resting: true, cut: true })
    expect(await pageOf(on)).toBe('page one')
    expect(held(on)).toEqual(expect.arrayContaining(['assets/index-aaaaaaaa.js', 'assets/Home-aaaaaaaa.js', 'assets/Dreams-aaaaaaaa.js']))
    // The next start goes on where it stopped.
    const next = loadWorker(on, siteOf('two', TWO))
    await next.keep('two')
    expect(next.said.at(-1)).toEqual({ all: true, resting: true, cut: false })
    expect(next.fetched).toEqual(['version.json', '', 'assets/Dreams-bbbbbbbb.js'])
    expect(await pageOf(on)).toBe('page two')
    expect(held(on)).toEqual(['assets/Dreams-bbbbbbbb.js', 'assets/Home-aaaaaaaa.js', 'assets/index-bbbbbbbb.js'])
  })

  it('leaves the files of older builds while another page is open', async () => {
    const on = phone()
    await loadWorker(on, siteOf('one', ONE)).keep('one')
    on.open.push(SITE + '#today')
    await loadWorker(on, siteOf('two', TWO)).keep('two')
    expect(await pageOf(on)).toBe('page two')
    expect(held(on)).toContain('assets/Dreams-aaaaaaaa.js')
    // Also when the only page open is the older one.
    on.open.pop()
    await loadWorker(on, siteOf('two', TWO)).keep('one')
    expect(held(on)).toContain('assets/Dreams-aaaaaaaa.js')
    await loadWorker(on, siteOf('two', TWO)).keep('two')
    expect(held(on)).not.toContain('assets/Dreams-aaaaaaaa.js')
  })

  it('takes over what the worker before it stored: that part first, renewed', async () => {
    const on = phone()
    // As the old worker left it: an old page, the files it opened, Google's fonts, and no note.
    for (const [f, body] of Object.entries({ '': 'page one', 'assets/index-aaaaaaaa.js': 'start 1', 'assets/Dreams-aaaaaaaa.js': 'dreams 1' })) on.store.set(SITE + f, new Response(body))
    on.store.set('https://fonts.gstatic.com/x.woff2', new Response('font'))
    const more = { ...TWO, 'assets/Never-opened.js': 'x' }
    await loadWorker(on, siteOf('two', more, ['assets/Never-opened.js'])).keep('two')
    expect(await pageOf(on)).toBe('page two')
    expect(held(on)).toEqual(expect.arrayContaining(['assets/index-bbbbbbbb.js', 'assets/Dreams-bbbbbbbb.js']))
    await loadWorker(on, siteOf('two', more)).keep('two')
    expect(held(on)).toHaveLength(4)
    expect([...on.store.keys()].filter((u) => !u.startsWith(SITE))).toEqual([])
  })

  it('fetches a damaged file again and never stores one', async () => {
    const on = phone()
    on.store.set(SITE + 'assets/index-aaaaaaaa.js', new Response('rubbish'))
    await loadWorker(on, siteOf('one', ONE)).keep('one')
    expect(await on.store.get(SITE + 'assets/index-aaaaaaaa.js')!.clone().text()).toBe('start 1')
    const wrong = phone()
    await loadWorker(wrong, { ...siteOf('one', ONE), 'assets/Home-aaaaaaaa.js': 'an error page' }).keep('one', { opened: ['assets/Home-aaaaaaaa.js'] })
    expect(await pageOf(wrong)).toBeUndefined()
    expect(held(wrong)).not.toContain('assets/Home-aaaaaaaa.js')
  })

  it('with data saving on, stores what was opened and waits to be asked for the rest', async () => {
    const on = phone()
    const w = loadWorker(on, siteOf('one', ONE))
    await w.keep('one', { opened: ['assets/index-aaaaaaaa.js', 'assets/Home-aaaaaaaa.js'], all: false })
    expect(held(on)).toEqual(['assets/Home-aaaaaaaa.js', 'assets/index-aaaaaaaa.js'])
    expect(w.said.at(-1)).toMatchObject({ all: false, resting: true })
    await w.keep('one')
    expect(held(on)).toHaveLength(3)
    // Asked for once, a new version comes whole.
    await loadWorker(on, siteOf('two', TWO)).keep('two', { all: false })
    expect(held(on)).toEqual(['assets/Dreams-bbbbbbbb.js', 'assets/Home-aaaaaaaa.js', 'assets/index-bbbbbbbb.js'])
  })
})

describe('the old address of the test version', () => {
  const COPIED = '2026-12-16T10:00:00.000Z'
  const person = (id: string, updated: string, name = id) => ({ id, updated, form: { name, date: name ? '1994-04-15' : '1990-01-01' } })
  /** Opens the page on a phone that holds `saved`; gives what it holds afterwards and where it went. */
  async function open(saved: Record<string, unknown>, hash = '') {
    const held = new Map(Object.entries(saved).map(([k, v]) => [k, typeof v === 'string' ? v : JSON.stringify(v)]))
    const localStorage = { getItem: (k: string) => held.get(k) ?? null, setItem: (k: string, v: string) => void held.set(k, v) }
    let went = ''
    const script = nextPage.match(/<script>([\s\S]*)<\/script>/)![1]
    new Function('localStorage', 'location', 'caches', script)(localStorage, { hash, replace: (to: string) => (went = new URL(to, SITE + 'next/').href) }, { has: async () => false })
    await new Promise((r) => setTimeout(r))
    return { held, went, people: () => JSON.parse(held.get(KEYS.people)!) as unknown }
  }

  it('opens the app, on the same tab, whatever the phone holds', async () => {
    expect((await open({}, '#today')).went).toBe(SITE + '#today')
    expect((await open({ 'next:bazi.people.v1': 'not json', [KEYS.people]: 'x' })).went).toBe(SITE)
    expect((await open({})).held.size).toBe(0)
  })

  it('adds the people saved only in the test version, and changes no one else', async () => {
    const mine = { people: [person('test', '2026-12-20T00:00:00.000Z')], activeId: 'test', meId: 'test' }
    const old = {
      people: [
        person('test', '2026-12-16T12:00:00.000Z', 'older Test'),
        person('deleted since in the app', '2026-12-01T00:00:00.000Z'),
        person('empty example', '2026-12-16T12:00:00.000Z', ''),
        person('qi', '2026-12-16T12:00:00.000Z'),
      ],
      activeId: 'qi',
      meId: 'test',
    }
    const { held, people } = await open({ [KEYS.people]: mine, 'next:bazi.people.v1': old, 'next:copied.v1': COPIED })
    expect(people()).toEqual({ ...mine, people: [mine.people[0], old.people[3]] })
    expect(JSON.parse(held.get('next:bazi.people.v1')!)).toEqual(old)
    // Deleted in the app after that, they stay deleted.
    expect((await open({ ...Object.fromEntries(held), [KEYS.people]: mine })).people()).toEqual(mine)
  })

  it('gives an installed test app, whose storage is its own on an iPhone, all its people', async () => {
    const old = { people: [person('test', '2026-12-16T12:00:00.000Z')], activeId: 'test', meId: 'test' }
    expect((await open({ 'next:bazi.people.v1': old, 'next:copied.v1': COPIED })).people()).toEqual(old)
  })
})

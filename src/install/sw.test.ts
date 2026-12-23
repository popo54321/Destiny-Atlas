// The offline worker, public/sw.js, run with a stand-in for the browser, and public/next/index.html,
// the page left where the test version was: it must bring back the people saved there.
import swText from '../../public/sw.js?raw'
import { describe, expect, it } from 'vitest'
import nextPage from '../../public/next/index.html?raw'
import { KEYS } from '../core/store/index.ts'

const SITE = 'https://popo54321.github.io/Destiny-Atlas/'

type Handler = (e: unknown) => void

/** Loads sw.js as the browser would. */
function loadWorker(cacheNames: string[] = [], stored: string[] = []) {
  const location = new URL('sw.js', SITE)
  const handlers = new Map<string, Handler>()
  const deleted: string[] = []
  const self = {
    location,
    registration: { scope: new URL('./', location).href },
    addEventListener: (type: string, h: Handler) => handlers.set(type, h),
    skipWaiting: () => Promise.resolve(),
    clients: { claim: () => Promise.resolve() },
  }
  const cache = { match: async () => undefined, put: async () => {}, add: async () => {}, keys: async () => stored.map((f) => ({ url: SITE + f })), delete: async (r: { url: string }) => void deleted.push(r.url.slice(SITE.length)) }
  const caches = {
    open: async () => cache,
    keys: async () => cacheNames,
    delete: async (n: string) => (deleted.push(n), true),
  }
  const fetch = async (at: unknown) => new Response(at === './version.json' ? '{"files":[{"path":"assets/later.js"}]}' : 'page')
  new Function('self', 'caches', 'fetch', swText)(self, caches, fetch)
  /** True when the worker answers the request itself; false when it lets the browser go to the network. */
  const handles = (url: string, mode: 'navigate' | 'no-cors' = 'no-cors') => {
    let answered = false
    handlers.get('fetch')!({ request: { url: new URL(url, SITE).href, method: 'GET', mode }, respondWith: () => (answered = true) })
    return answered
  }
  const activate = async () => {
    let done: Promise<unknown> = Promise.resolve()
    handlers.get('activate')!({ waitUntil: (p: Promise<unknown>) => (done = p) })
    await done
    return deleted
  }
  const install = async () => {
    let done: Promise<unknown> = Promise.resolve()
    handlers.get('install')!({ waitUntil: (p: Promise<unknown>) => (done = p) })
    await done
    return deleted
  }
  return { handles, activate, install }
}

describe('offline worker', () => {
  it('answers its own page and files', () => {
    const { handles } = loadWorker()
    expect(handles('./', 'navigate')).toBe(true)
    expect(handles('./?x=1#today', 'navigate')).toBe(true)
    expect(handles('index.html', 'navigate')).toBe(true)
    expect(handles('assets/index-abc.js')).toBe(true)
    expect(handles('https://fonts.gstatic.com/x.woff2')).toBe(true)
    expect(handles('https://example.com/x.js')).toBe(false)
  })

  it('always fetches version.json from the network, so "Check for a new version" sees the newest build', () => {
    expect(loadWorker().handles('version.json?t=1')).toBe(false)
  })

  it('leaves any other page to the browser, so it is never kept as the app itself', () => {
    const { handles } = loadWorker()
    expect(handles('icons/icon-512.png', 'navigate')).toBe(false)
    expect(handles('next/', 'navigate')).toBe(false)
    expect(handles('next/index.html', 'navigate')).toBe(false)
  })

  it('a new worker keeps the files pages load later, and drops those of older builds', async () => {
    expect(await loadWorker([], ['assets/later.js', 'assets/old.js', 'favicon.svg']).install()).toEqual(['assets/old.js'])
  })

  it('deletes only the app\'s own old caches', async () => {
    const names = ['destiny-atlas-v0', 'destiny-atlas-v1', 'holy-moo-next-v1', 'something-else']
    expect(await loadWorker(names).activate()).toEqual(['destiny-atlas-v0'])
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
    const mine = { people: [person('po', '2026-12-20T00:00:00.000Z')], activeId: 'po', meId: 'po' }
    const old = {
      people: [
        person('po', '2026-12-16T12:00:00.000Z', 'older Po'),
        person('deleted since in the app', '2026-12-01T00:00:00.000Z'),
        person('empty example', '2026-12-16T12:00:00.000Z', ''),
        person('qi', '2026-12-16T12:00:00.000Z'),
      ],
      activeId: 'qi',
      meId: 'po',
    }
    const { held, people } = await open({ [KEYS.people]: mine, 'next:bazi.people.v1': old, 'next:copied.v1': COPIED })
    expect(people()).toEqual({ ...mine, people: [mine.people[0], old.people[3]] })
    expect(JSON.parse(held.get('next:bazi.people.v1')!)).toEqual(old)
    // Deleted in the app after that, they stay deleted.
    expect((await open({ ...Object.fromEntries(held), [KEYS.people]: mine })).people()).toEqual(mine)
  })

  it('gives an installed test app, whose storage is its own on an iPhone, all its people', async () => {
    const old = { people: [person('po', '2026-12-16T12:00:00.000Z')], activeId: 'po', meId: 'po' }
    expect((await open({ 'next:bazi.people.v1': old, 'next:copied.v1': COPIED })).people()).toEqual(old)
  })
})

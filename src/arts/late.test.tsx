// @vitest-environment happy-dom
// An art that loads on its own (J97, HANDOVER "Arts that load on their own"), with a pretend tenth
// art: its files are fetched only for someone who chose it, the page waits with the loading cow and
// is never drawn half-empty, a file that can't be fetched leaves the other arts working, and the
// export and the reminders fetch it in their worker.
import { afterEach, beforeAll, beforeEach, describe, expect, it, vi } from 'vitest'
const net = vi.hoisted(() => {
  vi.useFakeTimers({ toFake: ['Date'] })
  vi.setSystemTime(new Date('2026-12-22T03:00:00Z'))
  return { asked: [] as string[], down: false, hold: null as Promise<void> | null }
})
vi.mock('./base.ts', async (load) => {
  const real = await load<typeof import('./base.ts')>()
  // The app's own later arts are left out, so the pretend one is the only art that came after the first nine.
  const own = (xs: readonly ArtId[]) => real.firstNine(xs)
  const add = (xs: readonly ArtId[]) => [...own(xs), 'pretend' as ArtId]
  const base = { ...real.ART_BASE.ninestar, id: 'pretend', names: { ...real.ART_BASE.ninestar.names, short: { en: 'Pretend', th: 'สมมติ' } } }
  const ORDER = { ...Object.fromEntries(Object.entries(real.ORDER).map(([k, xs]) => [k, own(xs)])), info: add(real.ORDER.info), culture: add(real.ORDER.culture), articles: add(real.ORDER.articles), goodDays: add(real.ORDER.goodDays), export: add(real.ORDER.export) }
  return { ...real, ORDER, ART_IDS: ORDER.info, ART_BASE: { ...real.ART_BASE, pretend: base } }
})
const fetched = async (what: string) => {
  net.asked.push(what)
  if (net.hold) await net.hold
  if (net.down) throw new TypeError('Failed to fetch dynamically imported module')
}
vi.mock('./lateArts.ts', () => ({
  LATE_ARTS: {
    pretend: async () => {
      await fetched('art')
      const { ninestar } = await import('./ninestar/index.ts')
      const { ART_BASE } = await import('./base.ts')
      const own = ART_BASE['pretend' as 'ninestar']
      return {
        ...ninestar,
        ...own,
        goodDays: (...a: Parameters<NonNullable<typeof ninestar.goodDays>>) => {
          const d = ninestar.goodDays!(...a)
          return d && { ...d, art: 'pretend' }
        },
        export: { ...ninestar.export!, id: 'pretend', title: 'Pretend art' },
        article: { en: { ...ninestar.article.en, id: 'pretend', name: 'Pretend article' }, th: { ...ninestar.article.th, id: 'pretend' } },
      }
    },
  },
}))
vi.mock('./lateParts.ts', () => ({
  LATE_PARTS: {
    pretend: async () => {
      await fetched('parts')
      return { View: () => <p>The pretend reading</p>, answers: { together: () => ({ headline: 'The pretend headline', facts: [] }) } }
    },
  },
}))
import { act } from 'react'
import { createRoot, type Root } from 'react-dom/client'
import type { ArtId } from './ids.ts'
import type * as Load from './load.ts'
import type { WorkerLike } from '../export/worker/client.ts'

const PRETEND = 'pretend' as ArtId
/** Every module afresh, so each test starts with the art not loaded. */
async function app() {
  vi.resetModules()
  const { SYSTEMS } = await import('../systems/systems.ts')
  const { SYSTEMS_TH } = await import('../systems/systems.th.ts')
  SYSTEMS.push({ ...SYSTEMS.find((s) => s.id === 'ninestar')!, id: PRETEND, name: 'Pretend art' })
  ;(SYSTEMS_TH as Record<string, unknown>).pretend = { ...SYSTEMS_TH.ninestar, name: 'ศาสตร์สมมติ' }
  return (await import('../App.tsx')).default
}

let root: Root | null = null
let box: HTMLDivElement
beforeAll(() => {
  ;(globalThis as unknown as { IS_REACT_ACT_ENVIRONMENT: boolean }).IS_REACT_ACT_ENVIRONMENT = true
  window.scrollTo = () => {}
})
beforeEach(() => {
  net.asked = []
  net.down = false
  net.hold = null
})
afterEach(() => {
  act(() => root?.unmount())
  root = null
  box?.remove()
  localStorage.clear()
  location.hash = ''
})
function save(lens: string, lang = 'en') {
  localStorage.setItem('bazi.lang.v1', lang)
  localStorage.setItem('bazi.lens.v1', JSON.stringify({ lens, combine: false, chosen: true }))
  const form = { name: 'Ann', date: '1994-04-15', time: '09:31', timeUnknown: false, place: null, manualZone: 'Asia/Bangkok', manualLongitude: '100.5', manualLatitude: '13.75', gender: 'female' }
  localStorage.setItem('bazi.people.v1', JSON.stringify({ people: [{ id: 'p0', form, updated: '2026-12-01T00:00:00.000Z' }], activeId: 'p0', meId: 'p0' }))
}
async function open(tab: string) {
  const App = await app()
  location.hash = `#${tab}`
  box = document.createElement('div')
  document.body.append(box)
  root = createRoot(box)
  await act(async () => root!.render(<App />))
}
const main = () => box.querySelector('main')!
async function until(ok: () => boolean) {
  for (let i = 0; i < 600 && !ok(); i++) await act(() => new Promise((r) => setTimeout(r, 10)))
  expect(ok()).toBe(true)
}

describe('a page with an art that loads on its own', () => {
  it('waits with the loading cow, then draws the page whole', async () => {
    let arrive = () => {}
    net.hold = new Promise((r) => (arrive = r))
    save('art:pretend')
    await open('read')
    await until(() => net.asked.length === 2)
    expect(main().querySelector('.moo-loading')).not.toBeNull()
    expect(main().querySelector('.read-page')).toBeNull()
    arrive()
    await until(() => !!main().querySelector('.read-page'))
    expect(main().querySelector('.moo-loading')).toBeNull()
    expect(main().textContent).toContain('The pretend headline')
    await act(async () => main().querySelector<HTMLButtonElement>('#art-pretend .art-toggle')!.click())
    expect(main().textContent).toContain('The pretend reading')
    expect(net.asked.sort()).toEqual(['art', 'parts'])
  })
  it('is not fetched for someone on the first nine or on one of them', async () => {
    for (const lens of ['all', 'culture:thai']) {
      save(lens)
      await open('today')
      await until(() => !!main().querySelector('.today-page'))
      act(() => root?.unmount())
      root = null
      box.remove()
    }
    expect(net.asked).toEqual([])
  })
  it('is fetched for About the arts, which tells of every art', async () => {
    save('culture:thai')
    await open('learn')
    await until(() => main().textContent!.includes('Pretend article'))
  })
})

describe('when its files can’t be fetched', () => {
  it('says so, works with the other arts, and tries again on a tap', async () => {
    net.down = true
    save('mix:thai+art.pretend')
    await open('today')
    await until(() => !!main().querySelector('.today-page'))
    expect(main().querySelector('.arts-missing')!.textContent).toContain('This device hasn’t downloaded Pretend art yet.')
    // One art left, so it answers alone.
    expect(main().querySelector('.today-now')).not.toBeNull()
    expect(main().querySelector('.page-guard')).toBeNull()
    net.down = false
    await act(async () => [...main().querySelectorAll('button')].find((b) => b.textContent === 'Try again')!.click())
    await until(() => !!main().querySelector('.today-each'))
    expect(main().querySelector('.arts-missing')).toBeNull()
    expect(main().querySelector('.today-each')!.textContent).toContain('Pretend')
  })
  it('chosen alone, the page keeps its frame under the card, in Thai too', async () => {
    net.down = true
    save('art:pretend', 'th')
    await open('gooddays')
    await until(() => !!main().querySelector('.arts-missing'))
    expect(main().textContent).toContain('ศาสตร์สมมติยังไม่ได้ดาวน์โหลดลงเครื่องนี้')
    expect(main().querySelector('.no-slot')).toBeNull()
  })
})

describe('the registry and the worker', () => {
  const req = async (arts: ArtId[]) => {
    const chart = (await import('../chart/engine/chart.ts')).computeChart({ date: { year: 1994, month: 4, day: 15 }, time: { hour: 9, minute: 31 }, timeZone: 'Asia/Bangkok', longitude: 100.5, latitude: 13.75, gender: 'male', useTrueSolarTime: true, ziHourRule: 'next-day' })
    const day = { year: 2026, month: 12, day: 22 }
    return { person: { id: 'a', name: 'Ann', chart }, second: null, arts, from: day, to: day, include: { profile: false, reading: false, periods: true, days: true, goodDays: 'any' }, place: 'birth' as const, today: new Date() }
  }
  type Got = { type: string; total?: number; text?: string }[]
  const waitFor = async (got: Got, type: string) => {
    for (let i = 0; i < 600 && !got.some((m) => m.type === type); i++) await new Promise((r) => setTimeout(r, 5))
    return got.map((m) => m.type)
  }
  it('an art read before it is loaded is a clear mistake, not a half answer', async () => {
    vi.resetModules()
    const { ARTS } = await import('./registry.ts')
    const { loadArts, isLoaded } = (await import('./load.ts')) as typeof Load
    expect(() => ARTS[PRETEND]).toThrow('before it was loaded')
    expect(loadArts(['bazi', 'thai'])).toBeNull()
    await Promise.all([loadArts([PRETEND]), loadArts([PRETEND])])
    expect(net.asked).toEqual(['art'])
    expect(isLoaded(PRETEND)).toBe(true)
    expect(ARTS[PRETEND].id).toBe('pretend')
  })
  it('the worker fetches the art before it says it is ready, and then exports it', async () => {
    vi.resetModules()
    const { createRunner } = await import('../export/worker/runner.ts')
    const got: Got = []
    const send = createRunner((m) => got.push(m as Got[number]), () => {})
    send({ type: 'start', req: await req(['thai', PRETEND]), storage: [] })
    expect(got).toEqual([])
    expect(await waitFor(got, 'ready')).toEqual(['ready'])
    send({ type: 'run', job: 0, steps: Array.from({ length: got[0].total! }, (_, i) => i) })
    expect(await waitFor(got, 'done')).not.toContain('error')
    expect(got.map((m) => m.text ?? '').join('\n')).toContain('## Pretend art')
    // The page parts are the page's business.
    expect(net.asked).toEqual(['art'])
  })
  it('a worker that can’t fetch it hands the work back to the page', async () => {
    vi.resetModules()
    const { runExport } = await import('../export/worker/client.ts')
    const { loadArts } = await import('./load.ts')
    await loadArts([PRETEND]) // the page has the art
    const r = await req([PRETEND])
    let stopped = 0
    const out = await runExport(r, {
      storage: [],
      workers: 1,
      makeWorker: () => {
        const w: WorkerLike = { onmessage: null, onerror: null, postMessage: () => void setTimeout(() => w.onmessage?.({ data: { type: 'unable' } }), 0), terminate: () => void stopped++ }
        return w
      },
    }).result
    expect(stopped).toBe(1)
    expect(out!.where).toBe('page')
    expect(out!.parts.map((p) => p.text).join('\n')).toContain('## Pretend art')
    // And the runner's side of it.
    vi.resetModules()
    net.down = true
    const fresh = await import('../export/worker/runner.ts')
    const got: Got = []
    fresh.createRunner((m) => got.push(m as Got[number]), () => {})({ type: 'start', req: r, storage: [] })
    expect(await waitFor(got, 'unable')).toEqual(['unable'])
  })
})

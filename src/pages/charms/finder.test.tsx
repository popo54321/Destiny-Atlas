// @vitest-environment happy-dom
// The charm finder (ROADMAP J34): by wish, by tradition (starting on the choice of what to see) and by
// where a charm is kept; one charm's page; the guide to getting one safely; and what the data must say.
import { afterEach, beforeAll, describe, expect, it } from 'vitest'
import { act } from 'react'
import { createRoot, type Root } from 'react-dom/client'
import CharmsPage from './CharmsPage.tsx'
import { FINDER_START, filterCharms, type FinderFilters } from './finder.ts'
import { CHARMS, CHARM_ORIGINS } from '../../sections/charms/charmList.ts'
import { CHARM_USES } from '../../sections/charms/charmTypes.ts'
import type { OriginId } from '../../systems/regions.ts'
import { BUY_SAFELY, BUY_SOURCES } from '../../sections/charms/buySafely.ts'
import { purposeById } from '../../calendar/purposes.ts'
import { _resetLensCache, setLens, startFilter, type CultureFilter } from '../../shared/lens/lens.ts'

let root: Root | null = null
let box: HTMLDivElement
beforeAll(() => {
  ;(globalThis as unknown as { IS_REACT_ACT_ENVIRONMENT: boolean }).IS_REACT_ACT_ENVIRONMENT = true
  window.scrollTo = () => {}
})
afterEach(() => {
  act(() => root?.unmount())
  root = null
  box?.remove()
  localStorage.clear()
  _resetLensCache()
})
function show(lens: string, lang: 'en' | 'th' = 'en', go?: (tab: string) => void) {
  localStorage.setItem('bazi.lang.v1', lang)
  localStorage.setItem('bazi.lens.v1', JSON.stringify({ lens, combine: false, chosen: true }))
  _resetLensCache()
  box = document.createElement('div')
  document.body.append(box)
  root = createRoot(box)
  act(() => root!.render(<CharmsPage go={go} />))
}
const click = (text: string) => {
  const b = [...box.querySelectorAll('button')].find((x) => x.textContent?.includes(text))
  if (!b) throw new Error(`no button “${text}”`)
  act(() => b.click())
}
const cards = () => [...box.querySelectorAll('.shelf-card strong')].map((x) => x.textContent)
const byId = (id: string) => CHARMS.find((c) => c.id === id)!

const SIX = ['thai', 'chinese', 'japanese', 'korean', 'indian', 'western'] as const

describe('the charm list', () => {
  it('holds 35 to 40 charms, some for every wish and tradition', () => {
    expect(CHARMS.length).toBeGreaterThanOrEqual(35)
    expect(CHARMS.length).toBeLessThanOrEqual(40)
    for (const t of SIX) expect(filterCharms(CHARMS, FINDER_START, t).length, t).toBeGreaterThanOrEqual(4)
    for (const u of CHARM_USES) expect(CHARMS.filter((c) => c.uses.includes(u)).length, u).toBeGreaterThanOrEqual(2)
  })
  it('gives each charm its meaning, first use, care and an opened source', () => {
    for (const c of CHARMS) {
      expect(c.place.length, c.id).toBeGreaterThan(0)
      expect(c.firstUse.length, c.id).toBeGreaterThan(0)
      expect(c.care.length, c.id).toBeGreaterThan(0)
      expect(new Set(c.uses).size, c.id).toBe(c.uses.length)
      for (const s of c.sources) expect(s.url, c.id).toMatch(/^https:\/\//)
      if (c.goodDay) expect(purposeById(c.goodDay), c.id).toBeTruthy()
    }
  })
  it('never says ซื้อ or ขาย of a Thai temple charm', () => {
    for (const c of CHARMS.filter((x) => x.temple)) for (const l of [c.what, c.meaning, ...c.place, ...c.firstUse, ...c.care, ...(c.buying ?? [])]) expect(l.th.replace(/ค้าขาย/g, ''), c.id).not.toMatch(/ซื้อ|ขาย/)
  })
  it('keeps the safety notes: no human remains, no binding spells, no mercury, no ivory', () => {
    const text = (id: string) => byId(id).safety!.map((x) => x.en).join(' ')
    expect(text('kuman-thong')).toMatch(/person’s body is against the law/)
    expect(text('kuman-thong')).toContain('Children shouldn’t take one in on their own')
    expect(text('sarika')).toMatch(/dead body. Don’t accept one.*make a certain person love you/s)
    expect(byId('bia-kae').uses).not.toContain('health') // it holds mercury
    expect(text('palad-khik')).toContain('No one’s heart should be forced')
    expect(text('bia-kae')).toMatch(/mercury.*poisonous/s)
    expect(text('bujeok')).toMatch(/drink the ash. Don’t/)
    expect(byId('palad-khik').buying![0].en).toContain('ivory')
    expect(BUY_SAFELY.map((p) => p.id)).toEqual(['words', 'fakes', 'scams', 'abroad', 'wildlife', 'remains', 'poison'])
    expect(BUY_SOURCES.length).toBeGreaterThan(4)
  })
  it('has no English word in its Thai lines', () => {
    for (const c of CHARMS) for (const l of [c.names, c.what, c.meaning, ...c.place, ...c.firstUse, ...c.care, ...c.taboos, ...(c.retire ?? []), ...(c.buying ?? []), ...(c.safety ?? [])]) expect(l.th, c.id).not.toMatch(/[A-Za-z]/)
    for (const p of BUY_SAFELY) for (const l of [p.title, ...p.lines]) expect(l.th).not.toMatch(/[A-Za-z]/)
  })
})

describe('the filters', () => {
  it('starts on the traditions of the choice of what to see', () => {
    expect(startFilter(CHARM_ORIGINS, 'all')).toBeNull()
    for (const t of SIX) expect(startFilter(CHARM_ORIGINS, `culture:${t}`)).toBe(t)
    expect(startFilter(CHARM_ORIGINS, 'mix:thai+chinese')).toBe('mine')
  })
  it('matches the wish, the tradition and where it is kept', () => {
    setLens('mix:chinese+korean+japanese')
    const ids = (f: Partial<FinderFilters>, t: CultureFilter<OriginId> = null) => filterCharms(CHARMS, { ...FINDER_START, ...f }, t).map((c) => c.id)
    expect(ids({ use: 'love' }, 'chinese')).toEqual(['yue-lao-thread'])
    expect(ids({}, 'mine')).toEqual(expect.arrayContaining(['omamori', 'bujeok']))
    expect(ids({}, 'mine')).not.toContain('takrut')
    expect(ids({ kept: 'home' })).toContain('pixiu') // worn or kept at home
    expect(ids({ kept: 'home' })).not.toContain('omamori')
    expect(ids({ kept: 'worn' })).not.toContain('ema')
  })
})

describe('the blue eye bead', () => {
  it('is credited to Turks, Greeks and Iranians, and someone who follows the West keeps it', () => {
    expect(byId('nazar').origins).toEqual(['turkish', 'greek', 'iranian'])
    expect(CHARM_ORIGINS).toEqual([...SIX, 'turkish', 'greek', 'iranian'])
    expect(startFilter(CHARM_ORIGINS, 'mix:thai+chinese+japanese+korean+indian+western')).toBeNull()
    show('culture:western')
    expect(cards()).toContain('Blue eye bead (Nazar)')
    click('Blue eye bead (Nazar)')
    expect(box.querySelector('.shelf-detail header')!.textContent).toContain('Turkish, Greek and Iranian')
    expect(box.querySelector('.shelf-detail header')!.textContent).not.toContain('Western')
    for (const t of ['turkish', 'greek', 'iranian', 'western'] as const) expect(filterCharms(CHARMS, FINDER_START, t).map((c) => c.id)).toContain('nazar')
    expect(filterCharms(CHARMS, FINDER_START, 'thai').map((c) => c.id)).not.toContain('nazar')
  })
})

describe('the page', () => {
  it('opens on the charms of the chosen tradition, says so, and shows every one on request', () => {
    show('culture:korean')
    expect(cards()).toEqual(CHARMS.filter((c) => c.origins.includes('korean')).map((c) => c.names.en))
    expect(box.textContent).toContain('Showing Korean only, as you chose under “What to see” (the 👁️ button at the top).')
    click('Show all')
    expect(cards()).toHaveLength(CHARMS.length)
  })
  it('keeps a mix to its own traditions, and follows a new choice while the page is open', () => {
    show('mix:thai+chinese')
    const of = (...ts: OriginId[]) => CHARMS.filter((c) => c.origins.some((t) => ts.includes(t))).map((c) => c.names.en)
    expect(cards()).toEqual(of('thai', 'chinese'))
    act(() => setLens('culture:japanese'))
    expect(cards()).toEqual(of('japanese'))
  })
  it('keeps "Show all" when a charm is opened and closed', () => {
    show('culture:korean')
    click('Show all')
    click('Italian horn (Cornicello)')
    click('Back')
    expect(cards()).toHaveLength(CHARMS.length)
  })
  it('has one belief notice on every shelf', () => {
    show('all')
    for (const shelf of ['Charms', 'Stones', 'Make a bracelet']) {
      click(shelf)
      expect(box.textContent!.match(/personal belief|own judgement|for fun|proven/gi), shelf).toEqual(['personal belief', 'own judgement'])
    }
  })
  it('keeps the filter when a charm is opened and closed', () => {
    show('all')
    click('Adjust')
    click('Travel')
    click('Done')
    const before = cards()
    expect(before).toContain('Blue eye bead (Nazar)')
    expect(before.length).toBeLessThan(CHARMS.length)
    click('Blue eye bead (Nazar)')
    for (const x of ['What people believe it brings', 'The first time', 'How to look after it', 'Before you buy one', 'Where this comes from']) expect(box.textContent).toContain(x)
    click('Back')
    expect(cards()).toEqual(before)
  })
  it('explains กุมารทอง in Thai with its safety note, and goes to the guide and back to the charm', () => {
    show('culture:thai', 'th')
    click('กุมารทอง')
    expect(box.querySelector('.shelf-care')!.textContent).toContain('ผิดกฎหมาย')
    expect(box.textContent).toContain('ก่อนเช่าบูชา')
    click('วิธีเลือกให้ปลอดภัย')
    expect(box.querySelector('h2')!.textContent).toBe('เลือกเครื่องรางอย่างไรให้ปลอดภัย')
    expect(box.textContent).toContain('1441')
    click('กลับ')
    expect(box.querySelector('h2')!.textContent).toBe('กุมารทอง')
  })
  it('sends a Buddha amulet to the good days for blessing', () => {
    let to = ''
    show('culture:thai', 'en', (tab) => { to = tab })
    click('Buddha amulet')
    click('Find a good day to have it blessed')
    expect(to).toBe('gooddays')
  })
})

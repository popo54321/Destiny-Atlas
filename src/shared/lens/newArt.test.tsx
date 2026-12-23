// @vitest-environment happy-dom
// A new art starts switched off for everyone who already uses the app (J99): the card on Home that
// offers it, and what each saved choice keeps meaning. It uses the pretend art of
// src/arts/pretend.test.tsx, here as an art of the Japanese tradition beside Nine Star Ki.
import { afterEach, beforeAll, describe, expect, it, vi } from 'vitest'
vi.hoisted(() => {
  vi.useFakeTimers({ toFake: ['Date'] })
  vi.setSystemTime(new Date('2026-12-22T03:00:00Z'))
})
vi.mock('../../arts/base.ts', async (load) => {
  const real = await load<typeof import('../../arts/base.ts')>()
  // The app's own later arts are left out, so the pretend one is the only art that came after the first nine.
  const own = (xs: readonly ArtId[]) => real.firstNine(xs)
  const add = (xs: readonly ArtId[]) => [...own(xs), 'pretend' as ArtId]
  const base = { ...real.ART_BASE.ninestar, id: 'pretend', names: { ...real.ART_BASE.ninestar.names, short: { en: 'Pretend', th: 'สมมติ' } } }
  const ORDER = { ...Object.fromEntries(Object.entries(real.ORDER).map(([k, xs]) => [k, own(xs)])), info: add(real.ORDER.info), culture: add(real.ORDER.culture), articles: add(real.ORDER.articles) }
  return { ...real, ORDER, ART_IDS: ORDER.info, ART_BASE: { ...real.ART_BASE, pretend: base } }
})
vi.mock('../../arts/lateArts.ts', () => ({ LATE_ARTS: {} }))
vi.mock('../../arts/lateParts.ts', () => ({ LATE_PARTS: {} }))
vi.mock('../../arts/registry.ts', async (load) => {
  const real = await load<typeof import('../../arts/registry.ts')>()
  const { info, article } = real.ARTS.ninestar
  const { ART_BASE } = await import('../../arts/base.ts')
  return { ...real, ARTS: { ...real.ARTS, pretend: { ...ART_BASE['pretend' as 'ninestar'], info, article } } }
})
vi.mock('../../arts/views.ts', async (load) => {
  const real = await load<typeof import('../../arts/views.ts')>()
  return { ...real, ART_VIEWS: { ...real.ART_VIEWS, pretend: () => <p>The pretend reading</p> } }
})
import { act } from 'react'
import { createRoot, type Root } from 'react-dom/client'
import { SYSTEMS } from '../../systems/systems.ts'
import { SYSTEMS_TH } from '../../systems/systems.th.ts'
import type { ArtId } from '../../arts/ids.ts'
import { FIRST_NINE, ORDER } from '../../arts/base.ts'
import { _resetLensCache, getLensState, lensArts, setLens, toggled, wholeCultures, withArt, withoutArt, type Lens } from './lens.ts'
import { lensLabel, shortLensLabel } from './lensLabel.ts'
import { LensPanel } from './LensPanel.tsx'
import NewArtCard from './NewArtCard.tsx'
import { _resetNewArtsCache } from './newArts.ts'

const PRETEND = 'pretend' as ArtId
let root: Root | null = null
let box: HTMLDivElement
beforeAll(() => {
  ;(globalThis as unknown as { IS_REACT_ACT_ENVIRONMENT: boolean }).IS_REACT_ACT_ENVIRONMENT = true
  SYSTEMS.push({ ...SYSTEMS.find((s) => s.id === 'ninestar')!, id: PRETEND, name: 'Pretend art' })
  ;(SYSTEMS_TH as Record<string, unknown>).pretend = { ...SYSTEMS_TH.ninestar, name: 'ศาสตร์สมมติ' }
})
const clear = () => {
  act(() => root?.unmount())
  root = null
  box?.remove()
}
const forget = () => {
  _resetLensCache()
  _resetNewArtsCache()
}
afterEach(() => {
  clear()
  localStorage.clear()
  forget()
})
function show(el: React.ReactElement, saved: { lens: string; combine?: boolean; chosen?: boolean } | null, lang = 'en') {
  localStorage.setItem('bazi.lang.v1', lang)
  if (saved) localStorage.setItem('bazi.lens.v1', JSON.stringify({ combine: false, chosen: true, ...saved }))
  forget()
  box = document.createElement('div')
  document.body.append(box)
  root = createRoot(box)
  act(() => root!.render(el))
  return box.textContent!
}
const press = (label: string) => act(() => [...box.querySelectorAll('button')].find((b) => (b.querySelector('b') ?? b).textContent === label)!.click())
const card = (lens: string, more: object = {}, lang = 'en') => show(<NewArtCard hasPerson />, { lens, ...more }, lang)

describe('a choice saved before the new art came', () => {
  it.each(['all', 'culture:japanese', 'culture:thai', 'art:ninestar', 'mix:thai+japanese', 'family:east'])('%s holds what it held, and is offered the new art', (lens) => {
    expect(card(lens)).toContain('New: Pretend art')
    expect(lensArts(getLensState().lens)).not.toContain(PRETEND)
    const before = lensArts(getLensState().lens)
    press('Add it')
    expect(new Set(lensArts(getLensState().lens))).toEqual(new Set([...before, PRETEND]))
    // Once only, also after a restart.
    expect(box.textContent).toBe('')
    forget()
    clear()
    expect(show(<NewArtCard hasPerson />, null)).toBe('')
  })
  it('“Not now” changes nothing and is remembered', () => {
    card('culture:japanese')
    press('Not now')
    expect(getLensState().lens).toBe('culture:japanese')
    expect(JSON.parse(localStorage.getItem('bazi.newArts.v1')!)).toEqual({ pretend: 'left' })
    clear()
    expect(card('culture:japanese')).toBe('')
  })
  it('adding it to the first nine never signs anyone up for arts still to come', () => {
    const lens = withArt('all', PRETEND)
    expect(lens).toMatch(/^mix:/)
    expect(new Set(lensArts(lens))).toEqual(new Set([...FIRST_NINE, PRETEND]))
    expect(lensLabel(lens, 'en')).toBe('Everything')
    expect(shortLensLabel(lens, 'th')).toBe('ทั้งหมด')
    expect(withoutArt(lens, PRETEND)).toBe('all')
  })
})

describe('the card', () => {
  it('says what the art tells you and where it is from, in both languages', () => {
    const en = card('culture:thai')
    expect(en).toContain('A Japanese way of reading luck')
    expect(en).toContain('Quick, clear character types')
    expect(en).not.toContain('combined answers')
    clear()
    expect(card('culture:thai', { combine: true })).toContain('your combined answers will change on some days')
    clear()
    expect(card('culture:thai', { combine: true }, 'th')).toMatch(/มีศาสตร์ใหม่: ศาสตร์สมมติ.*ตำราญี่ปุ่น.*คำตอบรวมของบางวันจะเปลี่ยน/)
  })
  it('waits for the first-launch question, and in Thai for a birth date', () => {
    expect(show(<NewArtCard hasPerson />, null)).toBe('')
    clear()
    expect(show(<NewArtCard hasPerson={false} />, null, 'th')).toBe('')
    clear()
    expect(show(<NewArtCard hasPerson />, null, 'th')).toContain('มีศาสตร์ใหม่')
  })
  it('tells someone on every art that it is on, and can leave it out', () => {
    expect(card('world')).toContain('so it’s on already')
    press('Leave it out')
    expect(getLensState().lens).toBe('all')
    expect(box.textContent).toBe('')
  })
  it('isn’t shown for an art the person ticked for themselves, or for Everything chosen since', () => {
    for (const lens of ['mix:thai+art.pretend', 'world'] as Lens[]) {
      act(() => setLens(lens))
      expect(show(<NewArtCard hasPerson />, null)).toBe('')
      clear()
      localStorage.clear()
      forget()
    }
  })
})

describe('the panel, with an art that came later', () => {
  it('ticks it beside its culture, and a tap on the culture takes both off', () => {
    expect(wholeCultures('culture:japanese')).toEqual(['japanese'])
    expect(toggled('culture:japanese', 'art:pretend' as 'art:bazi')).toBe('mix:japanese+art.pretend')
    expect(toggled('mix:japanese+art.pretend', 'art:pretend' as 'art:bazi')).toBe('culture:japanese')
    expect(toggled('mix:thai+japanese+art.pretend', 'culture:japanese')).toBe('culture:thai')
    expect(toggled('mix:thai+japanese', 'culture:japanese')).toBe('culture:thai')
    // Someone who ticks Japanese now sees it has two arts, and gets both.
    expect(toggled('culture:thai', 'culture:japanese')).toBe('mix:thai+japanese+art.pretend')
    expect(ORDER.culture).toHaveLength(10)
  })
  it('has one Everything, which says when newer arts are still off', () => {
    show(<LensPanel lang="en" onClose={() => {}} />, { lens: 'all' })
    const pressed = () => [...box.querySelectorAll('.lens-choices > button.lens-row')].map((b) => [b.querySelector('b')!.textContent, b.getAttribute('aria-pressed')])
    expect(pressed()).toEqual([['Everything', 'mixed']])
    expect(box.querySelector('.lens-choices > .lens-row')!.textContent).toContain('9 of 10 arts are on')
    expect(box.textContent).not.toMatch(/first nine/i)
    press('Everything')
    expect(getLensState().lens).toBe('world')
    expect(pressed()).toEqual([['Everything', 'true']])
  })
})

// @vitest-environment happy-dom
// The honest lines on the look-things-up topics (J99, docs/world-2026/sections/fit.md W1): a page that
// has nothing for the choice says so, and a value a topic doesn't know never borrows another people's custom.
import { afterEach, beforeAll, describe, expect, it } from 'vitest'
import { act, type ReactElement } from 'react'
import { createRoot, type Root } from 'react-dom/client'
import { _resetPeopleCache } from '../people/people.ts'
import { visitKindOf } from '../sections/pray/firstVisit.ts'
import { thanksOf } from '../sections/pray/thanks.ts'
import type { Place } from '../sections/pray/types.ts'
import { SIGNS } from '../sections/signs/data.ts'
import type { Sign } from '../sections/signs/types.ts'
import { TIPS } from '../sections/house/data.ts'
import { _resetLensCache } from '../shared/lens/lens.ts'
import BirthdayPage from './birth/BirthdayPage.tsx'
import ChantsPage from './chants/ChantsPage.tsx'
import HousePage from './house/HousePage.tsx'
import NamesPage from './names/NamesPage.tsx'
import { orderedReadings } from './signs/filters.ts'

let root: Root | null = null
let box: HTMLDivElement
beforeAll(() => {
  ;(globalThis as unknown as { IS_REACT_ACT_ENVIRONMENT: boolean }).IS_REACT_ACT_ENVIRONMENT = true
})
const clear = () => {
  act(() => root?.unmount())
  root = null
  box?.remove()
}
afterEach(() => {
  clear()
  localStorage.clear()
  _resetLensCache()
})
function show(el: ReactElement, lens: string, lang = 'en'): string {
  if (root) clear()
  localStorage.setItem('bazi.lang.v1', lang)
  localStorage.setItem('bazi.lens.v1', JSON.stringify({ lens, combine: false, chosen: true }))
  _resetLensCache()
  _resetPeopleCache()
  box = document.createElement('div')
  document.body.append(box)
  root = createRoot(box)
  act(() => root!.render(el))
  return box.textContent!
}
const page = { go: () => {}, tabs: [] }

describe('a page that has only the Thai way', () => {
  // Chants and Lucky numbers have other peoples' entries too since J106, so they say which part is the Thai one.
  it.each([
    ['Chants', <ChantsPage key="p" {...page} />, 'The chants in these groups are the ones said in Thailand', 'บทในกลุ่มเหล่านี้เป็นบทที่สวดกันในไทย'],
    ['Lucky numbers', <NamesPage key="p" {...page} />, 'The checks on this page are done the Thai way', 'การเช็กเลขในหน้านี้เป็นแบบไทย'],
  ])('%s says so to someone who didn’t choose Thai, and nothing to a Thai reader', (_, el, en, th) => {
    expect(show(el, 'culture:western')).toContain(en)
    expect(show(el, 'mix:korean+japanese', 'th')).toContain(th)
    for (const lens of ['culture:thai', 'mix:thai+western', 'all']) expect(show(el, lens)).not.toContain(en)
  })
})

describe('Your birthday', () => {
  it('says which part is the Thai way to someone who didn’t choose Thai, now that other peoples’ customs stand beside it (J105)', () => {
    expect(show(<BirthdayPage {...page} />, 'culture:western')).toContain('the prayer and the chedi are the Thai way')
    expect(show(<BirthdayPage {...page} />, 'mix:korean+japanese', 'th')).toContain('พระธาตุเป็นแบบไทย')
    for (const lens of ['culture:thai', 'mix:thai+western', 'all']) expect(show(<BirthdayPage {...page} />, lens)).not.toContain('are the Thai way')
  })
})

describe('Lucky home', () => {
  it('says why it shows Thai and Chinese tips to someone who follows the West', () => {
    expect(show(<HousePage {...page} />, 'culture:western')).toContain('There are no Western home beliefs here yet, so you see the Thai and Chinese ones.')
    for (const lens of ['culture:thai', 'culture:indian', 'all']) {
      show(<HousePage {...page} />, lens)
      expect(box.querySelector('.lens-only'), lens).toBeNull()
    }
  })
  it('puts Korea’s one tip above the Thai and Chinese ones it always showed', () => {
    show(<HousePage {...page} />, 'culture:korean')
    const cards = [...box.querySelectorAll('.shelf-card strong')].map((x) => x.textContent)
    expect(cards[0]).toBe('Carry the rice cooker in first')
    expect(cards).toHaveLength(1 + TIPS.filter((t) => t.tradition === 'thai' || t.tradition === 'chinese').length)
  })
})

describe('a value a topic doesn’t know', () => {
  it('a new kind of place gets no first-visit steps and no advice about a promise', () => {
    for (const country of ['thailand', 'japan', 'india'] as const) {
      const p = { kind: 'open-air-shrine', country } as unknown as Place
      expect(visitKindOf(p)).toBeNull()
      expect(thanksOf(p)).toEqual({ lines: [], common: false, sources: [] })
    }
  })
  it('a new people’s reading of a sign comes after the known ones, never first', () => {
    const cat = SIGNS.find((s) => s.id === 'black-cat')!
    const s = { ...cat, readings: [{ ...cat.readings[0], tradition: 'martian' }, ...cat.readings] } as unknown as Sign
    expect(orderedReadings(s, 'thai').at(-1)!.tradition).toBe('martian')
    expect(orderedReadings(s, null).at(-1)!.tradition).toBe('martian')
  })
})

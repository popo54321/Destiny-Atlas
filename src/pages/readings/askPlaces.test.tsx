// @vitest-environment happy-dom
// Where "Ask AI" stands on Readings, Year ahead and Compatibility: each button copies its own part,
// and says what an AI needs to know with it (the art, the two people, the month).
import { act, type ReactElement } from 'react'
import { createRoot, type Root } from 'react-dom/client'
import { afterEach, beforeAll, describe, expect, it, vi } from 'vitest'
import ReadPage from './ReadPage.tsx'
import MatchPage from '../match/MatchPage.tsx'
import YearAheadPage from '../yearahead/YearAheadPage.tsx'
import { _resetPeopleCache } from '../../people/people.ts'
import { _resetLensCache } from '../../shared/lens/lens.ts'

vi.mock('../../shared/useInSteps.ts', () => import('../../shared/atOnce.ts'))

const place = { name: 'Bangkok', country: 'Thailand', latitude: 13.75, longitude: 100.5, timeZone: 'Asia/Bangkok' }
const form = (name: string, date: string) => ({ name, date, time: '09:31', timeUnknown: false, place, manualZone: '', manualLongitude: '', manualLatitude: '', gender: 'male', useTrueSolarTime: false, ziHourRule: 'next-day' })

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

function show(el: ReactElement, lens: string) {
  localStorage.setItem('bazi.lang.v1', 'en')
  localStorage.setItem('bazi.lens.v1', JSON.stringify({ lens, combine: false, chosen: true }))
  const people = [form('Po', '1994-04-15'), form('Qi', '1996-08-20')].map((f, i) => ({ id: `p${i}`, form: f, updated: '2026-12-01T00:00:00.000Z' }))
  localStorage.setItem('bazi.people.v1', JSON.stringify({ people, activeId: 'p0', meId: 'p0' }))
  _resetPeopleCache()
  _resetLensCache()
  box = document.createElement('div')
  document.body.append(box)
  root = createRoot(box)
  act(() => root!.render(el))
}
/** Every button by its name, and the text it copies. */
function asked(inside: Element = box): { name: string; text: string }[] {
  return [...inside.querySelectorAll<HTMLButtonElement>('.ask-ai-btn')].map((b) => {
    act(() => b.click())
    const text = document.querySelector('.ask-ai-text')!.textContent!
    act(() => document.querySelector<HTMLButtonElement>('.sheet-done')!.click())
    return { name: b.getAttribute('aria-label')!.replace(/^Ask AI about(?: the whole page| all of this)?: /, ''), text }
  })
}
const find = (all: { name: string; text: string }[], name: string) => {
  const one = all.filter((x) => x.name === name)
  expect(one, name).toHaveLength(1)
  return one[0].text
}

describe('Ask AI on the reading pages', () => {
  it('has one for the main results of a culture, with the names of its arts', () => {
    show(<ReadPage onEdit={() => {}} />, 'culture:chinese')
    expect(find(asked(), 'Chinese tradition: Read together')).toMatch(/### Bazi[\s\S]*### Zi Wei/)
  })
  it('has one for the whole chart of an art and for each of its cards', () => {
    show(<ReadPage onEdit={() => {}} />, 'art:bazi')
    act(() => box.querySelector<HTMLButtonElement>('#art-bazi .art-toggle')!.click())
    const all = asked(box.querySelector('#art-bazi')!)
    const pillars = find(all, 'Four pillars')
    expect(pillars).toContain('Part of: Bazi')
    expect(pillars).toMatch(/\|\s+\| Hour/)
    expect(pillars).not.toContain('ten-year')
    // The tappable ten-year cards are part of the reading, though each is a button.
    expect(find(all, 'Your life in ten-year periods (luck pillars 大運)')).toMatch(/2021–2031.*age 27/)
    const whole = find(all, 'The chart behind this reading')
    expect(whole).toContain('Four pillars')
    expect(whole).toMatch(/2021–2031.*age 27/)
    expect(whole).not.toContain('Copy for Claude')
  })
  it('has one for the year and one for each month', () => {
    show(<YearAheadPage />, 'culture:chinese')
    const months = [...box.querySelectorAll('.ya-month')]
    expect(months).toHaveLength(12)
    const label = months[1].querySelector('.ya-month-name b')!.textContent!
    const other = months[2].querySelector('.ya-month-name b')!.textContent!
    const month = find(asked(months[1]), label)
    expect(month).toContain('Part of: Year ahead')
    expect(month).not.toContain(other)
    const year = find(asked(box.querySelector('.ya-year')!), 'Year ahead')
    for (const m of months) expect(year).toContain(m.querySelector('.ya-month-name b')!.textContent!)
    expect(year).not.toContain('Print')
  })
  it('names both people on Compatibility, and gives the advice in full on each art’s card', () => {
    show(<MatchPage />, 'culture:chinese')
    const cards = [...box.querySelectorAll('.mt-art')]
    for (const c of cards) {
      const [{ text }, ...more] = asked(c)
      expect(more).toEqual([])
      expect(text).toContain('Po: born 1994-04-15')
      expect(text).toContain('Qi: born 1996-08-20')
      expect(text).toContain('Part of: Po and Qi · Partner or marriage')
      expect(text).not.toContain('see the advice above')
    }
    const whole = asked(box.querySelector('.mt-summary')!)
    expect(whole.map((x) => x.name)).toEqual(['Compatibility'])
    for (const c of cards) expect(whole[0].text).toContain(c.querySelector('.mt-headline b')!.textContent!.trim())
  })
})

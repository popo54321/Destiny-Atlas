// @vitest-environment happy-dom
// The Korean year card (ROADMAP J89): the careful years first, the year by birth animal with the person's
// own chart under it, and nothing frightening in either language.
import { afterEach, beforeAll, beforeEach, describe, expect, it, vi } from 'vitest'
import { act } from 'react'
import { createRoot, type Root } from 'react-dom/client'
import { computeChart, type ChartInput } from '../../chart/engine/chart.ts'
import { setLang } from '../../i18n/lang.ts'
import { animalYear, type AnimalYear } from '../../arts/saju/koreanYear.ts'
import { CAREFUL_YEARS_WORDS } from '../../sections/small/carefulYearsWords.ts'
import CarefulYears from './CarefulYears.tsx'

let root: Root | null = null
let box: HTMLDivElement
beforeAll(() => {
  ;(globalThis as unknown as { IS_REACT_ACT_ENVIRONMENT: boolean }).IS_REACT_ACT_ENVIRONMENT = true
})
beforeEach(() => {
  vi.useFakeTimers({ toFake: ['Date'], now: new Date('2026-12-22T05:00:00Z') })
})
afterEach(() => {
  act(() => root?.unmount())
  box?.remove()
  vi.useRealTimers()
  setLang('en')
})
function show(year: number, month: number, day: number, lang: 'en' | 'th' = 'en') {
  setLang(lang)
  const birth = { year, month, day }
  const chart = computeChart({ date: birth, timeZone: 'Asia/Bangkok', longitude: 100.5, latitude: 13.75, gender: 'male', useTrueSolarTime: false, ziHourRule: 'next-day' } as ChartInput)
  box = document.createElement('div')
  document.body.append(box)
  root = createRoot(box)
  act(() => root!.render(<CarefulYears birth={birth} chart={chart} />))
  for (const d of box.querySelectorAll('details'))
    act(() => {
      d.open = true
      d.dispatchEvent(new Event('toggle'))
    })
  return box.textContent!
}

describe('Korea’s three careful years', () => {
  it('says when they are, or which one this is', () => {
    expect(show(1994, 4, 15)).toMatch(/^Your next three careful years are 2028 to 2030\. They run from Friday 4 February 2028/)
    act(() => root!.unmount())
    expect(show(1999, 7, 1)).toMatch(/^You are in the second of your three careful years, 2025 to 2027\./)
  })
  it('reads the animal’s year for this year and the next, and puts the person’s own chart above it', () => {
    const text = show(1990, 5, 5)
    expect(text).toContain('2027, year of the GoatPeople open doors for you.')
    expect(text.match(/Your own chart counts for more/g)).toHaveLength(2)
    expect(text).toContain('All twelve animals in 2027')
    expect(text).toContain('on the east and west sides of a home')
    expect(text).not.toContain('In daily life Koreans')
  })
  it('tells someone born between the two new years which animal others give them', () => {
    // 10 February 1994 was lunar New Year; 입춘 was on the 4th.
    expect(show(1994, 2, 6)).toContain('born in the year of the Rooster')
  })
  it('reads in Thai, with the Buddhist year and no frightening word', () => {
    const text = show(1994, 4, 15, 'th')
    expect(text).toContain('สามปีที่ต้องระวังรอบหน้าของคุณคือปี 2571 ถึง 2573')
    for (const lang of ['en', 'th'] as const) {
      const w = CAREFUL_YEARS_WORDS[lang]
      const kinds = Object.keys(w.animal) as AnimalYear[]
      expect(kinds).toContain(animalYear('午', 2027))
      expect([w.calm, ...w.todo, ...Object.values(w.animal), ...Object.values(w.own), ...w.customs].join(' ')).not.toMatch(/disaster|death|die|illness|curse|ตาย|เคราะห์ร้าย|หายนะ|ป่วย/)
    }
  })
})

// @vitest-environment happy-dom
// The Mongolian card and the Tibetan art's directions on the page (ROADMAP J60): the count can be changed, and no walking direction is given.
import { afterEach, beforeAll, describe, expect, it, vi } from 'vitest'
import { act, type ReactNode } from 'react'
import { createRoot, type Root } from 'react-dom/client'
import { computeChart } from '../../chart/engine/chart.ts'
import { setLang } from '../../i18n/lang.ts'
import { LATE_PARTS } from '../../arts/lateParts.ts'
import { MongolianSeat } from './MongolianSeat.tsx'

const chart = computeChart({ date: { year: 1990, month: 6, day: 1 }, time: null, timeZone: 'Asia/Bangkok', gender: 'female', useTrueSolarTime: false, ziHourRule: 'next-day' })
let root: Root
let box: HTMLDivElement
beforeAll(() => {
  ;(globalThis as unknown as { IS_REACT_ACT_ENVIRONMENT: boolean }).IS_REACT_ACT_ENVIRONMENT = true
})
afterEach(() => {
  act(() => root.unmount())
  box.remove()
  vi.useRealTimers()
  setLang('en')
})
function show(node: ReactNode, lang: 'en' | 'th' = 'en') {
  vi.useFakeTimers({ toFake: ['Date'], now: new Date('2026-12-22T05:00:00Z') })
  setLang(lang)
  box = document.createElement('div')
  document.body.append(box)
  root = createRoot(box)
  act(() => root.render(node))
}
const tap = (text: string) => act(() => [...box.querySelectorAll('button')].find((b) => b.textContent === text)!.click())

describe('the seat of the year', () => {
  it('opens on the count of the birth details, and gives the other for a tap', () => {
    show(<MongolianSeat birth={chart.input.date} chart={chart} />)
    expect(box.textContent).toContain('Your seat this year: Fire')
    expect(box.querySelector('[aria-pressed="true"]')!.textContent).toBe('Woman’s count')
    tap('Man’s count')
    expect(box.textContent).toContain('Your seat this year: Water')
    expect(box.textContent).toContain('Six of the eight seats share this advice.')
    expect(box.textContent).not.toMatch(/\b(north|south|east|west)\b/i)
  })
  it('reads in Thai', () => {
    show(<MongolianSeat birth={chart.input.date} chart={chart} />, 'th')
    expect(box.textContent).toContain('ที่นั่งของคุณปีนี้: ไฟ')
    expect(box.textContent).not.toMatch(/[A-Za-z]{4,}(?!.*(GoGo|Berzin))/)
  })
  it('changes the Tibetan directions the same way', async () => {
    const { View } = await LATE_PARTS.tibetan()
    show(<View chart={chart} personId="me" />)
    expect(box.textContent).toContain('Your sign for the year is Fire')
    tap('Man’s count')
    expect(box.textContent).toContain('Your sign for the year is Water')
    expect(box.querySelector('.tb-dirs')!.textContent).toMatch(/^Best: south/)
  })
})

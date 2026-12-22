// @vitest-environment happy-dom
// The ten-year cards of the Chinese and Korean readings (Po, 22 December 2026: only three showed on a
// phone, the strip would not scroll, and the Korean cards could not be tapped).
import { act } from 'react'
import { createRoot, type Root } from 'react-dom/client'
import { afterEach, describe, expect, it } from 'vitest'
import { computeChart } from '../chart/engine/chart.ts'
import ChartView from './bazi/ChartView.tsx'
import SajuView from './saju/SajuView.tsx'

const chart = computeChart({ useTrueSolarTime: false, ziHourRule: 'next-day', date: { year: 1994, month: 4, day: 15 }, time: { hour: 9, minute: 31 }, timeZone: 'Asia/Bangkok', longitude: 100.5, latitude: 13.75, gender: 'male' })
;(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true

let root: Root | null = null
afterEach(() => {
  act(() => root?.unmount())
  document.body.innerHTML = ''
})

describe('ten-year cards', () => {
  for (const [name, view, table] of [
    ['Chinese', <ChartView key="cn" chart={chart} currentYear={new Date().getFullYear()} />, '.luck-years'],
    ['Korean', <SajuView key="ko" chart={chart} />, '.saju-years'],
  ] as const)
    it(`${name}: every period is there, youngest first, and a tap opens its ten years`, () => {
      const box = document.body.appendChild(document.createElement('div'))
      root = createRoot(box)
      act(() => root!.render(view))
      const cards = [...box.querySelectorAll<HTMLButtonElement>('.period')]
      expect(cards).toHaveLength(chart.luck.pillars.length)
      const from = cards.map((c) => Number(/\d{4}/.exec(c.textContent!)![0]))
      expect(from).toEqual(chart.luck.pillars.map((l) => l.startYear))
      const years = () => [...box.querySelectorAll(`${table} tbody tr`)].map((r) => Number(r.querySelector('td')!.textContent!.slice(0, 4)))
      const before = years()
      act(() => cards[5].click())
      expect(cards[5].getAttribute('aria-pressed')).toBe('true')
      expect(years()).toEqual(Array.from({ length: 10 }, (_, i) => from[5] + i))
      act(() => cards[5].click())
      expect(years()).toEqual(before)
    })
})

it('no strip that scrolls sideways runs its flex line backwards: what overflows could never be reached', () => {
  const sheets = Object.entries(import.meta.glob<string>('/src/**/*.css', { query: '?raw', import: 'default', eager: true }))
  expect(sheets.length).toBeGreaterThan(20)
  for (const [f, css] of sheets)
    for (const rule of css.match(/\{[^{}]*\}/g) ?? [])
      if (/overflow(-x)?:\s*(auto|scroll)/.test(rule)) expect(rule, f).not.toMatch(/-reverse|justify-content:\s*(flex-)?(end|center)/)
})

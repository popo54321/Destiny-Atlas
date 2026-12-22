// @vitest-environment happy-dom
// The festivals and holy days on the Today tab (J39): only the traditions in the choice
// of what to see, today's and tomorrow's, or the next one within a week.
import { afterEach, beforeAll, describe, expect, it, vi } from 'vitest'
import { act } from 'react'
import { createRoot, type Root } from 'react-dom/client'
import HolyDays from './HolyDays.tsx'
import { _resetLensCache } from '../../shared/lens/lens.ts'
import { clearFestivalAsk, peekFestivalAsk } from '../festivals/handoff.ts'

let root: Root | null = null
let box: HTMLDivElement
beforeAll(() => {
  ;(globalThis as unknown as { IS_REACT_ACT_ENVIRONMENT: boolean }).IS_REACT_ACT_ENVIRONMENT = true
})
afterEach(() => {
  act(() => root?.unmount())
  root = null
  box?.remove()
  localStorage.clear()
  _resetLensCache()
  clearFestivalAsk()
  vi.useRealTimers()
})
function show(day: string, lens: string, lang: 'en' | 'th' = 'en') {
  vi.useFakeTimers({ toFake: ['Date'] })
  // Ten in the morning in Bangkok.
  vi.setSystemTime(new Date(`${day}T03:00:00Z`))
  localStorage.setItem('bazi.lang.v1', lang)
  localStorage.setItem('bazi.lens.v1', JSON.stringify({ lens, combine: false, chosen: true }))
  _resetLensCache()
  box = document.createElement('div')
  document.body.append(box)
  root = createRoot(box)
  act(() => root!.render(<HolyDays />))
}

describe('festivals on Today', () => {
  it('names today’s holy day with one easy thing to do, and opens it', () => {
    show('2026-12-24', 'culture:thai')
    const link = box.querySelector('a')!
    expect(link.textContent).toMatch(/^Today .*holy day/i)
    expect(box.textContent).toContain('monk’s bowl')
    act(() => link.click())
    expect(peekFestivalAsk()).toEqual({ id: 'wan-phra', year: 2026 })
  })

  it('follows the choice of what to see', () => {
    show('2026-12-22', 'culture:korean')
    expect(box.textContent).toContain('Dongji')
    expect(box.textContent).not.toContain('Winter Solstice Festival')
  })

  it('looks a week ahead when today and tomorrow have none, and shows nothing past that', () => {
    show('2026-11-20', 'culture:thai')
    expect(box.textContent).toMatch(/In 4 days .*Loy Krathong/)
    act(() => root!.unmount())
    show('2027-01-10', 'culture:thai')
    expect(box.innerHTML).toBe('')
  })

  it('reads in Thai', () => {
    show('2026-12-24', 'culture:thai', 'th')
    expect(box.textContent).toContain('วันนี้')
    expect(box.textContent).toContain('ใส่บาตรตอนเช้า')
  })
})

// @vitest-environment happy-dom
// The back-to-the-top button: hidden near the top, shown further down, and
// back at the top when tapped.
import { describe, expect, it, vi } from 'vitest'
import { act } from 'react'
import { box, draw } from '../testing/page.tsx'
import BackToTop from './BackToTop.tsx'
import { farDown } from './farDown.ts'


const scrollTo = (y: number) => {
  Object.defineProperty(window, 'scrollY', { value: y, configurable: true })
  act(() => {
    window.dispatchEvent(new Event('scroll'))
  })
}

describe('BackToTop', () => {
  it('waits until the page is a screen and a half down', () => {
    expect(farDown(0, 800)).toBe(false)
    expect(farDown(1200, 800)).toBe(false)
    expect(farDown(1201, 800)).toBe(true)
  })
  it('shows when far down and scrolls back up when tapped', () => {
    Object.defineProperty(window, 'innerHeight', { value: 800, configurable: true })
    scrollTo(0)
    draw(<BackToTop />)
    expect(box.querySelector('.to-top')).toBeNull()
    scrollTo(3000)
    const button = box.querySelector<HTMLButtonElement>('.to-top')!
    expect(button.getAttribute('aria-label')).toBeTruthy()
    let asked: unknown = null
    window.scrollTo = ((o: ScrollToOptions) => {
      asked = o.top
    }) as typeof window.scrollTo
    act(() => button.click())
    expect(asked).toBe(0)
  })
  it('leaves the text alone once the page is still, and comes back when it moves', () => {
    vi.useFakeTimers()
    Object.defineProperty(window, 'innerHeight', { value: 800, configurable: true })
    draw(<BackToTop />)
    scrollTo(3000)
    expect(box.querySelector('.to-top')).not.toBeNull()
    act(() => void vi.advanceTimersByTime(3100))
    expect(box.querySelector('.to-top')).toBeNull()
    scrollTo(3010)
    expect(box.querySelector('.to-top')).not.toBeNull()
    vi.useRealTimers()
  })
})

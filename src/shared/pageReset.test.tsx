// @vitest-environment happy-dom
// "Reset this page's view" clears that page's own saved choices, whatever they hold, and nothing a person typed.
import { act } from 'react'
import { createRoot } from 'react-dom/client'
import { expect, it, vi } from 'vitest'
import { KEYS, readJson } from '../core/store/index.ts'
import PageGuard from './PageGuard.tsx'

function Calendar() {
  if (readJson<unknown>(KEYS.thaiCalendar, null)) throw new Error('bad month')
  return <p>fine</p>
}

it('lets a calendar that stumbles over its saved month open again', () => {
  vi.stubGlobal('IS_REACT_ACT_ENVIRONMENT', true)
  const noise = vi.spyOn(console, 'error').mockImplementation(() => {})
  localStorage.setItem(KEYS.thaiCalendar, '{"month":"x"}')
  localStorage.setItem(KEYS.people, 'mine')
  localStorage.setItem(KEYS.match, 'other page')
  const box = document.createElement('div')
  const root = createRoot(box)
  act(() => root.render(<PageGuard page="calendar"><Calendar /></PageGuard>))
  const button = [...box.querySelectorAll('button')].find((b) => b.textContent!.startsWith('Reset'))!
  act(() => button.click())
  expect(box.textContent).toBe('fine')
  expect([KEYS.people, KEYS.match].map((k) => localStorage.getItem(k))).toEqual(['mine', 'other page'])
  act(() => root.unmount())
  noise.mockRestore()
  vi.unstubAllGlobals()
})

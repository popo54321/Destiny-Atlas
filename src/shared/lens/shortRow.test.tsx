// @vitest-environment happy-dom
// The Short readings row in "What to see" (J99): there once the sections have a tab `short` (J98), and
// not before. A stand-in tab is used here, so the test holds with or without the real page.
import { afterEach, expect, it, vi } from 'vitest'
const tabs = vi.hoisted(() => ({ list: [] as object[] }))
vi.mock('../../sections/registry.ts', () => ({ SECTIONS: [{ tabs: tabs.list }], TAB_ORDER: [] }))
import { act } from 'react'
import { createRoot } from 'react-dom/client'

afterEach(() => vi.resetModules())

async function panel(): Promise<HTMLAnchorElement | null> {
  ;(globalThis as unknown as { IS_REACT_ACT_ENVIRONMENT: boolean }).IS_REACT_ACT_ENVIRONMENT = true
  const { LensChoices } = await import('./LensPanel.tsx')
  const box = document.createElement('div')
  const root = createRoot(box)
  act(() => root.render(<LensChoices lang="en" />))
  const row = box.querySelector<HTMLAnchorElement>('.lens-short')
  act(() => root.unmount())
  return row
}

it('is left out while there is no page to open', async () => {
  expect(await panel()).toBeNull()
})
it('opens the page, by its own name, once there is one', async () => {
  tabs.list.push({ id: 'short', icon: '📜', label: { en: 'Short readings', th: 'คำทำนายสั้นๆ' }, note: { en: 'Small arts', th: 'ศาสตร์เล็กๆ' } })
  const row = await panel()
  expect(row!.getAttribute('href')).toBe('#short')
  expect(row!.textContent).toContain('Short readings')
})

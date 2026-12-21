// @vitest-environment happy-dom
// The panel that rises from the bottom (ROADMAP J18): it opens over the page, stops the page
// scrolling, and closes with Done, the dimmed page, Escape, a drag down or the back button.
import { afterEach, beforeAll, describe, expect, it } from 'vitest'
import { act, useState } from 'react'
import { createRoot, type Root } from 'react-dom/client'
import { Sheet } from './Sheet.tsx'
import { closeTopSheet } from './sheetStack.ts'
import { closeNewestPanel, openPanels } from '../../app/back.ts'

let root: Root | null = null
let box: HTMLDivElement
beforeAll(() => {
  ;(globalThis as unknown as { IS_REACT_ACT_ENVIRONMENT: boolean }).IS_REACT_ACT_ENVIRONMENT = true
})
afterEach(() => {
  act(() => root?.unmount())
  root = null
  box?.remove()
})

function Page() {
  const [open, setOpen] = useState(false)
  return (
    <>
      <button onClick={() => setOpen(true)}>Open</button>
      <Sheet open={open} onClose={() => setOpen(false)} title="Choices" done="Done">
        <p>Inside</p>
      </Sheet>
    </>
  )
}

function show() {
  box = document.createElement('div')
  document.body.append(box)
  root = createRoot(box)
  act(() => root!.render(<Page />))
  act(() => box.querySelector('button')!.click())
}
const sheet = () => box.querySelector<HTMLElement>('.sheet')
const press = (el: Element, type: string, clientY: number) =>
  act(() => {
    el.dispatchEvent(new PointerEvent(type, { bubbles: true, clientY, pointerId: 1 }))
  })

describe('the bottom panel', () => {
  it('opens as a dialog and keeps the page from scrolling', () => {
    show()
    expect(sheet()!.getAttribute('role')).toBe('dialog')
    expect(sheet()!.getAttribute('aria-label')).toBe('Choices')
    expect(sheet()!.textContent).toContain('Inside')
    expect(document.body.style.overflow).toBe('hidden')
    act(() => [...box.querySelectorAll('button')].find((b) => b.textContent === 'Done')!.click())
    expect(sheet()).toBeNull()
    expect(document.body.style.overflow).toBe('')
  })

  it('closes on the dimmed page and on Escape', () => {
    show()
    act(() => box.querySelector<HTMLElement>('.sheet-backdrop')!.click())
    expect(sheet()).toBeNull()
    act(() => box.querySelector('button')!.click())
    act(() => {
      window.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }))
    })
    expect(sheet()).toBeNull()
  })

  it('closes on a long drag down, not a short one', () => {
    show()
    const handle = box.querySelector('.sheet-handle')!
    press(handle, 'pointerdown', 100)
    press(handle, 'pointermove', 130)
    expect(sheet()!.style.transform).toBe('translateY(30px)')
    press(handle, 'pointerup', 130)
    expect(sheet()).not.toBeNull()
    press(handle, 'pointerdown', 100)
    press(handle, 'pointermove', 220)
    press(handle, 'pointerup', 220)
    expect(sheet()).toBeNull()
  })

  it('lets the back button close it first', () => {
    show()
    let closed = false
    act(() => {
      closed = closeTopSheet()
    })
    expect(closed).toBe(true)
    expect(sheet()).toBeNull()
    expect(closeTopSheet()).toBe(false)
  })

  it("is closed by the app's Android back button before it steps back a screen", () => {
    show()
    expect(openPanels()).toBe(1)
    let closed = false
    act(() => {
      closed = closeNewestPanel()
    })
    expect(closed).toBe(true)
    expect(sheet()).toBeNull()
    expect(openPanels()).toBe(0)
  })
})

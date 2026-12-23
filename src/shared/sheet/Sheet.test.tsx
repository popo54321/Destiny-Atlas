// @vitest-environment happy-dom
// The panel that rises from the bottom (ROADMAP J18): it opens over the page, stops the page
// scrolling, and closes with Done, the dimmed page, Escape, a drag down or the back button.
import { afterEach, beforeAll, describe, expect, it } from 'vitest'
import { act, useState } from 'react'
import { createRoot, type Root } from 'react-dom/client'
import { Sheet } from './Sheet.tsx'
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

  it('takes the focus, keeps Tab inside, and gives the focus back', () => {
    show()
    const [open, done] = [box.querySelector('button')!, box.querySelector<HTMLElement>('.sheet-done')!]
    act(() => done.click())
    open.focus()
    act(() => open.click())
    expect(document.activeElement).toBe(sheet())
    const tab = (shiftKey = false) => {
      const e = new KeyboardEvent('keydown', { key: 'Tab', shiftKey, bubbles: true, cancelable: true })
      document.activeElement!.dispatchEvent(e)
      return e.defaultPrevented
    }
    // From the panel itself Tab goes on by itself; Shift and Tab would leave it, so it goes to the end.
    expect(tab()).toBe(false)
    expect(tab(true)).toBe(true)
    expect(document.activeElement!.textContent).toBe('Done')
    // The only button is the last and the first.
    expect(tab()).toBe(true)
    expect(document.activeElement!.textContent).toBe('Done')
    act(() => box.querySelector<HTMLElement>('.sheet-done')!.click())
    expect(document.activeElement).toBe(open)
  })

  it('opens over another: Escape closes the newest, and the page stays still until both are closed', () => {
    function Two() {
      const [n, setN] = useState(2)
      return [1, 2].map((k) => <Sheet key={k} open={n >= k} onClose={() => setN(k - 1)} title={`Sheet ${k}`} done="Done">{null}</Sheet>)
    }
    box = document.createElement('div')
    document.body.append(box)
    root = createRoot(box)
    act(() => root!.render(<Two />))
    const escape = () => act(() => void window.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' })))
    const titles = () => [...box.querySelectorAll('.sheet')].map((x) => x.getAttribute('aria-label'))
    escape()
    expect(titles()).toEqual(['Sheet 1'])
    expect(document.body.style.overflow).toBe('hidden')
    escape()
    expect(titles()).toEqual([])
    expect(document.body.style.overflow).toBe('')
    // Both gone at once, as when the page is left.
    act(() => root!.render(<Two key="again" />))
    expect(document.body.style.overflow).toBe('hidden')
    act(() => root!.render(null))
    expect(document.body.style.overflow).toBe('')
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

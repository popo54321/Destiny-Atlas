// @vitest-environment happy-dom
// The computer layout (ROADMAP J21): which layout each width gets, and the shell on a computer:
// a sidebar with the person, "What to see", the five places and the items of More, no bottom bar,
// and each page inside main.page-<tab> > .page-body (src/app/wide.css relies on these).
import { afterEach, beforeAll, describe, expect, it } from 'vitest'
import { act } from 'react'
import { createRoot, type Root } from 'react-dom/client'
import App from '../App.tsx'
import { COMPUTER_MIN, TABLET_MIN, currentLayout, layoutFor } from './layout.ts'
import { MORE_ORDER } from './places.ts'
import { ZOOM_CLASS } from '../install/phoneFix.ts'

type HappyWindow = { happyDOM: { setViewport: (v: { width: number; height: number }) => void } }
const resize = (width: number) => (window as unknown as HappyWindow).happyDOM.setViewport({ width, height: 900 })

describe('which layout a width gets', () => {
  it('gives phones the phone layout, tablets the phone layout with roomier cards, and computers their own', () => {
    expect(layoutFor(360)).toBe('phone')
    expect(layoutFor(390)).toBe('phone')
    expect(layoutFor(TABLET_MIN - 1)).toBe('phone')
    expect(layoutFor(TABLET_MIN)).toBe('tablet')
    expect(layoutFor(820)).toBe('tablet')
    expect(layoutFor(COMPUTER_MIN - 1)).toBe('tablet')
    expect(layoutFor(COMPUTER_MIN)).toBe('computer')
    expect(layoutFor(1280)).toBe('computer')
    expect(layoutFor(Number.NaN)).toBe('phone')
  })
  it('keeps the phone layout on a phone asking for the desktop site', () => {
    expect(layoutFor(980, true)).toBe('phone')
    expect(layoutFor(1280, true)).toBe('phone')
  })
  it('reads the window', () => {
    resize(1280)
    expect(currentLayout()).toBe('computer')
    document.documentElement.classList.add(ZOOM_CLASS)
    expect(currentLayout()).toBe('phone')
    document.documentElement.classList.remove(ZOOM_CLASS)
    resize(800)
    expect(currentLayout()).toBe('tablet')
    resize(390)
    expect(currentLayout()).toBe('phone')
  })
})

describe('the shell on a computer', () => {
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
    resize(390)
  })
  function show(hash: string, width: number, lang: 'en' | 'th' = 'en') {
    resize(width)
    localStorage.setItem('bazi.lang.v1', lang)
    history.replaceState(null, '', hash ? `#${hash}` : '#')
    box = document.createElement('div')
    document.body.append(box)
    root = createRoot(box)
    act(() => root!.render(<App />))
  }
  const places = () => [...box.querySelectorAll<HTMLButtonElement>('.side-places > li > .side-place')]
  const items = () => [...box.querySelectorAll<HTMLButtonElement>('.side-more .side-item')]
  /** A sidebar button's label, without its icon. */
  const label = (b: Element) => b.querySelector('span:not(.side-icon)')?.textContent
  const current = () => [...box.querySelectorAll('.side-nav [aria-current="page"]')].map(label)

  it.each([
    ['en', ['Today', 'Me', 'Calendar', 'Together', 'More'], 'Settings', 'Skip to the page'],
    ['th', ['วันนี้', 'ดวงของฉัน', 'ปฏิทิน', 'ดวงคู่', 'เพิ่มเติม'], 'ตั้งค่า', 'ข้ามไปที่เนื้อหา'],
  ] as const)('draws the sidebar in place of the header and the bottom bar, in %s', (lang, labels, last, skip) => {
    show('today', 1280, lang)
    expect(box.querySelector('.app')?.classList.contains('layout-computer')).toBe(true)
    expect(box.querySelector('nav.bottom-bar')).toBeNull()
    expect(box.querySelector('.app-header')).toBeNull()
    expect(box.querySelector('.to-top')).toBeNull()
    // The person and "What to see" at the top of the sidebar.
    expect(box.querySelector('.side-who .avatar-button.with-name')).not.toBeNull()
    expect(box.querySelector('.side-who .lens-pill')).not.toBeNull()
    expect(places().map(label)).toEqual(labels)
    // Every item of More, listed under More, in the More page's order.
    expect(items()).toHaveLength(MORE_ORDER.length)
    expect(label(items().at(-1)!)).toBe(last)
    expect(box.querySelector('.skip-link')?.textContent).toBe(skip)
  })
  it('puts the page inside main.page-<tab> > .page-body', () => {
    show('match', 1280)
    expect(box.querySelector('main.page-match > .page-body')).not.toBeNull()
  })
  it('marks where you are and moves between pages', () => {
    show('today', 1280)
    expect(current()).toEqual(['Today'])
    act(() => places()[1].click())
    expect(location.hash).toBe('#read')
    expect(current()).toEqual(['Me'])
    act(() => items().find((b) => label(b) === 'Settings')!.click())
    expect(location.hash).toBe('#settings')
    // Only the item is marked: More itself is marked on the More page.
    expect(current()).toEqual(['Settings'])
    act(() => places()[4].click())
    expect(location.hash).toBe('#more')
    expect(current()).toEqual(['More'])
  })
  it('shows the person in the sidebar and opens the panel to switch person', () => {
    show('today', 1280)
    const who = box.querySelector<HTMLButtonElement>('.side-who .avatar-button')!
    expect(who.textContent).toContain('Reading for')
    act(() => who.click())
    expect(box.querySelector('.moo-sheet[role="dialog"]')).not.toBeNull()
    act(() => {
      window.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }))
    })
    expect(box.querySelector('.moo-sheet[role="dialog"]')).toBeNull()
  })
  it('jumps past the sidebar to the page', () => {
    show('today', 1280)
    act(() => box.querySelector<HTMLButtonElement>('.skip-link')!.click())
    expect(document.activeElement).toBe(box.querySelector('main'))
  })
  it('keeps the phone layout on a phone and on a tablet', () => {
    show('today', 390)
    expect(box.querySelector('.side-bar')).toBeNull()
    expect(box.querySelector('nav.bottom-bar')).not.toBeNull()
    expect(box.querySelector('.app')?.className).toBe('app')
    act(() => root?.unmount())
    box.remove()
    show('today', 820)
    expect(box.querySelector('.side-bar')).toBeNull()
    expect(box.querySelector('nav.bottom-bar')).not.toBeNull()
    expect(box.querySelector('.app')?.className).toBe('app layout-tablet')
  })
  it('changes layout when the window is resized', () => {
    show('today', 390)
    expect(box.querySelector('nav.bottom-bar')).not.toBeNull()
    act(() => resize(1280))
    expect(box.querySelector('.side-bar')).not.toBeNull()
    expect(box.querySelector('nav.bottom-bar')).toBeNull()
  })
})

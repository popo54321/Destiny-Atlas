// @vitest-environment happy-dom
// Android's back button steps back through screens instead of closing the app (ROADMAP
// J17): it closes an open panel first, then goes back one screen, then to the home page,
// and only closes the app from the home page with nothing left to go back to.
import { afterEach, beforeAll, describe, expect, it, vi } from 'vitest'
import { act } from 'react'
import { createRoot, type Root } from 'react-dom/client'
import { backStep, depthOf, depthState } from './back.ts'
import { initialOf } from './initial.ts'
import { MORE_ORDER, moreTabs, placeOf } from './places.ts'

const native = vi.hoisted(() => ({ on: false, back: null as null | (() => void), exit: vi.fn() }))
vi.mock('../install/native.ts', async (load) => ({ ...(await load<typeof import('../install/native.ts')>()), isNative: () => native.on }))
vi.mock('@capacitor/app', () => ({
  App: {
    addListener: async (event: string, fn: () => void) => {
      if (event === 'backButton') native.back = fn
      return { remove: async () => {} }
    },
    exitApp: native.exit,
  },
}))

describe('what the back button does', () => {
  it('closes a panel, then goes back, then home, then exits', () => {
    expect(backStep({ panels: 1, depth: 3, tab: 'year', home: 'home' })).toBe('close')
    expect(backStep({ panels: 0, depth: 3, tab: 'year', home: 'home' })).toBe('back')
    expect(backStep({ panels: 0, depth: 0, tab: 'year', home: 'home' })).toBe('home')
    expect(backStep({ panels: 0, depth: 0, tab: 'home', home: 'home' })).toBe('exit')
  })
  it('reads the depth kept in a history entry', () => {
    expect(depthOf(depthState(4))).toBe(4)
    expect(depthOf(null)).toBeNull()
    expect(depthOf({ moo: -1 })).toBeNull()
    expect(depthOf({ moo: '2' })).toBeNull()
  })
})

describe('the places', () => {
  it('sends new sections to More, after the known ones', () => {
    expect(moreTabs(['home', 'today', 'spells', 'charms', 'settings', 'more', 'read'])).toEqual(['charms', 'settings', 'spells'])
    expect(MORE_ORDER.every((id) => placeOf(id)?.id === 'more')).toBe(true)
    expect(placeOf('home')).toBeNull()
  })
})

describe('the avatar letter', () => {
  it('takes the first letter, or a Thai syllable start', () => {
    expect(initialOf('po')).toBe('P')
    expect(initialOf('  Qiqi ')).toBe('Q')
    expect(initialOf('เอ')).toBe('เอ')
    expect(initialOf('สมชาย')).toBe('ส')
    expect(initialOf('น้ำ')).toBe('น้ำ')
    expect(initialOf('')).toBe('')
  })
})

describe('in the Android app', () => {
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
    native.on = false
    native.back = null
  })
  const settle = async () => {
    for (let i = 0; i < 5; i++)
      await act(async () => {
        await new Promise((r) => setTimeout(r, 20))
      })
  }

  it('steps back through screens and panels before it closes the app', async () => {
    native.on = true
    localStorage.setItem('bazi.lang.v1', 'en')
    history.replaceState(null, '', '#calendar')
    const { default: App } = await import('../App.tsx')
    box = document.createElement('div')
    document.body.append(box)
    root = createRoot(box)
    act(() => root!.render(<App />))
    await settle()
    expect(native.back).toBeTypeOf('function')
    const bar = () => [...box.querySelectorAll<HTMLButtonElement>('nav.bottom-bar button')]
    act(() => bar()[3].click())
    expect(location.hash).toBe('#match')
    // Open the "What to see" panel: back closes it and stays on the page.
    act(() => box.querySelector<HTMLButtonElement>('.lens-pill')!.click())
    expect(box.querySelector('.lens-panel')).not.toBeNull()
    act(() => native.back!())
    expect(box.querySelector('.lens-panel')).toBeNull()
    expect(location.hash).toBe('#match')
    // The person panel too.
    act(() => box.querySelector<HTMLButtonElement>('.avatar-button')!.click())
    expect(box.querySelector('.moo-sheet')).not.toBeNull()
    act(() => native.back!())
    expect(box.querySelector('.moo-sheet')).toBeNull()
    // Back one screen: the Calendar the app opened on.
    act(() => native.back!())
    await settle()
    expect(location.hash).toBe('#calendar')
    // Nothing left to go back to: the home page, then the app closes.
    act(() => native.back!())
    await settle()
    expect(location.hash).toBe('#home')
    expect(native.exit).not.toHaveBeenCalled()
    act(() => native.back!())
    await settle()
    expect(native.exit).toHaveBeenCalledTimes(1)
  })
})

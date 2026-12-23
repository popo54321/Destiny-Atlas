// @vitest-environment happy-dom
// The Calendar's month on a computer (ROADMAP J21): the day panel beside the month, not over it;
// today open there at the start; the arrow keys move from day to day (and into the next month);
// Esc closes the day and gives the focus back to its cell. On a phone the arrow keys move the
// focus and the panel still comes up over the page.
import { afterEach, beforeAll, describe, expect, it, vi } from 'vitest'
vi.hoisted(() => {
  vi.useFakeTimers({ toFake: ['Date'] })
  vi.setSystemTime(new Date('2026-12-15T05:00:00Z'))
})
import { act } from 'react'
import { createRoot, type Root } from 'react-dom/client'
import { _resetPeopleCache } from '../../people/people.ts'
import { _resetLensCache } from '../../shared/lens/lens.ts'
import CalendarPage from './CalendarPage.tsx'
import { stepDay } from './dayKeys.ts'
import { openPanels } from '../../app/back.ts'

// Po, as in src/golden/fixtures.ts (which this happy-dom test cannot load: it replaces localStorage).
const FORM = { name: 'Po', date: '1994-04-15', time: '09:31', timeUnknown: false, place: { name: 'Bangkok', country: 'Thailand', latitude: 13.75, longitude: 100.5, timeZone: 'Asia/Bangkok' }, manualZone: '', manualLongitude: '', manualLatitude: '', gender: 'male', useTrueSolarTime: false, ziHourRule: 'next-day' }

type HappyWindow = { happyDOM: { setViewport: (v: { width: number; height: number }) => void } }
const resize = (width: number) => (window as unknown as HappyWindow).happyDOM.setViewport({ width, height: 900 })

describe('stepDay', () => {
  it('moves a day with left and right, a week with up and down', () => {
    expect(stepDay('2026-12-15', 'ArrowLeft')).toBe('2026-12-14')
    expect(stepDay('2026-12-15', 'ArrowRight')).toBe('2026-12-16')
    expect(stepDay('2026-12-15', 'ArrowUp')).toBe('2026-12-08')
    expect(stepDay('2026-12-15', 'ArrowDown')).toBe('2026-12-22')
  })
  it('crosses into the month and the year before or after', () => {
    expect(stepDay('2026-12-31', 'ArrowRight')).toBe('2027-01-01')
    expect(stepDay('2026-12-29', 'ArrowDown')).toBe('2027-01-05')
    expect(stepDay('2026-12-01', 'ArrowLeft')).toBe('2026-11-30')
    expect(stepDay('2028-03-01', 'ArrowLeft')).toBe('2028-02-29')
  })
  it('ignores every other key', () => {
    expect(stepDay('2026-12-15', 'Enter')).toBeNull()
    expect(stepDay('2026-12-15', 'a')).toBeNull()
    expect(stepDay('not a day', 'ArrowLeft')).toBeNull()
  })
})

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
  _resetPeopleCache()
  _resetLensCache()
  resize(390)
})

function show(width: number, lang: 'en' | 'th' = 'en') {
  resize(width)
  localStorage.setItem('bazi.people.v1', JSON.stringify({ people: [{ id: 'po', form: FORM, updated: '2026-12-01T00:00:00.000Z' }], activeId: 'po', meId: 'po' }))
  _resetPeopleCache()
  localStorage.setItem('bazi.lang.v1', lang)
  // One art, so the day's reading is quick to draw.
  localStorage.setItem('bazi.lens.v1', JSON.stringify({ lens: 'art:thai', combine: false, chosen: true }))
  _resetLensCache()
  box = document.createElement('div')
  document.body.append(box)
  root = createRoot(box)
  act(() => root!.render(<CalendarPage />))
}
const cell = (n: number) => box.querySelectorAll<HTMLButtonElement>('.mg-day')[n - 1]
const side = () => box.querySelector('.mg-side .mg-beside-panel')
const sideDay = () => side()?.querySelector('.mg-sheet-head h3')?.textContent
const key = (el: Element, k: string) => act(() => void el.dispatchEvent(new KeyboardEvent('keydown', { key: k, bubbles: true })))
const title = () => box.querySelector('.mg-month h3')?.textContent

describe('the month on a computer', () => {
  it('shows the day beside the month, starting on today, with no dimmed page', () => {
    show(1280)
    expect(box.querySelector('.mg-month.mg-beside')).not.toBeNull()
    expect(box.querySelector('.mg-sheet-wrap')).toBeNull()
    expect(box.querySelector('[role="dialog"]')).toBeNull()
    expect(side()?.getAttribute('aria-label')).toContain('15 December 2026')
    expect(sideDay()).toContain('15 December 2026')
    expect(cell(15).classList.contains('selected')).toBe(true)
    expect(box.querySelector('.mg-month > .mg-main > p')?.textContent).toContain('arrow keys')
    // The panel beside the month is not a panel over the page: Android's back button skips it.
    expect(openPanels()).toBe(0)
  })

  it('opens a clicked day beside the month and keeps the focus on the grid', () => {
    show(1280)
    cell(20).focus()
    act(() => cell(20).click())
    expect(sideDay()).toContain('20 December 2026')
    expect(document.activeElement).toBe(cell(20))
  })

  it('moves from day to day with the arrow keys, opening each one', () => {
    show(1280)
    cell(15).focus()
    key(cell(15), 'ArrowRight')
    expect(document.activeElement).toBe(cell(16))
    expect(sideDay()).toContain('16 December 2026')
    key(cell(16), 'ArrowDown')
    expect(document.activeElement).toBe(cell(23))
    key(cell(23), 'ArrowUp')
    key(cell(16), 'ArrowLeft')
    expect(document.activeElement).toBe(cell(15))
    expect(sideDay()).toContain('15 December 2026')
  })

  it('crosses into the next month', () => {
    show(1280)
    act(() => cell(31).click())
    cell(31).focus()
    key(cell(31), 'ArrowRight')
    expect(title()).toContain('January')
    expect(title()).toContain('2027')
    expect(document.activeElement).toBe(cell(1))
    expect(sideDay()).toContain('1 January 2027')
  })

  it('closes the day with Esc and gives the focus back to its cell', () => {
    show(1280)
    act(() => cell(20).click())
    cell(20).focus()
    key(cell(20), 'Escape')
    expect(side()).toBeNull()
    expect(box.querySelector('.mg-pick')?.textContent).toContain('arrow keys')
    expect(document.activeElement).toBe(cell(20))
    // A day opens again with a click.
    act(() => cell(21).click())
    expect(sideDay()).toContain('21 December 2026')
  })

  it('closes the day with its Close button too', () => {
    show(1280)
    const close = [...side()!.querySelectorAll('button')].find((b) => b.textContent === 'Close')!
    act(() => close.click())
    expect(side()).toBeNull()
    expect(document.activeElement).toBe(cell(15))
  })

  it('says it in Thai', () => {
    show(1280, 'th')
    expect(box.querySelector('.mg-month > .mg-main > p')?.textContent).toContain('ปุ่มลูกศร')
    const close = [...side()!.querySelectorAll('button')].find((b) => b.textContent === 'ปิด')!
    act(() => close.click())
    expect(box.querySelector('.mg-pick')?.textContent).toContain('ปุ่มลูกศร')
  })
})

describe('the month on a phone', () => {
  it('opens no day at the start, moves the focus with the arrow keys and opens a day over the page', () => {
    show(390)
    expect(box.querySelector('.mg-beside')).toBeNull()
    expect(box.querySelector('.mg-sheet')).toBeNull()
    cell(15).focus()
    key(cell(15), 'ArrowRight')
    expect(document.activeElement).toBe(cell(16))
    expect(box.querySelector('.mg-sheet')).toBeNull()
    act(() => cell(16).click())
    expect(box.querySelector('.mg-sheet[role="dialog"]')).not.toBeNull()
    expect(box.querySelector('.mg-sheet-wrap')).not.toBeNull()
  })
})

it('in Thai, a person without a name is not called "Person 1"', async () => {
  localStorage.setItem('bazi.lang.v1', 'th')
  localStorage.setItem('bazi.people.v1', JSON.stringify({ people: [{ id: 'a', form: { ...FORM, name: '' }, updated: '2026-12-01T00:00:00.000Z', confirmed: true }], activeId: 'a', meId: 'a' }))
  _resetPeopleCache()
  box = document.body.appendChild(document.createElement('div'))
  root = createRoot(box)
  await act(async () => root!.render(<CalendarPage />))
  expect(box.textContent).toContain('คนที่ 1')
  expect(box.textContent).not.toContain('Person 1')
})

it('works out the dots of the next month too, without anything else on the page changing', async () => {
  show(390)
  // The page draws between two waits, as it does for a person.
  const allDots = async () => {
    for (let i = 0; i < 150 && box.querySelectorAll('.mg-dot').length < 28; i++) await act(async () => new Promise((r) => setTimeout(r, 100)))
    expect(box.querySelectorAll('.mg-dot').length).toBeGreaterThanOrEqual(28)
  }
  await allDots()
  act(() => [...box.querySelectorAll('button')].find((b) => b.textContent?.includes('Next month'))!.click())
  expect(title()).toContain('January 2027')
  await allDots()
}, 40_000)

// @vitest-environment happy-dom
// The Calendar's month grid (ROADMAP J19): seven columns from Sunday, the chosen tradition's date
// under each day, festival labels, the "Dates from" choice (only the cultures in the choice of what
// to see), dots that follow that choice, and the day panel with the date in plain words.
import { afterEach, beforeAll, describe, expect, it, vi } from 'vitest'
vi.hoisted(() => {
  vi.useFakeTimers({ toFake: ['Date'] })
  vi.setSystemTime(new Date('2026-12-15T05:00:00Z'))
})
import { act } from 'react'
import { createRoot, type Root } from 'react-dom/client'
import { _resetPeopleCache } from '../../people/people.ts'
import { _resetLensCache, type Lens } from '../../shared/lens/lens.ts'
import CalendarPage from './CalendarPage.tsx'
import { closeNewestPanel, openPanels } from '../../app/back.ts'

vi.mock('../../shared/useInSteps.ts', () => import('../../shared/atOnce.ts'))

// Po, as in src/golden/fixtures.ts (which this happy-dom test cannot load: it replaces localStorage).
const FORM = { name: 'Po', date: '1994-04-15', time: '09:31', timeUnknown: false, place: { name: 'Bangkok', country: 'Thailand', latitude: 13.75, longitude: 100.5, timeZone: 'Asia/Bangkok' }, manualZone: '', manualLongitude: '', manualLatitude: '', gender: 'male', useTrueSolarTime: false, ziHourRule: 'next-day' }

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
})

function show(lang: 'en' | 'th', lens: Lens, combine = false) {
  localStorage.setItem('bazi.people.v1', JSON.stringify({ people: [{ id: 'po', form: FORM, updated: '2026-12-01T00:00:00.000Z' }], activeId: 'po', meId: 'po' }))
  _resetPeopleCache()
  localStorage.setItem('bazi.lang.v1', lang)
  localStorage.setItem('bazi.lens.v1', JSON.stringify({ lens, combine, chosen: true }))
  _resetLensCache()
  box = document.createElement('div')
  document.body.append(box)
  root = createRoot(box)
  act(() => root!.render(<CalendarPage />))
}
const cell = (n: number) => box.querySelectorAll<HTMLButtonElement>('.mg-day')[n - 1]
const trad = (n: number) => cell(n).querySelector('.mg-trad')?.textContent
const label = (n: number) => cell(n).querySelector('.mg-label')?.textContent
const pills = () => [...box.querySelectorAll('.mg-from button')].map((b) => b.textContent)
const button = (text: string) => [...box.querySelectorAll('button')].find((b) => b.textContent?.trim() === text)!
const sheet = () => box.querySelector('.mg-sheet')
const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms))

describe('Calendar month grid', () => {
  it('is a seven-column month from Sunday, every day a button', () => {
    show('en', 'all', true)
    const heads = [...box.querySelectorAll('.mg-wdh')].map((h) => h.textContent)
    expect(heads).toEqual(['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'])
    // 1 December 2026 is a Tuesday: two blank boxes before it.
    expect(box.querySelectorAll('.mg-blank')).toHaveLength(2)
    expect(box.querySelectorAll('button.mg-day')).toHaveLength(31)
    expect(cell(15).classList.contains('today')).toBe(true)
    expect(cell(20).classList.contains('sun')).toBe(true)
  })

  it('offers "Dates from" with every culture for Everything, and changes the small dates', () => {
    show('en', 'all', true)
    expect(pills()).toEqual(['Chinese', 'Japanese', 'Korean', 'Thai', 'Indian', 'Western'])
    expect(trad(13)).toBe('11.5')
    expect(cell(13).getAttribute('aria-label')).toContain('Day 5 of the 11th month, Chinese lunar calendar')
    // The Chinese festival of the winter solstice, and Ōmisoka from Japan.
    // Korea's Dongji is the same day (J39), so the label says there is one more.
    expect(label(22)).toBe('Winter Solstice Festival +1')
    expect(label(31)).toBe('Ōmisoka +1')
    act(() => button('Thai').click())
    expect(trad(14)).toBe('waxing 5')
    // The 17th is a holy day too, but Saturnalia starts then, and a festival has the label first (J67).
    expect(label(9)).toBe('Holy day')
    act(() => button('Western').click())
    expect(trad(24)).toBe('🌕')
    act(() => button('Korean').click())
    expect(trad(13)).toBe('11.5')
  })

  it('lists only the cultures in the choice', () => {
    show('en', 'mix:chinese+korean+japanese')
    expect(pills()).toEqual(['Chinese', 'Japanese', 'Korean'])
    act(() => button('Japanese').click())
    expect(trad(4)).toBe('大安')
  })

  it('shows no choice for one art: its own culture’s dates and dots, and no Chinese parts', async () => {
    show('th', 'art:thai')
    expect(box.querySelector('.mg-from')).toBeNull()
    expect(trad(14)).toBe('ขึ้น๕ค่ำ')
    expect(trad(10)).toBe('เดือนอ้าย')
    expect(label(17)).toBe('วันพระ')
    expect(box.querySelector('.mg-clash')).toBeNull()
    expect(box.querySelector('.plan-how')).toBeNull()
    expect(box.querySelector('.mg-legend')!.textContent).toContain('จุดสีมาจากดวงไทยของคุณ')
    // The dots come from Thai astrology alone, a day at a time.
    for (let k = 0; k < 400 && box.querySelectorAll('.mg-dot').length < 31; k++) await act(() => sleep(50))
    expect(box.querySelectorAll('.mg-dot')).toHaveLength(31)
    expect(box.querySelector('.plan-best h4')!.textContent).toBe('วันดีที่สุดของเดือนนี้')
  }, 60000)

  it('keeps J15’s clash marks and best days when Chinese is in the choice', async () => {
    show('en', 'culture:chinese')
    expect(cell(5).querySelector('.mg-clash')).not.toBeNull()
    expect(cell(8).querySelector('.mg-clash')).not.toBeNull()
    expect(cell(7).querySelector('.mg-clash')).toBeNull()
    expect(box.querySelector('.mg-legend')!.textContent).toContain('The dots come from your Chinese reading')
    // The list waits for the dots it is made of, and says what each day is about (J110).
    for (let k = 0; k < 400 && !box.querySelector('.plan-best'); k++) await act(() => sleep(50))
    expect(box.querySelector('.plan-best')!.textContent).toContain('Theme of the day: ')
  }, 60000)

  it('opens a day: the date in plain words in each calendar, the festival, and the day’s reading', () => {
    show('en', 'all', true)
    cell(22).focus()
    act(() => cell(22).click())
    const s = sheet()!
    expect(document.activeElement).toBe(s)
    expect(s.getAttribute('role')).toBe('dialog')
    expect(s.querySelector('h3')!.textContent).toBe('Tuesday 22 December 2026')
    expect(cell(22).classList.contains('selected')).toBe(true)
    expect(s.textContent).toContain('In the old calendars')
    expect(s.textContent).toContain('Chinese: Day 14 of the 11th month, Chinese lunar calendar')
    expect(s.textContent).toContain('A turn of the season: Winter Solstice.')
    expect(s.textContent).toContain('Thai: Day 13 of the waxing moon, 1st Thai lunar month')
    expect(s.textContent).toContain('Western: Waxing gibbous')
    expect(s.textContent).toContain('Winter Solstice Festival')
    expect(s.textContent).toContain('The Chinese almanac for you')
    expect(s.textContent).toContain('The day overall')
    act(() => document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true })))
    expect(sheet()).toBeNull()
    expect(document.activeElement).toBe(cell(22))
    // Android's back button closes the open day before it steps back a screen (J17).
    act(() => cell(22).click())
    expect(openPanels()).toBe(1)
    act(() => {
      closeNewestPanel()
    })
    expect(sheet()).toBeNull()
    expect(openPanels()).toBe(0)
  })

  it('opens a day in Thai, with the Thai date first for a Thai choice', () => {
    show('th', 'mix:indian+thai')
    expect(pills()).toEqual(['ไทย', 'อินเดีย'])
    act(() => cell(24).click())
    const s = sheet()!
    expect(s.querySelector('h3')!.textContent).toBe('วันพฤหัสบดีที่ 24 ธันวาคม 2569')
    expect(s.textContent).toContain('ไทย: ขึ้น 15 ค่ำ เดือนอ้าย')
    expect(s.textContent).toContain('วันพระ หลายคนไปวัด')
    expect(s.textContent).toContain('อินเดีย: ขึ้น 15 ค่ำ เดือนมารคศีรษะ ตามปฏิทินอินเดีย')
    expect(s.textContent).not.toContain('ปฏิทินจีนสำหรับคุณ')
    act(() => button('ปิด').click())
    expect(sheet()).toBeNull()
  })
})

// @vitest-environment happy-dom
// The shared calendar parts: today is marked the same way in every art and both languages, a tap and a change of
// month do what the arts count on, and the page is asked for a mark for each day of a month as it comes up.
import { act, useState } from 'react'
import { createRoot, type Root } from 'react-dom/client'
import { afterEach, beforeAll, beforeEach, describe, expect, it, vi } from 'vitest'
import { ART_CALENDARS } from '../arts/calendars.ts'
import type { ArtId } from '../arts/ids.ts'
import { LATE_ARTS } from '../arts/lateArts.ts'
import { artsToWaitFor } from '../arts/loadParts.ts'
import { DEFAULT_FORM } from '../chart/formState.ts'
import { KEYS, remove } from '../core/store/index.ts'
import { setLang } from '../i18n/lang.ts'
import { addPerson, setActive } from '../people/people.ts'
import { MonthControls, MonthGrid } from './MonthCalendar.tsx'
import { useCalendarMonth } from './useCalendarMonth.ts'

let box: HTMLElement
let root: Root
beforeAll(() => artsToWaitFor(Object.keys(LATE_ARTS) as ArtId[])!)
beforeEach(() => {
  vi.useFakeTimers({ toFake: ['Date'], now: new Date('2026-12-15T05:00:00Z') })
  vi.stubGlobal('IS_REACT_ACT_ENVIRONMENT', true)
  box = document.body.appendChild(document.createElement('div'))
  root = createRoot(box)
})
afterEach(() => {
  act(() => root.unmount())
  box.remove()
  setLang('en')
  vi.unstubAllGlobals()
  vi.useRealTimers()
})
const days = () => [...box.querySelectorAll<HTMLButtonElement>('.grid button.day')]
const press = (text: string) => act(() => [...box.querySelectorAll('button')].find((b) => b.textContent!.includes(text))!.click())

describe('today in every art’s calendar', () => {
  it.each(Object.keys(ART_CALENDARS) as ArtId[])('%s', (art) => {
    setActive(addPerson({ ...DEFAULT_FORM, name: 'Nid', date: '1994-04-15', time: '10:00', timeUnknown: false }))
    const Calendar = ART_CALENDARS[art]!
    act(() => root.render(<Calendar />))
    for (const [lang, word] of [['en', 'Today'], ['th', 'วันนี้']] as const) {
      act(() => setLang(lang))
      const marked = box.querySelectorAll('.today')
      expect([...marked].map((b) => [b.getAttribute('aria-current'), b.querySelector('.date')!.textContent])).toEqual([['date', '15']])
      expect(box.querySelector('.cal-today')!.textContent!.trim()).toBe(word)
    }
    act(() => box.querySelector<HTMLButtonElement>('.month-step button + button')!.click())
    expect(days()).toHaveLength(31)
    expect(box.querySelector('.today, .cal-today, [aria-current]')).toBeNull()
  })
})

describe('the shared parts', () => {
  function Tiny({ mark, onPick }: { mark: (iso: string) => string | undefined; onPick: (iso: string) => void }) {
    const { ym, setMonth, selected, select } = useCalendarMonth(KEYS.thaiCalendar)
    const [hook] = useState({ mark, onPick, panel: () => null })
    return (
      <>
        <MonthControls {...ym} onChange={setMonth} />
        <MonthGrid days={[1, 2, 3]} iso={(d) => `${ym.year}-${String(ym.month).padStart(2, '0')}-0${d}`} selected={selected} onSelect={select} hook={hook} cell={(d) => ({ classes: [d === 2 && 'two', undefined], children: <i>{d}</i> })} />
      </>
    )
  }
  beforeEach(() => remove(KEYS.thaiCalendar))

  it('asks for each day’s mark again when the month changes, and closes the tapped day', () => {
    const mark = vi.fn((iso: string) => (iso.endsWith('02') ? 'agree-split' : undefined))
    const onPick = vi.fn()
    act(() => root.render(<Tiny mark={mark} onPick={onPick} />))
    expect(days().map((b) => b.className)).toEqual(['day', 'day two agree-split', 'day'])
    // December 2026 starts on a Tuesday: seven names, two empty squares, the days.
    expect(box.querySelector('.grid')!.children).toHaveLength(7 + 2 + 3)
    act(() => days()[0].click())
    expect(onPick).toHaveBeenCalledWith('2026-12-01')
    expect(days()[0].className).toBe('day selected')
    press('Next month')
    expect(mark).toHaveBeenLastCalledWith('2027-01-03')
    expect(days().some((b) => b.classList.contains('selected'))).toBe(false)
  })
})

// @vitest-environment happy-dom
// "Not sure of your birth time?" (J82).
import { act } from 'react'
import { createRoot, type Root } from 'react-dom/client'
import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { DEFAULT_FORM, guessedTime, type FormState } from '../../chart/formState.ts'
import { chartFor } from '../../people/personChart.ts'
import { gdPerson } from '../../calendar/gooddays/person.ts'
import { activePerson, addPerson, _resetPeopleCache, setLocked, settleGuess, startWithDate } from '../../people/people.ts'
import DateOnlyNote from '../../people/DateOnlyNote.tsx'
import { setLang } from '../../i18n/lang.ts'
import { baziPerson } from './lucky.ts'
import { baziBorders, hourUnknown, HOUR_SPANS } from './notSure.ts'
import NotSure from './NotSure.tsx'

const TODAY = new Date(2026, 11, 22)
const form = (date: string, time: string | null, more: Partial<FormState> = {}): FormState => ({ ...DEFAULT_FORM, name: 'Ann', date, time: time ?? '', timeUnknown: time === null, ...more })
const chart = (date: string, time: string | null) => chartFor(form(date, time)).chart!
/** Dates spread over 1950 to 2009. */
const dates = Array.from({ length: 40 }, (_, i) => new Date(Date.UTC(1950, 0, 7 + i * 547)).toISOString().slice(0, 10))

describe('no birth time', () => {
  it('works out the twelve hours: every hour stands in one group, and nine agreeing settle it', () => {
    let settled = 0
    for (const d of dates) {
      const u = hourUnknown(chart(d, null))!
      expect(u.groups.reduce((n, g) => n + g.count, 0)).toBe(12)
      expect(u.settled).toBe(u.groups[0].count >= 9)
      if (u.settled) settled++
      // Each hour's own chart gives the element of the group it stands in.
      const h = HOUR_SPANS[5]
      const own = chart(d, '10:00').analysis.help.favourable[0]
      expect(u.groups.find((g) => g.spans.some((s) => s.from <= h.from && s.to >= h.to))!.element, d).toBe(own)
    }
    expect(settled).toBeGreaterThan(5)
    expect(settled).toBeLessThan(35)
    expect(hourUnknown(chart(dates[0], '08:00'))).toBeNull()
  })
  it('says that the year depends on the hour on 4 February 2026', () => {
    const c = hourUnknown(chart('2026-02-04', null))!.change!
    expect(c.at).toBe('03:02')
    expect(c.year).toEqual(['巳', '午'])
    expect(hourUnknown(chart('2026-02-10', null))!.change).toBeNull()
  })
  it('puts the hours on the lucky colours only when the hour decides them', () => {
    for (const d of dates.slice(0, 12)) {
      const c = chart(d, null)
      const luck = baziPerson(gdPerson(c))
      const open = !hourUnknown(c)!.settled
      expect(luck.note!.en.startsWith('Your birth hour decides these colours'), d).toBe(open)
      expect(luck.rows[0].why!.en.includes('could change that'), d).toBe(open)
      expect(luck.rows).toHaveLength(baziPerson(gdPerson(chart(d, '12:00'))).rows.length)
    }
  })
})

describe('a time near a border', () => {
  it('shows nothing well inside an hour', () => {
    // 10:20 on the clock is about 10:03 by the sun in Bangkok.
    expect(baziBorders(chart('1994-04-15', '10:20'), TODAY)).toEqual([])
  })
  it('shows both days for a birth just before midnight, the ending one first', () => {
    const b = baziBorders(chart('1994-04-15', '23:50'), TODAY).find((x) => x.kind === 'night')!
    expect(b.sides.map((s) => s.shown)).toEqual([false, true])
    expect(b.sides[0].day).not.toBe(b.sides[1].day)
  })
  it('shows both years within an hour of the start of spring, with the minutes', () => {
    // 立春 2026 fell between 03:02 and 03:03 in Bangkok.
    const found = baziBorders(chart('2026-02-04', '03:32'), TODAY).find((x) => x.kind === 'term')!
    expect(found.term).toEqual({ minutes: 29, after: true, animals: ['巳', '午'] })
    expect(found.sides[1].shown).toBe(true)
    const before = baziBorders(chart('2026-02-04', '02:42'), TODAY).find((x) => x.kind === 'term')!
    expect(before.term).toEqual({ minutes: 20, after: false, animals: ['巳', '午'] })
    expect(before.sides[0].shown).toBe(true)
    expect(baziBorders(chart('2026-02-04', '05:00'), TODAY).filter((x) => x.kind === 'term')).toEqual([])
  })
  it('never shows two charts a person could not tell apart', () => {
    for (const d of dates) for (const t of ['06:55', '09:10', '23:20']) for (const b of baziBorders(chart(d, t), TODAY)) expect(JSON.stringify({ ...b.sides[0], shown: 0, pillars: 0 })).not.toBe(JSON.stringify({ ...b.sides[1], shown: 0, pillars: 0 }))
  })
})

describe('on the page', () => {
  let root: Root
  let box: HTMLElement
  beforeEach(() => {
    localStorage.clear()
    _resetPeopleCache()
    setLang('en')
    box = document.body.appendChild(document.createElement('div'))
    root = createRoot(box)
  })
  afterEach(() => {
    act(() => root.unmount())
    box.remove()
  })
  const show = () => act(() => root.render(<><DateOnlyNote /><NotSure chart={chartFor(activePerson().form).chart!} today={TODAY} /></>))
  const press = (text: string) => act(() => [...box.querySelectorAll('button')].find((b) => b.textContent!.includes(text))!.click())
  const openHours = () =>
    act(() => {
      const d = box.querySelector('details')!
      d.open = true
      d.dispatchEvent(new Event('toggle'))
    })

  it('keeps an hour as a guess, says so, and takes it back', () => {
    startWithDate('1990-05-15')
    show()
    expect(box.textContent).toContain('Not sure of your birth time?')
    openHours()
    press('07:00 to 09:00')
    show()
    const p = activePerson()
    expect(p.form.time).toBe('08:00')
    expect(guessedTime(p.form)).toBe('08:00')
    // Nobody gave the place or sex with it, so that is still said (J117).
    expect(p.dateOnly).toBe(true)
    expect(box.textContent).toContain('Your birth time is a guess')
    expect(box.textContent).toContain('Bangkok and male')
    press('Take the guess back')
    expect(activePerson().form.timeUnknown).toBe(true)
    expect(activePerson().form.timeGuess).toBeUndefined()
    expect(activePerson().dateOnly).toBe(true)
  })
  it('stops calling it a guess once the person says it is right or types another time', () => {
    const id = addPerson(form('1990-05-15', '08:00', { timeGuess: { time: '08:00' } }))
    expect(guessedTime({ ...activePerson().form, time: '08:20' })).toBeNull()
    act(() => settleGuess(id, true))
    expect(activePerson().form.time).toBe('08:00')
    expect(guessedTime(activePerson().form)).toBeNull()
  })
  it('leaves a locked person alone', () => {
    setLocked(addPerson(form('1990-05-15', null)), true)
    show()
    openHours()
    expect(box.textContent).toContain('This person is locked')
    press('07:00 to 09:00')
    expect(activePerson().form.timeUnknown).toBe(true)
  })
})

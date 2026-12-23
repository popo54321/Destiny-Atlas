// @vitest-environment happy-dom
// Two charts for a birth on a border (J85, docs/world-2026/core/ziwei-fengshui.md, rule 9).
import { act } from 'react'
import { createRoot, type Root } from 'react-dom/client'
import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { computeChart } from '../../chart/engine/chart.ts'
import { bornAt, hourBorder } from '../../chart/engine/border.ts'
import { DEFAULT_FORM, formToInput, type FormState } from '../../chart/formState.ts'
import { gdPerson } from '../../calendar/gooddays/person.ts'
import { setLang } from '../../i18n/lang.ts'
import { _resetPeopleCache, addPerson, activePerson, exportPeople, getPeople, importPeople, removePerson } from '../../people/people.ts'
import { birthCount, chartFor } from '../../people/personChart.ts'
import { ziweiBorders } from './borders.ts'
import Borders from './Borders.tsx'
import { palaceOf, ziweiChart } from './chart.ts'

const TODAY = new Date(2026, 11, 22)
const form = (date: string, time: string, more: Partial<FormState> = {}): FormState => ({ ...DEFAULT_FORM, name: 'Test', date, time, ...more })
/** By the clock: a zone typed by hand with no map position. */
const clock = (date: string, time: string, more: Partial<FormState> = {}) => form(date, time, { place: null, manualZone: 'Asia/Bangkok', ...more })
const chartOf = (f: FormState) => computeChart(formToInput(f))
const withPick = (f: FormState, pick: NonNullable<FormState['borderPick']>) => ({ ...f, borderPick: pick })

describe('the hour', () => {
  it('is near a change within 15 minutes either side, and not at 16', () => {
    const at = (t: string) => hourBorder(chartOf(clock('1994-04-15', t)))
    expect(at('09:15')).toMatchObject({ why: 'near', minutes: 15, earlier: true, other: { hour: 8, minute: 59 } })
    expect(at('09:16')).toBeNull()
    expect(at('08:45')).toMatchObject({ why: 'near', minutes: 15, earlier: false, other: { hour: 9, minute: 0 } })
    expect(at('08:44')).toBeNull()
    expect(at('09:00')).toMatchObject({ minutes: 0, earlier: true })
    expect(at('00:50')).toMatchObject({ other: { hour: 1, minute: 0 } })
  })
  it('is on a border when the sun and the clock give two slots', () => {
    // Bangkok, 15 April: 09:10 on the clock is about 08:52 by the sun.
    expect(hourBorder(chartOf(form('1994-04-15', '09:10')))).toMatchObject({ why: 'sun', earlier: false, counted: { hour: 8 }, other: { hour: 9, minute: 10 } })
  })
  it('takes summer time off the clock first', () => {
    // Shanghai, 15 July 1988: 09:30 is 08:30 in standard time, well inside 07:00 to 09:00 by the clock.
    expect(hourBorder(chartOf(clock('1988-07-15', '09:30', { manualZone: 'Asia/Shanghai' })))).toBeNull()
  })
  it('says nothing without a birth time', () => {
    const c = chartOf(form('1994-04-15', '', { timeUnknown: true }))
    expect(hourBorder(c)).toBeNull()
    expect(ziweiBorders(c)).toEqual([])
  })
})

describe('the two charts', () => {
  it('are not offered to a birth well inside its two hours', () => {
    // Po's own birth is one: 09:31 on the clock is 09:13 by the sun, 13 minutes after a change.
    expect(ziweiBorders(chartOf(form('1994-04-15', '10:20')))).toEqual([])
    expect(ziweiBorders(chartOf(form('1994-04-15', '09:31'))).map((b) => b.kind)).toEqual(['hour'])
  })
  it('for two hours have different Life boxes, the earlier first, and mark the one in use', () => {
    const [b] = ziweiBorders(chartOf(clock('1994-04-15', '09:05')))
    expect(b.choices.map((c) => c.chart.input.hourBranch)).toEqual(['辰', '巳'])
    expect(b.choices.map((c) => c.shown)).toEqual([false, true])
    expect(b.choices[0].chart.ming).not.toBe(b.choices[1].chart.ming)
    expect(b.chosen).toBe(false)
  })
  it('for a birth from 23:00 are the day ending and the day starting', () => {
    const [b, none] = ziweiBorders(chartOf(clock('1994-04-15', '23:30')))
    expect(none).toBeUndefined()
    expect(b.kind).toBe('night')
    const [same, next] = b.choices.map((c) => c.chart.input.lunarDay)
    expect(next).toBe(same + 1)
    expect(b.choices.map((c) => c.shown)).toEqual([false, true])
  })
  it('for a leap month are that month and the next, on any of its days', () => {
    // Leap month 5 of 2009 ran from 23 June to 21 July.
    for (const [date, first] of [['2009-06-28', true], ['2009-07-15', false]] as const) {
      const b = ziweiBorders(chartOf(clock(date, '10:00'))).find((x) => x.kind === 'leap')!
      expect(b.choices.map((c) => c.chart.monthUsed)).toEqual([5, 6])
      expect(b.choices.map((c) => c.shown)).toEqual([first, !first])
    }
  })
  it('are not offered when nobody could tell them apart', () => {
    let same = 0
    for (let d = 10; d <= 25; d++) {
      const c = chartOf(clock(`1994-12-${d}`, '23:30'))
      if (!ziweiBorders(c).length) {
        same++
        expect(ziweiChart(c, { night: 'same' })!.ziwei).toBe(ziweiChart(c, { night: 'next' })!.ziwei)
      }
    }
    expect(same).toBeGreaterThan(0)
  })
})

describe('a choice', () => {
  const f = clock('1994-04-15', '09:05')
  const at = bornAt(formToInput(f))
  it('reaches every reader of the chart, and leaves the Bazi pillars alone', () => {
    const c = chartOf(withPick(f, { at, hour: '辰' }))
    expect(ziweiChart(c)!.input.hourBranch).toBe('辰')
    expect(gdPerson(c).ziwei!.input.hourBranch).toBe('辰')
    expect(c.pillars).toEqual(chartOf(f).pillars)
    expect(ziweiChart(c)!.noteFacts).toContainEqual({ kind: 'hour', from: 7, to: 9 })
    expect(birthCount(withPick(f, { at, hour: '辰' }))!.some((l) => l.text.includes('you chose'))).toBe(true)
  })
  it('of the other month or day moves the chart too', () => {
    const leap = clock('2009-06-28', '10:00')
    expect(ziweiChart(chartOf(withPick(leap, { at: bornAt(formToInput(leap)), leap: 'next' })))!.monthUsed).toBe(6)
    const night = clock('1994-04-15', '23:30')
    const by = (night_: 'same' | 'next') => ziweiChart(chartOf(withPick(night, { at: bornAt(formToInput(night)), night: night_ })))!.input.lunarDay
    expect(by('next') - by('same')).toBe(1)
  })
  it('is forgotten when the birth details change, and ignored when it makes no sense', () => {
    expect(formToInput(withPick({ ...f, time: '08:55' }, { at, hour: '辰' })).borderPick).toBeUndefined()
    expect(ziweiChart(chartOf(withPick(f, { at, hour: '酉' })))!.input.hourBranch).toBe('巳')
    const calm = clock('1994-04-15', '10:00')
    expect(ziweiChart(chartOf(withPick(calm, { at: bornAt(formToInput(calm)), hour: '辰', night: 'same', leap: 'next' })))).toEqual(ziweiChart(chartOf(calm)))
  })
})

describe('on the page', () => {
  ;(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true
  let box: HTMLDivElement
  let root: Root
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
    setLang('en')
  })
  const draw = () => {
    const p = activePerson()
    act(() => root.render(<Borders base={chartFor(p.form).chart!} personId={p.id} today={TODAY} />))
  }
  const open = () =>
    act(() => {
      const d = box.querySelector('details')!
      d.open = true
      d.dispatchEvent(new Event('toggle'))
    })
  const button = (text: string) => [...box.querySelectorAll('button')].find((b) => b.textContent!.includes(text))!

  it('draws nothing for a birth away from a border', () => {
    addPerson(clock('1994-04-15', '10:00'))
    draw()
    expect(box.innerHTML).toBe('')
  })
  it('stays folded, compares the two, saves the choice, and takes it back', () => {
    addPerson(clock('1994-04-15', '09:05'))
    draw()
    expect(box.querySelector('details')!.open).toBe(false)
    expect(box.textContent).toContain('close to a change of hour')
    open()
    expect(box.textContent).toContain('5 minutes after a change')
    expect(box.textContent).toContain('before or after 09:00 by the clock')
    act(() => button('Use 07:00 to 09:00').click())
    draw()
    expect(activePerson().form.borderPick).toMatchObject({ hour: '辰' })
    expect(ziweiChart(chartFor(activePerson().form).chart!)!.input.hourBranch).toBe('辰')
    expect(box.textContent).toContain('You chose: 07:00 to 09:00')
    // The choice goes into the saved file and comes back.
    const file = exportPeople()
    act(() => button('own count').click())
    draw()
    expect(activePerson().form.borderPick).toBeUndefined()
    removePerson(activePerson().id)
    importPeople(file)
    expect(getPeople().people.find((p) => p.form.name === 'Test')!.form.borderPick).toMatchObject({ hour: '辰' })
  })
  it('speaks Thai with no Chinese signs', () => {
    addPerson(clock('2009-06-28', '09:05'))
    act(() => setLang('th'))
    draw()
    act(() => {
      for (const d of box.querySelectorAll('details')) {
        d.open = true
        d.dispatchEvent(new Event('toggle'))
      }
    })
    expect(box.querySelectorAll('details')).toHaveLength(2)
    expect(box.textContent).not.toMatch(/[㐀-鿿]/)
    expect(box.textContent).not.toMatch(/undefined|NaN/)
  })
})

it('keeps the Life box of a chart consistent with its own hour', () => {
  const c = ziweiChart(chartOf(clock('1994-04-15', '09:05')), { hour: '辰' })!
  expect(palaceOf(c, '命宮').pos).toBe((2 + c.monthUsed - 1 - 4 + 12) % 12)
})

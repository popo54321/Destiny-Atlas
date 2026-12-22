// @vitest-environment happy-dom
import { act } from 'react'
import { createRoot, type Root } from 'react-dom/client'
import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { computeChart, type ChartInput } from '../../chart/engine/chart.ts'
import { KEYS } from '../../core/store/index.ts'
import { DEFAULT_FORM } from '../../chart/formState.ts'
import { _resetPeopleCache } from '../../people/people.ts'
import { _resetHelpChange } from './helpChange.ts'
import HelpChangeNote from './HelpChangeNote.tsx'

const born = (year: number, month: number, day: number, hour: number) =>
  computeChart({ date: { year, month, day }, time: { hour, minute: 30 }, timeZone: 'Asia/Bangkok', longitude: 100.5, latitude: 13.75, gender: 'female', useTrueSolarTime: false, ziHourRule: 'next-day' } as ChartInput)
/** 24 December 1975, 23:30: Metal before, Fire now. */
const winter = born(1975, 12, 24, 23)
const saved = (updated: string) => {
  localStorage.setItem(KEYS.people, JSON.stringify({ people: [{ id: 'c', form: DEFAULT_FORM, updated }], activeId: 'c', meId: null }))
  _resetPeopleCache()
}

const g = globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }
g.IS_REACT_ACT_ENVIRONMENT = true
let root: Root | undefined
let box: HTMLElement
const show = (chart: typeof winter) => {
  act(() => root?.unmount())
  box = document.createElement('div')
  root = createRoot(box)
  act(() => root!.render(<HelpChangeNote chart={chart} />))
  return box.textContent
}

beforeEach(() => {
  localStorage.clear()
  _resetHelpChange()
})
afterEach(() => act(() => root?.unmount()))

describe('telling people their helping element changed', () => {
  it('says what it was, what it is and why, and goes for good', () => {
    saved('2026-12-01T00:00:00.000Z')
    expect(show(winter)).toContain('used to say Metal. Now it says Fire, because you were born in the cold of winter')
    act(() => box.querySelector('button')!.click())
    expect(box.textContent).toBe('')
    _resetHelpChange()
    expect(show(winter)).toBe('')
  })
  it('says nothing to someone new, or when the answer is the same', () => {
    saved('2026-12-24T00:00:00.000Z')
    expect(show(winter)).toBe('')
    saved('2026-12-01T00:00:00.000Z')
    expect(show(born(1994, 4, 15, 9))).toBe('')
  })
})

// @vitest-environment happy-dom
// Regional Thai customs (ROADMAP J66): the fold on Good days, the card in Settings, and that a choice
// there reaches a page that is already open. No choice is offered that would do nothing.
import { afterEach, beforeAll, describe, expect, it, vi } from 'vitest'
import { act, type ReactElement } from 'react'
import { createRoot, type Root } from 'react-dom/client'
import SettingsPage from '../../app/SettingsPage.tsx'
import ThaiCalendar from '../../arts/thai/ThaiCalendar.tsx'
import { DEFAULT_FORM } from '../../chart/formState.ts'
import { setLang } from '../../i18n/lang.ts'
import { _resetPeopleCache } from '../../people/people.ts'
import { _resetLensCache } from '../../shared/lens/lens.ts'
import { getThaiRegion, setThaiRegion } from '../../shared/thaiRegion/thaiRegion.ts'
import type { ArtDay } from '../../calendar/gooddays/types.ts'
import TodayArt from '../today/TodayArt.tsx'
import { askGoodDays } from './handoff.ts'
import GoodDaysView from './GoodDaysView.tsx'

let root: Root | null = null
let box: HTMLDivElement
beforeAll(() => {
  ;(globalThis as unknown as { IS_REACT_ACT_ENVIRONMENT: boolean }).IS_REACT_ACT_ENVIRONMENT = true
  vi.useFakeTimers({ toFake: ['Date'], now: new Date('2027-01-01T03:00:00Z') })
})
afterEach(() => {
  act(() => root?.unmount())
  root = null
  box?.remove()
  act(() => setThaiRegion(null))
  localStorage.clear()
  _resetLensCache()
  _resetPeopleCache()
})
function show(el: ReactElement, lens = 'art:thai') {
  setLang('en')
  localStorage.setItem('bazi.lens.v1', JSON.stringify({ lens, combine: false, chosen: true }))
  localStorage.setItem('bazi.people.v1', JSON.stringify({ people: [{ id: 'a', form: { ...DEFAULT_FORM, name: 'Ann', date: '1994-04-15', time: '09:31' }, updated: '' }], activeId: 'a', meId: 'a' }))
  _resetLensCache()
  _resetPeopleCache()
  box = document.createElement('div')
  document.body.append(box)
  root = createRoot(box)
  act(() => root!.render(el))
}
const goodDays = (purpose: string, lens?: string) => {
  askGoodDays({ purpose, from: '2027-01-01', days: 60 })
  show(<GoodDaysView />, lens)
}
const fold = () => [...box.querySelectorAll<HTMLDetailsElement>('details.fold')].find((d) => /Isan/.test(d.querySelector('summary')!.textContent!))
const tap = (text: string) => act(() => [...box.querySelectorAll('button')].find((b) => b.textContent === text)!.click())

describe('the fold on Good days', () => {
  it('asks, and counts Isan at once when it is chosen', () => {
    goodDays('wedding')
    expect(fold()!.querySelector('summary')!.textContent).toContain('Does your family follow northern or Isan customs?')
    act(() => {
      fold()!.open = true
      fold()!.dispatchEvent(new Event('toggle'))
    })
    expect([...fold()!.querySelectorAll('.settings-langs button')].map((b) => b.textContent)).toEqual(['Don’t count', 'Northern', 'Isan'])
    const best = () => box.querySelector('.gd-best')!.textContent!
    const every = () => {
      const f = box.querySelector<HTMLDetailsElement>('.gd-every')!
      act(() => {
        f.open = true
        f.dispatchEvent(new Event('toggle'))
      })
    }
    every()
    expect(box.querySelector('.good-list')!.textContent).not.toContain('Isan')
    tap('Isan')
    expect(getThaiRegion()).toBe('isan')
    expect(fold()!.querySelector('summary')!.textContent).toContain('Isan customs: counted')
    expect(box.querySelector('.good-list')!.textContent).toContain('Isan custom: good for celebrations')
    expect(best()).not.toContain('no celebrations')
    tap('Don’t count')
    expect(box.querySelector('.good-list')!.textContent).not.toContain('Isan custom')
  })
  it('shows only for a purpose Isan has a word on, with Thai read', () => {
    goodDays('contract')
    expect(fold()).toBeUndefined()
    act(() => root!.unmount())
    goodDays('wedding', 'art:bazi')
    expect(fold()).toBeUndefined()
  })
  it('says when to set out on the best days for a trip (J66)', () => {
    goodDays('travel')
    expect(box.querySelector('.gd-best')!.textContent).toMatch(/Set out: \d\d:\d\d–\d\d:\d\d is best, then \d\d:\d\d–\d\d:\d\d\./)
  })
})

describe('the Thai calendar', () => {
  it('marks the days Isan keeps free only when Isan is chosen', () => {
    localStorage.setItem('bazi.thaiCalendar', JSON.stringify({ year: 2022, month: 8 }))
    show(<ThaiCalendar />)
    const marked = () => [...box.querySelectorAll('.thai-day')].filter((d) => d.textContent!.includes('Isan: no events')).map((d) => Number(d.querySelector('.date')!.textContent))
    expect(marked()).toEqual([])
    act(() => setThaiRegion('isan'))
    expect(marked()).toEqual([1, 8, 15, 22, 30])
    act(() => box.querySelectorAll<HTMLButtonElement>('.thai-day')[0].click())
    expect(box.querySelector('.detail')!.textContent).toContain('Isan custom: no celebrations')
  })
})

describe('the north (J57)', () => {
  it('is counted at once when chosen, and turns Isan’s days away', () => {
    goodDays('wedding')
    act(() => {
      fold()!.open = true
      fold()!.dispatchEvent(new Event('toggle'))
    })
    const every = box.querySelector<HTMLDetailsElement>('.gd-every')!
    act(() => {
      every.open = true
      every.dispatchEvent(new Event('toggle'))
    })
    expect(box.querySelector('.good-list')!.textContent).not.toContain('Northern')
    tap('Northern')
    expect(getThaiRegion()).toBe('chiangmai')
    const north = [...box.querySelectorAll('details.fold > summary')].map((x) => x.textContent).join()
    expect(north).toContain('Northern customs: counted')
    expect(box.querySelector('.good-list')!.textContent).toContain('Northern c')
    expect(box.querySelector('.good-list')!.textContent).not.toContain('Isan')
    expect(box.querySelector('.gd-customs')!.textContent).toContain('an even northern month')
  })
  it('tells of a cremation day on Good days and not on Today, with no question about regions', () => {
    goodDays('cremation')
    expect(fold()).toBeUndefined()
    const every = box.querySelector<HTMLDetailsElement>('.gd-every')!
    act(() => {
      every.open = true
      every.dispatchEvent(new Event('toggle'))
    })
    expect(box.querySelector('.good-list')!.textContent).toContain('northern calendars')
    act(() => root!.unmount())
    const day: ArtDay = { art: 'thai', score: 0, grade: 'Fair', reasons: ['Why'], warnings: [], notes: [{ kind: 'cremation', text: 'Told elsewhere' }] }
    show(<TodayArt a={day} aim={{ en: 'x', th: 'x' }} waking today />)
    expect(box.textContent).toContain('Why')
    expect(box.textContent).not.toContain('Told elsewhere')
  })
  it('marks the days kept free in the Thai calendar', () => {
    localStorage.setItem('bazi.thaiCalendar', JSON.stringify({ year: 2026, month: 7 }))
    show(<ThaiCalendar />)
    act(() => setThaiRegion('chiangmai'))
    const cells = [...box.querySelectorAll<HTMLButtonElement>('.thai-day')].filter((d) => d.textContent!.includes('North: no events'))
    expect(cells.map((d) => Number(d.querySelector('.date')!.textContent))).toEqual([7, 14, 21, 28])
    act(() => cells[0].click())
    expect(box.querySelector('.detail')!.textContent).toContain('Northern custom: no celebrations wan sia, northern month 10')
  })
})

describe('the card in Settings', () => {
  it('turns Isan on and off, for people who read Thai', () => {
    show(<SettingsPage />)
    expect(box.textContent).toContain('Regional Thai customs')
    tap('Isan')
    expect(localStorage.getItem('bazi.thaiRegion.v1')).toBe('isan')
    tap('Don’t count')
    expect(localStorage.getItem('bazi.thaiRegion.v1')).toBeNull()
    act(() => root!.unmount())
    show(<SettingsPage />, 'art:bazi')
    expect(box.textContent).not.toContain('Regional Thai customs')
  })
})

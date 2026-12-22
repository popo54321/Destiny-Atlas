// @vitest-environment happy-dom
// The page on Rahu, Saturn and Jupiter changing sign (ROADMAP J77), and its card on Home.
import { afterEach, beforeAll, beforeEach, describe, expect, it, vi } from 'vitest'
import { act, type ReactElement } from 'react'
import { createRoot, type Root } from 'react-dom/client'
import { DEFAULT_FORM } from '../../chart/formState.ts'
import { addPerson, setActive } from '../../people/people.ts'
import { setLang } from '../../i18n/lang.ts'
import { setLens } from '../../shared/lens/lens.ts'
import { peekChantAsk } from '../chants/handoff.ts'
import SeasonCard from '../home/SeasonCard.tsx'
import MovesPage from './MovesPage.tsx'

let root: Root | null = null
let box: HTMLDivElement
const go = vi.fn()
const born = (time?: string) => setActive(addPerson({ ...DEFAULT_FORM, name: 'Nid', date: '1994-04-15', time: time ?? '12:00', timeUnknown: !time }))
const on = (iso: string) => vi.setSystemTime(new Date(`${iso}T05:00:00Z`))

beforeAll(() => {
  ;(globalThis as unknown as { IS_REACT_ACT_ENVIRONMENT: boolean }).IS_REACT_ACT_ENVIRONMENT = true
  window.scrollTo = () => {}
})
beforeEach(() => {
  vi.useFakeTimers({ toFake: ['Date'], now: new Date('2026-12-22T05:00:00Z') })
  go.mockClear()
  setLang('en')
  setLens('all')
})
afterEach(() => {
  act(() => root?.unmount())
  root = null
  box?.remove()
  vi.useRealTimers()
  setLang('en')
  setLens('all')
})
function show(el: ReactElement) {
  act(() => root?.unmount())
  box?.remove()
  box = document.createElement('div')
  document.body.append(box)
  root = createRoot(box)
  act(() => root!.render(el))
  return box.textContent!
}
const page = () => show(<MovesPage go={go} tabs={[]} />)
const tap = (label: string) => {
  const b = [...document.querySelectorAll('button')].find((x) => x.textContent!.trim() === label)
  expect(b, label).toBeTruthy()
  act(() => b!.click())
}
/** What the page says of one planet for the rising sign shown. */
const own = (planet: string) => box.querySelector(`.moves-own[aria-label="${planet}"]`)!.textContent!
const openAll = () =>
  act(() => {
    for (const d of box.querySelectorAll('details')) {
      d.open = true
      d.dispatchEvent(new Event('toggle'))
    }
  })

describe('with nobody’s birth details', () => {
  it('gives the next move, and an answer for a rising sign picked by hand', () => {
    const text = page()
    expect(text).toContain('Jupiter steps back into Cancer')
    expect(text).toContain('Tuesday 9 February 2027 10:25, Thai time in 49 days')
    expect(text).toContain('Saturn in Pisces until 12 Apr 2028')
    expect(box.querySelector('.moves-own')).toBeNull()
    tap('Taurus')
    expect(own('Rahu')).toContain('luck and long trips')
    expect(own('Saturn')).toContain('income and friends')
    expect(own('Jupiter')).toContain('Now about home, until 9 Feb 2027')
    expect(own('Jupiter')).toContain('From 9 Feb 2027, in Cancer: brothers, sisters and talking to people')
    // What is easier comes first.
    expect(box.querySelector('.moves-own')!.getAttribute('aria-label')).toBe('Saturn')
  })
  it('answers "does Saturn move in 2570?" and says what the other calendar prints', () => {
    setLang('th')
    const text = page()
    expect(text).toContain('ปี 2570 ดาวเสาร์ไม่ย้ายราศี อยู่ราศีมีนไปจนถึง 12 เม.ย. 2571')
    expect(text).toContain('ถ้าเจอเว็บที่บอกว่าย้าย 3 มิ.ย. 2570')
    openAll()
    const rows = [...box.querySelectorAll('.moves-both tbody tr')].map((r) => [...r.children].map((c) => c.textContent).join(' | '))
    expect(rows).toContain('ราหูย้ายเข้าราศีมังกร | 22 พ.ย. 2569 | 6 ธ.ค. 2569')
    expect(rows).toContain('ดาวเสาร์ย้ายเข้าราศีเมษ | ไม่ย้าย | 3 มิ.ย. 2570')
    expect(rows).toContain('ดาวเสาร์ย้ายเข้าราศีมีน | 13 ก.พ. 2569 | ไม่ย้าย')
  })
  it('opens the chant', () => {
    page()
    tap('The chant for Phra Rahu')
    expect(peekChantAsk()).toBe('rahu')
    expect(go).toHaveBeenCalledWith('chants')
  })
})

describe('for a person', () => {
  it('without a birth time it asks for one and shows no part of life as theirs', () => {
    born()
    expect(page()).toContain('This needs your birth time')
    expect(box.querySelector('.moves-own')).toBeNull()
    tap('Add your birth time')
    expect(go).toHaveBeenCalledWith('people')
  })
  it('with a birth time it counts from their own rising sign', () => {
    born('09:31')
    expect(page()).toContain('What it means for Nid')
    expect(box.textContent).toContain('Counted from your rising sign (ลัคนา), Taurus.')
    expect(own('Rahu')).toContain('house 9')
    openAll()
    expect(box.querySelectorAll('.moves-list li').length).toBeGreaterThan(15)
  })
  it('reads in Thai with no English letters in it but the name', () => {
    setLang('th')
    born('09:31')
    page()
    openAll()
    const own_ = [...box.querySelectorAll('.moves-own, .moves-next, .moves-list, .moves-both')].map((x) => x.textContent).join(' ')
    expect(own_.replaceAll('Nid', '').replace(/AI/g, '')).not.toMatch(/[A-Za-z]/)
  })
})

describe('on Home', () => {
  const card = () => show(<SeasonCard onGo={go} />)
  it('speaks from 14 days before a move to 7 days after, for those who see Thai', () => {
    on('2026-11-07')
    expect(card()).toBe('')
    on('2026-11-08')
    expect(card()).toContain('Rahu moves into Capricorn')
    on('2026-11-29')
    expect(card()).toContain('7 days ago')
    on('2026-11-30')
    expect(card()).toBe('')
    on('2026-11-20')
    act(() => setLens('culture:western' as Parameters<typeof setLens>[0]))
    expect(card()).toBe('')
  })
  it('says what it means for the person, and opens the page', () => {
    born('09:31')
    on('2027-02-12')
    expect(card()).toContain('For you it turns to brothers, sisters and talking to people.')
    tap('See what it means for you')
    expect(go).toHaveBeenCalledWith('moves')
  })
})

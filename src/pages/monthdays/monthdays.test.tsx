// @vitest-environment happy-dom
// The month's good days (ROADMAP J80): short, always with a time, and the same as Good days says.
import { afterEach, beforeAll, describe, expect, it, vi } from 'vitest'
import { act } from 'react'
import { createRoot, type Root } from 'react-dom/client'
import { setLang, type Lang } from '../../i18n/lang.ts'
import { _resetPeopleCache } from '../../people/people.ts'
import { DEFAULT_FORM } from '../../chart/formState.ts'
import { _resetLensCache } from '../../shared/lens/lens.ts'
import { setThaiRegion } from '../../shared/thaiRegion/thaiRegion.ts'
import GoodDaysView from '../gooddays/GoodDaysView.tsx'
import { clearGoodDaysAsk, peekGoodDaysAsk } from '../gooddays/handoff.ts'
import MonthDaysPage from './MonthDaysPage.tsx'
import { MONTH_PURPOSES, kalaDates, monthList } from './monthList.ts'

let root: Root | null = null
let box: HTMLDivElement
let went = ''
beforeAll(() => {
  ;(globalThis as unknown as { IS_REACT_ACT_ENVIRONMENT: boolean }).IS_REACT_ACT_ENVIRONMENT = true
  vi.useFakeTimers({ toFake: ['Date'], now: new Date('2027-05-01T03:00:00Z') })
})
const close = () => {
  act(() => root?.unmount())
  root = null
  box?.remove()
}
afterEach(() => {
  close()
  vi.setSystemTime(new Date('2027-05-01T03:00:00Z'))
  act(() => setThaiRegion(null))
  clearGoodDaysAsk()
  localStorage.clear()
  _resetLensCache()
  _resetPeopleCache()
})
function draw(el: React.ReactElement, lang: Lang = 'en') {
  setLang(lang)
  box = document.createElement('div')
  document.body.append(box)
  root = createRoot(box)
  act(() => root!.render(el))
}
const page = (lang?: Lang) => draw(<MonthDaysPage go={(t) => (went = t)} />, lang)
const tap = (text: string) => act(() => [...box.querySelectorAll('button')].find((b) => b.textContent!.includes(text))!.click())
/** What each day of a list on screen says, by its date. */
const said = () => new Map([...box.querySelectorAll('.gd-best .gd-best-list > li')].map((li) => [li.querySelector('b')!.textContent!, { grade: li.querySelector('.grade')!.textContent, time: li.querySelector('.gd-best-time')!.textContent }]))
const TIMES = /\d\d:\d\d/

describe('the list', () => {
  it('has a day or more for every purpose in every month of 2027, five at most, and each has a time', () => {
    for (const p of MONTH_PURPOSES)
      for (let month = 1; month <= 12; month++) {
        const { good, fair } = monthList(p, { year: 2027, month }, '2026-12-22', 'th')
        const where = `${p} ${month}`
        expect(good.length + fair.length, where).toBeGreaterThanOrEqual(3)
        expect(good.length + fair.length, where).toBeLessThanOrEqual(5)
        for (const d of [...good, ...fair]) {
          expect(d.date.month, where).toBe(month)
          expect(d.arts[0].best ?? d.arts[0].anyTime, where).toMatch(TIMES)
        }
        expect(good.every((d) => d.grade === 'Good' || d.grade === 'Excellent')).toBe(true)
        expect(fair.every((d) => d.grade === 'Fair')).toBe(true)
      }
  })
  it('starts today in the month that is running, and never shows a day gone by', () => {
    for (const d of monthList('car', { year: 2027, month: 5 }, '2027-05-20', 'en').good) expect(d.iso >= '2027-05-20').toBe(true)
    const last = monthList('car', { year: 2027, month: 5 }, '2027-05-31', 'en')
    expect([...last.good, ...last.fair].every((d) => d.iso === '2027-05-31')).toBe(true)
  })
  it('gives the dates of the year’s four weekdays, and says when a lucky and an unlucky one meet', () => {
    const jan = kalaDates({ year: 2027, month: 1 })
    expect(jan.dates.thongchai).toEqual([4, 11, 18, 25])
    expect(jan.dates.lokawinat).toEqual([4, 11, 18, 25])
    expect(jan.clash).toBe(true)
    // จ.ศ. 1389: ธงชัย Thursday, อธิบดี Sunday, อุบาทว์ Wednesday, โลกาวินาศ Tuesday.
    const may = kalaDates({ year: 2027, month: 5 })
    expect(may.dates).toEqual({ thongchai: [6, 13, 20, 27], athibodi: [2, 9, 16, 23, 30], ubat: [5, 12, 19, 26], lokawinat: [4, 11, 18, 25] })
    expect(may.clash).toBe(false)
  })
})

describe('the page', () => {
  it('names the purpose and the month as people search for them', () => {
    page('th')
    expect(box.querySelector('h3')!.textContent).toBe('ฤกษ์ออกรถ พฤษภาคม 2570')
    tap('ขึ้นบ้านใหม่')
    tap('เดือนถัดไป')
    expect(box.querySelector('h3')!.textContent).toBe('ฤกษ์ขึ้นบ้านใหม่ มิถุนายน 2570')
    expect(box.querySelector('.gd-best-list')!.textContent).toMatch(/(ขึ้น|แรม) \d+ ค่ำ/)
    expect(box.querySelector('.gd-best-list')!.textContent).not.toMatch(/[A-Z]{2,}|Good|Moon/)
  })
  it('says the same of a day as Good days does, opened from its button', () => {
    for (const lang of ['en', 'th'] as const) {
      localStorage.setItem('bazi.goodDaysArt.v1', 'bazi')
      page(lang)
      const list = said()
      expect(list.size).toBe(5)
      tap(lang === 'th' ? 'หาวันที่เหมาะกับฉัน' : 'Find days that suit me')
      expect(went).toBe('gooddays')
      expect(peekGoodDaysAsk()).toMatchObject({ purpose: 'car', from: '2027-05-01', days: 31, art: 'thai' })
      close()
      draw(<GoodDaysView />, lang)
      const there = said()
      expect(there.size).toBe(3)
      for (const [day, v] of there) expect(list.get(day)).toEqual(v)
      close()
    }
  })
  it('does not change with the person’s birth date', () => {
    page()
    const before = said()
    close()
    localStorage.setItem('bazi.people.v1', JSON.stringify({ people: [{ id: 'a', form: { ...DEFAULT_FORM, name: 'Ann', date: '1994-04-15', time: '09:31' }, updated: '' }], activeId: 'a', meId: 'a' }))
    _resetPeopleCache()
    page()
    expect(said()).toEqual(before)
  })
  it('follows the region at once', () => {
    page()
    tap('Wedding')
    const before = [...said().keys()]
    act(() => setThaiRegion('chiangmai'))
    expect([...said().keys()]).not.toEqual(before)
  })
})

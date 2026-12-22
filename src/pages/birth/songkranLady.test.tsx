// @vitest-environment happy-dom
// The Songkran lady on Your birthday and on the Songkran page, and in the calendar file (ROADMAP J66).
import { afterEach, beforeAll, beforeEach, describe, expect, it, vi } from 'vitest'
import { act, type ReactElement } from 'react'
import { createRoot, type Root } from 'react-dom/client'
import { DEFAULT_FORM } from '../../chart/formState.ts'
import { addPerson, setActive, _resetPeopleCache } from '../../people/people.ts'
import { setLang } from '../../i18n/lang.ts'
import { FESTIVALS } from '../../sections/festivals/data.ts'
import { festivalDates } from '../../sections/festivals/dates.ts'
import { festivalEvents } from '../festivals/calendarFile.ts'
import BirthdayPage from './BirthdayPage.tsx'
import { LadyOfYear } from './SongkranLady.tsx'
import { LADY_WORDS } from './ladyWords.ts'

let root: Root | null = null
let box: HTMLDivElement
const go = vi.fn()
const born = (date: string, time?: string) => setActive(addPerson({ ...DEFAULT_FORM, name: 'Nid', date, time: time ?? '12:00', timeUnknown: !time }))
beforeAll(() => {
  ;(globalThis as unknown as { IS_REACT_ACT_ENVIRONMENT: boolean }).IS_REACT_ACT_ENVIRONMENT = true
  window.scrollTo = () => {}
})
beforeEach(() => {
  vi.useFakeTimers({ toFake: ['Date'], now: new Date('2026-12-22T05:00:00Z') })
  setLang('en')
})
afterEach(() => {
  act(() => root?.unmount())
  root = null
  box?.remove()
  vi.useRealTimers()
  act(() => setLang('en'))
  localStorage.clear()
  _resetPeopleCache()
})
function show(el: ReactElement) {
  act(() => root?.unmount())
  box?.remove()
  box = document.createElement('div')
  document.body.append(box)
  root = createRoot(box)
  act(() => root!.render(el))
  return box
}
const part = (title: string) => [...box.querySelectorAll('.shelf-part')].find((x) => x.querySelector('h3')!.textContent === title)!
const mine = () => part(LADY_WORDS.en.yours).textContent!
const birthday = () => show(<BirthdayPage go={go} tabs={[]} />)

describe('Your birthday', () => {
  it('gives the lady of the year, after saying that it isn’t the weekday of birth', () => {
    born('1994-04-15', '09:31')
    birthday()
    const ps = [...part(LADY_WORDS.en.yours).querySelectorAll('p')].map((p) => p.textContent)
    expect(ps[0]).toBe(LADY_WORDS.en.notWeekday)
    expect(mine()).toContain('Montha Thewi')
    expect(mine()).toContain('She came at Songkran 1994.')
    expect(mine()).toContain(LADY_WORDS.en.noCharacter)
  })
  it('gives someone born in January last year’s lady', () => {
    born('1990-01-10', '08:00')
    birthday()
    expect(mine()).toContain('Kirini Thewi')
    expect(mine()).toContain('She came at Songkran 1989.')
  })
  it('shows both for a birth on the day itself with no time', () => {
    born('1990-04-14')
    birthday()
    expect(mine()).toContain('Before it crossed the lady was Kirini Thewi, and after it Kimitha Thewi.')
  })
  it('turns a birth abroad into Thai time first', () => {
    // 13 April 1990 at 21:00 in London is 03:00 on the 14th in Thailand, before the Sun crossed at about 03:09; 21:30 is after it.
    const p = (time: string) => act(() => setActive(addPerson({ ...DEFAULT_FORM, name: time, date: '1990-04-13', time, timeUnknown: false, place: null, manualZone: 'Europe/London' })))
    p('21:00')
    birthday()
    expect(mine()).toContain('Kirini Thewi')
    p('21:30')
    birthday()
    expect(mine()).toContain('Kimitha Thewi')
  })
  it('asks for the year when there is nobody, and takes either count of years', () => {
    birthday()
    const input = () => part(LADY_WORDS.en.yours).querySelector('input')!
    const type = (v: string) =>
      act(() => {
        Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value')!.set!.call(input(), v)
        input().dispatchEvent(new Event('input', { bubbles: true }))
      })
    expect(mine()).not.toContain('Thewi')
    for (const y of ['1975', '2518']) {
      type(y)
      expect(mine()).toContain('In 1975 the Sun crossed at exactly 06:00')
      expect(mine()).toContain('Khorakha Thewi or Thungsa Thewi')
    }
    type('1948')
    expect(mine()).toContain('Raksot Thewi')
    expect(mine()).toContain('We haven’t found that year’s notice')
    type('1850')
    expect(mine()).toContain(LADY_WORDS.en.outOfRange)
  })
})

describe('the Songkran page', () => {
  const of = (year: number) => show(<LadyOfYear year={year} go={go} />).textContent!
  it('gives 2026 from the notice and 2027 worked out', () => {
    expect(of(2026)).toMatch(/The Songkran lady of 2026.*Raksot Thewi.*She stands on a boar, with a lotus in her hair\..*Tuesday 14 April 2026, at 10:34 in Thailand.*the turn of Tuesday’s lady.*palace’s Songkran notice/s)
    expect(of(2027)).toMatch(/Montha Thewi.*She sits on a donkey.*Wednesday 14 April 2027, at about 16:55.*Calculated\. We haven’t seen the palace’s notice/s)
    expect(of(2027)).toContain('The holiday always starts on 13 April')
    act(() => setLang('th'))
    expect(of(2027)).toMatch(/นางสงกรานต์ปี 2570.*มณฑาเทวี.*นั่งมาบนหลังลา ทัดดอกจำปา.*ราว 16:55 น\..*ตามการคำนวณ/s)
  })
  it('explains a crossing before dawn by the old day', () => {
    // Wednesday 14 April 2021 at 03:39: Tuesday's lady.
    expect(of(2021)).toContain('it is still Tuesday, and the turn of Tuesday’s lady')
  })
  it('leaves out omens, food, weapons and the bad-luck name', () => {
    for (const lang of ['en', 'th'] as const) {
      act(() => setLang(lang))
      for (let y = 1990; y <= 2040; y++) expect(of(y)).not.toMatch(/กาฬกิณี|หายนะ|เลือด|ฝน|ข้าว|โรค|blood|rain|crops|illness|undefined|NaN/)
    }
  })
})

it('adds one line to each of the three Songkran days in a calendar file, and to nothing else', () => {
  const file = (id: string) => festivalEvents([{ f: FESTIVALS.find((f) => f.id === id)!, dates: festivalDates(id, 2027) }], 'th')
  const three = file('songkran')
  expect(three).toHaveLength(3)
  for (const e of three) expect(e.description).toContain('นางสงกรานต์ปีนี้คือมณฑาเทวี')
  expect(three.map((e) => e.uid)).toEqual(['13', '14', '15'].map((d) => `festival-songkran-2027-04-${d}@holy-moo`))
  for (const e of file('loy-krathong')) expect(e.description).not.toContain('นางสงกรานต์')
})

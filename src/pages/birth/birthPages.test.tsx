// @vitest-environment happy-dom
// The clash-year page and Your birthday (ROADMAP J28 and J29), drawn for people born on days that
// are easy to get wrong, in both languages.
import { afterEach, beforeAll, beforeEach, describe, expect, it, vi } from 'vitest'
import { act, type ReactElement } from 'react'
import { createRoot, type Root } from 'react-dom/client'
import { DEFAULT_FORM } from '../../chart/formState.ts'
import { addPerson, setActive } from '../../people/people.ts'
import PrayPage from '../pray/PrayPage.tsx'
import { peekPlaceAsk } from '../pray/handoff.ts'
import YearAheadPage from '../yearahead/YearAheadPage.tsx'
import { setLang } from '../../i18n/lang.ts'
import { setLens } from '../../shared/lens/lens.ts'
import BirthdayPage from './BirthdayPage.tsx'
import ChongPage from './ChongPage.tsx'

vi.mock('../../shared/useInSteps.ts', () => import('../../shared/atOnce.ts'))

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
  go.mockClear()
  setLang('en')
})
afterEach(() => {
  act(() => root?.unmount())
  root = null
  box?.remove()
  vi.useRealTimers()
  setLang('en')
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
const tap = (label: string | RegExp) => {
  const b = [...document.querySelectorAll('button')].find((x) => (typeof label === 'string' ? x.textContent!.trim() === label : label.test(x.textContent!)))
  expect(b, String(label)).toBeTruthy()
  act(() => b!.click())
}
const chong = () => show(<ChongPage go={go} tabs={[]} />)
const birthday = () => show(<BirthdayPage go={go} tabs={[]} />)

describe('with nobody’s birth details', () => {
  it('asks for the animal and the day, and answers from a tap', () => {
    chong()
    expect(box.textContent).toContain('Which animal year were you born in?')
    tap('Ox')
    expect(box.querySelector('.birth-answer h3')!.textContent).toBe('2027 is a full clash year for the Ox')
    birthday()
    expect(box.textContent).toContain('Which day of the week were you born on?')
    tap('Friday')
    expect(box.textContent).toContain('Pang Ramphueng')
    tap('Rat')
    expect(box.textContent).toContain('Wat Phra That Si Chom Thong')
  })
})

describe('the unlucky ages, with nobody’s birth details (ROADMAP J44)', () => {
  it('works with nobody’s birth date, and reads in Thai', () => {
    setLens('all')
    setLang('th')
    chong()
    tap('เบญจเพส')
    expect(box.textContent).toContain('ใส่วันเกิดไว้')
    expect(box.textContent).toContain('ยาคุโดชิ')
  })
})

describe('the clash year', () => {
  it('answers for the person, for the coming year, with both lists', () => {
    born('1994-04-15', '09:31')
    chong()
    expect(box.querySelector('.birth-answer h3')!.textContent).toBe('2027 is a part clash year for the Dog')
    expect(box.textContent).toContain('Year of the Goat: Saturday 6 February 2027 to Tuesday 25 January 2028')
    expect(box.textContent).toContain('Only on the Thai list: Dragon.')
    expect(box.textContent).toContain('Only on the Chinese list: Rat.')
    tap(/2028/)
    expect(box.querySelector('.birth-answer h3')!.textContent).toBe('2028 is clear for the Dog')
    expect(box.textContent).not.toContain('What to be careful with')
    // Clear of the clash: what people do is folded away, for someone else's sake (J47).
    expect(box.textContent).toContain('Is it a clash year for someone close to you?')
    expect(box.textContent).not.toContain('Temples people go to')
  })
  it('uses the animal before for a birth before Chinese New Year, and says so', () => {
    born('1990-01-15')
    chong()
    expect(box.textContent).toContain('You were born before Chinese New Year, which was Saturday 27 January 1990 that year, so your animal is the one before: the Snake.')
  })
  it('says what the Thai chart and the birth certificate call the same person', () => {
    born('1994-03-20')
    chong()
    expect(box.textContent).toContain('Your Thai chart says Rooster')
    expect(box.textContent).not.toContain('Your birth certificate may say')
    born('1993-12-20')
    chong()
    expect(box.textContent).toContain('Your birth certificate may say Dog')
    expect(box.textContent).not.toContain('Your Thai chart says')
  })
  it('offers the other animal to a birth between 立春 and Chinese New Year', () => {
    born('1985-02-10')
    chong()
    expect(box.querySelector('.birth-answer h3')!.textContent).toBe('2027: the Rat is not on the Thai list')
    tap('See it for the Ox')
    expect(box.querySelector('.birth-answer h3')!.textContent).toBe('2027 is a full clash year for the Ox')
  })
  it('writes Thai years as พ.ศ. and keeps English out of Thai', () => {
    born('1994-04-15', '09:31')
    setLang('th')
    chong()
    expect(box.querySelector('.birth-answer h3')!.textContent).toBe('ปี 2570 คนปีจอชงร่วม')
    expect(box.textContent).toContain('วันเสาร์ที่ 6 กุมภาพันธ์ 2570')
    expect(box.textContent!.replace('Nid', '').replaceAll('ถาม AI', '')).not.toMatch(/[A-Za-z]{2,}|\b20[2-4]\d\b/)
  })
  it('opens a temple in Places to pray, once', () => {
    born('1994-04-15')
    chong()
    tap(/Leng Noei Yi 2/)
    expect(go).toHaveBeenCalledWith('pray')
    show(<PrayPage />)
    expect(box.querySelector('h2')!.textContent).toContain('Leng Noei Yi 2')
    expect(peekPlaceAsk()).toBeNull()
  })
  it('is one tap from Year ahead', () => {
    born('1994-04-15')
    show(<YearAheadPage go={go} />)
    tap('Check the clash year')
    expect(go).toHaveBeenCalledWith('chong')
  }, 30_000)
})

describe('the birthday', () => {
  it('gives the image, prayer, rounds, colour and chedi', () => {
    born('1994-04-15', '09:31')
    birthday()
    for (const x of ['Born on Friday', 'Pang Ramphueng', 'Say the prayer 21 times', 'light blue', 'วา โธ โน อะ มะ มะ วา', 'wa · tho · no', 'Year of the Dog', 'Wat Ket Karam']) expect(box.textContent).toContain(x)
  })
  it('counts a birth before 06:00 as the day before, and says when the day starts', () => {
    born('1994-04-15', '03:00')
    birthday()
    expect(box.textContent).toContain('Born on Thursday')
    expect(box.textContent).toContain('The Thai day starts at 06:00')
    expect(box.textContent).not.toContain('sunrise')
  })
  it('tells Wednesday day from night, and shows both without a time', () => {
    born('1994-04-13', '21:00')
    birthday()
    expect(box.textContent).toContain('Pang Pa Lelai')
    born('1994-04-13')
    birthday()
    expect(box.textContent).toContain('Wednesday has two images')
    tap('See Wednesday night')
    expect(box.textContent).toContain('Pang Pa Lelai')
  })
  it('names the same animal as the Thai chart, and the other chedi where another count gives one', () => {
    born('1994-03-20')
    birthday()
    expect(box.textContent).toContain('Your birth-year chedi: Year of the Rooster')
    expect(box.textContent).toContain('By Chinese New Year you are the Dog, whose chedi is Wat Ket Karam')
    expect(box.textContent).toContain('Your birth certificate may say Dog')
    expect(box.textContent).not.toContain('In the north')
    // 11 April 1994 is the first day of the fifth month: the Dog on the chart, still the Rooster at Songkran (J69).
    born('1994-04-11')
    birthday()
    expect(box.textContent).toContain('Your birth-year chedi: Year of the Dog')
    expect(box.textContent).toContain('By that count you are the Rooster')
    expect(box.textContent).not.toContain('Your birth certificate may say')
    // Born before 06:00 on that day: the day before counts, as on the chart.
    born('1994-04-11', '05:00')
    birthday()
    expect(box.textContent).toContain('Your birth-year chedi: Year of the Rooster')
    // Away from the turn of the year there is nothing to explain.
    born('1994-08-01')
    birthday()
    expect(box.textContent).not.toContain('near the turn of the year')
  })
  it('reads in Thai, without the English sounds', () => {
    born('1994-04-15')
    setLang('th')
    birthday()
    for (const x of ['คนเกิดวันศุกร์', 'ปางรำพึง', 'สวด 21 จบ', 'พระธาตุประจำปีจอ']) expect(box.textContent).toContain(x)
    expect(box.textContent!.replace('Nid', '').replaceAll('ถาม AI', '')).not.toMatch(/[A-Za-z]{2,}/)
  })
})

describe('the unlucky ages (ROADMAP J44)', () => {
  afterEach(() => act(() => setLens('all')))
  it('gives the person’s own dates, Thai and Japanese', () => {
    born('1994-04-15', '09:31')
    act(() => setLens('all'))
    chong()
    tap('Unlucky ages')
    expect(box.textContent).toContain('You are going on 33 now, which is not on the list')
    expect(box.textContent).toContain('going on 37, 15 Apr 2030 to 14 Apr 2031')
    expect(box.textContent).toContain('In 2026 you are 33 by the old count')
    expect(box.textContent).toContain('at 42: 2034 to 2036')
    tap('Women')
    expect(box.textContent).toContain('2026 is your unlucky year at 33 by the old count')
  })
  it('follows the choice of what to see', () => {
    born('1994-04-15', '09:31')
    act(() => setLens('culture:thai'))
    chong()
    tap('Unlucky ages')
    expect(box.textContent).toContain('Thailand: going on 25')
    expect(box.textContent).not.toContain('Japan: yakudoshi')
    act(() => setLens('culture:japanese'))
    chong()
    expect(box.textContent).toContain('Japan: yakudoshi')
    expect(box.textContent).not.toContain('Thailand: going on 25')
    act(() => setLens('culture:western'))
    chong()
    tap('Unlucky ages')
    expect(box.textContent).toContain('outside what you chose to see')
    tap('Show them')
    expect(box.textContent).toContain('Japan: yakudoshi')
  })
})

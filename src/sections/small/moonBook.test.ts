// The old European moon arts (ROADMAP J62). Published and worked cases: docs/world-2026/arts/moonbook/
// calculation.md part 9, with the corrections in sources.md.
import { describe, expect, it } from 'vitest'
import type { YMD } from '../../core/time/date.ts'
import { addDays } from '../../core/time/date.ts'
import { birthMoonDay, birthPhases, hesiodDay, isUnluckyDate, moonDay, phaseOf, UNLUCKY_DATES } from './moonBook.ts'
import * as book from './moonBookText.ts'
import * as others from './oldEuropeText.ts'
import { OLD_EUROPE_WORDS } from '../../pages/small/oldEuropeWords.ts'

const d = (iso: string): YMD => {
  const [year, month, day] = iso.split('-').map(Number)
  return { year, month, day }
}
const born = (iso: string, time?: string, place = { timeZone: 'Asia/Bangkok', latitude: 13.75, longitude: 100.52 }) => {
  const [hour, minute] = (time ?? '').split(':').map(Number)
  return { date: d(iso), time: time ? { hour, minute } : null, ...place }
}

describe('the day of the moon', () => {
  it.each([
    ['1945-01-01', 17], ['1945-05-13', 1], ['1945-06-11', 1], ['1945-07-11', 1], ['1945-07-15', 5], ['1945-08-15', 7], ['1968-01-01', 1],
    ['2032-12-31', 28], ['2033-01-01', 29], ['2033-01-02', 1],
    ['2013-12-25', 22], ['2014-12-25', 4], ['2015-12-25', 15], ['2016-12-25', 26], ['2019-12-25', 29], ['2020-12-25', 10],
    ['2021-12-25', 21], ['2022-12-25', 2], ['2023-12-25', 13], ['2024-12-25', 24], ['2009-12-25', 8], ['2010-12-25', 19],
  ])('is as published for %s', (iso, n) => expect(moonDay(d(iso))).toBe(n))
  it.each([
    ['1990-08-12', 20], ['2024-02-28', 19], ['2024-02-29', 19], ['2024-03-01', 20], ['2023-02-28', 8], ['2023-03-01', 9],
    ['1987-09-22', 29], ['1987-09-23', 30], ['1987-09-24', 1], ['1954-04-03', 29], ['1954-04-04', 1], ['2013-12-31', 28],
    ['2014-01-01', 29], ['2014-01-02', 1], ['1699-12-31', 10], ['1700-01-01', 11], ['1899-12-31', 29], ['1900-01-01', 30],
    ['1709-12-31', 29], ['1710-01-01', 1], ['1881-01-01', 1], ['2026-12-22', 13],
  ])('is as worked out by hand for %s', (iso, n) => expect(moonDay(d(iso))).toBe(n))
  it('goes up by one each day and starts again after 29 or 30', () => {
    for (let date = d('1800-01-01'), last = moonDay(addDays(date, -1)); date.year < 2201; date = addDays(date, 1)) {
      const n = moonDay(date)
      const leap = date.month === 2 && date.day === 29
      if (leap ? n !== last : n !== last + 1 && !(n === 1 && last >= 29)) throw new Error(`${JSON.stringify(date)}: ${n} after ${last}`)
      last = n
    }
  })
})

describe('a birth', () => {
  it('takes the next number after sunset (18:41 in Bangkok on 12 August 1990)', () => {
    expect(birthMoonDay(born('1990-08-12', '12:00'))).toMatchObject({ day: 20, other: null, afterSunset: false })
    expect(birthMoonDay(born('1990-08-12', '18:30'))).toMatchObject({ day: 20, other: 21, otherIsLater: true })
    expect(birthMoonDay(born('1990-08-12', '18:50'))).toMatchObject({ day: 21, other: 20, otherIsLater: false, afterSunset: true })
    expect(birthMoonDay(born('1990-08-12', '19:30'))).toMatchObject({ day: 21, other: null, afterSunset: true })
    expect(birthMoonDay(born('1990-08-13', '02:00'))).toMatchObject({ day: 21, other: null, afterSunset: false })
  })
  it('keeps to the birth place’s own date in Samoa, across the date line', () => {
    const apia = { timeZone: 'Pacific/Apia', latitude: -13.83, longitude: -171.77 }
    expect(birthMoonDay(born('2020-06-10', '12:00', apia))).toMatchObject({ day: moonDay(d('2020-06-10')), afterSunset: false })
    expect(birthMoonDay(born('2020-06-10', '21:00', apia))).toMatchObject({ day: moonDay(d('2020-06-11')), afterSunset: true })
  })
  it('names both numbers when the time is unknown', () => {
    expect(birthMoonDay(born('1990-08-12'))).toMatchObject({ day: 20, other: 21, otherIsLater: true })
  })
  it('follows the sun in the far north, and the clock where it doesn’t set or the place is unknown', () => {
    expect(birthMoonDay(born('2020-06-22', '00:01', { timeZone: 'Atlantic/Reykjavik', latitude: 64.15, longitude: -21.94 })).day).toBe(29)
    expect(birthMoonDay(born('2020-06-21', '19:00', { timeZone: 'Europe/Oslo', latitude: 69.65, longitude: 18.96 })).day).toBe(1)
    const nowhere = { date: d('1990-08-12'), timeZone: 'Asia/Bangkok' }
    expect(birthMoonDay({ ...nowhere, time: { hour: 17, minute: 30 } }).day).toBe(20)
    expect(birthMoonDay({ ...nowhere, time: { hour: 18, minute: 0 } }).day).toBe(21)
  })
})

describe('the moon’s phase at birth', () => {
  const utc = { timeZone: 'UTC', latitude: 0, longitude: 0 }
  it('comes from the sky', () => {
    expect(birthPhases(born('1990-08-12', '05:00', utc))).toEqual(['shrinking'])
    expect(birthPhases(born('2000-01-21', '05:00', utc))).toEqual(['full'])
    expect(birthPhases(born('2026-12-17', '05:43', utc))).toEqual(['growing'])
  })
  it('changes from shrinking to growing at the new moon itself', () => {
    expect([359.9, 0, 167.9, 168, 191.9, 192].map(phaseOf)).toEqual(['shrinking', 'growing', 'growing', 'full', 'full', 'shrinking'])
    expect(birthPhases(born('2026-12-08', '22:00', utc))).toEqual(['shrinking', 'growing'])
    expect(birthPhases(born('2026-12-09', '03:00', utc))).toEqual(['growing', 'shrinking'])
  })
  it('gives both when it changed on a day with no birth time', () => {
    expect(birthPhases(born('2026-12-09', undefined, utc))).toEqual(['shrinking', 'growing'])
    expect(birthPhases(born('1990-08-12', undefined, utc))).toEqual(['shrinking'])
  })
})

describe('Hesiod and the unlucky dates', () => {
  it('calls the last day of the month the thirtieth', () => {
    expect(hesiodDay(d('1954-04-03'))).toBe(30)
    expect(hesiodDay(d('1987-09-22'))).toBe(29)
    expect(hesiodDay(d('1990-08-12'))).toBe(20)
  })
  it('has birth lines for four days only', () => {
    expect(Object.keys(others.HESIOD_BORN)).toEqual(['9', '10', '14', '20'])
    expect(['5', '15', '16', '25'].filter((x) => x in others.HESIOD_WORK)).toEqual([])
  })
  it('marks two dates a month', () => {
    expect(UNLUCKY_DATES).toHaveLength(12)
    const on = (iso: string) => isUnluckyDate(d(iso))
    expect(['2026-12-12', '2026-12-15', '2026-07-13', '2024-02-26', '2027-01-01'].every(on)).toBe(true)
    expect(['2026-12-22', '2026-12-07', '2026-07-12', '2024-02-27'].some(on)).toBe(false)
  })
})

/** Every text in a module or a words file, with its functions called. */
function texts(x: unknown): string[] {
  if (typeof x === 'string') return [x]
  if (typeof x === 'function') return x.length > 1 ? [(x as (a: unknown, b: unknown) => string)(1, 'x')].filter((s) => typeof s === 'string') : [(x as (a: unknown) => string)(1)]
  return x && typeof x === 'object' ? Object.values(x).flatMap(texts) : []
}
describe('the text', () => {
  const { day: _day, ...greekToday } = OLD_EUROPE_WORDS.en.greek
  const all = [...texts(book.MOON_BOOK), ...texts(book.DREAMS), ...texts(book.BOOKS), ...texts([others.BALTIC, others.GROWING_BESIDE, others.BALTIC_FARM, others.HESIOD_BORN, others.HESIOD_WORK]), ...texts({ ...OLD_EUROPE_WORDS.en, unlucky: { ...OLD_EUROPE_WORDS.en.unlucky, date: '' }, greek: greekToday }), ...texts({ ...OLD_EUROPE_WORDS.th, unlucky: { ...OLD_EUROPE_WORDS.th.unlucky, date: '' } })]
  it('fills all 30 days in both languages', () => {
    expect(book.MOON_BOOK).toHaveLength(30)
    for (const x of book.MOON_BOOK) {
      for (const t of [x.born, x.suits]) {
        expect(t.en).toMatch(/[a-z]$/)
        expect(t.th).toMatch(/^[ก-๙ ]+$/)
      }
      expect(x.found.length).toBeGreaterThan(0)
    }
    const kinds = book.MOON_BOOK.map((x) => x.kind)
    expect((['good', 'quiet', 'mixed'] as const).map((k) => kinds.filter((x) => x === k).length)).toEqual([20, 6, 4])
  })
  it('says nothing of a church, and of death, illness or crime only that they are left out', () => {
    expect(all.length).toBeGreaterThan(200)
    expect(all.filter((t) => /church|christen|bapti|friar|monk|priest|martyr|\bmass\b|โบสถ์|ศีลล้างบาป|นักบวช/i.test(t))).toEqual([])
    const dark = all.filter((t) => /death|\bdie|\bdead|illness|\bsick|crime|curse|blood|don.t marry|ตาย(?!ตัว)|ป่วย|อาชญากรรม|คำสาป|เลือด/i.test(t))
    expect(dark).toEqual([OLD_EUROPE_WORDS.en.book.about[2], OLD_EUROPE_WORDS.th.book.about[2]])
  })
})

it('is read by the old European cards alone', () => {
  const files = import.meta.glob<string>(['../../**/*.{ts,tsx}', '!../../**/*.test.*'], { query: '?raw', import: 'default', eager: true })
  const users = Object.entries(files).filter(([, text]) => /from '[^']*\/moonBook\.ts'/.test(text)).map(([f]) => f.split('/').pop())
  expect(users.sort()).toEqual(['OldEurope.tsx', 'oldEuropeText.ts'])
})

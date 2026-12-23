// The Javanese and Balinese day count against dates others have printed (docs/world-2026/arts/javabali/calculation.md 8, sources.md 10).
import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { addDays, isoOf, type YMD } from '../time/date.ts'
import { cycleDay, marketOf, nextReturn, pairOf, valueOf, weekOf, weekdayOf } from './cycle.ts'
import { MOON_FROM, MOON_TO, baliMoon } from './moon.ts'
import SEA from '../../sections/festivals/world/south-east-asia.ts'

const d = (iso: string): YMD => {
  const [year, month, day] = iso.split('-').map(Number)
  return { year, month, day }
}
const DAY = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']
const MARKET = ['Pahing', 'Pon', 'Wage', 'Kliwon', 'Legi']
const said = (iso: string) => `${DAY[weekdayOf(d(iso))]} ${MARKET[marketOf(d(iso))]} ${valueOf(d(iso))}`

describe('the 210 days', () => {
  it.each([
    ['1945-08-17', 'Friday Legi 11'],
    ['1973-08-29', 'Wednesday Kliwon 15'],
    ['1976-12-21', 'Tuesday Kliwon 11'],
    ['1990-03-06', 'Tuesday Pon 10'],
    ['1991-05-06', 'Monday Wage 8'],
    ['2022-01-12', 'Wednesday Pon 14'],
    ['2022-09-14', 'Wednesday Pon 14'],
    ['2026-06-04', 'Thursday Pahing 17'],
    ['2026-10-05', 'Monday Kliwon 12'],
    ['2026-11-26', 'Thursday Pahing 17'],
  ])('%s was printed as %s', (iso, want) => expect(said(iso)).toBe(want))

  it('starts on Sunday Pahing of the week Sinta, and knows the printed weeks', () => {
    expect([cycleDay(d('2022-10-23')), said('2022-10-23'), weekOf(d('2022-10-23'))]).toEqual([1, 'Sunday Pahing 14', 1])
    expect([said('2026-11-03'), weekOf(d('2026-11-03'))]).toEqual(['Tuesday Wage 7', 1])
    expect(weekOf(d('2026-06-04'))).toBe(9) // Julungwangi
    // 8 May 2025, Langkir; 20 June 2026, Dungulan; 15 March 2026, Kulawu; 15 September 2025, Landep.
    expect(['2025-05-08', '2026-06-20', '2026-03-15', '2025-09-15'].map((x) => cycleDay(d(x)))).toEqual([89, 77, 190, 9])
  })
  it('never breaks, and agrees with the weekday of any date', () => {
    expect([cycleDay(d('1970-01-01')), cycleDay(d('2026-12-21')), cycleDay(d('2028-02-29')), cycleDay(d('1900-01-01')), cycleDay(d('2100-12-31'))]).toEqual([33, 51, 66, 86, 209])
    for (let x = d('1799-12-20'), last = cycleDay(addDays(x, -1)); x.year < 1802; x = addDays(x, 1)) {
      expect(cycleDay(x)).toBe((last % 210) + 1)
      expect(weekdayOf(x)).toBe(new Date(`${isoOf(x)}T00:00:00Z`).getUTCDay())
      last = cycleDay(x)
    }
  })
  it('gives 35 pairs, worth 7 to 18', () => {
    const pairs = Array.from({ length: 210 }, (_, k) => addDays(d('2022-10-23'), k))
    expect(new Set(pairs.map(pairOf)).size).toBe(35)
    expect([Math.min(...pairs.map(valueOf)), Math.max(...pairs.map(valueOf))]).toEqual([7, 18])
  })
  it('agrees with the Balinese festivals the app has, 2018 to 2035', () => {
    const on = (id: string) => {
      const f = SEA.festivals.find((x) => x.id === id)!
      return Array.from({ length: 18 }, (_, k) => 2018 + k).flatMap((y) => f.dates(y).map((x) => cycleDay(x.start)))
    }
    expect(new Set(on('galungan'))).toEqual(new Set([74, 84]))
    expect(new Set(on('bali-saraswati'))).toEqual(new Set([210]))
    expect(new Set(on('tumpek-wariga'))).toEqual(new Set([49]))
  })
  it('finds the next time a day comes round, and never the day itself', () => {
    const born = d('1976-12-21')
    expect(isoOf(nextReturn(born, addDays(born, 1), 35))).toBe('1977-01-25')
    expect(isoOf(nextReturn(born, born, 210))).toBe('1977-07-19')
    expect(isoOf(nextReturn(born, d('2026-12-22'), 35))).toBe('2026-12-29')
    expect(isoOf(nextReturn(born, d('2026-12-29'), 210))).toBe('2026-12-29')
  })
})

describe('the Balinese moon day', () => {
  // detikBali's list of 2026 (opened 22 December 2026).
  it('has every full and new moon of the printed calendar for 2026', () => {
    const of = (moon: 'full' | 'new') => Array.from({ length: 365 }, (_, k) => addDays(d('2026-01-01'), k)).filter((x) => baliMoon(x)!.moon === moon).map((x) => isoOf(x).slice(5))
    expect(of('full')).toEqual('01-03 02-02 03-03 04-02 05-01 05-31 06-29 07-29 08-27 09-26 10-25 11-24 12-23'.split(' '))
    expect(of('new')).toEqual('01-18 02-16 03-18 04-16 05-16 06-14 07-14 08-12 09-11 10-11 11-09 12-09'.split(' '))
  })
  it('puts Nyepi on the first day of the growing moon in every year from 2010 to 2027', () => {
    const NYEPI = ['2010-03-16', '2011-03-05', '2012-03-23', '2013-03-12', '2014-03-31', '2015-03-21', '2016-03-09', '2017-03-28', '2018-03-17', '2019-03-07', '2020-03-25', '2021-03-14', '2022-03-03', '2023-03-22', '2024-03-11', '2025-03-29', '2026-03-19', '2027-03-08']
    for (const iso of NYEPI) {
      const m = baliMoon(d(iso))!
      // 2020: the day before carried both the last day and the first, and Nyepi waited.
      expect(m, iso).toMatchObject(iso === '2020-03-25' ? { waxing: true, day: 2 } : { waxing: true, day: 1 })
    }
    expect(baliMoon(d('2020-03-24'))).toMatchObject({ waxing: false, day: 15, also: { waxing: true, day: 1 }, moon: 'new' })
    for (const y of [2026, 2027]) expect(NYEPI).toContain(isoOf(SEA.festivals.find((f) => f.id === 'nyepi')!.dates(y)[0].start))
  })
  it('says nothing outside the years it was checked for', () => {
    expect([MOON_FROM, MOON_TO].map((x) => !!baliMoon(x))).toEqual([true, true])
    expect([addDays(MOON_FROM, -1), addDays(MOON_TO, 1)].map(baliMoon)).toEqual([null, null])
  })
  // It used to fail from January 2029 as a reminder, but a date must not stop an update from going out.
  it('is on the roadmap for another look before it runs out', () => {
    expect(readFileSync('ROADMAP.md', 'utf8')).toContain(`January ${MOON_TO.year - 1}:** the Balinese moon day`)
  })
})

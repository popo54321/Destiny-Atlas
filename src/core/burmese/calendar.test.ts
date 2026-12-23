// The Burmese calendar against dates others have published (docs/world-2026/arts/mahabote/calculation.md, section 9).
import { describe, expect, it } from 'vitest'
import { addDays, isoOf, type YMD } from '../time/date.ts'
import { burmeseDate, burmeseNewYear, burmeseYear, festivalLastDay, inLent, leapWaso } from './calendar.ts'

const d = (iso: string): YMD => {
  const [year, month, day] = iso.split('-').map(Number)
  return { year, month, day }
}
const said = (iso: string) => {
  const b = burmeseDate(d(iso))
  return `${b.year} ${b.firstWaso ? 'first ' : ''}${b.month} ${b.waxing ? 'waxing' : 'waning'} ${b.half}`
}

describe('the Burmese year', () => {
  it('begins on New Year’s Day, 16, 17 or 18 April', () => {
    const on = (y: number) => burmeseNewYear(y - 638).day
    for (let y = 1900; y <= 1918; y++) expect(on(y), String(y)).toBe(16)
    expect([1919, 1920, 1922, 1924, 2000].map(on)).toEqual([17, 16, 16, 16, 16])
    for (let y = 2001; y <= 2034; y++) expect(on(y), String(y)).toBe(17)
    expect([2035, 2039, 2096, 2097, 2100].map(on)).toEqual([18, 18, 17, 18, 18])
  })
  it('gives the years printed elsewhere', () => {
    expect(['1985-02-20', '1909-01-22', '1974-11-15', '1997-01-01', '1945-02-20'].map((x) => burmeseYear(d(x)))).toEqual([1346, 1270, 1336, 1358, 1306])
    expect([isoOf(burmeseNewYear(1350)), isoOf(burmeseNewYear(1351))]).toEqual(['1988-04-16', '1989-04-17'])
    expect(isoOf(festivalLastDay(1260))).toBe('1898-04-14')
  })
})

describe('Burmese months and days', () => {
  it.each([
    ['1895-04-18', '1257 1 waning 10'],
    ['1896-04-06', '1257 1 waning 10'],
    ['1893-12-24', '1255 9 waning 2'],
    ['2012-05-23', '1374 3 waxing 3'],
    ['2012-08-02', '1374 4 waxing 15'],
    ['1916-12-16', '1278 9 waning 7'],
    ['2023-06-18', '1385 first 4 waxing 1'],
    ['2023-06-17', '1385 3 waning 15'],
  ])('%s is %s', (iso, want) => expect(said(iso)).toBe(want))

  // Tabaung, Kason, Waso, Thadingyut and Tazaungmon: the python-holidays tables, and the government's list for 2027.
  it.each([
    ['2020', '03-08 05-06 08-03 10-31 11-29'],
    ['2021', '03-27 05-25 07-23 10-20 11-18'],
    ['2022', '03-16 05-14 07-12 10-09 11-07'],
    ['2023', '03-05 05-03 08-01 10-29 11-27'],
    ['2024', '03-24 05-22 07-20 10-17 11-15'],
    ['2025', '03-13 05-11 07-09 10-06 11-04'],
    ['2027', '03-22 05-20 07-18 10-15 11-13'],
  ])('finds the full-moon holidays of %s', (year, want) => {
    const full = (m: number) => {
      for (let x = d(`${year}-01-01`); x.year === Number(year); x = addDays(x, 1)) {
        const b = burmeseDate(x)
        if (b.month === m && b.day === 15 && !b.firstWaso) return isoOf(x).slice(5)
      }
      return ''
    }
    expect([12, 2, 4, 7, 8].map(full).join(' ')).toBe(want)
  })

  it('knows the leap years', () => {
    const leaps = Array.from({ length: 40 }, (_, k) => 2001 + k).filter((y) => leapWaso(y - 638) !== null)
    expect(leaps).toEqual([2001, 2004, 2007, 2010, 2012, 2015, 2018, 2020, 2023, 2026, 2029, 2031, 2034, 2037, 2039])
    expect([1263, 1264, 1344, 1345].map((y) => leapWaso(y) !== null)).toEqual([true, false, true, false])
  })

  it('gives every day from 1900 to 2100 a day of its own, one after another', () => {
    let last = burmeseDate(d('1899-12-31'))
    for (let x = d('1900-01-01'); x.year <= 2100; x = addDays(x, 1)) {
      const b = burmeseDate(x)
      const next = b.day === last.day + 1 && b.month === last.month && b.length === last.length
      const turned = b.day === 1 && last.day === last.length && (b.month === (last.month % 12) + 1 || (last.firstWaso && b.month === 4))
      if (!next && !turned) throw new Error(`${isoOf(x)}: ${JSON.stringify(last)} then ${JSON.stringify(b)}`)
      last = b
    }
  })

  it('keeps Lent from the day after the full moon of Waso to the full moon of Thadingyut', () => {
    expect(['2027-07-18', '2027-07-19', '2027-10-15', '2027-10-16'].map((x) => inLent(burmeseDate(d(x))))).toEqual([false, true, true, false])
    // A leap year has two Wasos; Lent waits for the second.
    expect(inLent(burmeseDate(d('2023-07-10')))).toBe(false)
  })
})

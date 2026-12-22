// The Hindu days added in J39, checked against published calendars for 2026 to 2028.
import { describe, expect, it } from 'vitest'
import { isoOf } from '../../core/time/date.ts'
import { hinduDate, hinduMonthly, type HinduRule } from './hindu.ts'
import { DRIK } from './published.ts'

const YEARS = [2026, 2027, 2028] as const

describe('Hindu days that come every month', () => {
  // The holy days of the published lists, New Delhi.
  for (const kind of ['ekadashi', 'pradosh', 'sankashti'] as const)
    it.each(YEARS)(`${kind} matches drikpanchang.com for %i`, (y) => {
      expect(hinduMonthly(kind, y).map((d) => `${d.date.month}/${d.date.day}`).join(' ')).toBe(DRIK[kind][y])
    })

  it('gives two Ekadashi in every lunar month, also in a leap one', () => {
    const y = hinduMonthly('ekadashi', 2026)
    expect(y.filter((d) => d.leap).map((d) => [isoOf(d.date), d.waxing])).toEqual([['2026-05-27', true], ['2026-06-11', false]])
    for (let year = 1990; year <= 2060; year += 7) expect([23, 24, 25, 26]).toContain(hinduMonthly('ekadashi', year).length)
  })
})

describe('Hindu festivals once a year', () => {
  // timeanddate.com's tables for India, and drikpanchang.com for Hanuman Jayanti, Akshaya Tritiya, Guru Purnima and Thaipusam.
  const WANT: Partial<Record<HinduRule, [string, string, string]>> = {
    'vasant-panchami': ['01-23', '02-11', '01-31'],
    thaipusam: ['02-01', '01-22', '02-09'],
    ugadi: ['03-19', '04-07', '03-27'],
    'rama-navami': ['03-26', '04-15', '04-03'],
    'hanuman-jayanti': ['04-02', '04-20', '04-09'],
    'akshaya-tritiya': ['04-19', '05-09', '04-27'],
    'guru-purnima': ['07-29', '07-18', '07-06'],
    onam: ['08-26', '09-12', '09-01'],
    'karva-chauth': ['10-29', '10-18', '10-07'],
    chhath: ['11-15', '11-04', '10-23'],
  }
  it.each(Object.entries(WANT))('%s for 2026 to 2028', (rule, want) => {
    expect(YEARS.map((y) => isoOf(hinduDate(rule as HinduRule, y)!).slice(5))).toEqual(want)
  })

  it('Dhanteras, two days before Diwali or as the evening falls', () => {
    expect(YEARS.map((y) => isoOf(hinduDate('dhanteras', y)!).slice(5))).toEqual(['11-06', '10-27', '10-15'])
  })

  // The two days that go by a star: more years, as the star can come twice in the month.
  it('Thaipusam for 2021 to 2031 (drikpanchang.com)', () => {
    expect(Array.from({ length: 11 }, (_, i) => isoOf(hinduDate('thaipusam', 2021 + i)!).slice(5))).toEqual(['01-28', '01-18', '02-05', '01-25', '02-11', '02-01', '01-22', '02-09', '01-30', '01-19', '02-06'])
  })
  it('Onam for 2021 to 2031 (timeanddate.com)', () => {
    expect(Array.from({ length: 11 }, (_, i) => isoOf(hinduDate('onam', 2021 + i)!).slice(5))).toEqual(['08-21', '09-08', '08-29', '09-15', '09-05', '08-26', '09-12', '09-01', '08-22', '09-09', '08-30'])
  })
})

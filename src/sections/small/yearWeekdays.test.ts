// The Thai year's four weekdays against the royal New Year announcements (ROADMAP J79).
import { describe, expect, it } from 'vitest'
import { YEAR_DAYS, yearOn, yearWeekdays } from './yearWeekdays.ts'
import { YEAR_WEEKDAYS_WORDS as W } from './yearWeekdaysWords.ts'

const d = (year: number, month: number, day: number) => ({ year, month, day })
const four = (year: number) => YEAR_DAYS.map((k) => W.en.days[yearWeekdays(year).days[k]].slice(0, 3)).join(' ')

describe('the year’s four weekdays', () => {
  it('match the announcements of 2564 to 2569, and two published lists for 2570', () => {
    expect([2021, 2022, 2023, 2024, 2025, 2026, 2027].map(four)).toEqual(['Sun Mon Sat Wed', 'Wed Tue Tue Thu', 'Sat Wed Fri Fri', 'Tue Thu Mon Sat', 'Fri Fri Thu Sun', 'Mon Sat Sun Mon', 'Thu Sun Wed Tue'])
  })
  it('hold from 16 April to 15 April', () => {
    expect(yearOn(d(2026, 12, 22))).toMatchObject({ year: 2026, from: d(2026, 4, 16), to: d(2027, 4, 15), clash: [1] })
    expect(yearOn(d(2027, 4, 15)).year).toBe(2026)
    expect(yearOn(d(2027, 4, 16))).toMatchObject({ year: 2027, clash: [] })
    expect(yearWeekdays(2022).clash).toEqual([2])
    // Both bad ones on one day is no clash.
    expect(yearWeekdays(2023).clash).toEqual([])
  })
})

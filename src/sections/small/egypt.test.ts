import { describe, expect, it } from 'vitest'
import { addDays, isoOf, type YMD } from '../../core/time/date.ts'
import { EGYPT_LINE_DAYS, egyptianDay, egyptianLine, nextGood } from './egypt.ts'

const ymd = (iso: string): YMD => {
  const [year, month, day] = iso.split('-').map(Number)
  return { year, month, day }
}
const at = (iso: string) => egyptianDay(ymd(iso))
/** The date of a day of the old year that began on 11 September 2026. */
const inYear = (month: number, day: number) => addDays({ year: 2026, month: 9, day: 11 }, (month - 1) * 30 + day - 1)

describe('the ancient Egyptian book of days', () => {
  it('gives the modern dates Chabas prints, in a year without 12 September', () => {
    const printed: [string, number, number][] = [
      ['2026-09-28', 1, 18], ['2026-10-11', 2, 1], ['2026-11-10', 3, 1], ['2026-12-10', 4, 1], ['2027-01-09', 5, 1],
      ['2027-02-08', 6, 1], ['2027-03-10', 7, 1], ['2027-04-09', 8, 1], ['2027-05-09', 9, 1], ['2027-05-18', 9, 10],
    ]
    for (const [iso, month, day] of printed) expect(at(iso)).toMatchObject({ month, day })
  })
  it('starts the year on 12 September before a leap year, after six extra days', () => {
    for (const iso of ['2023-09-12', '2024-09-11', '2025-09-11', '2026-09-11', '2027-09-12', '1999-09-12', '2000-09-11']) {
      expect(at(iso)).toMatchObject({ month: 1, day: 1 })
      expect(egyptianDay(addDays(ymd(iso), -1)).month).toBe(0)
    }
    expect(at('2027-09-11')).toMatchObject({ month: 0, day: 6, marks: null, from: 'none' })
    expect(at('2026-09-10')).toMatchObject({ month: 0, day: 5 })
  })
  it('has the marks of the two books', () => {
    const count: Record<string, number> = {}
    for (let m = 1; m <= 12; m++) for (let d = 1; d <= 30; d++) {
      const { from } = egyptianDay(inYear(m, d))
      count[from] = (count[from] ?? 0) + 1
    }
    // 55 lost in the Cairo papyrus = 34 the other fills + 21 lost for good.
    expect(count).toEqual({ cairo: 116, both: 180, disagree: 9, sallier: 34, lost: 21 })
    // Published examples.
    const marks = (m: number, d: number) => egyptianDay(inYear(m, d)).marks
    expect([marks(1, 27), marks(1, 25), marks(1, 8), marks(3, 14)]).toEqual(['GGG', 'GGS', 'GGS', 'SSS'])
    // The first of every month is good, and the 20th bad wherever it survives.
    for (let m = 1; m <= 12; m++) expect([marks(m, 1), marks(m, 20) ?? 'SSS']).toEqual(['GGG', 'SSS'])
  })
  it('never lets a line go against the marks', () => {
    for (const key of EGYPT_LINE_DAYS) {
      const day = egyptianDay(inYear(Math.floor(key / 100), key % 100))
      const { en } = egyptianLine(day)!
      expect(day.marks, String(key)).not.toBeNull()
      if (/Whatever you see|feast|festival|peace|glad|joy/i.test(en)) expect(`${key} ${day.marks}`).toBe(`${key} GGG`)
      if (/^(Stay|Do no work)/.test(en)) expect(`${key} ${day.marks}`).not.toBe(`${key} GGG`)
    }
  })
  it('has no line on birth, death, illness or women to avoid', () => {
    const all = EGYPT_LINE_DAYS.map((k) => egyptianLine({ month: Math.floor(k / 100), day: k % 100 })!)
    expect(all.map((l) => l.en).join(' ')).not.toMatch(/\b(born|birth|dies?|death|dead|ill|illness|sick|kill\w*|crocodile|snake|wom[ae]n|wife)\b/i)
    expect(all.map((l) => l.th).join(' ')).not.toMatch(/ตาย|ป่วย|โรค|ฆ่า|จระเข้|งู|ผู้หญิง/)
  })
  it('finds the next day that is good all day', () => {
    expect(isoOf(nextGood(ymd('2026-12-28')))).toBe('2026-12-31') // days 20 and 21 are not, 22 is
  })
})

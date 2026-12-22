import { describe, expect, it } from 'vitest'
import { thaiYearsIn, yearsFor } from './thaiYears.ts'

describe('years in Thai texts', () => {
  it('counts years in พ.ศ., in ranges, dates and on their own', () => {
    expect(thaiYearsIn('ปี 2021 ถึง 2031 (2021–2031)')).toBe('ปี 2564 ถึง 2574 (2564–2574)')
    expect(thaiYearsIn('19 เม.ย. 2027')).toBe('19 เม.ย. 2570')
    expect(thaiYearsIn('เกิด 1994-04-15 09:31')).toBe('เกิด 15 เม.ย. 2537 09:31')
  })
  it('leaves a year already in พ.ศ., one marked ค.ศ., and numbers that are not years', () => {
    for (const s of ['ปี 2564', 'หลัง ค.ศ. 1945', 'เลข 15/2026', '1994.5', 'อายุ 33', '20260']) expect(thaiYearsIn(s)).toBe(s)
  })
  it('changes nothing in English', () => {
    expect(yearsFor({ a: ['2026'] }, 'en')).toEqual({ a: ['2026'] })
    expect(yearsFor({ a: ['2026'], n: 2026 }, 'th')).toEqual({ a: ['2569'], n: 2026 })
  })
})

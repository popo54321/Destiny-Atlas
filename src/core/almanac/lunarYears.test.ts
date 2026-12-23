import { describe, expect, it } from 'vitest'
import { LunarYear, Solar } from 'lunar-typescript'
import './lunarYears.ts'

describe('the calendar library’s lunar years', () => {
  it('are worked out once each, and are the library’s own', () => {
    const y = LunarYear.fromYear(2026)
    LunarYear.fromYear(2027)
    expect(LunarYear.fromYear(2026)).toBe(y)
    expect(y.getMonths().map(String)).toEqual(new LunarYear(2026).getMonths().map(String))
    expect(Solar.fromYmd(2027, 2, 5).getLunar().toString()).toBe('二〇二六年腊月廿九')
    expect(Solar.fromYmd(2027, 2, 6).getLunar().toString()).toBe('二〇二七年正月初一')
  })
})

import { describe, expect, it } from 'vitest'
import { AKAN_DAYS } from './akan.ts'
import { weekdayOf } from '../../core/time/date.ts'

describe('the Akan birth weekday', () => {
  it('takes the day of the week from the date', () => {
    expect(weekdayOf({ year: 2026, month: 12, day: 22 })).toBe(2)
    expect(weekdayOf({ year: 1954, month: 1, day: 3 })).toBe(0)
  })
  it('gives every day one kind and one testing line, and never a name (Po’s rule)', () => {
    expect(AKAN_DAYS).toHaveLength(7)
    const text = JSON.stringify(AKAN_DAYS)
    for (const name of ['Kwasi', 'Kofi', 'Kwame', 'Kwaku', 'Ama', 'Adwoa', 'Bodua', 'Okoto', 'Ntonni', 'Okyin', 'evil', 'โคฟี', 'ชั่ว']) expect(text).not.toContain(name)
    for (const d of AKAN_DAYS) expect(d.head.en && d.kind.th && d.test.th).toBeTruthy()
  })
})

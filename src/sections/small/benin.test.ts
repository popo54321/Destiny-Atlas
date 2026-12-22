import { describe, expect, it } from 'vitest'
import { addDays } from '../../core/time/date.ts'
import { BENIN_DAYS, beninDay } from './benin.ts'

const on = (iso: string) => {
  const [year, month, day] = iso.split('-').map(Number)
  return beninDay({ year, month, day })
}

describe('the nine-day count of Bénin', () => {
  it('gives the published dates', () => {
    // sites.google.com/view/fezan: a new moon cuts the count short.
    expect([on('2007-01-18'), on('2007-01-19')]).toEqual([3, 1])
    // pleine-lune.org and Triomphe Mag.
    expect([on('2028-01-25'), on('2028-01-26')]).toEqual([3, 1])
    expect([on('2026-12-01'), on('2026-12-05'), on('2026-12-09'), on('2026-12-26'), on('2026-12-27')]).toEqual([5, 9, 1, 9, 1])
  })
  it('gives January 2026 as pleine-lune.org prints it', () => {
    expect(Array.from({ length: 28 }, (_, i) => beninDay(addDays({ year: 2026, month: 1, day: 4 }, i)))).toEqual([7, 8, 9, 1, 2, 3, 4, 5, 6, 7, 8, 9, 1, 2, 1, 2, 3, 4, 5, 6, 7, 8, 9, 1, 2, 3, 4, 5])
  })
  it('speaks of no illness, death, spells or oracle', () => {
    expect(BENIN_DAYS).toHaveLength(9)
    expect(JSON.stringify(BENIN_DAYS)).not.toMatch(/\bill\b|illness|sick|die|death|spell|oracle|voodoo|วูดู|ป่วย|ตาย/i)
  })
})

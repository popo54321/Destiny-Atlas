import { describe, expect, it } from 'vitest'
import { BANGKOK } from '../../core/time/place.ts'
import { isoOf } from '../../core/time/date.ts'
import { firstCrescent } from './crescent.ts'

const from = (year: number, month: number, day: number, at: typeof BANGKOK | null = BANGKOK) => isoOf(firstCrescent({ year, month, day }, at))

describe('the first sight of the new moon', () => {
  it('waits until the Moon is a day old at sunset in Bangkok', () => {
    // New moon 9 December 2026 at 00:52 UT: ten hours old that evening, 34 the next.
    expect(from(2026, 12, 9)).toBe('2026-12-10')
    expect(from(2026, 12, 10)).toBe('2026-12-10')
    // New moon 7 January 2027 at 20:24 UT.
    expect(from(2026, 12, 11)).toBe('2027-01-09')
  })
  it('keeps to the place’s own date in Samoa, across the date line', () => {
    // On 9 December 2026 the Sun sets in Apia at 05:43 UT, five hours after the new moon; on the 10th, 29 hours after it.
    expect(from(2026, 12, 9, { name: 'Apia', latitude: -13.83, longitude: -171.77, timeZone: 'Pacific/Apia' })).toBe('2026-12-10')
  })
  it('works with no place, by the clock of the device', () => {
    expect(['2027-01-08', '2027-01-09']).toContain(from(2026, 12, 22, null))
  })
})

import { describe, expect, it } from 'vitest'
import { opposite, STAR_PLACES, starPlace, turkicMoonDay } from './eightStars.ts'

describe('the Eight Stars', () => {
  it('stands where Tusi, Seydi Ali Reis and the Princeton text put it', () => {
    const table: [number[], string][] = [
      [[1, 11, 21], 'E'], [[2, 12, 22], 'SE'], [[3, 13, 23], 'S'], [[4, 14, 24], 'SW'], [[5, 15, 25], 'W'],
      [[6, 16, 26], 'NW'], [[7, 17, 27], 'N'], [[8, 18, 28], 'NE'], [[9, 19, 29], 'under'], [[10, 20, 30], 'over'],
    ]
    for (const [days, at] of table) for (const d of days) expect(starPlace(d)).toBe(at)
  })
  it('counts from the new moon, on its own day before midday and from the next one after', () => {
    // New moon on 9 December 2026 at 00:52 UTC, so before midday from Europe to Japan.
    expect(turkicMoonDay({ year: 2026, month: 12, day: 9 })).toBe(1)
    expect(turkicMoonDay({ year: 2026, month: 12, day: 22 })).toBe(14)
    // New moon on 7 January 2027 at 20:24 UTC. In UTC that is after midday.
    const zone = -new Date(2027, 0, 7, 12).getTimezoneOffset() / 60
    if (zone >= -8 && zone < 3) expect(turkicMoonDay({ year: 2027, month: 1, day: 8 })).toBe(1)
  })
  it('never leaves days 1 to 30, over ten years', () => {
    for (let k = 0; k < 3653; k += 1) {
      const t = new Date(Date.UTC(2025, 0, 1 + k))
      const n = turkicMoonDay({ year: t.getUTCFullYear(), month: t.getUTCMonth() + 1, day: t.getUTCDate() })
      expect(n >= 1 && n <= 30, `${t.toISOString()} ${n}`).toBe(true)
    }
  })
  it('sends you off with the star behind you', () => {
    expect(['E', 'SW', 'N'].map((d) => opposite(d as 'E'))).toEqual(['W', 'NE', 'S'])
    expect(STAR_PLACES).toHaveLength(10)
  })
})

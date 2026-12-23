import { expect, it } from 'vitest'
import { solarYearMonth, SOLAR_MONTH_START } from './index.ts'

it('is within two days of the real start of every solar month, 2000 to 2050', () => {
  for (let year = 2000; year < 2050; year++)
    SOLAR_MONTH_START.forEach(([day, month], i) => {
      const noon = Date.UTC(i === 11 ? year + 1 : year, month - 1, day, 4)
      expect(solarYearMonth(noon + 2 * 86_400_000), `${year} ${i + 1}`).toMatchObject({ year, month: i + 1 })
      expect(solarYearMonth(noon - 2 * 86_400_000).month, `${year} ${i + 1}`).toBe(i || 12)
    })
})

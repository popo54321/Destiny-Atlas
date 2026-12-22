// The Chinese almanac's direction of the day: where the wealth god (財神) stands, by the day's stem.
import { almanacFor } from '../../core/almanac/almanac.ts'
import type { YMD } from '../../core/time/index.ts'
import type { DayDirection, Direction } from '../../lucky/direction.ts'

export function wealthDirection(date: YMD): DayDirection {
  return {
    to: [almanacFor(date.year, date.month, date.day).directions.wealth as Direction],
    use: { en: 'for money matters', th: 'สำหรับเรื่องเงิน' },
    term: '財神',
  }
}

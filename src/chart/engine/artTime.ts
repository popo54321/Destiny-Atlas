// How each art counts the birth time. There is nothing for the reader to choose (Po, 22 December 2026:
// "automatically use the sun, moon, whatever time and date that perfect fit for that Arts"): the birth
// place and the clock time are enough to work it out.
//
// - Chinese Bazi and Zi Wei: by the sun at the birth place, and a new day starts at 23:00, with the 子 hour.
// - Korean Saju: by the sun too, but a birth from 23:00 to midnight stays on the same day (야자시).
// - Thai: the clock, and a new day starts at 06:00 (thaiDayStart in arts/thai/thai.ts).
// - Western, Indian and Nine Star Ki read the exact moment; feng shui and numerology the date.
//
// Without a longitude (a time zone typed by hand and no map position) the sun can't be worked out,
// and computeChart uses the clock.
import { computeChart, type ChartInput, type ChartResult, type ZiHourRule } from './chart.ts'

/** What goes into every person's chart: Bazi's own way, which the other arts start from. */
export const BIRTH_TIME: Pick<ChartInput, 'useTrueSolarTime' | 'ziHourRule'> = { useTrueSolarTime: true, ziHourRule: 'next-day' }

/** When the day changes, for the two arts that read the Chinese pillars their own way. */
const DAY_CHANGE: Record<'saju' | 'ziwei', ZiHourRule> = { saju: 'same-day', ziwei: 'next-day' }

const cache = new WeakMap<ChartResult, Partial<Record<'saju' | 'ziwei', ChartResult>>>()

/** The chart as Korean Saju or Zi Wei counts it: the Bazi chart itself, except for a late-night birth the art puts on another day. */
export function chartForArt(base: ChartResult, art: 'saju' | 'ziwei'): ChartResult {
  const ziHourRule = DAY_CHANGE[art]
  // The rule only matters from 23:00 to midnight.
  if (ziHourRule === base.input.ziHourRule || base.usedLocalTime.hour !== 23) return base
  const hit = cache.get(base)?.[art]
  if (hit) return hit
  const c = computeChart({ ...base.input, ziHourRule })
  cache.set(base, { ...cache.get(base), [art]: c })
  return c
}

// How each art counts the birth time. There is nothing for the reader to choose (Po, 22 December 2026:
// "automatically use the sun, moon, whatever time and date that perfect fit for that Arts"): the birth
// place and the clock time are enough to work it out.
//
// - Chinese Bazi and Zi Wei: by the sun at the birth place, and a new day starts at 23:00, with the 子 hour.
// - Korean Saju: the Korean way (koreanOffsetMinutes in chart.ts): half an hour off the clock in Korea,
//   and a birth from 23:00 to midnight stays on the same day (야자시).
// - Thai: the clock, and a new day starts at 06:00 (thaiDayStart in arts/thai/thai.ts).
// - Western, Indian and Nine Star Ki read the exact moment; feng shui and numerology the date.
//
// Without a longitude (a time zone typed by hand and no map position) the sun can't be worked out,
// and computeChart uses the clock. Summer time is taken off in every one of these.
import { computeChart, koreanOffsetMinutes, type ChartInput, type ChartResult } from './chart.ts'
import { utcToFixedOffset, zoneOffsetMinutes, type LocalDateTime } from './time.ts'

/** What goes into every person's chart: Bazi's own way, which the other arts start from. */
export const BIRTH_TIME: Pick<ChartInput, 'useTrueSolarTime' | 'ziHourRule'> = { useTrueSolarTime: true, ziHourRule: 'next-day' }

const cache = new WeakMap<ChartResult, Partial<Record<'saju' | 'ziwei', ChartResult>>>()

/** The birth time as Korean Saju counts it, and its minutes from the clock. Null without a birth time. */
export function koreanTime(base: ChartResult): { time: LocalDateTime; minutes: number } | null {
  if (!base.input.time) return null
  const offset = koreanOffsetMinutes(base.input, base.utcMillis)
  return { time: utcToFixedOffset(base.utcMillis, offset), minutes: offset - zoneOffsetMinutes(base.input.timeZone, base.utcMillis) }
}

/**
 * The chart as Korean Saju or Zi Wei counts it. Zi Wei reads the Bazi chart itself.
 * So does Saju when its own count gives the same day and hour; otherwise it gets a chart of its own.
 */
export function chartForArt(base: ChartResult, art: 'saju' | 'ziwei'): ChartResult {
  if (!base.input.time) return base
  // Zi Wei's day starts at 23:00, which only matters in the hour before midnight.
  if (art === 'ziwei' && (base.input.ziHourRule === 'next-day' || base.usedLocalTime.hour !== 23)) return base
  const hit = cache.get(base)?.[art]
  if (hit) return hit
  const own = computeChart({ ...base.input, ...(art === 'saju' ? { koreanHour: true, ziHourRule: 'same-day' } : { ziHourRule: 'next-day' }) })
  const same = art === 'saju' && own.pillars.every((p, i) => p.stem === base.pillars[i].stem && p.branch === base.pillars[i].branch)
  const c = same ? base : own
  cache.set(base, { ...cache.get(base), [art]: c })
  return c
}

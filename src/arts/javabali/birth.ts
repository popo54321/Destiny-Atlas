// Which day a birth belongs to (docs/world-2026/arts/javabali/calculation.md 5). In Java a new day starts at
// sunset and in Bali at sunrise, by the sun of the birth place, so about half of all births have two different
// days. Sources give when the day starts; using that for a birth is the app's own step, and the reading says so.
// Read the clock time and the place, never `usedLocalTime`: that is Bazi's sun time.
import { sunTimes } from '../../astro/ephemeris.ts'
import type { ChartInput, ChartResult } from '../../chart/engine/chart.ts'
import { localToUtc } from '../../chart/engine/time.ts'
import { addDays, type YMD } from '../../core/time/date.ts'

export type Island = 'java' | 'bali'

export interface IslandDay {
  day: YMD
  /** Why it isn't the date on the birth certificate: born after sunset (Java), or before sunrise (Bali). */
  moved: 'sunset' | 'sunrise' | null
  /** The other day it could be, and why: no birth time, or a birth within ten minutes of the change. */
  other?: { day: YMD; why: 'noTime' | 'near' }
  /** The sun's own time couldn't be used: no place, or a sun that didn't set or rise. 18:00 and 06:00 stand in. */
  byClock: boolean
}
export type Days = Record<Island, IslandDay>

/** The margin Thai astrology uses too. */
const NEAR = 10 * 60_000

export const inRange = (year: number): boolean => year >= 1800 && year <= 2199

/** The first sunset after noon on a date, or 18:00 on the clock. A search from midnight would find the evening before in places such as Reykjavik. */
function change(island: Island, date: YMD, input: ChartInput): { at: number; byClock: boolean } {
  const start = island === 'java' ? date : addDays(date, -1)
  const { latitude, longitude, timeZone } = input
  if (latitude !== undefined && longitude !== undefined) {
    const sun = sunTimes(new Date(localToUtc({ ...start, hour: 12, minute: 0 }, timeZone)), latitude, longitude)
    const at = island === 'java' ? sun.set : sun.rise
    if (at) return { at: at.getTime(), byClock: false }
  }
  return { at: localToUtc({ ...date, hour: island === 'java' ? 18 : 6, minute: 0 }, timeZone), byClock: true }
}

function islandDay(island: Island, input: ChartInput, born: number): IslandDay {
  const { date } = input
  const after = addDays(date, 1)
  const before = addDays(date, -1)
  if (!input.time) return { day: date, moved: null, other: { day: island === 'java' ? after : before, why: 'noTime' }, byClock: false }
  // The changes around the birth, oldest first, each opening the day named beside it. A birth on the change belongs to the new day.
  const turns = (island === 'java' ? [{ opens: date, on: before }, { opens: after, on: date }] : [{ opens: date, on: date }, { opens: after, on: after }]).map((t) => ({ opens: t.opens, ...change(island, t.on, input) }))
  const k = turns.filter((t) => born >= t.at).length
  const days = [before, date, after]
  const day = days[k]
  // The birth is shown to the minute, so the change before it and the one after are both tried.
  const last = turns[k - 1]
  const next = turns[k]
  const other = last && born - last.at < NEAR ? days[k - 1] : next && next.at - born <= NEAR ? days[k + 1] : undefined
  return { day, moved: day === date ? null : island === 'java' ? 'sunset' : 'sunrise', ...(other ? { other: { day: other, why: 'near' as const } } : {}), byClock: (last ?? next).byClock }
}

const kept = new WeakMap<ChartResult, Days | null>()
/** Both days of a birth, worked out once for each chart; null outside 1800 to 2199. */
export function daysOf(chart: ChartResult): Days | null {
  const known = kept.get(chart)
  if (known !== undefined) return known
  const { input, utcMillis } = chart
  const days = inRange(input.date.year) ? { java: islandDay('java', input, utcMillis), bali: islandDay('bali', input, utcMillis) } : null
  kept.set(chart, days)
  return days
}

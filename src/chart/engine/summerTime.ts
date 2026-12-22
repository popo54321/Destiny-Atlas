// How far ahead summer time had put the clocks at a birth. The browser knows the whole offset of a
// zone but not which part of it was summer time, and the smallest offset of the year is no safe
// guess: Korea changed its base time in August 1961, and China kept summer time through 1943 and 1944.
import { SUMMER_TIME } from './summerTimeData.ts'

const MINUTE = 60_000
const FIRST = Date.UTC(1900, 0, 1) / MINUTE

let byZone: Map<string, string> | null = null
const read = new Map<string, [from: number, to: number, ahead: number][]>()

/** The summers of a zone, in minutes since 1970 (UTC). None for a zone that never had them. */
function summersOf(timeZone: string) {
  // Browsers take a zone's name in any case, so a name typed by hand may be "asia/seoul".
  const key = timeZone.toLowerCase()
  const hit = read.get(key)
  if (hit) return hit
  if (!byZone) {
    byZone = new Map()
    for (const line of SUMMER_TIME.split('\n')) {
      const [names, periods] = line.split('|')
      for (const n of names.split(' ')) byZone.set(n.toLowerCase(), periods)
    }
  }
  let at = FIRST
  const out = (byZone.get(key)?.split(' ') ?? []).map((p): [number, number, number] => {
    const [wait, length, ahead = 60] = p.split('.').map((n) => parseInt(n, 36))
    const from = at + wait
    at = from + length
    return [from, at, ahead]
  })
  read.set(key, out)
  return out
}

/** Minutes the clocks of a zone were ahead for summer time at a moment, 0 when they were not. */
export function summerMinutes(timeZone: string, utcMillis: number): number {
  const m = utcMillis / MINUTE
  return summersOf(timeZone).find(([from, to]) => m >= from && m < to)?.[2] ?? 0
}

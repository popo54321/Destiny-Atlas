// The first sight of the new moon, an Iranian habit written down in 1938 (ROADMAP J108,
// docs/world-2026/gaps/persia-turkic.md part 3). Only the evening is worked out: the first one with the
// Moon at least 24 hours past new at sunset. That margin is the app's own, on the safe side.
import { A } from '../../astro/ephemeris.ts'
import { addDays, HOUR_MS, isoOf, type YMD } from '../../core/time/date.ts'
import type { Place } from '../../core/time/place.ts'
import type { Source } from '../content.types.ts'
import { sunset } from './sunset.ts'

/** The evening of a date or the next one after it on which the thin new moon should first be seen. With no place, by the device's clock. */
export function firstCrescent(from: YMD, place: Pick<Place, 'latitude' | 'longitude' | 'timeZone'> | null = null): YMD {
  const at = place ?? { timeZone: Intl.DateTimeFormat().resolvedOptions().timeZone }
  let near = Date.UTC(from.year, from.month - 1, from.day) - 5 * 24 * HOUR_MS
  for (;;) {
    const nm = A.SearchMoonPhase(0, new Date(near), 40)!.date
    let day: YMD = { year: nm.getUTCFullYear(), month: nm.getUTCMonth() + 1, day: nm.getUTCDate() }
    while (sunset(at, day) - nm.getTime() < 24 * HOUR_MS) day = addDays(day, 1)
    if (isoOf(day) >= isoOf(from)) return day
    near = nm.getTime() + 24 * HOUR_MS
  }
}

export const CRESCENT_SOURCES: readonly Source[] = [{ title: 'The Wild Rue, chapter 12', by: 'Bess Allen Donaldson', year: 1938, url: 'https://archive.org/details/in.ernet.dli.2015.217783' }]

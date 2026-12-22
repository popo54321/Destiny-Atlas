// Which festivals and holy days fall on a day, and which come next (ROADMAP J39):
// one place for Today, the Calendar and the Festivals page. No React.
import { addDays, isoOf, type YMD } from '../../core/time/date.ts'
import type { Both } from '../content.types.ts'
import { FESTIVALS } from './data.ts'
import { festivalDates, type FestivalDate } from './dates.ts'
import { KINDS, type Festival, type Kind } from './types.ts'
import { shownWith, type OriginId } from '../../systems/regions.ts'

const dayNumber = (d: YMD) => Date.UTC(d.year, d.month - 1, d.day) / 86_400_000

/** Days from `from` to `to` (negative if `to` is earlier). */
export const daysBetween = (from: YMD, to: YMD) => dayNumber(to) - dayNumber(from)

/** The last day of a festival. */
export const lastDay = (d: FestivalDate): YMD => d.end ?? d.start

/** The day that counts: New Year's Day itself, not the shopping day before it. */
export const mainDay = (d: FestivalDate): YMD => d.main ?? d.start

export const kindOf = (f: Festival): Kind => f.kind ?? 'festival'

export interface Coming {
  f: Festival
  date: FestivalDate
}

/** What a festival is called on one of its days: "New Year shopping", "Kamada Ekadashi", or its own name. */
export function nameOn(f: Festival, date: FestivalDate, day: YMD): Both {
  return date.days?.[daysBetween(date.start, day)] ?? date.name ?? f.names
}

/**
 * A festival's dates that could cover a day. A date belongs to the year it starts in, so last
 * year's only matter in January, for the ones that run over New Year. (The Hindu monthly days take
 * about 40 ms a year to work out, so years that can't matter are not asked for.)
 */
const around = (f: Festival, day: YMD) => [...(day.month === 1 && kindOf(f) !== 'monthly' ? festivalDates(f.id, day.year - 1) : []), ...festivalDates(f.id, day.year)]

/** The order to name things in on one day: festivals first, then the gods' days, then the monthly ones. */
const byKind = (a: Coming, b: Coming) => KINDS.indexOf(kindOf(a.f)) - KINDS.indexOf(kindOf(b.f))

/** A festival longer than this is only named on its first day, its main day and its last. */
const LONG = 9

/**
 * The festivals and holy days worth naming on a day, for the traditions given, in
 * the traditions' order. A month-long one (Kathin) is not repeated every day.
 */
export function holyDaysOn(day: YMD, cultures: readonly OriginId[]): Coming[] {
  const iso = isoOf(day)
  const out: Coming[] = []
  for (const c of cultures)
    for (const f of FESTIVALS)
      // One that belongs to several of the cultures is named once.
      if (shownWith(f).includes(c) && !out.some((x) => x.f.id === f.id))
        for (const date of around(f, day)) {
          if (daysBetween(date.start, day) < 0 || daysBetween(day, lastDay(date)) < 0) continue
          const long = daysBetween(date.start, lastDay(date)) >= LONG
          if (long && ![date.start, mainDay(date), lastDay(date)].some((d) => isoOf(d) === iso)) continue
          out.push({ f, date })
          break
        }
  return out.sort(byKind)
}

/** The ones that start, or have their main day, on a day: what to name for tomorrow. */
export const startingOn = (day: YMD, cultures: readonly OriginId[]): Coming[] => {
  const iso = isoOf(day)
  return holyDaysOn(day, cultures).filter((x) => isoOf(x.date.start) === iso || isoOf(mainDay(x.date)) === iso)
}

/** The next festival (not a monthly day) within a number of days after a day. */
export function nextWithin(day: YMD, days: number, cultures: readonly OriginId[]): { on: YMD; x: Coming } | null {
  for (let n = 1; n <= days; n++) {
    const on = addDays(day, n)
    const x = startingOn(on, cultures).find((c) => kindOf(c.f) !== 'monthly')
    if (x) return { on, x }
  }
  return null
}

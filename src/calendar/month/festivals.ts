// The festivals of the Festivals section (J8) that fall in a month, for the Calendar's month grid
// (ROADMAP J19). No React.
import { datesOf, type FestivalDate } from '../../sections/festivals/dates.ts'
import type { Festival } from '../../sections/festivals/types.ts'
import { kindOf, toldFestivals } from '../../sections/festivals/upcoming.ts'
import type { Both } from '../../sections/content.types.ts'
import type { CultureId } from '../../arts/ids.ts'
import { daysInMonth, isoOf, type YMD } from '../../core/time/index.ts'
import type { Lang } from '../../i18n/lang.ts'
import { toldWith, type OriginId } from '../../systems/regions.ts'

export interface DayFestival {
  festival: Festival
  date: FestivalDate
  /** The cell shows a label this day: the festival starts, or this day of it has a name of its own. */
  starts: boolean
  /** This day's own name, where it has one: "New Year's Eve offerings". */
  name?: Both
  /** The last day, for a festival of several days. */
  end?: YMD
}

const n = (d: YMD) => d.year * 10000 + d.month * 100 + d.day

/**
 * The festivals of the cultures given on each day of a month, by YYYY-MM-DD, in the order of
 * `cultures` (the culture whose dates the grid shows first), with the gods' days after the
 * festivals (J39). A festival of several days is listed on each of its days, with `starts` on the
 * days that get a label. The holy days of every month are left out: the traditional date in the
 * cell marks them already.
 */
export function monthFestivals(year: number, month: number, cultures: readonly OriginId[], festivals: readonly Festival[] = toldFestivals()): Map<string, DayFestival[]> {
  const out = new Map<string, DayFestival[]>()
  const first = n({ year, month, day: 1 })
  const last = n({ year, month, day: daysInMonth(year, month) })
  for (const kind of ['festival', 'shrine'] as const)
    for (const c of cultures)
      for (const f of festivals)
        if (toldWith(f).includes(c) && kindOf(f) === kind)
          for (const d of [year - 1, year].flatMap((y) => datesOf(f, y))) {
            const s = n(d.start)
            const e = d.end ? n(d.end) : s
            if (e < first || s > last) continue
            let place = d.days && s < first ? Math.round((Date.UTC(year, month - 1, 1) - Date.UTC(d.start.year, d.start.month - 1, d.start.day)) / 86_400_000) : 0
            for (let day = 1; day <= daysInMonth(year, month); day++) {
              const k = n({ year, month, day })
              if (k < s || k > e) continue
              const iso = isoOf({ year, month, day })
              const list = out.get(iso) ?? []
              const name = d.days?.[place++] ?? d.name
              if (!list.some((x) => x.festival.id === f.id)) list.push({ festival: f, date: d, starts: k === s || !!d.days, name, end: d.end })
              out.set(iso, list)
            }
          }
  return out
}

/** A festival's name made short enough for a day cell: the part before a comma or a bracket. */
export function shortName(f: Pick<DayFestival, 'festival' | 'name'>, lang: Lang): string {
  const name = (f.name ?? f.festival.names)[lang]
  const cut = name.split(/,| \(/)[0]
  return lang === 'th' ? cut.split(' ')[0] : cut
}

/** The festival calendars of the cultures given, the culture whose dates are shown first. The peoples followed for their customs come last. */
export function festivalCultures(culture: CultureId, cultures: readonly OriginId[]): OriginId[] {
  return [culture, ...cultures.filter((c) => c !== culture)]
}

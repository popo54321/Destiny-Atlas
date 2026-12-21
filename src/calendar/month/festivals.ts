// The festivals of the Festivals section (J8) that fall in a month, for the Calendar's month grid
// (ROADMAP J19). No React.
import { FESTIVALS } from '../../sections/festivals/data.ts'
import { festivalDate } from '../../sections/festivals/dates.ts'
import { CULTURES, type Culture, type Festival } from '../../sections/festivals/types.ts'
import type { CultureId } from '../../arts/ids.ts'
import { daysInMonth, isoOf, type YMD } from '../../core/time/index.ts'
import type { Lang } from '../../i18n/lang.ts'

export interface DayFestival {
  festival: Festival
  /** The festival starts this day (the cell shows a label only then). */
  starts: boolean
  /** The last day, for a festival of several days. */
  end?: YMD
}

const n = (d: YMD) => d.year * 10000 + d.month * 100 + d.day

/**
 * The festivals of the cultures given on each day of a month, by YYYY-MM-DD, in the order of
 * `cultures` (the culture whose dates the grid shows first). A festival of several days is
 * listed on each of its days, with `starts` on the first.
 */
export function monthFestivals(year: number, month: number, cultures: readonly Culture[]): Map<string, DayFestival[]> {
  const out = new Map<string, DayFestival[]>()
  const first = n({ year, month, day: 1 })
  const last = n({ year, month, day: daysInMonth(year, month) })
  for (const c of cultures)
    for (const f of FESTIVALS)
      if (f.culture === c)
        for (const y of [year - 1, year]) {
          const d = festivalDate(f.id, y)
          if (!d) continue
          const s = n(d.start)
          const e = d.end ? n(d.end) : s
          if (e < first || s > last) continue
          for (let day = 1; day <= daysInMonth(year, month); day++) {
            const k = n({ year, month, day })
            if (k < s || k > e) continue
            const iso = isoOf({ year, month, day })
            const list = out.get(iso) ?? []
            if (!list.some((x) => x.festival.id === f.id)) list.push({ festival: f, starts: k === s, end: d.end })
            out.set(iso, list)
          }
        }
  return out
}

/** A festival's name made short enough for a day cell: the part before a comma or a bracket. */
export function shortName(f: Festival, lang: Lang): string {
  const name = f.names[lang]
  const cut = name.split(/,| \(/)[0]
  return lang === 'th' ? cut.split(' ')[0] : cut
}

/** The festival calendars of the cultures given, the culture whose dates are shown first. */
export function festivalCultures(culture: CultureId, cultures: readonly CultureId[]): Culture[] {
  const order = [culture, ...cultures.filter((c) => c !== culture)]
  return order.filter((c): c is Culture => (CULTURES as readonly string[]).includes(c))
}

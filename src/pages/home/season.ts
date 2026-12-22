// Which season Home speaks of today (ROADMAP J76): the New Year, the clash year with Chinese New
// Year, or Songkran, and nothing in between. The dates come from the festivals' own calendar rules
// (sections/festivals/dates.ts), so it works for every year they cover. No React.
// Another season, such as a planet changing sign (J77), is one more entry in `seasonsOf`.
import { addDays, isoOf, type YMD } from '../../core/time/date.ts'
import type { CultureId } from '../../arts/ids.ts'
import { festivalDate, type FestivalDate } from '../../sections/festivals/dates.ts'
import { daysBetween, lastDay, mainDay } from '../../sections/festivals/upcoming.ts'

export type SeasonId = 'newyear' | 'chinese' | 'songkran'

export interface Season {
  id: SeasonId
  /** The Western year it opens. */
  year: number
  /** The day that counts. */
  day: YMD
  /** The first and last day Home shows it. */
  from: YMD
  to: YMD
  date: FestivalDate
}

/** The clash-year page turns to the coming year this many days before Chinese New Year (sections/birth/chong.ts). */
export const CHONG_LEAD = 60

const CULTURES: Record<SeasonId, readonly CultureId[] | null> = {
  // Everyone's.
  newyear: null,
  // Thais keep the clash year and Chinese New Year too.
  chinese: ['chinese', 'thai'],
  songkran: ['thai'],
}

function seasonsOf(year: number): Season[] {
  const out: Season[] = []
  // New Year's Eve and New Year's Day are one festival, which starts in the year before.
  const eve = festivalDate('western-new-year', year - 1)
  if (eve) {
    const day = lastDay(eve)
    out.push({ id: 'newyear', year, day, from: { year: year - 1, month: 12, day: 1 }, to: addDays(day, 6), date: eve })
  }
  const cny = festivalDate('chinese-new-year', year)
  if (cny) {
    const day = mainDay(cny)
    out.push({ id: 'chinese', year, day, from: addDays(day, -CHONG_LEAD), to: addDays(day, 15), date: cny })
  }
  const songkran = festivalDate('songkran', year)
  if (songkran) out.push({ id: 'songkran', year, day: mainDay(songkran), from: { year, month: 4, day: 1 }, to: lastDay(songkran), date: songkran })
  return out
}

/** The season on now for the cultures chosen, or null. When two meet, the one whose day is nearer. */
export function seasonOn(today: YMD, cultures: readonly CultureId[]): Season | null {
  const iso = isoOf(today)
  const on = [...seasonsOf(today.year), ...seasonsOf(today.year + 1)].filter((s) => {
    const mine = CULTURES[s.id]
    return isoOf(s.from) <= iso && iso <= isoOf(s.to) && (!mine || mine.some((c) => cultures.includes(c)))
  })
  const away = (s: Season) => Math.abs(daysBetween(today, s.day))
  // A tie goes to the one still to come.
  return on.sort((a, b) => away(a) - away(b) || daysBetween(a.day, b.day) * -1)[0] ?? null
}

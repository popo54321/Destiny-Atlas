// The Festivals page's list: the festivals of a year in date order, the next one
// coming up, and the date labels. No React, so the tests can call it directly.
import { inFilter, type CultureFilter } from '../../shared/lens/lens.ts'
import { datesOf, type FestivalDate } from '../../sections/festivals/dates.ts'
import type { Both } from '../../sections/content.types.ts'
import type { AboutThen, Festival, Kind } from '../../sections/festivals/types.ts'
import { daysBetween, kindOf, lastDay, mainDay } from '../../sections/festivals/upcoming.ts'
import { addDays, isoOf, type YMD } from '../../core/time/date.ts'
import { shownWith, type OriginId } from '../../systems/regions.ts'

export { daysBetween, lastDay }

export interface Dated {
  f: Festival
  /** The date the card shows: the first of the year, or the next one still to come. */
  date: FestivalDate
  /** Every date in the year. Empty for one that has only an "about" (J101): `date` then only gives its place in the list. */
  all: FestivalDate[]
  /** What to print in place of the date: "About the start of October". */
  about?: Both
}

/** True when the festival's last day is before `today`. */
export const isOver = (d: FestivalDate, today: YMD) => daysBetween(today, lastDay(d)) < 0

export interface Pick {
  culture?: CultureFilter<OriginId>
  kind?: Kind | null
}

/**
 * The festivals that have a day in `year`, of one tradition, one kind or all, in date order. With
 * `today`, a day that comes several times a year stands at the next one still to come.
 */
export function festivalsOf(list: readonly Festival[], year: number, by: Pick = {}, today?: YMD): Dated[] {
  return inOrder(list, by, (f) => datesOf(f, year), () => year, today)
}

/**
 * The same for the 12 months from today, so in December the list doesn't stop at New Year's Eve.
 * One whose next day is a little over a year away (a lunar day, or one that was yesterday) still shows it.
 */
export function yearAhead(list: readonly Festival[], today: YMD, by: Pick = {}): Dated[] {
  const end = { ...today, year: today.year + 1 }
  const ahead = (f: Festival) => {
    const from = (years: number[]) => years.flatMap((y) => datesOf(f, y)).filter((d) => !isOver(d, today))
    // Last year's only matter in January, for a festival that runs over New Year.
    const all = from([...(today.month === 1 && kindOf(f) !== 'monthly' ? [today.year - 1] : []), today.year, today.year + 1])
    const within = all.filter((d) => daysBetween(d.start, end) > 0)
    return within.length ? within : (all.length ? all : from([today.year + 2])).slice(0, 1)
  }
  // One with no exact day ahead stands at its time of year: this year's while that lasts, unless this year's day was known and is over.
  const aboutYear = (f: Festival) => (isOver(aboutDate(f.about!, today.year), today) || datesOf(f, today.year).length ? today.year + 1 : today.year)
  return inOrder(list, by, ahead, aboutYear, today)
}

const aboutDate = ({ from, to }: AboutThen, year: number): FestivalDate => ({ start: { year, month: from[0], day: from[1] }, end: { year, month: to[0], day: to[1] } })

function inOrder(list: readonly Festival[], { culture, kind }: Pick, dates: (f: Festival) => FestivalDate[], aboutYear: (f: Festival) => number, today?: YMD): Dated[] {
  return list
    .filter((f) => inFilter(culture ?? null, shownWith(f)) && (!kind || kindOf(f) === kind))
    .map((f) => ({ f, all: dates(f) }))
    .filter((x) => x.all.length > 0 || x.f.about)
    .map(({ f, all }) => (all.length ? { f, all, date: (today && all.find((d) => !isOver(d, today))) ?? all[0] } : { f, all, date: aboutDate(f.about!, aboutYear(f)), about: f.about!.says }))
    .sort((a, b) => isoOf(a.date.start).localeCompare(isoOf(b.date.start)) || list.indexOf(a.f) - list.indexOf(b.f))
}

/** A festival that is on or coming, with how many days until the day that counts (0 while it is on). */
export interface NextFestival {
  f: Festival
  date: FestivalDate
  days: number
}

/**
 * Every festival on today, or else the next one with any others on the same day, looking into next year if
 * this year's are all over. The monthly holy days are left out, as one of them is nearly always next.
 */
export function nextFestivals(list: readonly Festival[], today: YMD, culture: CultureFilter<OriginId>): NextFestival[] {
  const yearly = list.filter((f) => kindOf(f) !== 'monthly' && inFilter(culture, shownWith(f)))
  const ahead = [today.year - 1, today.year, today.year + 1]
    .flatMap((y) => yearly.flatMap((f) => datesOf(f, y).map((date) => ({ f, date }))))
    .filter((x) => !isOver(x.date, today))
    .map((x) => ({ ...x, days: Math.max(0, daysBetween(today, mainDay(x.date))) }))
    .sort((a, b) => daysBetween(b.date.start, a.date.start))
  // The one that starts first, unless another is already at the day that counts.
  const days = ahead.some((x) => x.days === 0) ? 0 : ahead[0]?.days
  return ahead.filter((x, i) => x.days === days && ahead.findIndex((y) => y.f.id === x.f.id) === i)
}

/** Words for a date label. */
export interface DateWords {
  weekdays: readonly string[]
  months: readonly string[]
  /** A year as the reader writes it: 2027, or 2570 in Thai. */
  yearName: (year: number) => string
}

const weekday = (d: YMD) => new Date(Date.UTC(d.year, d.month - 1, d.day)).getUTCDay()

/** "Sat 14 February" or "14–16 April", with the year when asked. Thai keeps the same order. */
export function dateLabel(d: FestivalDate, w: DateWords, withYear = false): string {
  const one = (x: YMD) => `${w.weekdays[weekday(x)]} ${x.day} ${w.months[x.month - 1]}`
  const y = (x: YMD) => (withYear ? ` ${w.yearName(x.year)}` : '')
  const end = d.end
  if (!end || isoOf(end) === isoOf(d.start)) return `${one(d.start)}${y(d.start)}`
  if (end.year !== d.start.year) return `${one(d.start)} ${w.yearName(d.start.year)} – ${one(end)} ${w.yearName(end.year)}`
  return `${one(d.start)} – ${one(end)}${y(end)}`
}

/** The first day a Good days link searches, as "2027-01-20". */
export const goodDaysFrom = (d: FestivalDate, offset: number) => isoOf(addDays(d.start, offset))

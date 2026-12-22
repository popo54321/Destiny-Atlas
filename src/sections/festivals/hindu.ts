// Hindu festival dates, worked out from the Moon and the Sun for New Delhi, as
// the North Indian almanacs do. Months are counted from new moon to new moon
// (amanta, as panchang.ts does), so a festival that North India puts in the dark
// half of one month and the South in the month before lands on the same day.
// Each festival takes the day on which its lunar day (tithi) is in force at the
// part of the day its own rule names: sunrise, midday, the afternoon, the evening
// after sunset (pradosh) or midnight (nishita). Checked against timeanddate.com's
// tables for India in festivals.test.ts.
import { A } from '../../astro/ephemeris.ts'
import { localToUtc } from '../../chart/engine/time.ts'
import { addDays, type YMD } from '../../core/time/date.ts'
import { amantaMonth } from '../../arts/vedic/panchang.ts'
import { nakshatraOf, panchangIndices, sunMoon } from '../../arts/vedic/vedic.ts'

const DAY = 86_400_000
const MIN = 60_000
const IST = 5.5 * 3_600_000
const DELHI = new A.Observer(28.61, 77.21, 0)

/** Amanta months: 0 Chaitra … 4 Shravana, 5 Bhadrapada, 6 Ashwin, 10 Magha, 11 Phalguna. */
type Month = number
/** Lunar day 1–15 in the bright half, 16–30 in the dark half (30 is the new moon). */
type Tithi = number

const istDate = (ms: number): YMD => {
  const d = new Date(ms + IST)
  return { year: d.getUTCFullYear(), month: d.getUTCMonth() + 1, day: d.getUTCDate() }
}

interface SunDay {
  date: YMD
  rise: number
  set: number
  nextRise: number
}

function sunDay(date: YMD): SunDay {
  const midnight = localToUtc({ ...date, hour: 0, minute: 0 }, 'Asia/Kolkata')
  const rise = A.SearchRiseSet(A.Body.Sun, DELHI, 1, new Date(midnight), 1)!.date.getTime()
  const set = A.SearchRiseSet(A.Body.Sun, DELHI, -1, new Date(rise), 1)!.date.getTime()
  const nextRise = A.SearchRiseSet(A.Body.Sun, DELHI, 1, new Date(set), 1)!.date.getTime()
  return { date, rise, set, nextRise }
}

/** When a lunar day starts and ends: the Moon 12° further ahead of the Sun each time. */
interface Span {
  start: number
  end: number
}

interface Lunation {
  /** The new moon it starts at. */
  start: number
  month: Month
  /** A leap month (adhika), which repeats the name of the month after it. */
  leap: boolean
}
const lunationCache = new Map<number, Lunation[]>()

/** The lunar months from the November before `year` to the February after it. */
function lunations(year: number): Lunation[] {
  let out = lunationCache.get(year)
  if (out) return out
  out = []
  let nm = A.SearchMoonPhase(0, new Date(Date.UTC(year - 1, 10, 15)), 40)!.date.getTime()
  const stop = Date.UTC(year + 1, 1, 15)
  while (nm < stop) {
    const m = amantaMonth(nm + 6 * 3_600_000)
    out.push({ start: nm, month: m.month, leap: m.adhika })
    nm = A.SearchMoonPhase(0, new Date(nm + DAY), 40)!.date.getTime()
  }
  lunationCache.set(year, out)
  return out
}

/** The lunar day `tithi` of one lunar month. */
function tithiIn(l: Lunation, tithi: Tithi): Span {
  const start = tithi === 1 ? l.start : A.SearchMoonPhase((tithi - 1) * 12, new Date(l.start + MIN), 35)!.date.getTime()
  const end = A.SearchMoonPhase((tithi * 12) % 360, new Date(start + MIN), 35)!.date.getTime()
  return { start, end }
}

/** The lunar day `tithi` of the (not leap) month `month` whose days fall around Gregorian `year`. */
const tithiSpans = (year: number, month: Month, tithi: Tithi): Span[] => lunations(year).filter((l) => l.month === month && !l.leap).map((l) => tithiIn(l, tithi))

const within = (s: Span, t: number) => t >= s.start && t < s.end

/** The days (in Delhi) the lunar day touches, with their sunrise and sunset. */
function daysOf(s: Span): SunDay[] {
  const out: SunDay[] = []
  for (let d = addDays(istDate(s.start), -1); ; d = addDays(d, 1)) {
    const sd = sunDay(d)
    if (sd.rise > s.end) break
    out.push(sd)
  }
  return out
}

type Kala = 'sunrise' | 'morning' | 'midday' | 'afternoon' | 'evening' | 'moonrise' | 'midnight'

/** The moment of the day each rule looks at. */
function moment(d: SunDay, kala: Kala): number {
  const len = d.set - d.rise
  switch (kala) {
    case 'sunrise':
      return d.rise + MIN
    case 'morning':
      return d.rise + len * 0.25
    case 'midday':
      return d.rise + len * 0.5
    case 'afternoon':
      return d.rise + len * 0.7
    case 'evening':
      return d.set + 72 * MIN
    case 'moonrise':
      // Indian almanacs count from the Moon's centre with no refraction, about five minutes after its edge shows.
      return (A.SearchRiseSet(A.Body.Moon, DELHI, 1, new Date(d.set - 6 * 3_600_000), 1.1)?.date.getTime() ?? d.set) + 5 * MIN
    case 'midnight':
      return (d.set + d.nextRise) / 2
  }
}

/** The first day on which the lunar day holds the moment, else the day it starts in Delhi after sunrise. */
function pick(s: Span, kala: Kala, last = false): YMD {
  const days = daysOf(s).filter((d) => within(s, moment(d, kala)))
  if (days.length) return (last ? days[days.length - 1] : days[0]).date
  return istDate(Math.max(s.start, sunDay(istDate(s.start)).rise))
}

const forYear = (year: number, month: Month, tithi: Tithi, f: (s: Span) => YMD): YMD | null =>
  tithiSpans(year, month, tithi).map(f).find((d) => d.year === year) ?? null

/** Vishti (Bhadra), the half lunar day when no auspicious rite is begun. */
const bhadra = (t: number) => {
  const k = panchangIndices(t).karana
  return k > 0 && k < 57 && k % 7 === 0
}

/**
 * Holika Dahan, the bonfire on the evening of the full moon of Phalguna, by
 * Dharmasindhu's rule: the first evening the full moon is in force, unless Bhadra
 * lasts past that midnight, the full moon lasts three watches (three quarters of
 * daylight) into the next day, and the next lunar day is a growing one; then the
 * next evening. A lunar eclipse on the full moon counts like a growing lunar day,
 * as the almanacs read 2026.
 */
function holikaDahan(s: Span): YMD {
  const days = daysOf(s)
  const first = days.find((d) => within(s, moment(d, 'evening')))
  if (!first) return pick(s, 'sunrise')
  const midnight = moment(first, 'midnight')
  const next = days.find((d) => d.rise > first.rise)
  const longNext = next !== undefined && within(s, next.rise) && s.end - next.rise >= ((next.set - next.rise) * 3) / 4
  if (!longNext || !within(s, midnight) || !bhadra(midnight)) return first.date
  const pratipadaEnd = A.SearchMoonPhase(192, new Date(s.end + MIN), 5)!.date.getTime()
  const growing = pratipadaEnd - s.end > DAY
  const eclipse = within(s, A.SearchLunarEclipse(new Date(s.start - 2 * DAY)).peak.date.getTime())
  return growing || eclipse ? next.date : first.date
}

/** Raksha Bandhan: the day the full moon of Shravana holds at sunrise for at least 2 h 24 m, else the day before. */
function rakshaBandhan(s: Span): YMD {
  const days = daysOf(s)
  const held = days.find((d) => within(s, d.rise))
  if (held && s.end - held.rise >= 144 * MIN) return held.date
  if (held) return addDays(held.date, -1)
  return pick(s, 'afternoon')
}

/**
 * Vijayadashami: the first day the tenth lunar day covers the whole afternoon
 * (the fourth fifth of daylight); if no day does, the day it holds at sunrise.
 */
function dussehra(s: Span): YMD {
  const days = daysOf(s)
  const full = days.find((d) => within(s, d.rise + (d.set - d.rise) * 0.6) && within(s, d.rise + (d.set - d.rise) * 0.8))
  return full?.date ?? pick(s, 'sunrise')
}

/** The day the Sun enters sidereal Capricorn, in India's time; after sunset in Delhi, the next day. */
function makarSankranti(year: number): YMD {
  let lo = Date.UTC(year, 0, 5)
  let hi = Date.UTC(year, 0, 25)
  const past = (t: number) => {
    const s = sunMoon(t).sun
    return s >= 270 && s < 300
  }
  while (hi - lo > MIN) {
    const mid = (lo + hi) / 2
    if (past(mid)) hi = mid
    else lo = mid
  }
  const day = istDate(hi)
  return hi > sunDay(day).set ? addDays(day, 1) : day
}

/** Each time the Moon crosses a star (0 Ashwini … 26 Revati) that starts or ends while the Sun is in a sign (0 Aries). */
function starSpans(year: number, sign: number, star: number): Span[] {
  const HOUR = 3_600_000
  const inSign = (t: number) => Math.floor(sunMoon(t).sun / 30) === sign
  const hasStar = (t: number) => nakshatraOf(sunMoon(t).moon).index === star
  /** The change between a moment without the star and one with it (or the other way), to the minute. */
  const edge = (lo: number, hi: number, at: boolean) => {
    while (hi - lo > MIN) {
      const mid = (lo + hi) / 2
      if (hasStar(mid) === at) hi = mid
      else lo = mid
    }
    return hi
  }
  const out: Span[] = []
  // The Sun enters sidereal Aries in the middle of April, and a sign takes a month.
  const from = Date.UTC(year, (sign + 3) % 12, 10)
  for (let t = from; t < from + 45 * DAY; t += 6 * HOUR)
    if (!hasStar(t - 6 * HOUR) && hasStar(t)) {
      const start = edge(t - 6 * HOUR, t, true)
      const end = edge(start + 18 * HOUR, start + 30 * HOUR, false)
      if (inSign(start) || inSign(end)) out.push({ start, end })
    }
  return out
}

/**
 * Thaipusam: the day of the star Pusam nearest the full moon of the Tamil month
 * Thai (the Sun in Capricorn), among the days when the star holds in daylight.
 * If the star comes twice in the month, the later one.
 */
function thaipusam(year: number): YMD | null {
  const s = starSpans(year, 9, 7).at(-1)
  if (!s) return null
  const full = dayOf(istDate(A.SearchMoonPhase(180, new Date(s.start - 14 * DAY), 35)!.date.getTime()))
  const gap = (d: SunDay) => Math.abs(full - dayOf(d.date))
  return daysOf(s)
    .filter((d) => s.start < d.set && s.end > d.rise)
    .reduce((a, d) => (gap(d) < gap(a) ? d : a)).date
}
const dayOf = (d: YMD) => Date.UTC(d.year, d.month - 1, d.day) / DAY

/** Thiruvonam, the main day of Onam: the star Shravana at sunrise in the month Chingam (the Sun in Leo), the later one if it comes twice. */
function onam(year: number): YMD | null {
  const spans = starSpans(year, 4, 21).filter((s) => Math.floor(sunMoon(s.end).sun / 30) === 4)
  return spans.length ? pick(spans[spans.length - 1], 'sunrise') : null
}

/** What the Hindu dates are called by. */
export type HinduRule =
  | 'makar-sankranti'
  | 'vasant-panchami'
  | 'thaipusam'
  | 'maha-shivaratri'
  | 'holi'
  | 'ugadi'
  | 'rama-navami'
  | 'hanuman-jayanti'
  | 'akshaya-tritiya'
  | 'guru-purnima'
  | 'raksha-bandhan'
  | 'onam'
  | 'janmashtami'
  | 'ganesh-chaturthi'
  | 'navaratri'
  | 'dussehra'
  | 'karva-chauth'
  | 'dhanteras'
  | 'diwali'
  | 'chhath'

/** The first day of a Hindu festival in a Gregorian year (null if it falls outside the year). */
export function hinduDate(rule: HinduRule, year: number): YMD | null {
  switch (rule) {
    case 'makar-sankranti':
      return makarSankranti(year)
    case 'vasant-panchami':
      return forYear(year, 10, 5, (s) => pick(s, 'morning'))
    case 'thaipusam':
      return thaipusam(year)
    case 'maha-shivaratri':
      return forYear(year, 10, 29, (s) => pick(s, 'midnight'))
    case 'holi':
      // The bonfire evening; the colours are the day after.
      return forYear(year, 11, 15, holikaDahan)
    case 'ugadi':
      return forYear(year, 0, 1, (s) => pick(s, 'sunrise'))
    case 'rama-navami':
      return forYear(year, 0, 9, (s) => pick(s, 'midday'))
    case 'hanuman-jayanti':
      return forYear(year, 0, 15, (s) => pick(s, 'sunrise'))
    case 'akshaya-tritiya':
      return forYear(year, 1, 3, (s) => pick(s, 'morning'))
    case 'guru-purnima':
      return forYear(year, 3, 15, (s) => pick(s, 'sunrise'))
    case 'raksha-bandhan':
      return forYear(year, 4, 15, rakshaBandhan)
    case 'onam':
      return onam(year)
    case 'janmashtami':
      return forYear(year, 4, 23, (s) => pick(s, 'sunrise'))
    case 'ganesh-chaturthi':
      return forYear(year, 5, 4, (s) => pick(s, 'midday'))
    case 'navaratri':
      return forYear(year, 6, 1, (s) => pick(s, 'sunrise'))
    case 'dussehra':
      return forYear(year, 6, 10, dussehra)
    case 'karva-chauth':
      return forYear(year, 6, 19, moonrise)
    case 'dhanteras':
      return forYear(year, 6, 28, (s) => pick(s, 'evening'))
    case 'diwali':
      return forYear(year, 6, 30, (s) => pick(s, 'evening'))
    case 'chhath':
      // The evening offering; the festival runs from two days before to the morning after.
      return forYear(year, 7, 6, (s) => pick(s, 'sunrise'))
  }
}

/** The holy days that come round every lunar month. */
export type HinduMonthly = 'ekadashi' | 'pradosh' | 'sankashti'

/** One of them: its day, the lunar month it falls in and whether the Moon is growing. */
export interface HinduMonthDay {
  date: YMD
  month: Month
  leap: boolean
  waxing: boolean
}

/**
 * Ekadashi as householders keep it (Smarta): the day it holds at sunrise. If it
 * holds two sunrises, the second. If the 12th lunar day after it is over before
 * another sunrise, there would be no time to break the fast, so the day before.
 */
function ekadashi(s: Span): YMD {
  const held = daysOf(s).filter((d) => within(s, d.rise))
  if (!held.length) return pick(s, 'sunrise')
  const day = held[held.length - 1]
  if (held.length > 1) return day.date
  const twelfth = A.SearchMoonPhase((Math.round(A.MoonPhase(new Date(s.end)) / 12) * 12 + 12) % 360, new Date(s.end + MIN), 5)!.date.getTime()
  return twelfth < day.nextRise ? addDays(day.date, -1) : day.date
}

/** Pradosh: the day the 13th lunar day covers most of the evening, from sunset for 2 hours 24 minutes. */
function pradosh(s: Span): YMD {
  const covered = (d: SunDay) => Math.min(s.end, d.set + 144 * MIN) - Math.max(s.start, d.set)
  return daysOf(s).reduce((a, d) => (covered(d) > covered(a) ? d : a)).date
}

/** The fourth waning day at moonrise; if the Moon rises on neither day while it lasts, the day it ends. */
const moonrise = (s: Span): YMD => (daysOf(s).some((d) => within(s, moment(d, 'moonrise'))) ? pick(s, 'moonrise') : istDate(s.end))

const MONTHLY: Record<HinduMonthly, { tithis: Tithi[]; day: (s: Span) => YMD }> = {
  ekadashi: { tithis: [11, 26], day: ekadashi },
  pradosh: { tithis: [13, 28], day: pradosh },
  sankashti: { tithis: [19], day: moonrise },
}

/** Every one of a monthly holy day in a Gregorian year, in date order. */
export function hinduMonthly(kind: HinduMonthly, year: number): HinduMonthDay[] {
  const { tithis, day } = MONTHLY[kind]
  return lunations(year)
    .flatMap((l) => tithis.map((t) => ({ date: day(tithiIn(l, t)), month: l.month, leap: l.leap, waxing: t <= 15 })))
    .filter((d) => d.date.year === year)
}

// The date of every festival in a given year, worked out from its own calendar:
// the Thai lunar calendar (suriyayatra), the Chinese lunar calendar
// (lunar-typescript) and the solar terms, the Hindu lunar calendar (hindu.ts),
// the Korean lunar calendar and solar terms in Korea's time (core/lunisolar), the
// Gregorian dates Japan has kept since 1873, and the Western calendar with the
// solstices and equinoxes of London. Some days come more than once a year
// (Guanyin's three days, the monthly holy days), so a rule may give a list.
import { Lunar } from 'lunar-typescript'
import { buddhistHolyDays, fromThaiLunar, HOLY_DAYS_BE_RANGE, toThaiLunar } from 'suriyayatra'
import { getSolarTerms } from '../../core/almanac/solarTerms.ts'
import { UTC9, fromDayNumber, lunisolar, sexagenaryDay, type Lunisolar } from '../../core/lunisolar/index.ts'
import { addDays, type YMD } from '../../core/time/date.ts'
import type { Both } from '../content.types.ts'
import { CHHATH_DAYS, CHUSEOK_DAYS, CNY_DAYS, EASTER_DAYS, EKADASHI_NAMES, EXTRA_EKADASHI, GUANYIN_NAMES, GUANYU_NAMES, MIDSUMMER_DAYS, PONGAL_DAYS, SAMBOK_NAMES, SEOLLAL_DAYS, WEALTH_NAMES, YEAR_END_DAYS, chineseDayName, pradoshName, sankashtiName, thaiHolyName } from './dayNames.ts'
import { hinduDate, hinduMonthly, type HinduRule } from './hindu.ts'

/** When a festival falls: its first day and, for a festival of several days, its last. */
export interface FestivalDate {
  start: YMD
  end?: YMD
  /** The day that counts, where it is not the first: New Year's Day after the shopping day and the eve. */
  main?: YMD
  /** This date's own name, for a day that comes several times a year: "Kamada Ekadashi". */
  name?: Both
  /** The name of each day from the first, for a festival whose days differ: shopping day, offering day, New Year's Day. */
  days?: readonly Both[]
}

const ymd = (year: number, month: number, day: number): YMD => ({ year, month, day })
/** A festival whose days have their own names; `main` is the place of the day that counts. */
const named = (start: YMD, days: readonly Both[], main: number): FestivalDate => ({ start, end: addDays(start, days.length - 1), main: addDays(start, main), days })
const span = (start: YMD, days: number): FestivalDate => ({ start, end: addDays(start, days - 1) })

/** Years every calendar here covers: the Thai lunar calendar is the narrowest. */
export const FESTIVAL_YEARS = { from: HOLY_DAYS_BE_RANGE.fromBe - 543, to: HOLY_DAYS_BE_RANGE.toBe - 543 } as const

// ---------- Thai ----------

type ThaiHoly = 'makhaBucha' | 'visakhaBucha' | 'asalhaBucha' | 'khaoPhansa' | 'okPhansa' | 'loyKrathong'
const thaiHoly = (year: number, key: ThaiHoly): YMD => buddhistHolyDays(year + 543)[key]

/** วันสารทไทย: the last day of the tenth lunar month (แรม 15 ค่ำ เดือน 10, or แรม 14 in a short month). */
function sartThai(year: number): YMD {
  const cs = toThaiLunar(ymd(year, 6, 1)).cs
  for (const day of [15, 14]) {
    const d = fromThaiLunar({ cs, month: 10, phase: 'waning', day })
    const back = toThaiLunar(d)
    if (back.month === 10 && back.phase === 'waning' && back.day === day) return d
  }
  return fromThaiLunar({ cs, month: 10, phase: 'waning', day: 14 })
}

/** วันพระ: the 8th and 15th of the waxing Moon, the 8th of the waning Moon and the last day of the month. */
function thaiHolyDays(year: number): FestivalDate[] {
  const out: FestivalDate[] = []
  for (let d = ymd(year, 1, 1); d.year === year; d = addDays(d, 1)) {
    const l = toThaiLunar(d)
    if (l.holyDay) out.push({ start: d, name: thaiHolyName(l.phase === 'waxing', l.day) })
  }
  return out
}

/** The nth weekday (0 Sunday) of a month. */
function nthWeekday(year: number, month: number, weekday: number, nth: number): YMD {
  const first = new Date(Date.UTC(year, month - 1, 1)).getUTCDay()
  return ymd(year, month, 1 + ((weekday - first + 7) % 7) + (nth - 1) * 7)
}

// ---------- Chinese ----------

/** A day of the Chinese lunar calendar that falls in a Gregorian year (lunar years `year - 1` and `year` tried). */
function chinese(year: number, month: number, day: number): YMD | null {
  for (const ly of [year - 1, year]) {
    const s = Lunar.fromYmd(ly, month, day).getSolar()
    if (s.getYear() === year) return ymd(s.getYear(), s.getMonth(), s.getDay())
  }
  return null
}

/** The day a solar term falls on, in a time zone (hours east of UTC). */
function term(year: number, zh: string, offset: number): YMD {
  const t = getSolarTerms(year, offset).find((x) => x.zh === zh)!
  return ymd(t.at.year, t.at.month, t.at.day)
}

/** The day a solar term falls on in Japan and Korea, from the calendar the Japanese lucky days use (core/lunisolar numbers the terms). */
const jaTerm = (year: number, index: number): YMD => UTC9.terms(year).map((t) => ({ index: t.index, d: fromDayNumber(t.day) })).find((t) => t.index === index && t.d.year === year)!.d

/** 除夕, the last day of the lunar year, before the Spring Festival of `year`. */
const newYearsEve = (year: number): YMD => {
  const s = Lunar.fromYmd(year, 1, 1).getSolar()
  return addDays(ymd(s.getYear(), s.getMonth(), s.getDay()), -1)
}

/** The 1st and 15th of every Chinese lunar month, leap months too. */
const UTC8 = lunisolar(8)
function firstAndFifteenth(year: number): FestivalDate[] {
  return UTC8.months(year)
    .flatMap((m) => [1, 15].map((day) => ({ start: fromDayNumber(m.start + day - 1), name: chineseDayName(m.month, day, m.leap) })))
    .filter((d) => d.start.year === year)
}

// ---------- Korean ----------

/** A day of the Korean lunar calendar (Korea's time) that falls in a Gregorian year. */
const korean = (year: number, month: number, day: number): YMD => lunarDay(UTC9, year, month, day)!

function lunarDay(cal: Lunisolar, year: number, month: number, day: number): YMD | undefined {
  return cal
    .months(year)
    .filter((m) => m.month === month && !m.leap)
    .map((m) => fromDayNumber(m.start + day - 1))
    .find((d) => d.year === year)
}

/** 한식, the 105th day after the winter solstice of the year before. */
const hansik = (year: number): YMD => {
  const t = UTC9.terms(year).find((x) => x.index === 23 && fromDayNumber(x.day).year === year - 1)!
  return fromDayNumber(t.day + 105)
}

/**
 * 삼복, the three hottest days: the third and fourth 庚 days counted from the
 * summer solstice, and the first 庚 day from the start of autumn (입추). The day
 * of the term counts if it is a 庚 day itself.
 */
function sambok(year: number): FestivalDate[] {
  const termDay = (index: number) => UTC9.terms(year).find((x) => x.index === index && fromDayNumber(x.day).year === year)!.day
  const gyeongFrom = (n: number) => n + ((6 - (sexagenaryDay(n) % 10) + 10) % 10)
  const first = gyeongFrom(termDay(11)) + 20
  return [first, first + 10, gyeongFrom(termDay(14))].map((n, i) => ({ start: fromDayNumber(n), name: SAMBOK_NAMES[i] }))
}

// ---------- Western ----------

/** Easter Sunday of the Western churches: the first Sunday after the church's full moon on or after 21 March. */
function easter(year: number): YMD {
  const a = year % 19
  const b = Math.floor(year / 100)
  const c = year % 100
  const h = (19 * a + b - Math.floor(b / 4) - Math.floor((b - Math.floor((b + 8) / 25) + 1) / 3) + 15) % 30
  const l = (32 + 2 * (b % 4) + 2 * Math.floor(c / 4) - h - (c % 4)) % 7
  const m = Math.floor((a + 11 * h + 22 * l) / 451)
  const n = h + l - 7 * m + 114
  return ymd(year, Math.floor(n / 31), (n % 31) + 1)
}

// ---------- The rules ----------

/** How each festival's date is found. The id is the festival's id in data.ts. */
const RULES: Record<string, (year: number) => FestivalDate | FestivalDate[] | null> = {
  // Thai
  songkran: (y) => ({ start: ymd(y, 4, 13), end: ymd(y, 4, 15) }),
  'makha-bucha': (y) => ({ start: thaiHoly(y, 'makhaBucha') }),
  'visakha-bucha': (y) => ({ start: thaiHoly(y, 'visakhaBucha') }),
  'asanha-bucha': (y) => ({ start: thaiHoly(y, 'asalhaBucha') }),
  'khao-phansa': (y) => ({ start: thaiHoly(y, 'khaoPhansa') }),
  'sart-thai': (y) => ({ start: sartThai(y) }),
  'ok-phansa': (y) => ({ start: thaiHoly(y, 'okPhansa'), end: addDays(thaiHoly(y, 'okPhansa'), 1) }),
  kathin: (y) => ({ start: addDays(thaiHoly(y, 'okPhansa'), 1), end: thaiHoly(y, 'loyKrathong') }),
  'loy-krathong': (y) => ({ start: thaiHoly(y, 'loyKrathong') }),
  // Most schools hold it on the second Thursday of June.
  'wai-khru': (y) => ({ start: nthWeekday(y, 6, 4, 2) }),
  // The Buddha's cremation, eight days after Visakha Bucha.
  'atthami-bucha': (y) => ({ start: addDays(thaiHoly(y, 'visakhaBucha'), 8) }),
  'sart-tenth-month': (y) => {
    // From the first day of the waning Moon of the tenth month to the last day of the month.
    const last = sartThai(y)
    return { start: fromThaiLunar({ cs: toThaiLunar(last).cs, month: 10, phase: 'waning', day: 1 }), end: last, main: last }
  },
  'wan-phra': thaiHolyDays,
  // Chinese
  'chinese-new-year': (y) => {
    const eve = newYearsEve(y)
    // วันจ่าย (shopping), วันไหว้ (offerings, New Year's Eve) and วันเที่ยว (visiting, New Year's Day).
    return named(addDays(eve, -1), CNY_DAYS, 2)
  },
  'lantern-festival': (y) => {
    const d = chinese(y, 1, 15)
    return d && { start: d }
  },
  qingming: (y) => ({ start: term(y, '清明', 8) }),
  'dragon-boat': (y) => {
    const d = chinese(y, 5, 5)
    return d && { start: d }
  },
  'ghost-festival': (y) => {
    const d = chinese(y, 7, 15)
    return d && { start: d }
  },
  'mid-autumn': (y) => {
    const d = chinese(y, 8, 15)
    return d && { start: d }
  },
  'vegetarian-festival': (y) => {
    const d = chinese(y, 9, 1)
    // The nine days of the ninth month; most shrines start the evening before.
    return d && span(d, 9)
  },
  dongzhi: (y) => ({ start: term(y, '冬至', 8) }),
  'kitchen-god': (y) => {
    const d = chinese(y, 12, 24)
    return d && { start: d }
  },
  'god-of-wealth': (y) => [
    { start: newYearsEve(y), name: WEALTH_NAMES[0] },
    { start: chinese(y, 1, 5)!, name: WEALTH_NAMES[1] },
  ],
  'gods-return': (y) => ({ start: chinese(y, 1, 4)! }),
  'jade-emperor': (y) => ({ start: chinese(y, 1, 9)! }),
  'earth-god': (y) => ({ start: chinese(y, 2, 2)! }),
  guanyin: (y) => [2, 6, 9].map((m, i) => ({ start: chinese(y, m, 19)!, name: GUANYIN_NAMES[i] })),
  mazu: (y) => ({ start: chinese(y, 3, 23)! }),
  'guan-yu': (y) => [
    { start: chinese(y, 5, 13)!, name: GUANYU_NAMES[0] },
    { start: chinese(y, 6, 24)!, name: GUANYU_NAMES[1] },
  ],
  qixi: (y) => ({ start: chinese(y, 7, 7)! }),
  'double-ninth': (y) => ({ start: chinese(y, 9, 9)! }),
  'first-and-fifteenth': firstAndFifteenth,
  // Indian
  ...Object.fromEntries(
    (['makar-sankranti', 'vasant-panchami', 'thaipusam', 'maha-shivaratri', 'ugadi', 'rama-navami', 'hanuman-jayanti', 'akshaya-tritiya', 'guru-purnima', 'raksha-bandhan', 'onam', 'janmashtami', 'ganesh-chaturthi', 'karva-chauth', 'dhanteras'] as const satisfies readonly HinduRule[]).map((r) => [
      r,
      (y: number) => {
        const d = hinduDate(r, y)
        return d && { start: d }
      },
    ]),
  ),
  holi: (y) => {
    const d = hinduDate('holi', y)
    return d && { start: d, end: addDays(d, 1) }
  },
  navaratri: (y) => {
    const start = hinduDate('navaratri', y)
    const end = hinduDate('dussehra', y)
    return start && end && { start, end }
  },
  diwali: (y) => {
    // The night of Lakshmi Puja, the main day of the five.
    const d = hinduDate('diwali', y)
    return d && { start: d }
  },
  // Bhogi the day before, then Thai Pongal, Mattu Pongal and Kaanum Pongal.
  pongal: (y) => named(addDays(hinduDate('makar-sankranti', y)!, -1), PONGAL_DAYS, 1),
  // Two days of preparation, the evening offering and the dawn offering.
  chhath: (y) => named(addDays(hinduDate('chhath', y)!, -2), CHHATH_DAYS, 2),
  ekadashi: (y) => hinduMonthly('ekadashi', y).map((d) => ({ start: d.date, name: (d.leap ? EXTRA_EKADASHI : EKADASHI_NAMES[d.month])[d.waxing ? 0 : 1] })),
  pradosh: (y) => hinduMonthly('pradosh', y).map((d) => ({ start: d.date, name: pradoshName(d.date) })),
  sankashti: (y) => hinduMonthly('sankashti', y).map((d) => ({ start: d.date, name: sankashtiName(d.date) })),
  // Korean
  seollal: (y) => named(addDays(korean(y, 1, 1), -1), SEOLLAL_DAYS, 1),
  daeboreum: (y) => ({ start: korean(y, 1, 15) }),
  hansik: (y) => ({ start: hansik(y) }),
  'korean-buddha-birthday': (y) => ({ start: korean(y, 4, 8) }),
  dano: (y) => ({ start: korean(y, 5, 5) }),
  sambok,
  chilseok: (y) => ({ start: korean(y, 7, 7) }),
  chuseok: (y) => named(addDays(korean(y, 8, 15), -1), CHUSEOK_DAYS, 1),
  'korean-dongji': (y) => ({ start: jaTerm(y, 23) }),
  // Western: the solstices and equinoxes by the clock in London, summer time included.
  'western-new-year': (y) => named(ymd(y, 12, 31), YEAR_END_DAYS, 0),
  candlemas: (y) => ({ start: ymd(y, 2, 2) }),
  valentine: (y) => ({ start: ymd(y, 2, 14) }),
  'spring-equinox': (y) => ({ start: term(y, '春分', 0) }),
  easter: (y) => named(addDays(easter(y), -2), EASTER_DAYS, 2),
  'may-day': (y) => ({ start: ymd(y, 5, 1) }),
  'summer-solstice': (y) => ({ start: term(y, '夏至', 1) }),
  midsummer: (y) => named(ymd(y, 6, 23), MIDSUMMER_DAYS, 1),
  'autumn-equinox': (y) => ({ start: term(y, '秋分', 1) }),
  halloween: (y) => ({ start: ymd(y, 10, 31) }),
  'all-souls': (y) => ({ start: ymd(y, 11, 2) }),
  'st-nicholas': (y) => ({ start: ymd(y, 12, 6) }),
  'winter-solstice': (y) => ({ start: term(y, '冬至', 0) }),
  christmas: (y) => ({ start: ymd(y, 12, 25) }),
  // Japanese
  shogatsu: (y) => ({ start: ymd(y, 1, 1), end: ymd(y, 1, 3) }),
  setsubun: (y) => ({ start: addDays(jaTerm(y, 2), -1) }),
  hinamatsuri: (y) => ({ start: ymd(y, 3, 3) }),
  'spring-higan': (y) => {
    const eq = jaTerm(y, 5)
    return { start: addDays(eq, -3), end: addDays(eq, 3) }
  },
  'kodomo-no-hi': (y) => ({ start: ymd(y, 5, 5) }),
  tanabata: (y) => ({ start: ymd(y, 7, 7) }),
  obon: (y) => ({ start: ymd(y, 8, 13), end: ymd(y, 8, 16) }),
  'autumn-higan': (y) => {
    const eq = jaTerm(y, 17)
    return { start: addDays(eq, -3), end: addDays(eq, 3) }
  },
  'shichi-go-san': (y) => ({ start: ymd(y, 11, 15) }),
  omisoka: (y) => ({ start: ymd(y, 12, 31) }),
}

/** The ids that have a date rule, for the test that every festival has one. */
export const DATED_IDS: readonly string[] = Object.keys(RULES)

const cache = new Map<string, FestivalDate[]>()

/** Every time a festival falls in a Gregorian year, in date order: once for most, more for a monthly holy day. */
export function festivalDates(id: string, year: number): FestivalDate[] {
  if (year < FESTIVAL_YEARS.from || year > FESTIVAL_YEARS.to) return []
  const key = `${id}@${year}`
  let v = cache.get(key)
  if (!v) {
    const got = RULES[id]?.(year) ?? []
    cache.set(key, (v = Array.isArray(got) ? got : [got]))
  }
  return v
}

/** When a festival (first) falls in a Gregorian year, or null if it has no day that year (or the year is out of range). */
export const festivalDate = (id: string, year: number): FestivalDate | null => festivalDates(id, year)[0] ?? null

// The traditional date of every day in a month, for the Calendar's month grid (ROADMAP J19).
// No React. Each culture's date comes from the code its own calendar already uses:
// - Thai: the Thai lunar calendar (thaiMonth, suriyayatra): waxing or waning day, the month on
//   its first day, and the Buddhist holy days (วันพระ);
// - Chinese: the lunar date and the solar terms (getCalendar, lunar-typescript), in China's time;
// - Korean: the Korean lunar date and holidays (koreanMonth), in Korea's time;
// - Japanese: the six-day luck cycle (六曜) and the old-calendar date, in Japan's time
//   (dayInfo in Nine Star Ki's almanac.ts, the one source for every page);
// - Hindu: the lunar day at sunrise in Bangkok (panchangMonth), with Ekadashi on the Festivals section's day;
// - Western: the Moon's phase, worked out with astronomy-engine in the device's time zone;
// - Burmese: the Burmese lunar date (core/burmese);
// - Tibetan: the date by the Phugpa calendar (core/tibetan).
// - Java and Bali: the market day (core/javabali), with the full and new moon of the printed Balinese calendar.
import { CONFIRMED_TO, burmeseDate, burmeseNewYear } from '../../core/burmese/calendar.ts'
import { inTibetanRange, tibetanDay } from '../../core/tibetan/calendar.ts'
import { longTibetan, oddTibetan } from '../../arts/tibetan/calendarWords.ts'
import { longBurmese, monthName, moonOf, shortBurmese } from '../../arts/mahabote/calendarWords.ts'
import { baliMoon } from '../../core/javabali/moon.ts'
import { bothNames, marketName, moonLabel, moonLine } from '../../arts/javabali/calendarWords.ts'
import { chineseDay, chineseMonth } from '../../core/lunisolar/chineseDate.ts'
import type { CultureId } from '../../arts/ids.ts'
import { thaiMonth } from '../../arts/thai/thaiDays.ts'
import { getCalendar } from '../../core/almanac/index.ts'
import { koreanMonth } from '../../arts/saju/almanac.ts'
import { HOLIDAY_TH, TERM_TH } from '../../arts/saju/almanac.th.ts'
import { EXTRA_HOLIDAY_TH } from '../../arts/saju/plainCalendar.ts'
import { ROKUYO, dayInfo, type Mark } from '../../arts/ninestar/almanac.ts'
import { CHOKU_TEXT, MARK_TEXT, ROKUYO_TEXT, SPELL_TEXT } from '../../arts/ninestar/texts.ts'
import { CHOKU_TH, MARK_SHORT, MARK_TH, MARK_WORD, ROKUYO_SHORT, ROKUYO_TH, ROKUYO_WORD, SPELL_SHORT, SPELL_TH } from '../../arts/ninestar/plainCalendar.ts'
import { BANGKOK, panchangMonth } from '../../arts/vedic/panchang.ts'
import { tithiName } from '../../arts/vedic/vedic.ts'
import { tithiNameTh } from '../../arts/vedic/texts.th.ts'
import { A } from '../../astro/ephemeris.ts'
import { festivalDates } from '../../sections/festivals/dates.ts'
import { SOLAR_TERM_TH } from '../words.th.ts'
import { isanDay, ISAN_WORDS } from '../../arts/thai/isanDays.ts'
import { northSaid } from '../../arts/thai/northernDays.ts'
import { getThaiRegion } from '../../shared/thaiRegion/thaiRegion.ts'
import { daysInMonth, isoOf, type YMD } from '../../core/time/index.ts'
import { tr, type Lang } from '../../i18n/lang.ts'
import { MONTH_GRID_WORDS } from './words.ts'

/** A line for the day panel: everyday words, and the calendar's own words in small grey type. */
export interface Said {
  text: string
  term?: string
}

export interface TradDay {
  iso: string
  /** The short date in the day's cell (๕ค่ำ, 11.5, 大安, Shukla 5, a moon). */
  short: string
  /** A word under the short date saying what it means, where the short date is a sign most readers can't read (大安). */
  word?: string
  /** The date in everyday words, for the panel and the cell's label for screen readers. */
  full: Said
  /** A day the calendar marks: a holy day, the 1st or 15th, a full moon. `good` and `bad` colour it. */
  mark?: 'key' | 'good' | 'bad'
  /** A small label for the cell when the day has no festival: วันพระ, a solar term, Full moon. */
  label?: string
  /** The label is a warning (不成就日), so it is red. */
  labelBad?: boolean
  /** The label in fuller words for screen readers, where it is cut short to fit. */
  labelSaid?: string
  /** More about the day, for the panel. */
  notes: Said[]
}

/** The cultures that have a date of their own on the grid, in the "Dates from" order (the Readings page's culture order). */
export const DATE_CULTURES: readonly CultureId[] = ['chinese', 'japanese', 'korean', 'thai', 'indian', 'western', 'burmese', 'tibetan', 'javabali']

/** The Chinese month names lunar-typescript gives, by number. */

/** The region's own day under the Thai date, for people who chose one (ROADMAP J66 and J57). */
function regionSaid(date: YMD, lang: Lang): Said[] {
  const region = getThaiRegion()
  if (region === 'chiangmai') {
    const said = northSaid(date, lang)
    return said ? [said] : []
  }
  const day = region === 'isan' ? isanDay(date) : null
  return day ? [{ text: ISAN_WORDS[lang].day[day], term: ISAN_WORDS[lang].term[day] }] : []
}

function thai(year: number, month: number, lang: Lang): TradDay[] {
  if (year < 1890 || year > 2235) return []
  const w = MONTH_GRID_WORDS[lang]
  return thaiMonth(year, month).map((d) => {
    const l = d.lunar
    const waxing = l.phase === 'waxing'
    const first = waxing && l.day === 1
    return {
      iso: d.iso,
      short: first ? w.thaiMonthStart(l.month, l.secondEighth, l.label.split('ค่ำ ')[1] ?? '') : w.thaiShort(waxing, l.day),
      full: { text: w.thaiFull(waxing, l.day, l.month, l.secondEighth, l.label), term: lang === 'th' ? undefined : l.label },
      mark: l.holyDay ? 'key' : undefined,
      label: l.holyDay ? w.holyDay : undefined,
      notes: [...(l.holyDay ? [{ text: w.holyNote, term: lang === 'th' ? undefined : 'วันพระ' }] : []), ...regionSaid(d.date, lang)],
    }
  })
}

function chinese(year: number, month: number, lang: Lang): TradDay[] {
  const w = MONTH_GRID_WORDS[lang]
  return getCalendar(year, { utcOffset: 8, month }).map((d) => {
    const m = chineseMonth(d.lunar.month)
    const day = d.lunar.day
    const monthName = `${d.lunar.leap ? '闰' : ''}${d.lunar.month}月`
    const n = ['初一', '十五'].indexOf(day)
    const notes: Said[] = []
    if (n === 0) notes.push({ text: w.cnFirst, term: '初一' })
    if (n === 1) notes.push({ text: w.cnFifteenth, term: '十五' })
    const terms = d.terms.map((t) => ({ name: lang === 'th' ? (SOLAR_TERM_TH[t.zh] ?? t.en) : t.en, zh: t.zh }))
    for (const t of terms) notes.push({ text: w.season(t.name), term: t.zh })
    return {
      iso: d.date,
      short: `${d.lunar.leap ? `${w.leapShort} ` : ''}${m}.${chineseDay(day)}`,
      full: { text: w.cnFull(m, chineseDay(day), d.lunar.leap), term: `${monthName}${day}` },
      mark: n >= 0 || terms.length ? 'key' : undefined,
      label: terms[0]?.name,
      notes,
    }
  })
}

function korean(year: number, month: number, lang: Lang): TradDay[] {
  const w = MONTH_GRID_WORDS[lang]
  return koreanMonth(year, month).map((d) => {
    const l = d.lunar
    const name = (ko: string, en: string) => (lang === 'th' ? (HOLIDAY_TH[ko] ?? EXTRA_HOLIDAY_TH[ko] ?? en) : en)
    const holidays = d.holidays.filter((h) => h.traditional || h.publicHoliday)
    const day = holidays.find((h) => !d.terms.some((t) => t.ko === h.ko))
    const notes: Said[] = holidays.map((h) => ({ text: w.koHoliday(name(h.ko, h.en), h.publicHoliday), term: h.ko }))
    for (const t of d.terms) if (!holidays.some((h) => h.ko === t.ko)) notes.push({ text: w.koSeason(lang === 'th' ? (TERM_TH[t.ko] ?? t.en) : t.en), term: t.ko })
    if (d.sonEomneun) notes.push({ text: w.koMove, term: '손 없는 날' })
    const leap = l.leap ? '윤' : ''
    return {
      iso: isoOf(d.date),
      short: `${l.leap ? `${w.leapShort} ` : ''}${l.month}.${l.day}`,
      full: { text: w.koFull(l.month, l.day, l.leap), term: `음력 ${leap}${l.month}월 ${l.day}일` },
      mark: holidays.length || l.day === 1 || l.day === 15 ? 'key' : undefined,
      label: (day ? name(day.ko, day.en) : d.terms[0] && (lang === 'th' ? (TERM_TH[d.terms[0].ko] ?? d.terms[0].en) : d.terms[0].en))?.split(/,| \(/)[0],
      notes,
    }
  })
}

/** The one special day a cell labels, the most telling first (MARK_WORD's order). */
const GRID_MARKS = Object.keys(MARK_WORD) as Mark[]
const gridMark = (marks: Mark[]): Mark | undefined => GRID_MARKS.find((m) => marks.includes(m))

/** What a grid's signs and small words mean, for the list under it: only Japan's needs one. */
export interface GridKey {
  title: string
  items: { term: string; word: string; text: string }[]
}
export function gridKey(culture: CultureId, days: readonly TradDay[], lang: Lang): GridKey | null {
  if (culture !== 'japanese') return null
  const labels = new Set(days.map((d) => d.label))
  return {
    title: MONTH_GRID_WORDS[lang].jaKey,
    items: [
      ...ROKUYO.map((r) => ({ term: r, word: tr(ROKUYO_WORD[r].word, lang), text: tr(ROKUYO_WORD[r].means, lang) })),
      ...GRID_MARKS.filter((m) => labels.has(tr(MARK_WORD[m]!.word, lang))).map((m) => ({ term: m, word: tr(MARK_WORD[m]!.word, lang), text: tr(MARK_WORD[m]!.means, lang) })),
    ],
  }
}

function japanese(year: number, month: number, lang: Lang): TradDay[] {
  const w = MONTH_GRID_WORDS[lang]
  const th = lang === 'th'
  const out: TradDay[] = []
  for (let day = 1; day <= daysInMonth(year, month); day++) {
    const d = dayInfo({ year, month, day })
    const r = ROKUYO_SHORT[d.rokuyo]
    const text = (th ? ROKUYO_TH : ROKUYO_TEXT)[d.rokuyo].text
    const notes: Said[] = [{ text: w.jaOld(d.lunar.month, d.lunar.day, d.lunar.leap), term: `旧暦 ${d.lunar.leap ? '閏' : ''}${d.lunar.month}月${d.lunar.day}日` }]
    for (const m of d.marks) notes.push({ text: `${tr(MARK_SHORT[m] ?? { en: m }, lang)}: ${(th ? MARK_TH : MARK_TEXT)[m]?.text ?? ''}`, term: m })
    for (const s of d.spells) notes.push({ text: `${tr(SPELL_SHORT[s], lang)}: ${(th ? SPELL_TH : SPELL_TEXT)[s].text}`, term: s })
    notes.push({ text: w.jaOfficer((th ? CHOKU_TH : CHOKU_TEXT)[d.choku].text), term: `十二直 ${d.choku}` })
    const top = gridMark(d.marks)
    out.push({
      iso: isoOf({ year, month, day }),
      short: d.rokuyo,
      word: tr(ROKUYO_WORD[d.rokuyo].word, lang),
      full: { text: w.rokuyo(tr(r.word, lang), text), term: d.rokuyo },
      mark: r.tone || undefined,
      label: top && tr(MARK_WORD[top]!.word, lang),
      labelBad: top && !MARK_WORD[top]!.good,
      labelSaid: top && tr(MARK_SHORT[top], lang),
      notes,
    })
  }
  return out
}

function indian(year: number, month: number, lang: Lang): TradDay[] {
  if (year < 1800 || year > 2200) return []
  const w = MONTH_GRID_WORDS[lang]
  // Ekadashi is the day the Festivals section gives (New Delhi's), so the grid and that page agree.
  const listed = festivalDates('ekadashi', year)
  const ekadashi = new Set(listed.map((d) => isoOf(d.start)))
  return panchangMonth(year, month, BANGKOK).map((d) => {
    const t = d.tithis[0].index
    const waxing = t <= 15
    const n = waxing ? t : t - 15
    const special = (['Ekadashi', 'Purnima', 'Amavasya'] as const).filter((s) => (s === 'Ekadashi' && listed.length ? ekadashi.has(d.iso) : d.special.includes(s)))
    const notes: Said[] = special.map((s) => ({ text: w.inSpecial[s].note }))
    notes.push({ text: w.inWhere })
    return {
      iso: d.iso,
      short: w.inShort(waxing, n),
      full: {
        text: w.inFull(waxing, n, w.inMonths[d.amanta.month], d.amanta.adhika),
        term: lang === 'th' ? `${waxing ? 'ศุกลปักษ์' : 'กฤษณปักษ์'} ${tithiNameTh(t)}` : `${waxing ? 'Shukla' : 'Krishna'} ${tithiName(t)}`,
      },
      mark: special.length ? 'key' : undefined,
      label: special[0] ? w.inSpecial[special[0]].label : undefined,
      notes,
    }
  })
}

/** The Moon's shape, new moon first: one picture for each eighth of the month. */
export const MOON_ICONS = ['🌑', '🌒', '🌓', '🌔', '🌕', '🌖', '🌗', '🌘']

/** The local day (device time zone) of a moment, as YYYY-MM-DD. */
const localIso = (ms: number) => {
  const t = new Date(ms)
  return isoOf({ year: t.getFullYear(), month: t.getMonth() + 1, day: t.getDate() })
}

function western(year: number, month: number, lang: Lang): TradDay[] {
  const w = MONTH_GRID_WORDS[lang]
  // New moon, first quarter, full moon and last quarter that fall in the month, by local day.
  const exact = new Map<string, number>()
  const from = new Date(year, month - 1, 1).getTime() - 86400000
  const to = new Date(year, month, 1).getTime() + 86400000
  for (const k of [0, 1, 2, 3]) {
    let at = from
    for (;;) {
      const hit = A.SearchMoonPhase(k * 90, new Date(at), 40)
      if (!hit || hit.date.getTime() > to) break
      exact.set(localIso(hit.date.getTime()), k * 2)
      at = hit.date.getTime() + 86400000
    }
  }
  const out: TradDay[] = []
  for (let day = 1; day <= daysInMonth(year, month); day++) {
    const iso = isoOf({ year, month, day })
    const noon = new Date(year, month - 1, day, 12)
    const angle = A.MoonPhase(noon)
    // Between the four exact moments, the shape in between (crescent or gibbous).
    const phase = exact.get(iso) ?? [1, 3, 5, 7][Math.min(3, Math.floor(angle / 90))]
    const lit = Math.round(A.Illumination(A.Body.Moon, noon).phase_fraction * 100)
    const named = phase === 0 || phase === 4
    out.push({
      iso,
      short: MOON_ICONS[phase],
      full: { text: w.moonFull(w.moonPhase[phase], lit) },
      mark: named ? 'key' : undefined,
      label: named ? w.moonPhase[phase] : undefined,
      notes: [],
    })
  }
  return out
}

/** The Burmese lunar date (core/burmese). Its holy days carry no label of their own: they can fall a day from the Thai วันพระ. */
function burmese(year: number, month: number, lang: Lang): TradDay[] {
  if (year < 1900 || year > 2100) return []
  const w = MONTH_GRID_WORDS[lang]
  return Array.from({ length: daysInMonth(year, month) }, (_, k) => {
    const date = { year, month, day: k + 1 }
    const b = burmeseDate(date)
    const moon = moonOf(b)
    const newYear = burmeseNewYear(b.year)
    const first = b.day === 1
    const turns = isoOf(newYear) === isoOf(date)
    return {
      iso: isoOf(date),
      short: first ? monthName(b, lang) : shortBurmese(b, lang),
      full: { text: longBurmese(b, lang) },
      mark: moon || turns ? 'key' : undefined,
      label: moon ? w.buMoon[moon] : undefined,
      notes: [...(turns ? [{ text: w.buNew }] : []), ...(year > CONFIRMED_TO ? [{ text: w.buExpected }] : [])],
    }
  })
}

/** The Tibetan date. Its first day of a month is marked; the 15th is the full moon. No day is called holy here. */
function tibetan(year: number, month: number, lang: Lang): TradDay[] {
  if (!inTibetanRange(year)) return []
  const w = MONTH_GRID_WORDS[lang]
  return Array.from({ length: daysInMonth(year, month) }, (_, k) => {
    const date = { year, month, day: k + 1 }
    const t = tibetanDay(date)
    const first = t.day === 1 && t.twice !== 2
    const odd = oddTibetan(t, lang)
    return {
      iso: isoOf(date),
      short: first ? w.tiMonth(t.month) : String(t.day),
      full: { text: longTibetan(t, lang) },
      mark: first ? 'key' : undefined,
      notes: odd ? [{ text: odd }] : [],
    }
  })
}

/** The market day (core/javabali), under its Javanese name, with both islands' names on a tap. The moon is the printed Balinese calendar's, never the sky's. */
function javabali(year: number, month: number, lang: Lang): TradDay[] {
  return Array.from({ length: daysInMonth(year, month) }, (_, k) => {
    const date = { year, month, day: k + 1 }
    const moon = baliMoon(date)
    return {
      iso: isoOf(date),
      short: marketName(date, 'java', lang),
      full: { text: bothNames(date, lang) },
      mark: moon?.moon ? 'key' : undefined,
      label: moon?.moon ? moonLabel(moon.moon, lang) : undefined,
      notes: moon ? [{ text: moonLine(moon, lang) }] : [],
    }
  })
}

const MAKERS: Record<CultureId, (year: number, month: number, lang: Lang) => TradDay[]> = { thai, chinese, korean, japanese, indian, western, burmese, tibetan, javabali }

const cache = new Map<string, TradDay[]>()

/** Every day of a month in one culture's calendar, in the language given (cached). */
export function tradMonth(culture: CultureId, year: number, month: number, lang: Lang): TradDay[] {
  const key = `${culture}|${year}|${month}|${lang}|${getThaiRegion()}`
  let v = cache.get(key)
  if (!v) {
    v = MAKERS[culture](year, month, lang)
    if (cache.size > 60) cache.clear()
    cache.set(key, v)
  }
  return v
}

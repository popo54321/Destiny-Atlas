// The traditional date of every day in a month, for the Calendar's month grid (ROADMAP J19).
// No React. Each culture's date comes from the code its own calendar already uses:
// - Thai: the Thai lunar calendar (thaiMonth, suriyayatra): waxing or waning day, the month on
//   its first day, and the Buddhist holy days (วันพระ);
// - Chinese: the lunar date and the solar terms (getCalendar, lunar-typescript), in China's time;
// - Korean: the Korean lunar date and holidays (koreanMonth), in Korea's time;
// - Japanese: the six-day luck cycle (六曜) and the old-calendar date (dayInfo in Nine Star Ki);
// - Hindu: the lunar day at sunrise in Bangkok (panchangMonth);
// - Western: the Moon's phase, worked out with astronomy-engine in the device's time zone.
import type { CultureId } from '../../arts/ids.ts'
import { thaiMonth } from '../../arts/thai/thaiDays.ts'
import { getCalendar } from '../../core/almanac/index.ts'
import { koreanMonth } from '../../arts/saju/almanac.ts'
import { HOLIDAY_TH, TERM_TH } from '../../arts/saju/almanac.th.ts'
import { EXTRA_HOLIDAY_TH } from '../../arts/saju/plainCalendar.ts'
import { dayInfo } from '../../arts/ninestar/ninestar.ts'
import { MARK_TEXT, ROKUYO_TEXT } from '../../arts/ninestar/texts.ts'
import { MARK_SHORT, MARK_TH, ROKUYO_SHORT, ROKUYO_TH } from '../../arts/ninestar/plainCalendar.ts'
import { BANGKOK, panchangMonth } from '../../arts/vedic/panchang.ts'
import { tithiName } from '../../arts/vedic/vedic.ts'
import { tithiNameTh } from '../../arts/vedic/texts.th.ts'
import { A } from '../../astro/ephemeris.ts'
import { SOLAR_TERM_TH } from '../words.th.ts'
import { daysInMonth, isoOf } from '../../core/time/index.ts'
import { tr, type Lang } from '../../i18n/lang.ts'
import { MONTH_GRID_WORDS } from './words.ts'

/** A line for the day panel: everyday words, and the calendar's own words in small grey type. */
export interface Said {
  text: string
  term?: string
}

export interface TradDay {
  iso: string
  /** The short date in the day's cell (๕ค่ำ, 初五, 11.5, 大安, Shukla 5, a moon). */
  short: string
  /** The date in everyday words, for the panel and the cell's label for screen readers. */
  full: Said
  /** A day the calendar marks: a holy day, the 1st or 15th, a full moon. `good` and `bad` colour it. */
  mark?: 'key' | 'good' | 'bad'
  /** A small label for the cell when the day has no festival: วันพระ, a solar term, Full moon. */
  label?: string
  /** More about the day, for the panel. */
  notes: Said[]
}

/** The cultures that have a date of their own on the grid, in the "Dates from" order (the Readings page's culture order). */
export const DATE_CULTURES: readonly CultureId[] = ['chinese', 'japanese', 'korean', 'thai', 'indian', 'western']

/** The Chinese month names lunar-typescript gives, by number. */
const CN_MONTHS = ['正', '二', '三', '四', '五', '六', '七', '八', '九', '十', '冬', '腊']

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
      notes: l.holyDay ? [{ text: w.holyNote, term: lang === 'th' ? undefined : 'วันพระ' }] : [],
    }
  })
}

function chinese(year: number, month: number, lang: Lang): TradDay[] {
  const w = MONTH_GRID_WORDS[lang]
  return getCalendar(year, { utcOffset: 8, month }).map((d) => {
    const m = CN_MONTHS.indexOf(d.lunar.month) + 1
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
      short: n === 0 ? monthName : day,
      full: { text: w.cnFull(m, chineseDay(day), d.lunar.leap), term: `${monthName}${day}` },
      mark: n >= 0 || terms.length ? 'key' : undefined,
      label: terms[0]?.name,
      notes,
    }
  })
}

/** 初五 → 5, 廿三 → 23. */
export function chineseDay(day: string): number {
  const digit = (c: string) => '一二三四五六七八九十'.indexOf(c) + 1
  if (day.startsWith('初')) return digit(day[1])
  if (day === '二十') return 20
  if (day === '三十') return 30
  if (day.startsWith('十')) return 10 + digit(day[1])
  if (day.startsWith('廿')) return 20 + digit(day[1])
  return digit(day[0])
}

function korean(year: number, month: number, lang: Lang): TradDay[] {
  const w = MONTH_GRID_WORDS[lang]
  return koreanMonth(year, month).map((d) => {
    const l = d.lunar
    const name = (ko: string, en: string) => (lang === 'th' ? (HOLIDAY_TH[ko] ?? EXTRA_HOLIDAY_TH[ko] ?? en) : en)
    const holidays = d.holidays.filter((h) => h.traditional || h.publicHoliday)
    const notes: Said[] = holidays.map((h) => ({ text: w.koHoliday(name(h.ko, h.en), h.publicHoliday), term: h.ko }))
    for (const t of d.terms) if (!holidays.some((h) => h.ko === t.ko)) notes.push({ text: w.koSeason(lang === 'th' ? (TERM_TH[t.ko] ?? t.en) : t.en), term: t.ko })
    if (d.sonEomneun) notes.push({ text: w.koMove, term: '손 없는 날' })
    const leap = l.leap ? '윤' : ''
    return {
      iso: isoOf(d.date),
      short: `${leap}${l.month}.${l.day}`,
      full: { text: w.koFull(l.month, l.day, l.leap), term: `음력 ${leap}${l.month}월 ${l.day}일` },
      mark: holidays.length || l.day === 1 || l.day === 15 ? 'key' : undefined,
      label: holidays.find((h) => !d.terms.some((t) => t.ko === h.ko))?.ko ?? d.terms[0]?.ko,
      notes,
    }
  })
}

function japanese(year: number, month: number, lang: Lang): TradDay[] {
  const w = MONTH_GRID_WORDS[lang]
  const out: TradDay[] = []
  for (let day = 1; day <= daysInMonth(year, month); day++) {
    const d = dayInfo({ year, month, day })
    const r = ROKUYO_SHORT[d.rokuyo]
    const text = (lang === 'th' ? ROKUYO_TH : ROKUYO_TEXT)[d.rokuyo].text
    const notes: Said[] = [{ text: w.jaOld(d.lunar.month, d.lunar.day), term: `旧暦 ${d.lunar.month}月${d.lunar.day}日` }]
    for (const m of d.marks) notes.push({ text: `${tr(MARK_SHORT[m] ?? { en: m }, lang)}: ${(lang === 'th' ? MARK_TH : MARK_TEXT)[m]?.text ?? ''}`, term: m })
    out.push({
      iso: isoOf({ year, month, day }),
      short: d.rokuyo,
      full: { text: w.rokuyo(tr(r.word, lang), text), term: d.rokuyo },
      mark: r.tone || undefined,
      label: d.marks.includes('天赦日') ? tr(MARK_SHORT['天赦日'], lang) : undefined,
      notes,
    })
  }
  return out
}

function indian(year: number, month: number, lang: Lang): TradDay[] {
  if (year < 1800 || year > 2200) return []
  const w = MONTH_GRID_WORDS[lang]
  return panchangMonth(year, month, BANGKOK).map((d) => {
    const t = d.tithis[0].index
    const waxing = t <= 15
    const n = waxing ? t : t - 15
    const special = (['Ekadashi', 'Purnima', 'Amavasya'] as const).filter((s) => d.special.includes(s))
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

const MAKERS: Record<CultureId, (year: number, month: number, lang: Lang) => TradDay[]> = { thai, chinese, korean, japanese, indian, western }

const cache = new Map<string, TradDay[]>()

/** Every day of a month in one culture's calendar, in the language given (cached). */
export function tradMonth(culture: CultureId, year: number, month: number, lang: Lang): TradDay[] {
  const key = `${culture}|${year}|${month}|${lang}`
  let v = cache.get(key)
  if (!v) {
    v = MAKERS[culture](year, month, lang)
    if (cache.size > 60) cache.clear()
    cache.set(key, v)
  }
  return v
}

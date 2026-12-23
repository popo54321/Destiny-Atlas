// Korean almanac (한국 만세력 / 책력): the Korean lunisolar calendar, the 24 solar terms,
// 일진 (day pillars), 12직 (建除十二神), 손 없는 날 and Korean holidays.
//
// The Korean lunar calendar follows the same rules as the Chinese one, but every new moon
// and solar term is dated in Korean Standard Time (UTC+9, the 135°E meridian), as the
// Korea Astronomy and Space Science Institute (KASI) publishes it. When a new moon falls
// between 00:00 and 01:00 Korean time, the Korean month starts a day later than the Chinese
// one (for example 설날 2027 is 7 February in Korea and 6 February in China). So the lunar
// dates and terms here come from core/lunisolar, worked out in UTC+9 with astronomy-engine,
// rather than from lunar-typescript, which works in Beijing time.
import { BRANCHES, type Branch, type Stem } from '../../core/ganzhi/index.ts'
import { UTC9, dayNumber, dayPillar, fromDayNumber, type LunarDate } from '../../core/lunisolar/index.ts'
import { daysInMonth, hhmm } from '../../core/time/index.ts'

export { dayPillar, type LunarDate } from '../../core/lunisolar/index.ts'

/** 0 Sunday to 6 Saturday. */
const weekdayOf = (dayNum: number): number => new Date(dayNum * 86_400_000).getUTCDay()
const KST = 9 * 3_600_000

const kstClock = (utcMs: number): string => {
  const d = new Date(utcMs + KST + 30_000) // round to the nearest minute
  return hhmm(d.getUTCHours() * 60 + d.getUTCMinutes())
}

// ---------- 24 solar terms (24절기) ----------

interface TermInfo {
  ko: string
  hanja: string
  en: string
  /** 절 (jie) terms start a saju month; 중기 (qi) terms sit mid-month. */
  jie: boolean
  monthBranch?: Branch
}
/** In order from 소한, the first term of the Gregorian year (sun at 285°). */
const TERMS: TermInfo[] = [
  { ko: '소한', hanja: '小寒', en: 'Minor Cold', jie: true, monthBranch: '丑' },
  { ko: '대한', hanja: '大寒', en: 'Major Cold', jie: false },
  { ko: '입춘', hanja: '立春', en: 'Start of Spring', jie: true, monthBranch: '寅' },
  { ko: '우수', hanja: '雨水', en: 'Rain Water', jie: false },
  { ko: '경칩', hanja: '驚蟄', en: 'Insects Awaken', jie: true, monthBranch: '卯' },
  { ko: '춘분', hanja: '春分', en: 'Spring Equinox', jie: false },
  { ko: '청명', hanja: '淸明', en: 'Clear and Bright', jie: true, monthBranch: '辰' },
  { ko: '곡우', hanja: '穀雨', en: 'Grain Rain', jie: false },
  { ko: '입하', hanja: '立夏', en: 'Start of Summer', jie: true, monthBranch: '巳' },
  { ko: '소만', hanja: '小滿', en: 'Grain Buds', jie: false },
  { ko: '망종', hanja: '芒種', en: 'Grain in Ear', jie: true, monthBranch: '午' },
  { ko: '하지', hanja: '夏至', en: 'Summer Solstice', jie: false },
  { ko: '소서', hanja: '小暑', en: 'Minor Heat', jie: true, monthBranch: '未' },
  { ko: '대서', hanja: '大暑', en: 'Major Heat', jie: false },
  { ko: '입추', hanja: '立秋', en: 'Start of Autumn', jie: true, monthBranch: '申' },
  { ko: '처서', hanja: '處暑', en: 'End of Heat', jie: false },
  { ko: '백로', hanja: '白露', en: 'White Dew', jie: true, monthBranch: '酉' },
  { ko: '추분', hanja: '秋分', en: 'Autumn Equinox', jie: false },
  { ko: '한로', hanja: '寒露', en: 'Cold Dew', jie: true, monthBranch: '戌' },
  { ko: '상강', hanja: '霜降', en: 'Frost Descent', jie: false },
  { ko: '입동', hanja: '立冬', en: 'Start of Winter', jie: true, monthBranch: '亥' },
  { ko: '소설', hanja: '小雪', en: 'Minor Snow', jie: false },
  { ko: '대설', hanja: '大雪', en: 'Major Snow', jie: true, monthBranch: '子' },
  { ko: '동지', hanja: '冬至', en: 'Winter Solstice', jie: false },
]

export interface TermMoment extends TermInfo {
  /** Korean civil day number. */
  day: number
  /** Korean clock time, HH:MM. */
  time: string
  utcMs: number
}

const termCache = new Map<number, TermMoment[]>()
/** Every solar term from late November of the year before to mid January of the year after. */
export function termsAround(year: number): TermMoment[] {
  const hit = termCache.get(year)
  if (hit) return hit
  const out = UTC9.terms(year).map((t): TermMoment => ({ ...TERMS[t.index], day: t.day, time: kstClock(t.utcMs), utcMs: t.utcMs }))
  termCache.set(year, out)
  return out
}

/** 입춘 (about 4 February), when the Saju year begins. */
export const ipchun = (y: number): TermMoment | undefined => termsAround(y).find((t) => t.hanja === '立春' && t.day >= dayNumber(y, 1, 1))

/** Saju month branch in force on a Korean civil day: set by the last 절 term on or before it. */
function monthBranchOn(dayNum: number, terms: TermMoment[]): Branch {
  let b: Branch = '子'
  for (const t of terms) if (t.jie && t.day <= dayNum) b = t.monthBranch!
  return b
}

// ---------- Korean lunar dates ----------

export const lunarDate = (y: number, m: number, d: number): LunarDate => UTC9.lunarDate({ year: y, month: m, day: d })

/** Gregorian date of a Korean lunar date (non-leap month), searching the given Gregorian year. */
export function solarOfLunar(gYear: number, lMonth: number, lDay: number): { year: number; month: number; day: number } | null {
  const lm = UTC9.months(gYear).find((x) => x.year === gYear && x.month === lMonth && !x.leap)
  if (!lm || lDay > lm.end - lm.start) return null
  return fromDayNumber(lm.start + lDay - 1)
}

// ---------- 12직 (建除十二神) ----------

export interface Officer {
  ko: string
  hanja: string
  en: string
  /** From the rhyme 建滿平收黑，除危定執黃，成開皆可用，閉破不相當. */
  tone: 'good' | 'plain' | 'bad'
  goodFor: string
  avoid: string
}
export const OFFICERS: Officer[] = [
  { ko: '건', hanja: '建', en: 'Establish', tone: 'plain', goodFor: 'starting things, applying, meeting superiors, setting out on a trip', avoid: 'digging, breaking ground and boat trips' },
  { ko: '제', hanja: '除', en: 'Remove', tone: 'good', goodFor: 'cleaning out, clearing debts and clutter, medical treatment, ancestral rites', avoid: 'weddings and lending money' },
  { ko: '만', hanja: '滿', en: 'Full', tone: 'plain', goodFor: 'prayer, offerings, stocking up and storing', avoid: 'taking up a new post, lawsuits and burials' },
  { ko: '평', hanja: '平', en: 'Level', tone: 'plain', goodFor: 'repairs, painting, levelling ground and road work', avoid: 'planting and big openings' },
  { ko: '정', hanja: '定', en: 'Settle', tone: 'good', goodFor: 'contracts, engagements and weddings, hiring, buying animals', avoid: 'lawsuits and long journeys' },
  { ko: '집', hanja: '執', en: 'Hold', tone: 'good', goodFor: 'building work, planting, catching pests, firming up plans', avoid: 'moving house, opening a shop and taking money out' },
  { ko: '파', hanja: '破', en: 'Break', tone: 'bad', goodFor: 'demolition and breaking up old things only', avoid: 'almost everything: weddings, moves, contracts and openings' },
  { ko: '위', hanja: '危', en: 'Danger', tone: 'good', goodFor: 'rites and prayer, quiet careful work', avoid: 'climbing, boats and risky ventures' },
  { ko: '성', hanja: '成', en: 'Achieve', tone: 'good', goodFor: 'almost everything: weddings, moving, opening a business, starting school', avoid: 'lawsuits' },
  { ko: '수', hanja: '收', en: 'Receive', tone: 'plain', goodFor: 'harvest, collecting money owed, storing, buying', avoid: 'funerals and starting medical treatment' },
  { ko: '개', hanja: '開', en: 'Open', tone: 'good', goodFor: 'openings, weddings, starting school or work, moving in, building', avoid: 'burials' },
  { ko: '폐', hanja: '閉', en: 'Close', tone: 'bad', goodFor: 'burials, saving, building walls and dykes, closing things off', avoid: 'openings, travel and starting treatment' },
]

/** 12직 of a day: counted from the month branch (건 when the day branch equals it). */
const officerIndex = (dayBranch: Branch, monthBranch: Branch): number =>
  (BRANCHES.indexOf(dayBranch) - BRANCHES.indexOf(monthBranch) + 12) % 12

// ---------- Holidays ----------

export interface Holiday {
  ko: string
  hanja?: string
  en: string
  /** National public holiday (공휴일). */
  publicHoliday: boolean
  /** Traditional seasonal day (명절 or 세시). */
  traditional: boolean
}

const LUNAR_HOLIDAYS: { m: number; d: number; h: Holiday }[] = [
  { m: 1, d: 1, h: { ko: '설날', en: 'Lunar New Year', publicHoliday: true, traditional: true } },
  { m: 1, d: 2, h: { ko: '설날 연휴', en: 'New Year holiday', publicHoliday: true, traditional: false } },
  { m: 1, d: 15, h: { ko: '정월대보름', hanja: '正月大보름', en: 'First Full Moon', publicHoliday: false, traditional: true } },
  { m: 3, d: 3, h: { ko: '삼짇날', en: 'Spring swallow day', publicHoliday: false, traditional: true } },
  { m: 4, d: 8, h: { ko: '부처님오신날', en: "Buddha's Birthday", publicHoliday: true, traditional: true } },
  { m: 5, d: 5, h: { ko: '단오', hanja: '端午', en: 'Dano (spring festival)', publicHoliday: false, traditional: true } },
  { m: 6, d: 15, h: { ko: '유두', hanja: '流頭', en: 'Yudu (water blessing)', publicHoliday: false, traditional: true } },
  { m: 7, d: 7, h: { ko: '칠석', hanja: '七夕', en: 'Chilseok (lovers meet)', publicHoliday: false, traditional: true } },
  { m: 7, d: 15, h: { ko: '백중', hanja: '百中', en: 'Baekjung (farmers rest)', publicHoliday: false, traditional: true } },
  { m: 8, d: 14, h: { ko: '추석 연휴', en: 'Chuseok holiday', publicHoliday: true, traditional: false } },
  { m: 8, d: 15, h: { ko: '추석', hanja: '秋夕', en: 'Chuseok (harvest festival)', publicHoliday: true, traditional: true } },
  { m: 8, d: 16, h: { ko: '추석 연휴', en: 'Chuseok holiday', publicHoliday: true, traditional: false } },
  { m: 9, d: 9, h: { ko: '중양절', hanja: '重陽節', en: 'Double Ninth', publicHoliday: false, traditional: true } },
]
// 노동절 and 제헌절 are public holidays from 2026; 제헌절 had lost that place in 2008 (weekly.khan.co.kr/article/202604281408001).
const SOLAR_HOLIDAYS: { m: number; d: number; h: Holiday; shown?: (y: number) => boolean; off?: (y: number) => boolean }[] = [
  { m: 1, d: 1, h: { ko: '신정', en: "New Year's Day", publicHoliday: true, traditional: false } },
  { m: 3, d: 1, h: { ko: '삼일절', en: 'Independence Movement Day', publicHoliday: true, traditional: false } },
  { m: 5, d: 1, h: { ko: '노동절', en: 'Labour Day', publicHoliday: true, traditional: false }, shown: (y) => y >= 2026 },
  { m: 5, d: 5, h: { ko: '어린이날', en: "Children's Day", publicHoliday: true, traditional: false } },
  { m: 6, d: 6, h: { ko: '현충일', en: 'Memorial Day', publicHoliday: true, traditional: false } },
  { m: 7, d: 17, h: { ko: '제헌절', en: 'Constitution Day', publicHoliday: true, traditional: false }, off: (y) => y < 2008 || y >= 2026 },
  { m: 8, d: 15, h: { ko: '광복절', en: 'Liberation Day', publicHoliday: true, traditional: false } },
  { m: 10, d: 3, h: { ko: '개천절', en: 'National Foundation Day', publicHoliday: true, traditional: false } },
  { m: 10, d: 9, h: { ko: '한글날', en: 'Hangul Day', publicHoliday: true, traditional: false } },
  { m: 12, d: 25, h: { ko: '공휴일', en: 'Winter holiday', publicHoliday: true, traditional: false } },
]

/** 섣달그믐: the last day of the year (the eve of 설날), part of the 설날 holiday. */
const EVE: Holiday = { ko: '섣달그믐', en: 'Lunar New Year’s Eve (holiday)', publicHoliday: true, traditional: true }

/** Whether a holiday is public in a year, or null in years the calendar doesn't show it at all. */
const publicIn = (x: (typeof SOLAR_HOLIDAYS)[number], year: number): boolean | null => (x.shown && !x.shown(year) ? null : !x.off || x.off(year))

const substituteCache = new Map<number, Set<number>>()
/**
 * 대체공휴일, the working day given back when a public holiday is lost, as Korean day numbers. The rule is
 * article 3 of 관공서의 공휴일에 관한 규정 as it stands since 1 May 2026 (elaw.klri.re.kr, hseq 74319): a holiday
 * on a Saturday or Sunday (설날 and 추석, three days each: a Sunday only), or one that meets another holiday on
 * a weekday, gives the next day that is no holiday and no Saturday. New Year's Day and 현충일 give none.
 * Years before had other rules, so there are none here before 2026.
 */
function substitutes(year: number): Set<number> {
  const hit = substituteCache.get(year)
  if (hit) return hit
  const holidays: { day: number; weekend: 'both' | 'sunday' | 'none' }[] = []
  if (year >= 2026) {
    for (const x of SOLAR_HOLIDAYS) if (publicIn(x, year)) holidays.push({ day: dayNumber(year, x.m, x.d), weekend: x.h.ko === '신정' || x.h.ko === '현충일' ? 'none' : 'both' })
    for (const { m, d, h } of LUNAR_HOLIDAYS) {
      const s = h.publicHoliday && solarOfLunar(year, m, d)
      if (!s) continue
      const day = dayNumber(s.year, s.month, s.day)
      holidays.push({ day, weekend: m === 4 ? 'both' : 'sunday' })
      if (m === 1 && d === 1) holidays.push({ day: day - 1, weekend: 'sunday' })
    }
  }
  const free = new Set(holidays.map((h) => h.day))
  const out = new Set<number>()
  for (const day of [...free].sort((a, b) => a - b)) {
    const here = holidays.filter((h) => h.day === day && h.weekend !== 'none')
    const weekday = weekdayOf(day)
    const lost = weekday === 0 ? here.length > 0 : weekday === 6 ? here.some((h) => h.weekend === 'both') : here.length > 1
    if (!lost) continue
    let n = day + 1
    while (free.has(n) || out.has(n) || weekdayOf(n) % 6 === 0) n++
    out.add(n)
  }
  substituteCache.set(year, out)
  return out
}
const SUBSTITUTE: Holiday = { ko: '대체공휴일', hanja: '代替公休日', en: 'Extra day off for a missed holiday', publicHoliday: true, traditional: false }

// ---------- One day of the almanac ----------

export interface KoreanDay {
  date: { year: number; month: number; day: number }
  weekday: number
  ilJin: { stem: Stem; branch: Branch }
  lunar: LunarDate
  terms: TermMoment[]
  monthBranch: Branch
  officer: Officer
  /** 손 없는 날: lunar days ending in 9 or 0, when the wandering spirit 손 is said to be away. */
  sonEomneun: boolean
  holidays: Holiday[]
}

export function koreanMonth(year: number, month: number): KoreanDay[] {
  const seen = new Set<number>()
  const terms = [...termsAround(year - 1), ...termsAround(year), ...termsAround(year + 1)].filter((t) => !seen.has(t.day) && !!seen.add(t.day))
  const months = UTC9.months(year)
  // 한식: the 105th day after the winter solstice of the year before.
  const ws = termsAround(year).find((t) => t.hanja === '冬至' && fromDayNumber(t.day).year === year - 1)
  const hansik = ws ? ws.day + 105 : NaN
  const days: KoreanDay[] = []
  const last = daysInMonth(year, month)
  for (let d = 1; d <= last; d++) {
    const n = dayNumber(year, month, d)
    const lm = months.find((x) => x.start <= n && n < x.end)!
    const lunar: LunarDate = { year: lm.year, month: lm.month, day: n - lm.start + 1, leap: lm.leap, big: lm.end - lm.start === 30 }
    const ilJin = dayPillar(year, month, d)
    const mb = monthBranchOn(n, terms)
    const holidays: Holiday[] = []
    if (!lunar.leap) for (const x of LUNAR_HOLIDAYS) if (x.m === lunar.month && x.d === lunar.day) holidays.push(x.h)
    const next = months[months.indexOf(lm) + 1]
    if (next && next.month === 1 && !next.leap && n === lm.end - 1) holidays.push(EVE)
    for (const x of SOLAR_HOLIDAYS) {
      const pub = x.m === month && x.d === d ? publicIn(x, year) : null
      if (pub !== null) holidays.push(pub ? x.h : { ...x.h, publicHoliday: false })
    }
    if (substitutes(year).has(n)) holidays.push(SUBSTITUTE)
    const todays = terms.filter((t) => t.day === n)
    if (todays.some((t) => t.hanja === '冬至')) holidays.push({ ko: '동지', hanja: '冬至', en: 'Winter solstice (red bean porridge day)', publicHoliday: false, traditional: true })
    if (n === hansik) holidays.push({ ko: '한식', hanja: '寒食', en: 'Hansik (cold food day, tomb visits)', publicHoliday: false, traditional: true })
    days.push({
      date: { year, month, day: d },
      weekday: weekdayOf(n),
      ilJin,
      lunar,
      terms: todays,
      monthBranch: mb,
      officer: OFFICERS[officerIndex(ilJin.branch, mb)],
      sonEomneun: lunar.day % 10 === 9 || lunar.day % 10 === 0,
      holidays,
    })
  }
  return days
}

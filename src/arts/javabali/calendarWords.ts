// The names of the days in Java and Bali, for the art, the month grid and Export (ROADMAP J61). Kept apart from
// words.ts so the month grid, which everyone loads, doesn't bring the art's own words with it. The Thai spellings
// are the app's own (docs/world-2026/arts/javabali/culture.md 2): โปน and เลกี mean or sound like something else.
import { marketOf, pairOf, weekOf } from '../../core/javabali/cycle.ts'
import type { BaliMoon } from '../../core/javabali/moon.ts'
import type { YMD } from '../../core/time/date.ts'
import type { Lang } from '../../i18n/lang.ts'
import type { Island } from './birth.ts'

/** From Pahing, the order of the count (core/javabali marketOf). */
export const MARKET: Record<Lang, Record<Island, readonly string[]>> = {
  en: { java: ['Pahing', 'Pon', 'Wage', 'Kliwon', 'Legi'], bali: ['Paing', 'Pon', 'Wage', 'Kliwon', 'Umanis'] },
  th: { java: ['ปาฮิง', 'ป็อน', 'วาเก', 'กลีวอน', 'เลอกี'], bali: ['ปาอิง', 'ป็อน', 'วาเก', 'กลีวอน', 'อูมานิส'] },
}
const WEEKDAY: Record<Lang, readonly string[]> = {
  en: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
  th: ['วันอาทิตย์', 'วันจันทร์', 'วันอังคาร', 'วันพุธ', 'วันพฤหัสบดี', 'วันศุกร์', 'วันเสาร์'],
}
/** Over the columns of a calendar. */
export const WEEKDAY_SHORT: Record<Lang, readonly string[]> = {
  en: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
  th: ['อา.', 'จ.', 'อ.', 'พ.', 'พฤ.', 'ศ.', 'ส.'],
}
/** The 30 weeks by their Balinese names. The Javanese ones differ a little and aren't shown. */
const WEEK: Record<Lang, readonly string[]> = {
  en: ['Sinta', 'Landep', 'Ukir', 'Kulantir', 'Tolu', 'Gumbreg', 'Wariga', 'Warigadean', 'Julungwangi', 'Sungsang', 'Dungulan', 'Kuningan', 'Langkir', 'Medangsia', 'Pujut', 'Pahang', 'Krulut', 'Merakih', 'Tambir', 'Medangkungan', 'Matal', 'Uye', 'Menail', 'Prangbakat', 'Bala', 'Ugu', 'Wayang', 'Kulawu', 'Dukut', 'Watugunung'],
  th: ['สินตา', 'ลันเดป', 'อูกีร์', 'กุลันตีร์', 'โตลู', 'กุมเบร็ก', 'วารีกา', 'วารีกาเดอัน', 'จูลุงวางี', 'ซุงซัง', 'ดูงูลัน', 'กุนิงัน', 'ลังกีร์', 'เมอดังซียา', 'ปูจุต', 'ปาฮัง', 'กรูลุต', 'เมอรากีฮ์', 'ตัมบีร์', 'เมอดังกุงัน', 'มาตัล', 'อูเย', 'เมอนาอิล', 'ปรังบากัต', 'บาลา', 'อูกู', 'วายัง', 'กุลาวู', 'ดูกุต', 'วาตูกูนุง'],
}

/** "Friday Wage", "วันศุกร์วาเก", from the number of the pair. */
export const pairName = (pair: number, island: Island, lang: Lang): string => (lang === 'th' ? `${WEEKDAY.th[pair % 7]}${MARKET.th[island][pair % 5]}` : `${WEEKDAY.en[pair % 7]} ${MARKET.en[island][pair % 5]}`)
export const dayName = (d: YMD, island: Island, lang: Lang): string => pairName(pairOf(d), island, lang)
export const marketName = (d: YMD, island: Island, lang: Lang): string => MARKET[lang][island][marketOf(d)]
/** "week 12 of 30 (Kuningan)", "สัปดาห์ที่ 12 จาก 30 (กุนิงัน)". */
export function weekLine(d: YMD, lang: Lang): string {
  const n = weekOf(d)
  return lang === 'th' ? `สัปดาห์ที่ ${n} จาก 30 (${WEEK.th[n - 1]})` : `week ${n} of 30 (${WEEK.en[n - 1]})`
}

/** "Java: Sunday Legi. Bali: Sunday Umanis, week 3 of 30 (Ukir)", for the month grid. */
export const bothNames = (d: YMD, lang: Lang): string =>
  lang === 'th' ? `ชวา: ${dayName(d, 'java', lang)} บาหลี: ${dayName(d, 'bali', lang)} ${weekLine(d, lang)}` : `Java: ${dayName(d, 'java', lang)}. Bali: ${dayName(d, 'bali', lang)}, ${weekLine(d, lang)}`

export const moonLabel = (m: 'full' | 'new', lang: Lang): string => (lang === 'th' ? { full: 'วันเพ็ญ', new: 'เดือนดับ' } : { full: 'Full moon', new: 'New moon' })[m]

/** "Day 5 of the growing moon in the Balinese calendar". Never the real moon: the two can be a day apart. */
export function moonLine(m: BaliMoon, lang: Lang): string {
  const one = (h: { waxing: boolean; day: number }) => (lang === 'th' ? `${h.waxing ? 'ขึ้น' : 'แรม'} ${h.day} ค่ำ` : `day ${h.day} of the ${h.waxing ? 'growing' : 'shrinking'} moon`)
  const days = m.also ? `${one(m)} ${lang === 'th' ? 'และ' : 'and'} ${one(m.also)}` : one(m)
  if (lang === 'th') return `${m.moon === 'full' ? 'วันเพ็ญ ' : m.moon === 'new' ? 'วันเดือนดับ ' : ''}${days}ตามปฏิทินบาหลี`
  return `${m.moon === 'full' ? 'Full moon, ' : m.moon === 'new' ? 'New moon, ' : ''}${days} in the Balinese calendar`
}

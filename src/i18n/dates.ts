// Dates as a person reads them, one way in each language (ROADMAP J22). English: "Tuesday 22 December
// 2026" in full, "22 Dec 2026" short. Thai: "วันอังคารที่ 22 ธันวาคม 2569" in full, "22 ธ.ค. 2569"
// short. The year is in the count the reader chose, พ.ศ. or ค.ศ. (years.ts), without the label. Text for an AI chat, calendar files and
// saved dates keep the ISO form.
import { getLang, type Lang } from './langChoice.ts'
import { yearIn } from './years.ts'
import { weekdayOf, ymdOf, type YMD } from '../core/time/date.ts'

export { yearIn } from './years.ts'

export const MONTHS_EN = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'] as const
export const MONTHS_TH = ['มกราคม', 'กุมภาพันธ์', 'มีนาคม', 'เมษายน', 'พฤษภาคม', 'มิถุนายน', 'กรกฎาคม', 'สิงหาคม', 'กันยายน', 'ตุลาคม', 'พฤศจิกายน', 'ธันวาคม'] as const
export const SHORT_MONTHS_TH = ['ม.ค.', 'ก.พ.', 'มี.ค.', 'เม.ย.', 'พ.ค.', 'มิ.ย.', 'ก.ค.', 'ส.ค.', 'ก.ย.', 'ต.ค.', 'พ.ย.', 'ธ.ค.'] as const
export const SHORT_MONTHS_EN = MONTHS_EN.map((m) => m.slice(0, 3))
/** Sunday first, as Date.getDay() counts. */
export const DAYS_EN = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']
export const DAYS_TH = ['อาทิตย์', 'จันทร์', 'อังคาร', 'พุธ', 'พฤหัสบดี', 'ศุกร์', 'เสาร์']
/** "วันอาทิตย์" */
export const WEEKDAYS_TH = DAYS_TH.map((d) => `วัน${d}`)
export const SHORT_DAYS_EN = DAYS_EN.map((d) => d.slice(0, 3))
export const SHORT_DAYS_TH = ['อา.', 'จ.', 'อ.', 'พ.', 'พฤ.', 'ศ.', 'ส.']

const ymd = (d: string | YMD): YMD => (typeof d === 'string' ? ymdOf(d) : d)

/** "Tuesday 22 December 2026", "วันอังคารที่ 22 ธันวาคม 2569". */
export function longDate(date: string | YMD, lang: Lang = getLang()): string {
  const { year, month, day } = ymd(date)
  const wd = weekdayOf({ year, month, day })
  return lang === 'th' ? `วัน${DAYS_TH[wd]}ที่ ${day} ${MONTHS_TH[month - 1]} ${yearIn(year, lang)}` : `${DAYS_EN[wd]} ${day} ${MONTHS_EN[month - 1]} ${yearIn(year, lang)}`
}

/** "22 Dec 2026", "22 ธ.ค. 2569". A date not filled in yet comes back as it was typed. */
export function shortDate(date: string | YMD, lang: Lang = getLang()): string {
  const { year, month, day } = ymd(date)
  if (!year || !month || !day) return typeof date === 'string' ? date : ''
  return lang === 'th' ? `${day} ${SHORT_MONTHS_TH[month - 1]} ${yearIn(year, lang)}` : `${day} ${SHORT_MONTHS_EN[month - 1]} ${yearIn(year, lang)}`
}

/** "20 December", "20 ธันวาคม". */
export function dayMonth(date: string | YMD, lang: Lang = getLang()): string {
  const { month, day } = ymd(date)
  return `${day} ${(lang === 'th' ? MONTHS_TH : MONTHS_EN)[month - 1]}`
}

/** "December 2026", "ธันวาคม 2569". */
export const monthYear = (year: number, month: number, lang: Lang = getLang()): string => (lang === 'th' ? `${MONTHS_TH[month - 1]} ${yearIn(year, lang)}` : `${MONTHS_EN[month - 1]} ${yearIn(year, lang)}`)

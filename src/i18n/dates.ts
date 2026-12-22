// Dates as a person reads them, one way in each language (ROADMAP J22). English: "Tuesday 22 December
// 2026" in full, "22 Dec 2026" short. Thai: "วันอังคารที่ 22 ธันวาคม 2569" in full, "22 ธ.ค. 2569"
// short; Thai years are always พ.ศ. (the Western year plus 543), without the label. Text for an AI chat, calendar files and
// saved dates keep the ISO form.
import { getLang, type Lang } from './lang.ts'

type YMD = { year: number; month: number; day: number }

export const MONTHS_EN = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'] as const
export const MONTHS_TH = ['มกราคม', 'กุมภาพันธ์', 'มีนาคม', 'เมษายน', 'พฤษภาคม', 'มิถุนายน', 'กรกฎาคม', 'สิงหาคม', 'กันยายน', 'ตุลาคม', 'พฤศจิกายน', 'ธันวาคม'] as const
export const SHORT_MONTHS_TH = ['ม.ค.', 'ก.พ.', 'มี.ค.', 'เม.ย.', 'พ.ค.', 'มิ.ย.', 'ก.ค.', 'ส.ค.', 'ก.ย.', 'ต.ค.', 'พ.ย.', 'ธ.ค.'] as const
const DAYS_EN = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']
const DAYS_TH = ['อาทิตย์', 'จันทร์', 'อังคาร', 'พุธ', 'พฤหัสบดี', 'ศุกร์', 'เสาร์']

const ymd = (d: string | YMD): YMD => {
  if (typeof d !== 'string') return d
  const [year, month, day] = d.split('-').map(Number)
  return { year, month, day }
}
/** The year as the language counts it: 2026, or 2569 in Thai. */
export const yearIn = (year: number, lang: Lang = getLang()) => (lang === 'th' ? year + 543 : year)

/** "Tuesday 22 December 2026", "วันอังคารที่ 22 ธันวาคม 2569". */
export function longDate(date: string | YMD, lang: Lang = getLang()): string {
  const { year, month, day } = ymd(date)
  const wd = new Date(Date.UTC(year, month - 1, day)).getUTCDay()
  return lang === 'th' ? `วัน${DAYS_TH[wd]}ที่ ${day} ${MONTHS_TH[month - 1]} ${year + 543}` : `${DAYS_EN[wd]} ${day} ${MONTHS_EN[month - 1]} ${year}`
}

/** "22 Dec 2026", "22 ธ.ค. 2569". A date not filled in yet comes back as it was typed. */
export function shortDate(date: string | YMD, lang: Lang = getLang()): string {
  const { year, month, day } = ymd(date)
  if (!year || !month || !day) return typeof date === 'string' ? date : ''
  return lang === 'th' ? `${day} ${SHORT_MONTHS_TH[month - 1]} ${year + 543}` : `${day} ${MONTHS_EN[month - 1].slice(0, 3)} ${year}`
}

/** "December 2026", "ธันวาคม 2569". */
export const monthYear = (year: number, month: number, lang: Lang = getLang()): string => (lang === 'th' ? `${MONTHS_TH[month - 1]} ${year + 543}` : `${MONTHS_EN[month - 1]} ${year}`)

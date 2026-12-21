// A date in full for the Calendar's day panels: "Sunday 20 December 2026", or in Thai
// "วันอาทิตย์ที่ 20 ธันวาคม พ.ศ. 2569".
import { MONTHS_TH } from '../../calendar/words.th.ts'
import type { Lang } from '../../i18n/lang.ts'
import { CALENDAR_PAGE_WORDS as W } from './words.ts'

const day = (k: keyof (typeof W)['en']) => ({ en: W.en[k] as string, th: W.th[k] as string })
const WEEKDAYS = [day('sunday'), day('monday'), day('tuesday'), day('wednesday'), day('thursday'), day('friday'), day('saturday')]
export const MONTHS_EN = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']

export function longDate(iso: string, lang: Lang): string {
  const [y, m, d] = iso.split('-').map(Number)
  const wd = WEEKDAYS[new Date(Date.UTC(y, m - 1, d)).getUTCDay()]
  return lang === 'th' ? `วัน${wd.th}ที่ ${d} ${MONTHS_TH[m - 1]} พ.ศ. ${y + 543}` : `${wd.en} ${d} ${MONTHS_EN[m - 1]} ${y}`
}

/** Day and month: "20 December", "20 ธันวาคม". */
export function dayMonth(iso: string, lang: Lang): string {
  const [, m, d] = iso.split('-').map(Number)
  return `${d} ${(lang === 'th' ? MONTHS_TH : MONTHS_EN)[m - 1]}`
}

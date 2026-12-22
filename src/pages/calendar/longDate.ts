// The dates of the Calendar's day panels. The full date is the app's own (src/i18n/dates.ts).
import { MONTHS_EN, MONTHS_TH } from '../../i18n/dates.ts'
import type { Lang } from '../../i18n/lang.ts'

export { longDate, MONTHS_EN } from '../../i18n/dates.ts'

/** Day and month: "20 December", "20 ธันวาคม". */
export function dayMonth(iso: string, lang: Lang): string {
  const [, m, d] = iso.split('-').map(Number)
  return `${d} ${(lang === 'th' ? MONTHS_TH : MONTHS_EN)[m - 1]}`
}

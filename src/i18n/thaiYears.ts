// Thai readers count years in พ.ศ. (dates.ts), but the arts' readings are written with the Western
// year in them (2026). These turn the years inside a Thai text into พ.ศ. as it is shown; the text
// copied for an AI chat keeps the Western year.
import { mapText } from './thatDay.ts'
import { shortDate } from './dates.ts'
import type { Lang } from './lang.ts'

/** "ปี 2021 ถึง 2031" is "ปี 2564 ถึง 2574", "1994-04-15" is "15 เม.ย. 2537". A year marked ค.ศ. stays. */
export const thaiYearsIn = (text: string): string =>
  text
    .replace(/\b(1[89]\d\d|2[01]\d\d)-\d\d-\d\d\b/g, (iso) => shortDate(iso, 'th'))
    .replace(/(?<![\d./-]|ค\.ศ\. ?)\b(1[89]\d\d|2[01]\d\d)\b(?![-/.]?\d|°|%)/g, (y) => String(Number(y) + 543))

/** Everything a reading says, with its years as the language counts them. */
export const yearsFor = <T>(x: T, lang: Lang): T => (lang === 'th' ? mapText(x, thaiYearsIn) : x)

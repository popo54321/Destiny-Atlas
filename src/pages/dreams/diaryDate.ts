import type { Lang } from '../../i18n/lang.ts'

/** "22 Dec 2026", "22 ธ.ค. 2569". */
export const diaryDate = (iso: string, lang: Lang): string =>
  new Date(`${iso}T00:00:00Z`).toLocaleDateString(lang === 'th' ? 'th-TH' : 'en-GB', { timeZone: 'UTC', day: 'numeric', month: 'short', year: 'numeric' })

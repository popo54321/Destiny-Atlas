// The day's colours as a picture to share (ROADMAP J79): the table for everyone, as people pass it round
// each morning. It never holds the person's own column, which would tell their birth day.
import { longDate } from '../i18n/dates.ts'
import { pick, tr, type Lang } from '../i18n/lang.ts'
import type { YMD } from '../core/time/index.ts'
import type { ShareCard } from '../shared/picture/card.ts'
import type { TableRow } from './lucky.ts'
import { LUCK_VIEW_WORDS as W } from './viewWords.ts'

export function tableCard(rows: readonly TableRow[], date: YMD, lang: Lang): ShareCard {
  const w = pick(W, lang)
  const at = new Date(Date.UTC(date.year, date.month - 1, date.day))
  const weekday = new Intl.DateTimeFormat(lang === 'th' ? 'th' : 'en-GB', { weekday: 'long', timeZone: 'UTC' }).format(at)
  return {
    over: longDate(date, lang),
    title: w.tableTitle(weekday),
    lines: [],
    rows: rows.map((r) => ({
      text: r.avoid ? w.skipRow : tr(r.occasion, lang),
      value: [tr(r.day.name, lang), r.day.shades && tr(r.day.shades, lang)].filter(Boolean).join(lang === 'th' ? ' ' : ', '),
      dot: r.day.hex,
      ...(r.avoid && { tone: 'hard' as const }),
    })),
  }
}

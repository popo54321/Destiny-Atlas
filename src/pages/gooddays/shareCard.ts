// The best days as a picture to share (ROADMAP J40): what they are for, the days and their grades.
import type { DayResult } from '../../calendar/gooddays/finder.ts'
import type { Purpose } from '../../calendar/purposes.ts'
import { longDate } from '../../i18n/dates.ts'
import { pick, tr, type Lang } from '../../i18n/lang.ts'
import type { ShareCard } from '../../shared/picture/card.ts'
import { bestOf, gradeWord } from '../../calendar/gooddays/choices.ts'
import { GOODDAYS_PAGE_WORDS as W } from './words.ts'

/** Null when the search found no good day: there is nothing to share. */
export function goodDaysCard(ranked: DayResult[], purpose: Purpose, lang: Lang, shown?: number): ShareCard | null {
  const best = bestOf(ranked, shown)
  if (!best.length) return null
  return {
    over: pick(W, lang).bestDaysFor,
    title: tr(purpose, lang),
    lines: [],
    rows: best.map((d) => ({ text: longDate(d.iso, lang), value: gradeWord(d.grade, lang), tone: 'good' as const })),
  }
}

// Life at a glance on Readings: love, money, work, health and family as bars. The marks are the ones
// the readings by subject give (subjects.ts), so the bars and the answer behind them can't disagree.
// Three levels and no figures: the arts say good, mixed or needs care, never a percentage.
import type { ArtId } from '../arts/ids.ts'
import type { ChartResult } from '../chart/engine/chart.ts'
import type { TraditionId } from '../core/agree/index.ts'
import type { Lang } from '../i18n/lang.ts'
import type { TogetherOptions } from './context.ts'
import { combineSubject, subjectHead, subjectReader } from './subjects.ts'
import type { ArtSaid, SubjectId } from './subjects.types.ts'

/** The order of the bars. */
export const GLANCE: readonly SubjectId[] = ['love', 'money', 'work', 'health', 'family']

/** `split`: the traditions disagree, which only a combined answer can say. */
export type GlanceMark = 'easy' | 'mixed' | 'care' | 'split'
export interface GlanceRow {
  subject: SubjectId
  mark: GlanceMark
}
export type Marked = Record<SubjectId, ArtSaid[]>

/** With fewer marks than this there is nothing to compare, and the text says it better. */
export const LEAST = 2

/** What each art says on each subject, a subject at a time, so a slow phone isn't held up. */
export function* glanceInSteps(chart: ChartResult, arts: readonly ArtId[], opts: TogetherOptions, lang: Lang): Generator<void, Marked> {
  const read = subjectReader(chart, opts, lang)
  const out = {} as Marked
  for (const s of GLANCE) {
    out[s] = []
    for (const a of arts) {
      out[s].push(...read(s, [a]).arts)
      yield
    }
  }
  return out
}

/** One art's bars: only the subjects it marks. */
export const rowsOfArt = (m: Marked, art: ArtId): GlanceRow[] =>
  GLANCE.flatMap((subject) => {
    const mark = m[subject].find((a) => a.art === art)?.ease
    return mark ? [{ subject, mark }] : []
  })

/** The arts combined, as the readings by subject combine them. */
export const rowsTogether = (m: Marked, own: TraditionId | null): GlanceRow[] =>
  GLANCE.flatMap((subject) => {
    const mark = m[subject].length ? subjectHead(combineSubject(m[subject], own)) : null
    return mark ? [{ subject, mark }] : []
  })

/** The arts with enough marks for bars of their own. */
export const artsWithBars = (m: Marked, arts: readonly ArtId[]): ArtId[] => arts.filter((a) => rowsOfArt(m, a).length >= LEAST)

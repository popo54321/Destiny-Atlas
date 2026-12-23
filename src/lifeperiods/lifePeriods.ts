// Life periods: every art's long stretches of life for one person, lined up on one time scale.
// Each art's own code works the stretches out (src/arts/<id>/lifePeriods.ts); this file only puts them on a common footing
// (decimal years), finds the one in force today and words each in plain words with its term.
import type { ChartResult } from '../chart/engine/chart.ts'
import { pick, type Lang } from '../i18n/lang.ts'
import { safe } from '../core/text/index.ts'
import type { ArtId } from '../arts/ids.ts'
import { ART_ANSWERS } from '../arts/answers.ts'
import { FIRST_NINE, ORDER } from '../arts/base.ts'
import { todayYmd } from '../core/time/index.ts'
import { decYmd } from './scale.ts'
import type { LpSpan } from './types.ts'
import { LP_WORDS } from './words.ts'

export type { LpSpan } from './types.ts'

export interface LpRow {
  art: ArtId
  spans: LpSpan[]
  now?: LpSpan
  next?: LpSpan
  /** Why the row is empty, when it is. */
  missing?: string
}

export interface LifePeriods {
  birth: number
  today: number
  end: number
  rows: LpRow[]
}

/** Whether any of the arts marks long stretches of a life; the rows follow ORDER.lifePeriods. */
export const hasLifePeriods = (arts: readonly ArtId[]): boolean => ORDER.lifePeriods.some((a) => arts.includes(a))

/** Every art's long periods for a person, with today's marked, from birth to `years` later. */
export function lifePeriods(c: ChartResult, today: Date, lang: Lang = 'en', years = 90, only: readonly ArtId[] = FIRST_NINE): LifePeriods {
  const w = pick(LP_WORDS, lang)
  const birth = decYmd(c.input.date)
  const now = decYmd(todayYmd(today))
  const end = Math.max(birth + years, now + 20)
  // Only the arts in the choice of what to see (ROADMAP J22), or the first nine.
  const rows = ORDER.lifePeriods.filter((art) => only.includes(art)).map((art): LpRow => {
    const own = ART_ANSWERS[art]!.lifePeriods!
    const raw = safe(() => own.read(c, { w, lang, birth, end, today }))
    if (raw === null) return { art, spans: [], missing: own.needsTime ? w.noTime : w.none }
    const spans = (raw ?? [])
      .filter((s) => s.to > birth && s.from < end)
      .map((s) => ({ ...s, from: Math.max(s.from, birth), to: Math.min(s.to, end), now: s.from <= now && now < s.to }))
    const at = spans.findIndex((s) => s.now)
    const cur = at >= 0 ? spans[at] : undefined
    // Nine Star Ki's next is the next good year; elsewhere the next stretch.
    const next = own.yearly ? spans.find((s) => s.from > now && s.tone === 'good') : spans.find((s) => s.from > now)
    return spans.length ? { art, spans, now: cur, next } : { art, spans, missing: w.none }
  })
  return { birth, today: now, end, rows }
}

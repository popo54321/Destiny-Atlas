// What an art gives the Life periods view (src/arts/<id>/lifePeriods.ts), as types only.
import type { ChartResult } from '../chart/engine/chart.ts'
import type { Lang } from '../i18n/lang.ts'
import type { LpTone, LpWords } from './words.types.ts'

/** One stretch, from and to in decimal years (2026.5 is about the start of July 2026). */
export interface LpSpan {
  from: number
  to: number
  plain: string
  term: string
  tone: LpTone
  now: boolean
}

/** A stretch as an art gives it, before the view finds the one in force today. */
export type LpStretch = Omit<LpSpan, 'now'>

/** What an art's reader is handed besides the chart; birth and end are decimal years. */
export interface LpContext {
  w: LpWords
  lang: Lang
  birth: number
  end: number
  today: Date
}

export interface ArtPeriods {
  /** The art's name, what its stretches are in plain words, and its own word for them. */
  name: Record<Lang, { name: string; kind: string; term: string }>
  /** The stretches, or null when the art cannot tell. */
  read: (c: ChartResult, ctx: LpContext) => LpStretch[] | null
  /** Null means the birth time is missing. */
  needsTime?: true
  /** The stretches are single years, so "next" is the next good year and a year is named alone. */
  yearly?: true
}

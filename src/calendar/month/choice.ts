// Which calendar's dates the month grid shows, and which art colours its dots (ROADMAP J19).
// Both follow the app-wide choice of what to see (J16). No React.
import type { ArtId, CultureId } from '../../arts/ids.ts'
import { ART_BASE, hasSlot } from '../../arts/base.ts'
import { lensCultures, lensArts, type Lens } from '../../shared/lens/lens.ts'
import type { RowResult, TraditionId } from '../../core/agree/types.ts'
import type { Lang } from '../../i18n/lang.ts'
import { DATE_CULTURES } from './dates.ts'

/** The cultures the "Dates from" choice offers: only those in the choice of what to see. */
export function dateCultures(lens: Lens): CultureId[] {
  const inLens = new Set(lensCultures(lens))
  return DATE_CULTURES.filter((c) => inLens.has(c))
}

/**
 * Whose dates the grid starts on: the one culture of the choice; else the culture the person
 * follows most (Birth details), when it is in the choice; else Thai for a Thai reader; else the
 * first culture in the choice. A choice with no dates of its own gets the ordinary calendar with the
 * Moon's shape, which is what 'western' draws.
 */
export function startCulture(lens: Lens, own: TraditionId | null, lang: Lang): CultureId {
  const list = dateCultures(lens)
  const mine: CultureId[] = own === 'thaiIndian' ? ['thai', 'indian'] : own ? [own] : []
  return list.find((c) => mine.includes(c)) ?? (lang === 'th' && list.includes('thai') ? 'thai' : (list[0] ?? 'western'))
}

/**
 * The arts that colour the dots. With "Combine the arts" on, every art in the choice, as one
 * answer. Otherwise one art speaks for itself: the main art of the culture whose dates are shown
 * (Bazi for Chinese, Saju for Korean, and so on), so the dot and the small date come from the
 * same tradition. Arts the person switched off on Today are left out.
 */
export function dotArts(lens: Lens, combined: boolean, culture: CultureId, hidden: readonly ArtId[] = []): ArtId[] {
  const arts = lensArts(lens).filter((a) => hasSlot(a, 'goodDays') && !hidden.includes(a))
  if (combined) return arts
  const main = arts.find((a) => ART_BASE[a].culture === culture)
  return main ? [main] : arts.slice(0, 1)
}

/** The dot on a day: good, hard, a bit of both, or the arts disagree. */
export type Dot = 'good' | 'bad' | 'mixed' | 'split'

/** The dot for a day's result; none while it is being worked out or when no art has a view. */
export function dotOf(h: RowResult | null | undefined): Dot | undefined {
  if (!h || !h.verdict) return undefined
  if (h.raw === 'split' && !h.settledBy) return 'split'
  if (h.verdict === 'veryGood' || h.verdict === 'good') return 'good'
  if (h.verdict === 'avoid') return 'bad'
  return 'mixed'
}

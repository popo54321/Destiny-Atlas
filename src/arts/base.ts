// The light half of the art registry: each art's id, culture, the names each page
// gives it, and its look. No React and no art code, so low-level files (the Good days
// types, the themes, the groups) can read it without pulling in the arts.
// registry.ts adds each art's code and re-exports everything here.
import type { ArtBase } from './base.types.ts'
import type { ArtId } from './ids.ts'
import { baziBase } from './bazi/base.ts'
import { flyingstarsBase } from './flyingstars/base.ts'
import { javabaliBase } from './javabali/base.ts'
import { mahaboteBase } from './mahabote/base.ts'
import { ninestarBase } from './ninestar/base.ts'
import { numerologyBase } from './numerology/base.ts'
import { sajuBase } from './saju/base.ts'
import { sukuyoBase } from './sukuyo/base.ts'
import { thaiBase } from './thai/base.ts'
import { tibetanBase } from './tibetan/base.ts'
import { vedicBase } from './vedic/base.ts'
import { westernBase } from './western/base.ts'
import { ziweiBase } from './ziwei/base.ts'

/**
 * Each page's order of the arts, copied from the code as it was so nothing moves.
 * One list may replace them later, with Po's OK.
 */
export const ORDER = {
  /** The All systems page, Good days, Today and the Calendar tab. */
  info: ['bazi', 'thai', 'western', 'ninestar', 'saju', 'numerology', 'flyingstars', 'ziwei', 'vedic', 'sukuyo', 'mahabote', 'tibetan', 'javabali'],
  /** Culture by culture: the groups, the themes, Compatibility and Export. */
  culture: ['bazi', 'ziwei', 'flyingstars', 'ninestar', 'sukuyo', 'saju', 'thai', 'vedic', 'western', 'numerology', 'mahabote', 'tibetan', 'javabali'],
  /** Year ahead: the months' arts and the turning dates. */
  yearAhead: ['bazi', 'vedic', 'western', 'ninestar', 'ziwei', 'numerology', 'saju', 'thai', 'flyingstars', 'mahabote', 'tibetan'],
  /** Lucky colours and numbers. */
  lucky: ['thai', 'bazi', 'saju', 'vedic', 'western', 'ninestar', 'numerology'],
  /** About the arts. */
  articles: ['bazi', 'saju', 'ziwei', 'ninestar', 'sukuyo', 'flyingstars', 'thai', 'vedic', 'western', 'numerology', 'mahabote', 'tibetan', 'javabali'],
  /** Life periods: the rows, for the arts that mark long stretches of a life. */
  lifePeriods: ['thai', 'bazi', 'saju', 'ziwei', 'vedic', 'numerology', 'western', 'ninestar'],
  // What an art need not do (ArtModule): an art left out of one of these lists shows the page's
  // "this art doesn't do that" (shared/lens/NoSlot.tsx). registry.test.ts checks each list against the arts' code.
  /** Good days, Today and the dots on the month grid. */
  goodDays: ['bazi', 'thai', 'western', 'ninestar', 'saju', 'numerology', 'flyingstars', 'ziwei', 'vedic', 'sukuyo', 'mahabote', 'tibetan', 'javabali'],
  /** The Calendar tab's own calendar for the art. */
  calendar: ['bazi', 'thai', 'western', 'ninestar', 'saju', 'numerology', 'flyingstars', 'ziwei', 'vedic', 'sukuyo', 'mahabote', 'tibetan', 'javabali'],
  /** Compatibility. */
  match: ['bazi', 'ziwei', 'flyingstars', 'ninestar', 'sukuyo', 'saju', 'thai', 'vedic', 'western', 'numerology', 'mahabote', 'tibetan', 'javabali'],
  /** Export. */
  export: ['bazi', 'ziwei', 'flyingstars', 'ninestar', 'sukuyo', 'saju', 'thai', 'vedic', 'western', 'numerology', 'mahabote', 'tibetan', 'javabali'],
} as const satisfies Record<string, readonly ArtId[]>

/** Every art, in the All systems order. */
export const ART_IDS: readonly ArtId[] = ORDER.info

/**
 * The arts the app had when a saved choice of `all` could mean only these. "All" keeps meaning
 * them: an art that comes later joins nobody's answers until they choose it. Never add to this list.
 * The golden files are read with these nine, so they stay the same, letter for letter, when an art joins.
 */
export const FIRST_NINE = ['bazi', 'ziwei', 'flyingstars', 'ninestar', 'saju', 'thai', 'vedic', 'western', 'numerology'] as const satisfies readonly ArtId[]
/** Only the first nine of a list of arts, in the list's own order. */
export const firstNine = (arts: readonly ArtId[]): ArtId[] => arts.filter((a) => (FIRST_NINE as readonly ArtId[]).includes(a))

/** The things an art may leave out, by the name of their list in ORDER. */
export type ArtSlot = 'goodDays' | 'calendar' | 'match' | 'export' | 'yearAhead'

/** Whether an art does a thing at all, known without loading its code. */
export const hasSlot = (id: ArtId, slot: ArtSlot): boolean => (ORDER[slot] as readonly ArtId[]).includes(id)
/** Whether none of the arts does it: the page then shows shared/lens/NoSlot.tsx. */
export const noneHas = (arts: readonly ArtId[], slot: ArtSlot): boolean => !arts.some((a) => hasSlot(a, slot))

/** Each art's light part, culture by culture. Contrast is checked in systems/groups.test.ts. */
export const ART_BASE: Record<ArtId, ArtBase> = {
  bazi: baziBase,
  ziwei: ziweiBase,
  flyingstars: flyingstarsBase,
  ninestar: ninestarBase,
  sukuyo: sukuyoBase,
  saju: sajuBase,
  thai: thaiBase,
  vedic: vedicBase,
  western: westernBase,
  numerology: numerologyBase,
  mahabote: mahaboteBase,
  tibetan: tibetanBase,
  javabali: javabaliBase,
}

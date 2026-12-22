// The shape of one charm in the charm finder (ROADMAP J34). Types and lists only.
import type { CultureId } from '../../arts/ids.ts'
import type { Both, Entry } from '../content.types.ts'
import { CHARM_WISHES } from './types.ts'

/** What people keep a charm for: the stones' wishes and travel. */
export const CHARM_USES = [...CHARM_WISHES, 'travel'] as const
export type CharmUse = (typeof CHARM_USES)[number]

/** The traditions with charms in the list. */
export const FINDER_TRADITIONS = ['thai', 'chinese', 'japanese', 'korean', 'indian', 'western'] as const satisfies readonly CultureId[]
export type FinderTradition = (typeof FINDER_TRADITIONS)[number]

/** Where a charm is kept: on the body, at home or in the shop, either, or left at the shrine. */
export type CharmPlace = 'worn' | 'home' | 'both' | 'shrine'

export interface Charm extends Entry {
  /** Whose charm it is, its home first. */
  traditions: FinderTradition[]
  uses: CharmUse[]
  kept: CharmPlace
  /** What the thing is, in a line. Shown on the card. */
  what: Both
  /** What people believe it brings. */
  meaning: Both
  /** Where to wear it or put it. */
  place: Both[]
  /** What to do the first time. */
  firstUse: Both[]
  care: Both[]
  /** What believers avoid. Empty when no source gives any. */
  taboos: Both[]
  /** When and how to let it go. */
  retire?: Both[]
  buying?: Both[]
  /** Rented or worshipped (เช่า, บูชา), as people say at Thai temples, never bought. */
  temple?: boolean
  /** The Good days purpose for having it blessed (an id from calendar/purposes.ts). */
  goodDay?: string
  /** Safety: poison, the law, scams, human remains. */
  safety?: Both[]
}

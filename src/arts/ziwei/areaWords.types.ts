// The shape of the words in areaWords.ts and areaWords.th.ts, as types only.
import type { PalaceName } from './chart.ts'

/** What can help an area, and what can get in its way. */
export type Help = 'lu' | 'luNear' | 'power' | 'fame' | 'friends' | 'study' | 'seniors' | 'saving'
export type Snag = 'ji' | 'jiNear' | '擎羊' | '陀羅' | '火星' | '鈴星' | '地空' | '地劫'

/** The areas whose two-star texts are written: love, work and money. */
export type PairArea = '夫妻' | '官祿' | '財帛'
export type PairAreas = Record<string, Record<PairArea, string>>

export interface AreaWords {
  pair: PairAreas
  /** Added when the stars are lent by the box opposite. */
  softly: string
  help: Record<Help, string>
  snag: Record<Snag, string>
  /** What helps and what gets in the way, in one sentence. */
  weigh: (help: string[], snag: string[]) => string
  /** One thing to do, by what gets in the way (the birth-year snag has its own list, layerWords careDo). */
  todo: Record<Exclude<Snag, 'ji'>, string>
  /** Nothing in the way: use it. */
  todoFree: string
  title: string
  plainTitle: string
  /** For readers of the art: the boxes that reach this one, and what each brings. */
  reach: (label: string, items: { p: PalaceName; stars: string[] }[]) => string
  more: string
}

// What a direction means to other peoples (J106). Types only.
import type { Palace } from '../../core/luoshu/index.ts'
import type { YMD } from '../../core/time/date.ts'
import type { OriginId } from '../../systems/regions.ts'
import type { Both, Entry, Source } from '../content.types.ts'

/** One of the eight directions. */
export type Side = Exclude<Palace, 'C'>
export type BySide = Partial<Record<Side, Both>>

export interface DirectionCustom {
  id: string
  origins: OriginId[]
  names: Entry['names']
  /** What the direction is for: a room, a year, a pagoda. A direction with no use is no advice. */
  says: Both
  /** What each side is, or how to work it out for a day where it moves with the year or the Moon. Nothing for a side the custom doesn't speak of. */
  at: BySide | ((today: YMD) => BySide)
  /** A limit to know: where it was written for, or how versions differ. */
  note?: Both
  sources: Source[]
}

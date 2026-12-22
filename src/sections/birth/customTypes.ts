// What Your birthday and the ages page say of other peoples (ROADMAP J105): a birthday custom, a careful
// age and an age to celebrate have the same shape. Types only.
import type { YMD } from '../../core/time/date.ts'
import type { OriginId } from '../../systems/regions.ts'
import type { Both, Source } from '../content.types.ts'

/** A person's birth, as a custom needs it. */
export interface Born {
  birth: YMD
  /** Null when nobody knows it. */
  time: { hour: number; minute: number } | null
}

export interface BirthCustom {
  /** Lower case with hyphens. Never change one. */
  id: string
  /** Whose custom it is, its home first. */
  origins: OriginId[]
  /** In everyday words. */
  name: Both
  /** Its own name, for "More about this". */
  term?: Both
  /** The custom in a line or two, for everybody. */
  says: Both
  /** The table: a day, a month or an age, and what goes with it. */
  rows?: readonly { on: Both; is: Both }[]
  /** The rows that are this person's: two when the answer hangs on a birth time nobody gave. */
  find?: (b: Born, today: YMD) => number[]
  /** What it comes to for this person today, where the rows can't say it. Null when there is nothing to say. */
  own?: (b: Born, today: YMD) => Both | null
  /** One thing to do. */
  do?: Both
  /** How old it is, how it is counted and what people disagree on, for "More about this". */
  about: Both
  /** A place in Places to pray that goes with it. */
  place?: string
  /** A small art on Short readings that works it out in full: a button leads there once the app has it. */
  small?: string
  sources: readonly Source[]
}

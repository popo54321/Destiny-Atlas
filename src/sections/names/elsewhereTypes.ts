// What a number, or the colour of a weekday, means to other peoples (J106). Types only.
import type { OriginId } from '../../systems/regions.ts'
import type { Both, Source } from '../content.types.ts'

/** Where a typed number meets an entry. Always exact: a 13 somewhere inside a phone number is no 13. */
export interface NumberMatch {
  /** The whole number on one side of the slash: 13 and 13/5, never 113. */
  house?: readonly string[]
  /** All the digits after a plate's letters. */
  plate?: readonly string[]
  /** The last digits of a plate. */
  plateEnd?: readonly string[]
  /** The last digits of a phone number. */
  phoneEnd?: readonly string[]
}

export interface NumberElsewhere {
  id: string
  origins: OriginId[]
  /** The numbers as the heading shows them. */
  numbers: string
  text: Both
  match?: NumberMatch
  /** Matched only for someone who chose or follows its people: the word is used as an insult there, and a good number elsewhere. */
  onlyNear?: true
  sources: Source[]
}

/** One people's colours for the days of the week. A custom or a story, never "your lucky colour". */
export interface WeekColours {
  id: string
  origins: OriginId[]
  names: Both
  /** Whose it is, and whether it is worn today or comes from a story. */
  note: Both
  /** Sunday to Saturday. */
  days: readonly { hex: string; name: Both }[]
  sources: Source[]
}

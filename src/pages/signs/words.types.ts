// The shape of the words in words.ts and words.th.ts, as a type only, so the two files
// need not import each other.
import type { SignTone, SignTopic } from '../../sections/signs/types.ts'
import type { OriginId } from '../../systems/regions.ts'

export interface SignsWords {
  title: string
  intro: string
  notice: string
  cowAlt: string
  /** The switch between the signs and the ways to undo bad luck. */
  signs: string
  undoWays: string
  moles: string
  /** The search box: its label and the example in it. */
  search: string
  searchHint: string
  topicsTitle: string
  topic: Record<SignTopic, string>
  /** One line under each topic: what it covers. */
  topicNote: Record<SignTopic, string>
  /** "12 signs" on a topic button. */
  count: (n: number) => string
  tradition: string
  traditions: Record<OriginId, string>
  /** The tone of a reading, as a short tag. */
  tone: Record<SignTone, string>
  /** The tone of a don't: "bad luck if you do it" rather than "a warning". */
  taboo: string
  whatTheySay: string
  undo: string
  known: string
  /** Under the readings: these are beliefs, nothing is foretold. */
  beliefNote: string
  /** The intro of the ways to undo bad luck. */
  undoIntro: string
  howItIsDone: string
  /** The mole lookup (ROADMAP J44). */
  mole: {
    intro: string
    /** The way in from the list of signs, with a line on what it does. */
    toMoles: string
    toMolesNote: string
    /** The hint over the drawing. */
    tap: string
    face: string
    body: string
    drawing: (part: string) => string
    /** "A mole on the cheek". */
    head: (place: string) => string
    pick: string
    thai: string
    chinese: string
    tone: Record<'good' | 'care' | 'mixed', string>
    /** The book's line is too harsh to be of use. */
    harsh: string
    /** This tradition says nothing on the place in the texts read. */
    silent: string
    oldText: string
    doctorTitle: string
    apart: string
  }
}

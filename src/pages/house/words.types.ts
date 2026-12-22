// The shape of the words in words.ts and words.th.ts, as a type only, so the two files
// need not import each other.
import type { MansionStar, Settled } from '../../sections/house/directions.ts'
import type { HouseTopic } from '../../sections/house/types.ts'
import type { OriginId } from '../../systems/regions.ts'

export interface HouseWords {
  title: string
  intro: string
  /** Added to the introduction for the traditions shown only when the choice of what to see includes them. */
  introMore: { indian: string; japanese: string; korean: string }
  notice: string
  cowAlt: string
  tradition: string
  topic: string
  traditions: Record<OriginId, string>
  /** The choice of what to see has no home beliefs here. */
  noneYet: (name: string) => string
  topics: Record<HouseTopic, string>
  // One tip's page
  belief: string
  doThis: string
  avoid: string
  sense: string
  goodDay: string
  beliefNote: string
  // Your good directions
  dirTitle: string
  /** What the card is, in everyday words, with the art's name last. */
  dirIntro: string
  /** Whose directions these are. */
  dirFor: (name: string, year: number, male: boolean) => string
  dirGood: string
  dirBad: string
  /** What to use each direction for in the home. */
  dirUse: Record<MansionStar, string>
  dirNoChart: string
  /** Which part of the home, against which way you face. */
  partTitle: string
  partText: string
  /** The sides to leave alone, until 4 February of `until`. */
  disturbedNow: (until: number) => string
  disturbedNext: (year: number) => string
  /** The side is also one of the person's good directions. */
  disturbedMine: string
  /** The same, when the desk should face another way that year. */
  disturbedNotDesk: string
  /** Where Thai custom and feng shui agree on the bed and the door. */
  bothTitle: string
  bothBed: (first: Settled, second: Settled | undefined) => string
  bothDoor: (first: Settled, second: Settled | undefined) => string
  bothLanna: string
  bothWest: string
  dirAddDetails: string
  /** How to find which way the house faces, with the app's own compass (J9). */
  dirHowToFace: string
  /** The button that opens the feng shui compass (#compass). */
  compassButton: string
  houseChart: string
  houseChartNote: string
  // Moving day
  /** The small link to the house number check on Lucky numbers (J27). */
  numberLink: string
  movingTitle: string
  movingText: string
  movingButton: string
}

// The shape of the words in coupleWords.ts and coupleWords.th.ts, as a type only.
import type { PalaceName } from './chart.ts'
import type { Rating } from './layers.ts'
import type { Hua, MainStar } from './stars.ts'
import type { Purpose } from '../../match/kinds.ts'

export interface CoupleWords {
  /** Shared main stars: what they mean, the art's own term, and the full line under Details. */
  shared: (stars: MainStar[], purpose: Purpose) => string
  sharedTerm: (stars: MainStar[]) => string
  sharedFull: (a: string, b: string, stars: MainStar[], boxA: PalaceName, boxB: PalaceName) => string

  lives: string
  stretch: (years: { from: number; to: number }, area: PalaceName, rating: Rating) => string
  child: (year: number) => string
  /** What the two can do about it. `easier` and `harder` are names. */
  bothGood: string
  bothHard: string
  oneEach: (easier: string, harder: string) => string
  withChild: string
  noScore: string

  school: string
  flight: Record<Hua, (me: string, other: string) => string>
  flightTerm: (stars: { star: string; hua: Hua; from: PalaceName; to: PalaceName }[]) => string
  more: (giver: string, other: string) => string
  even: string
  none: string
  schoolNote: string
}

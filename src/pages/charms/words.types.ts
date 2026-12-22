// The shape of the words in words.ts and words.th.ts, as a type only, so the two files
// need not import each other.
import type { CharmWish, StoneColour } from '../../sections/charms/types.ts'
import type { Fit } from '../../sections/charms/braceletGuide.ts'
import type { CharmPlace, CharmUse } from '../../sections/charms/charmTypes.ts'
import type { BraceletSize } from './bracelet.ts'

export interface CharmsWords {
  title: string
  intro: string
  notice: string
  cowAlt: string
  charms: string
  stones: string
  maker: string
  stonesIntro: string
  /** The search box over charms and stones (J103). */
  search: string
  searchHint: Record<'charms' | 'stones', string>
  searchTip: string
  /** The way to the other list, when a search finds something there. */
  inOther: Record<'charms' | 'stones', (n: number) => string>
  /** The charm finder (ROADMAP J34). */
  use: Record<CharmUse, string>
  kept: Record<CharmPlace, string>
  placeOf: Record<CharmPlace, string>
  whereKept: string
  whatCharm: string
  meaning: string
  firstUse: string
  taboos: string
  retire: string
  safety: string
  beforeRenting: string
  beforeBuying: string
  openGuide: string
  guideTitle: string
  guideNote: string
  blessDay: string
  /** The filter on charms and on stones: from which tradition. */
  tradition: string
  forWhat: string
  colour: string
  wish: Record<CharmWish, string>
  colours: Record<StoneColour, string>
  saidToHelp: string
  whatItIs: string
  goesWith: string
  howToWear: string
  care: string
  cleanse: string
  watchOut: string
  makerIntro: string
  /** The bracelet maker (ROADMAP J2). The panel's labels. */
  wristLabel: string
  wristHelp: string
  beadLabel: string
  mm: (n: number) => string
  fitLabel: string
  fit: Record<Fit, string>
  anyWish: string
  /** The line beside Adjust: "For love · 16 cm wrist · 8 mm beads". */
  makerSummary: (wish: string | null, wristCm: number, beadMm: number) => string
  /** The card. */
  braceletFor: (name: string) => string
  fromArts: (traditions: string) => string
  noArts: string
  noChart: string
  noStone: string
  ringAlt: (beads: number, parts: string) => string
  beadsOf: (beads: number, stone: string, colour: string) => string
  luckyIn: (traditions: string) => string
  /** "the stone for people born on Friday"; 8 is Wednesday night. */
  birthStone: (day: number) => string
  /** "a lucky colour for money in Thai belief". */
  wishColour: (wish: string, traditions: string) => string
  /** "said to help with money". */
  helpsWith: (wish: string) => string
  yourChoice: string
  /** Shown when another chosen tradition avoids the birth weekday's colour. */
  birthSkipped: (stone: string, colour: string, traditions: string) => string
  swap: string
  swapOf: (stone: string) => string
  swapTitle: (stone: string) => string
  swapNone: string
  swapBack: string
  sizeLine: (s: BraceletSize) => string
  wristHead: string
  wristAnswer: (culture: string, answer: string) => string
  moreWays: (n: number) => string
  noWristWay: string
  /** The folds. */
  makeTitle: string
  makeSteps: (s: BraceletSize, spare: string) => string[]
  wristTitle: string
  whenHead: string
  whyTitle: string
  whyIntro: string
  luckyColours: string
  avoidColours: string
  stonesLeftOut: string
  notUsed: string
  standInsTitle: string
  /** "Garnet in place of ruby". */
  standIn: (stone: string, precious: string) => string
  /** On a precious stone's own page. */
  standInFor: (stones: string) => string
  noColours: string
  list: (items: string[]) => string
}

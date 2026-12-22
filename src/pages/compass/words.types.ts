// The shape of the feng shui compass page's words (J9). English in words.ts, Thai in words.th.ts.
import type { Stance } from '../../sections/compass/heading.ts'

export interface CompassWords {
  title: string
  cowAlt: string
  intro: string
  notice: string
  /** Shown when the choice of what to see leaves out Chinese feng shui (J16). */
  lensNote: (chosen: string) => string

  // Adjust panel
  adjustTitle: string
  /** The line beside Adjust: where the reading is taken from and when the home was built. */
  summary: (o: { condo: boolean; stance: Stance; year: number | null; from: number; to: number }) => string
  homeType: string
  house: string
  condo: string
  /** Where to stand in a condo: at the balcony, or with your back to it. */
  stanceCondo: Record<Stance, string>
  holdShortCondo: Record<Stance, string>
  findTitleCondo: string
  answerTitleCondo: (front: string, deg: string) => string
  /** Under a condo's answer: the building's entrance is the other way to read it. */
  condoNote: string
  stanceLabel: string
  /** Where the person stands with the phone. */
  stance: Record<Stance, string>
  yearLabel: string
  yearHelp: (from: number, to: number) => string
  yearExample: string
  /** The period the year falls in, under the year box. */
  periodLine: (from: number, to: number, period: number) => string

  // The compass card
  findTitle: string
  /** How to hold the phone, in two lines, for each place to stand. */
  holdShort: Record<Stance, string>
  start: string
  startAgain: string
  asking: string
  waiting: string
  denied: string
  none: string
  relative: string
  calibrate: string
  tilt: string
  /** What the phone points at now. */
  pointing: (dir: string, slice: number, deg: string) => string
  /** The front and back this reading gives. */
  gives: (front: string, back: string) => string
  useThis: string
  typeInstead: string
  typeTitle: string
  /** What the typed number is. */
  typedIs: Record<Stance, string>
  typedIsLabel: string
  degreesLabel: string
  degreesHelp: string
  pickLabel: string
  pickNone: string
  /** One of the 24 slices in the list: "South 2 · 午 (172.5° to 187.5°)". */
  mountainOption: (dir: string, slice: number, zh: string, from: string, to: string) => string
  typedGives: (front: string, deg: string, back: string) => string

  // The answer
  answerTitle: (front: string, deg: string) => string
  answerBack: (back: string) => string
  moneyLine: (places: string) => string
  moneyNone: (places: string) => string
  /** The money part has a troubled star beside it: use it, but no drilling. */
  touchyLine: (places: string) => string
  restLine: (places: string) => string
  quietLine: (places: string) => string
  layout: string
  /** The Eight Mansions check against the person chosen in the header. */
  fit: (o: { name: string; fits: boolean; group: 'East' | 'West' }) => string
  fitFront: (frontMeans: string) => string
  noPerson: string
  addDetails: string
  /** Joins two or more directions: "the south-east and the north". */
  places: (dirs: string[]) => string
  measureAgain: string
  saveHome: string
  homeName: string
  saved: (name: string) => string
  openChart: string
  why: string
  whyOpen: string
  gridHelp: string
  suits: string
  balance: string
  fullReading: string
  details: string

  // Folds
  /** What this direction means to other peoples (J106). */
  elsewhereTitle: string
  elsewhereIntro: (dir: string) => string
  /** Beside a custom that has nothing for this direction. */
  elsewhereNone: (dir: string) => string
  howHoldTitle: string
  howHold: string[]
  frontBackTitle: string
  frontBack: string[]
  frontBackTerm: string
  mountainsTitle: string
  mountains: string
  wrongTitle: string
  wrong: string[]
}

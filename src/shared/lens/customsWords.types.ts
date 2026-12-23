// The shape of the words in customsWords.ts and customsWords.th.ts, as a type only.
export interface CustomsWords {
  /** The closed line at the end of a list, with how many entries it holds. */
  restOfWorld: (n: number) => string
  /** The button beside a people's name that adds its customs to every page. */
  always: (name: string) => string
  /** Under that button: what it does, and that readings don't change. */
  alwaysNote: string
  /** The folded row in "What to see". */
  title: string
  help: string
  /** What one of the first six brings, under its name in that row. */
  sixNote: string
  /** The other peoples' entries on the clash-year page: ages they mark, and no clash. */
  ages: string
  /** Under a people whose art is chosen: why it is ticked. */
  comesWith: (name: string) => string
  /** After a tap on it: why it stays, and how to take it off. */
  locked: (name: string) => string
  /** The same with everything chosen. */
  lockedAll: string
  /** The bar over the list: how many are ticked by hand, and the button that takes them all off or brings them back. */
  ticked: (n: number) => string
  takeAllOff: string
  takenOff: (n: number) => string
  bringBack: string
  loading: string
  failed: string
  /** On a card: how many more peoples have something to say. */
  moreTags: (n: number) => string
}

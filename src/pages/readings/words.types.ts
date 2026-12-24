import type { FlagFrom } from '../../systems/flags.types.ts'

// The shape of the words in words.ts and words.th.ts, as a type only, so the two files
// need not import each other.

export interface ReadingsPageWords {
  chooseATradition: string
  theArtsAreGrouped: string
  readTheArtsTogether: (name: string | number) => string
  read: (name: string | number) => string
  origin: string
  howItWorks: string
  goodAt: string
  limits: string
  needs: string
  readWith: (name: string | number) => string
  agree: string
  differ: string
  note: string
  atAGlance: string
  readTogetherTitle: string
  allSystemsNote: string
  groupNote: (name: string | number) => string
  acrossTraditions: string
  whereTheyMeet: string
  tradition: (name: string | number) => string
  hide: string
  /** The button that opens one art's full reading. */
  readFull: string
  editDetails: string
  luckyTitle: string
  elementsTitle: string
  elementsNote: string
  lifePeriods: string
  fixTheBirthDetails: string
  /** Above the colours, for one art or several. */
  luckyNote: (arts: number) => string
  /** The arts shown that have no lucky colours or numbers. */
  noLuckyIn: (names: string, one: boolean) => string
  needsBirthDetails: string
  enterBirthDetails: string
  /** The heading of the Adjust panel. */
  adjustTitle: string
  familyLabel: string
  cultureLabel: string
  everything: string
  all: string
  /** The line beside Adjust: what the page shows now. */
  showing: (what: string) => string
  /** The fold in a culture's or family's heading that holds where it comes from. */
  whereFrom: string
  /** The fold at the foot of "Everything" that holds the All systems page. */
  howEachArtWorks: string
  howEachArtWorksNote: string
  moreAboutYou: string
  /** The row of links to each culture, on a page that shows several. */
  jumpTo: string
  /** Life at a glance: five parts of life as bars. */
  glance: {
    title: string
    /** Whose answer the bars are, when several arts are read as one. */
    together: string
    tap: string
    pick: string
    inShort: string
    /** One sentence for the subjects with the same mark; `one` when there is a single subject. */
    short: Record<'easy' | 'mixed' | 'care' | 'split', (subjects: string, one: boolean) => string>
  }
  flags: {
    title: string
    note: string
    good: string
    care: string
    from: Record<FlagFrom, string>
    /** The fold with every flag, art by art. */
    all: string
    share: string
    pictureOver: string
  }
}

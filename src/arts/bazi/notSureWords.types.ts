// The shape of the words in notSureWords.ts and notSureWords.th.ts, as a type only.
export interface NotSureWords {
  list: (xs: string[]) => string
  span: (from: number, to: number) => string
  title: string
  /** The first helping element, the same at every hour or at most of them. */
  sameAll: (element: string) => string
  sameMost: (element: string, count: number) => string
  depends: string
  group: (hours: string, element: string, second: string | null) => string
  holds: (image: string) => string
  changeMonth: (at: string) => string
  changeYear: (at: string, before: string, after: string) => string
  pickTitle: string
  pickHelp: string
  locked: string
  after23: string
  near: Record<'hour' | 'night' | 'term', string>
  compare: string
  why: { near: (minutes: number, after: boolean, bySun: boolean) => string; sun: string; night: string; term: (minutes: number, after: boolean, year: boolean) => string }
  night: [string, string]
  term: [string, string]
  animalYear: (animal: string) => string
  shown: string
  rows: Record<'like' | 'helps' | 'ease' | 'now', string>
  same: string
  nothing: string
  what: string
  /** For the lucky colours, when the hour decides them. */
  colours: { first: (element: string) => string; note: (groups: { hours: string; colours: string }[]) => string }
}

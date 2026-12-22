// The shape of the words in profileWords.ts and profileWords.th.ts, as a type only, so the two files
// need not import each other.

export interface ProfileWords {
  loadedFrom: (n: string | number, x: string | number, name: string | number) => string
  addPerson: string
  downloadAll: string
  loadFromFile: string
  unlock: (label: string | number) => string
  lock: (label: string | number) => string
  /** `vows`: how many vows go with the person. */
  removeFromThisBrowser: (label: string, vows: number) => string
  remove: (label: string | number) => string
  storageNote: string
  /** The form still holds the example it opens with. */
  exampleNote: string
  exampleIsRight: string
  lockedNote: (label: string | number) => string
  yourChineseBirthChart: string
  thisIsYouMarked: string
  thisPersonIsMe: string
  /** The button to today's card on Home; `name` is empty when none was given. */
  today: (name: string) => string
  read: (label: string | number) => string
}

// The shape of the words in words.ts and words.th.ts, as a type only.

export interface WelcomeWords {
  cow: string
  hello: string
  /** What the app is for. */
  about: string
  start: string
  birthDate: string
  /** After a label: this one can't wait. */
  needed: string
  canWait: string
  see: string
  /** The button under the birth date when the question about traditions comes next. */
  next: string
  /** The second step: which traditions to see. */
  which: string
  whichHow: string
  everythingNote: string
  /** The button was pressed with nothing ticked. */
  tickOne: string
  back: string
  /** Someone who used the app on another phone. */
  oldPhone: string
  oldPhoneHow: string
  /** The file opened, but nobody in it has a birth date. */
  noDateInFile: string
}

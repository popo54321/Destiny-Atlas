// The shape of the words in profileWords.ts and profileWords.th.ts, as a type only, so the two files
// need not import each other.

import type { Opened } from './people.ts'

export interface ProfileWords {
  /** What came of opening a people file. `ask`: Android has to be asked again before it shows the reminders that came along. */
  opened: (o: Opened, file: string, ask: boolean) => string
  addPerson: string
  downloadAll: string
  loadFromFile: string
  unlock: (label: string | number) => string
  lock: (label: string | number) => string
  /** `vows`: how many vows go with the person. */
  removeFromThisBrowser: (label: string, vows: number) => string
  remove: (label: string | number) => string
  storageNote: string
  /** No birth date yet, so nothing can be read. */
  needsDate: string
  lockedNote: (label: string | number) => string
  yourChineseBirthChart: string
  thisIsYouMarked: string
  thisPersonIsMe: string
  /** The button to today's card on Home; `name` is empty when none was given. */
  today: (name: string) => string
  read: (label: string | number) => string
}

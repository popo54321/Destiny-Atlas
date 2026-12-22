// The shape of the name finder's words (find.words.ts, find.words.th.ts), as a type only.
import type { Length, NameKind, Usual, Wish } from '../../sections/names/finder.ts'

export interface FindWords {
  /** The part's button. */
  find: string
  intro: string
  choice: string
  /** Ask the district office before registering. */
  register: string
  forBaby: string
  wish: string
  wishes: Record<Wish, string>
  usual: string
  usuals: Record<Usual, string>
  usualNote: string
  age: string
  ages: { baby: string; grown: string }
  olderNote: string
  surname: string
  surnamePlaceholder: string
  more: string
  kind: string
  kinds: Record<NameKind, string>
  letter: string
  anyLetter: string
  length: string
  anyLength: string
  lengths: Record<Length, string>
  count: (n: number) => string
  none: string
  noLetter: string
  surnameLetters: (letters: string) => string
  read: (reading: string) => string
  /** Two words of a name and what each means. */
  word: (word: string, means: string) => string
  firstLetter: (ch: string, place: string) => string
  meaningFits: string
  soft: string
  nameTotal: (n: number, grade: string | null) => string
  bothTotal: (n: number, grade: string | null) => string
  save: string
  saved: string
  saveLabel: (name: string) => string
  savedNote: string
  full: (max: number) => string
  check: string
  checkLabel: (name: string) => string
  showMore: string
  meanings: string
  private: string
  goodDay: string
  /** The button under the name check that opens the finder. */
  fromCheck: string
}

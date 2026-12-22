// The shape of the words in words.ts and words.th.ts, as a type only, so the two files
// need not import each other.
import type { BadDreamCustom, DreamTheme, OtherTradition } from '../../sections/dreams/types.ts'

export interface DreamsWords {
  title: string
  intro: string
  notice: string
  cowAlt: string
  /** The search box: its label and the example in it. */
  search: string
  searchHint: string
  theme: string
  themes: Record<DreamTheme, string>
  /** The three books, explained once in plain words. */
  booksTitle: string
  books: { thai: string; chinese: string; western: string; others: string }
  /** The Thai belief about the time of night. */
  timingTitle: string
  timingNote: string
  /** The headings on a dream's page. */
  inPlainWords: string
  thai: string
  chinese: string
  western: string
  /** Short names of the traditions, for the tags on a card. */
  short: Record<BadDreamCustom['tradition'], string>
  /** The headings of the other countries' readings. */
  countries: Record<OtherTradition, string>
  /** The choices inside a dream. */
  happened: string
  happenedHint: string
  /** The end of a dream's page: the Thai way to undo this dream, the diary, the page for after a bad dream. */
  nextTitle: string
  /** The back button on a screen opened from another one of the page. */
  back: string
  undo: string
  luckyNumbers: string
  numbersNote: string
  from: string
  originalLines: string
  /** When a book has nothing on this dream. */
  /** Named in one line: the books that have nothing on this dream. */
  notInBook: (books: string) => string
  beliefNote: string
  /** Above the dream's name, on the picture to share. */
  cardOver: string
  /** Shown in place of a reading when the dream is about being hurt or wanting to die. */
  care: { title: string; text: string; mind: string; abuse: string; elsewhere: string }
  /** The page "After a bad dream". */
  after: { title: string; firstTitle: string; first: string; steps: string[]; write: string; customsTitle: string; customsNote: string; keepTitle: string; keep: string }
  /** The dream diary. */
  diary: {
    title: string
    of: (name: string) => string
    privateTitle: string
    privateText: string
    backup: string
    write: string
    empty: string
    date: string
    text: string
    textHint: string
    links: string
    addLink: string
    save: string
    cancel: string
    edit: string
    remove: string
    deleteAsk: (date: string) => string
    discard: string
    /** Over text that was left without saving, and beside the diary's button. */
    unfinished: string
    unsaved: string
    /** The browser could not keep the entry. */
    full: string
  }
}

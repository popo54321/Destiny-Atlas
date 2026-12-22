// The English words of the lucky colours view. The Thai is in viewWords.th.ts.
import type { LuckViewWords } from './viewWords.types.ts'
import { TH } from './viewWords.th.ts'

const EN: LuckViewWords = {
  number: 'Number',
  numbers: 'Numbers',
  forWhat: 'For',
  everyone: 'Everyone',
  mine: 'By your birth day',
  skip: 'avoid',
  whyFold: 'Why these colours, and the numbers',
  tableTitle: (weekday) => `Lucky colours for ${weekday}`,
  share: 'Share the day’s colours',
  skipRow: 'Avoid',
}

export const LUCK_VIEW_WORDS = { en: EN, th: TH }

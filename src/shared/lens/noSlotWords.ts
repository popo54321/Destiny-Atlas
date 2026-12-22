// What a page says when none of the chosen arts does what the page is for (NoSlot.tsx).
// The Thai is in noSlotWords.th.ts.
import type { NoSlotWords } from './noSlotWords.types.ts'
import { TH } from './noSlotWords.th.ts'

const EN: NoSlotWords = {
  goodDays: (names, one) => `${names} ${one ? 'doesn’t' : 'don’t'} say which days are good or bad.`,
  match: (names, one) => `${names} ${one ? 'doesn’t' : 'don’t'} compare two people.`,
  calendar: (names, one) => `${names} ${one ? 'has no calendar of its' : 'have no calendars of their'} own.`,
  export: (names) => `${names} can’t be exported yet.`,
  yearAhead: (names, one) => `${names} ${one ? 'doesn’t' : 'don’t'} read the year month by month.`,
  addAnother: 'To use this page, add another art under “What to see” (the 👁️ button at the top).',
  toReading: 'Open your reading',
}

export const NO_SLOT_WORDS = { en: EN, th: TH }

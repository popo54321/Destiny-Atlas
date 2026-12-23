// The English words of the shared "Adjust" row and folds (ROADMAP J20). The Thai is in words.th.ts.
import type { AnswerWords } from './words.types.ts'
import { TH } from './words.th.ts'

const EN: AnswerWords = {
  adjust: 'Adjust',
  done: 'Done',
  hide: 'Hide',
  showingSome: (shown, total) => `Showing ${shown} of ${total}`,
  showingAll: (total) => `Showing all ${total}`,
  clearFilters: 'Clear the filters',
  artsToShow: 'Arts to show',
  show: 'Show:',
  showAllArts: 'Show all',
  clearAllArts: 'Clear all',
}

export const ANSWER_WORDS = { en: EN, th: TH }

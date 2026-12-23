// The English words of the page guard. The Thai is in pageGuardWords.th.ts.
import type { PageGuardWords } from './pageGuardWords.types.ts'
import { TH } from './pageGuardWords.th.ts'

const EN: PageGuardWords = {
  pageError: 'This page hit an error',
  theOtherTabsStill: 'The other tabs still work, and your saved people are safe. Try again first. If the page stays broken, copy the error and send it to whoever looks after the app.',
  tryAgain: 'Try again',
  notLoaded: 'This page didn’t load',
  connectAndTry: 'The internet probably dropped on the way. Connect, then tap Try again. The people you saved are still here.',
  resetThisPageS: 'Reset this page’s view and try again',
  copied: 'Copied',
  copyTheError: 'Copy the error',
}

export const PAGE_GUARD_WORDS = { en: EN, th: TH }

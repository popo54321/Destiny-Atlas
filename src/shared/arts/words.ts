// What the app says when a chosen art's files couldn't be fetched (ArtsReady.tsx). The Thai is in words.th.ts.
import type { ArtsReadyWords } from './words.types.ts'
import { TH } from './words.th.ts'

const EN: ArtsReadyWords = {
  missing: (names) => `This device hasn’t downloaded ${names} yet. Connect to the internet, then try again.`,
  tryAgain: 'Try again',
}

export const ARTS_READY_WORDS = { en: EN, th: TH }

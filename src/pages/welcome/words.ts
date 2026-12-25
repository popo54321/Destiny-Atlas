// The English words of the welcome screen. The Thai is in words.th.ts.
import type { WelcomeWords } from './words.types.ts'
import { TH } from './words.th.ts'

const EN: WelcomeWords = {
  cow: 'The Holy Moo cow, with a gold halo, waving hello',
  hello: 'Hello, and welcome to Holy Moo!',
  about: 'See how your day looks, your lucky colours and the good days for your plans, read the Thai, Chinese, Indian and Western way, with more from around the world.',
  start: 'Put in your birth date and you’re in.',
  birthDate: 'Your birth date',
  needed: '(needed)',
  canWait: 'The rest can wait. You can add it later under Birth details.',
  see: 'See my luck',
  next: 'Next',
  which: 'Which traditions do you want to see?',
  whichHow: 'Tick as many as you like. Every page then shows only those. You can change this any time with the 👁️ button at the top, and pick single arts there too.',
  everythingNote: 'Not sure? Start with this',
  tickOne: 'Tick at least one, or “Everything”.',
  back: 'Back to the birth date',
  oldPhone: 'Used Holy Moo on another phone?',
  oldPhoneHow: 'If you saved your people to a file there, open it here. Your people and your choices come back.',
  noDateInFile: 'Nobody in the file has a birth date, so put one in above.',
}

export const WELCOME_WORDS = { en: EN, th: TH }

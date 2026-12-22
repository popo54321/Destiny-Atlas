// The English words of the numerology reading views. The Thai is in viewWords.th.ts.
import type { NumerologyViewWords } from './viewWords.types.ts'
import { TH } from './viewWords.th.ts'

const EN: NumerologyViewWords = {
  numerology: 'Numerology',
  numerologyNeedsTheFull: 'Numerology needs the full name on your birth certificate: every given name and the family name, spelled as it was then. Names are kept in this browser for each person.',
  fullNameAtBirth: 'Full name at birth',
  nameExample: 'e.g. Somchai David Jaidee',
  nameYouUseNow: 'Name you use now',
  optional: '(optional)',
  nicknameOrMarriedName: 'nickname or married name',
  thaiName: 'Thai name ชื่อภาษาไทย',
  byTheUsualRule: 'by the usual rule',
  alwaysAVowel: 'always a vowel',
  alwaysAConsonant: 'always a consonant',
  thisIsTheName: 'This is the name saved for this person. If it is a nickname, replace it with the full name at birth.',
  theNameNumbersNeed: 'The name numbers need at least one vowel and one consonant. Keep typing the full name at birth.',
  thePythagoreanNumbersNeed: 'The Pythagorean numbers need Latin letters. Enter the romanised spelling here and the Thai script in the Thai name box.',
  thaiNameNumbers: 'Thai name numbers',
  thaiPopularPracticeSeparate: 'Thai popular practice, separate from Western numerology: every Thai letter, vowel and tone mark has a value from 1 to 9.',
  wholeName: 'Whole name',
  lettersAChildShould: (x) => `Letters a ${x} child should not have in their name (กาลกิณี)`,
  foundInTheName: 'Found in the name',
  noneInTheName: 'None in the name.',
  enterAThaiName: 'Enter a Thai name above to see what its letters add up to.',
  theLetterTable: 'The letter table',
  fromSinsaeComS: 'From sinsae.com, s-momclub.com and programcalculator.com, which agree on every sign they list. ไม้ตรี is missing from some tables; 7 is the value common tables give it.',
  checkANumber: 'Check a number',
  thisIsThaiPopular: 'This is Thai popular practice, for fun and reflection.',
  moreOnNamesPage: 'Compare several numbers or check a Thai name on Lucky names and numbers.',
  yourNameInNumbers: 'Your name in numbers',
  vowels: 'vowels',
  consonants: 'consonants',
  shadedLettersAreCounted: 'Shaded letters are counted as vowels. Y follows the usual rule: a vowel when it carries the vowel sound (Lynn, Mary), a consonant after a vowel (Murray) or before one at the start (Yolanda).',
  noLessons: 'none',
  totalLower: 'total',
  chaldeanValues: 'Chaldean values',
  profileReading: 'Profile reading',
  age: 'Age',
}

export const NUMEROLOGY_VIEW_WORDS = { en: EN, th: TH }

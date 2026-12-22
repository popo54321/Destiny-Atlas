// The English words of the Lucky numbers page. The Thai is in words.th.ts.
import type { NamesWords } from './words.types.ts'
import { TH } from './words.th.ts'

const EN: NamesWords = {
  title: 'Lucky numbers',
  intro: 'In Thai belief every digit has a planet, and some are lucky for you and some are not, depending on the weekday you were born. Check a phone number, a car plate, a house number or a bank account here.',
  notice: 'For fun and for belief. A number has never been shown to change anyone’s luck.',
  cowAlt: 'The cow, holding up a plate with the number 999',
  birthDay: 'Born on',
  bornOn: (day) => `Born on ${day}`,
  fromPerson: (name, day) => `${name}: ${day} (from the birth details)`,
  dayNote: 'Thai astrology usually starts a day at 06:00, so a birth before 06:00 counts as the day before. Wednesday is split in two: from 18:00 it is Wednesday night.',
  pickDay: 'Choose your birth day to check your bad-luck digit too',

  compareTitle: { phone: 'Compare several phone numbers', plate: 'Compare several plates', house: 'Compare several house numbers' },
  compareIntro: (n) => `Put up to ${n} on the list, one per line. The best for this birth day comes first.`,
  compareAdd: (text) => `Add ${text} to the list`,
  compareLabel: 'Your list',
  comparePlaceholder: { phone: '081-465-6545\n065-165-4565', plate: '1กข 4567\n9กด 9999', house: '122/19\n88/4' },
  compareResult: 'Best first',
  compareTap: 'Tap one to see its full check.',
  compareUnread: (text) => `Could not read: ${text}`,
  compareKept: 'The list stays on this device until you clear it.',
  rowPairs: (n) => `${n} of 6 digit pairs good`,
  rowTotal: (n, grade) => (grade ? `total ${n} (${grade})` : `total ${n}`),
  rowDigitLast: (d) => `bad-luck digit ${d} in the last four`,
  rowDigitMiddle: (d) => `bad-luck digit ${d} in the middle`,
  rowDigitPrefix: (d) => `${d} only in the first digits, which don’t count`,
  rowDigit: (d) => `bad-luck digit ${d}`,
  rowLetters: (letters) => `bad-luck letters: ${letters}`,
  rowCarPair: (pair) => `pair ${pair}, not for a car`,
  rowHouse: (n) => `digits add down to ${n}`,
  goodDay: { phone: 'Find a good day to start a new number', plate: 'Find a good day for a new plate' },
  thaiResult: 'The checks on this page are done the Thai way, whatever you chose under “What to see”. What numbers mean elsewhere is at the end.',
  elsewhereTitle: 'What numbers mean elsewhere',
  yourNumber: (typed) => `About your number, ${typed}`,
  elsewhereSame: 'This doesn’t change the Thai result above.',
  weekTitle: 'Colours of the week elsewhere',
  weekIntro: 'How two other peoples colour the days. These aren’t your lucky colours; those come from your birth details.',
  weekdays: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
}

export const NAMES_WORDS = { en: EN, th: TH }

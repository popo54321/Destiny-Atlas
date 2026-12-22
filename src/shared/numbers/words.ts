// The English words of the number checker (phone, plate, house, bank account). The Thai is in words.th.ts.
import { MEANINGS } from '../../sections/names/check.ts'
import type { NumberWords } from './words.types.ts'
import { TH } from './words.th.ts'

/** "an 8", "a 6". */
const a = (d: number) => `${d === 8 ? 'an' : 'a'} ${d}`

const EN: NumberWords = {
  day: { 1: 'Sunday', 2: 'Monday', 3: 'Tuesday', 4: 'Wednesday, daytime', 8: 'Wednesday night', 5: 'Thursday', 6: 'Friday', 7: 'Saturday' },
  kind: 'Kind of number',
  kinds: { phone: 'Phone number', plate: 'Car plate', house: 'House number', bank: 'Bank account' },
  ...MEANINGS.en,
  beyondList: 'The list of meanings stops at 100.',

  label: {
    phone: 'Phone number',
    plate: 'Plate letters and digits (leave out the province)',
    house: 'House or flat number, as on the door',
    bank: 'Bank account number',
  },
  placeholder: { phone: '081-234-5678', plate: '1กข 4567', house: '122/19', bank: '123-4-56789-0' },
  empty: {
    phone: 'Type a phone number to check it. With +66 is fine too.',
    plate: 'Type the letters and digits on the plate.',
    house: 'Type the number on the door. Digits on both sides of the slash count.',
    bank: 'Type the account number to check it.',
  },

  overall: { good: 'This is a good number.', mixed: 'Some of it is good and some is weak.', bad: 'More of it is weak than good.' },
  change: 'What to change',
  changeNothing: 'Nothing. Keep it.',
  changeKeep: 'Nothing has to change.',

  readAs: (n) => `Read as ${n}: the country code 66 stands for the 0.`,
  notTen: 'A Thai mobile number has 10 digits. The check still runs, but it takes the last seven digits as yours.',
  howCommon: 'Most numbers come out mixed. In a test on random mobile numbers with the birth day counted, about 1 in 7 was good, so there is nothing wrong with yours if it is mixed.',
  pairsTitle: 'Pairs of digits',
  pairsCount: (good, mixed, bad) => `Of the six pairs in the last seven digits, ${good} good, ${mixed} mixed and ${bad} that need care.`,
  lastFour: 'last four digits',
  pairsMethod: 'Method: digit pairs (คู่เลข). They count twice as much as the total. The first three digits belong to the network, so they are left out. 24 and 42 mean the same. Meanings after simdeedonjai.com, checked against muutelu.com.',
  sumTitle: 'All the digits added up',
  sumIs: (n) => `The digits add up to ${n}.`,
  sumMethod: 'Method: the total (ผลรวม). Meanings from Sanook Horoscope’s list of 1 to 100.',
  weakPair: (pair, text) => `The weak spot is the pair ${pair} (${text}).`,
  weakTotal: (n) => `The weak spot is the total, ${n}.`,
  weakDigitLast: (d, day) => `The weak spot is the ${d} in the last four digits: it is the bad-luck digit for someone born on ${day}.`,
  weakDigitMiddle: (d, day) => `The weak spot is the ${d} in the middle, the bad-luck digit for someone born on ${day}. It counts for less there than at the end.`,
  weakRoot: (d, day) => `The only weak spot is the total, which comes down to ${d}, the bad-luck digit for someone born on ${day}.`,
  askEndings: 'If you are choosing a new number anyway, ask for one that ends in:',

  digitTitle: 'Your bad-luck digit',
  digitLettersTitle: 'Your bad-luck digit and letters',
  digitLast: (d, day) => `There is ${a(d)} in the last four digits, where it matters most. ${d} is the bad-luck digit for someone born on ${day}.`,
  digitMiddle: (d, day) => `There is ${a(d)} in the middle of the number. ${d} is the bad-luck digit for someone born on ${day}, but it matters less there than in the last four.`,
  digitPrefix: (d, day) => `The only ${d} is in the first digits, which belong to the network. ${d} is the bad-luck digit for someone born on ${day}, but we do not count it there. A stricter teacher may want no ${d} at all.`,
  digitInNumber: (d, day) => `There is ${a(d)} in it, the bad-luck digit for someone born on ${day}.`,
  digitRoot: (d, day) => `The total, added down to one digit, comes to ${d}, the bad-luck digit for someone born on ${day}.`,
  digitClear: (d, day) => `There is no ${d}, the bad-luck digit for someone born on ${day}.`,
  goodDigits: (ds, day) => `Digits that help someone born on ${day}: ${ds} (power, luck and support).`,
  digitMethod: 'Method: each planet has a digit from 1 to 8, so each birth day has one digit to avoid (เลขกาลกิณี in ทักษา, the Thai weekday system).',
  digitHouse: 'Neither house list uses the birth day, so this does not change the grade.',
  pickDay: 'Choose a birth day to check the bad-luck digit too.',

  plateDigits: 'The digits after the letters',
  plateDigitsIs: (n) => `They add up to ${n}. Most people count a plate this way.`,
  plateLead: (d) => `The ${d} in front of the letters is left out here.`,
  plateAll: 'Letters and every digit',
  plateAllIs: (sum, n) => `Each letter has a number too: ${sum} = ${n}.`,
  plateMethod: 'Method: the plate total (ผลรวมทะเบียน), counted the two ways the Thai site Wongnai describes. The province is not counted. Meanings from Sanook Horoscope’s list of 1 to 100.',
  platePairs: 'Pairs to keep off a car',
  plateTemper: (pairs) => `${pairs}: said to bring bumps, scrapes and a hot temper at the wheel.`,
  plateRepairs: (pairs) => `${pairs}: said to bring small troubles and repairs.`,
  platePairsClear: 'None of them on this plate.',
  platePairsMethod: 'The list for cars on the Thai site Wongnai: 13, 31, 37, 73, 35 and 53, then 00, 03, 30, 07 and 70. A pair can be good on a phone and poor on a car, like 35: the force that helps at work is unwelcome on the road.',
  plateAvoidTotal: (n) => `The Thai site Wongnai says to keep a total of ${n} off a car.`,
  plateLettersBad: (letters, day) => `The plate has ${letters}, among the bad-luck letters for someone born on ${day}.`,
  plateLettersClear: (day) => `No bad-luck letters for someone born on ${day}.`,
  plateWeakDigit: (d, day) => `The weak spot is the ${d}, the bad-luck digit for someone born on ${day}.`,
  plateWeakLetters: (letters, day) => `The weak spot is ${letters}, a bad-luck letter for someone born on ${day}.`,
  plateWeakPair: (pair) => `The weak spot is the pair ${pair}.`,
  plateWeakTotal: (n) => `The weak spot is the total, ${n}.`,
  plateAsk: (totals) => `If you are choosing a new plate anyway, look for digits that add up to ${totals}.`,

  plateWithout: (what) => `If you are choosing a new plate anyway, look for one without ${what}.`,

  oneTitle: 'Added down to one digit',
  oneIs: (sum, total, digit) => (total === digit ? `${sum} = ${total}.` : `${sum} = ${total}, which comes down to ${digit}.`),
  houseMethod: 'Method: add every digit, leave out the slash, and keep adding until one digit is left. Meanings after two Thai sites, Wongnai and Sanook. A different school may read the number differently.',
  houseFix: 'You do not have to move. A simple custom from the Thai site Wongnai is to hide a one-baht coin behind the number plate, or to hang a protective sign (ป้ายกันชง) at the front of the house.',
  bankMethod: 'Method: add every digit and keep adding until one digit is left. Meanings after ดวง Live on LINE Today. The lists for bank accounts differ a lot, so take this one lightly.',
  bankFix: 'You do not have to close it. The Thai site MuCraft’s advice is to keep a weak account for emergencies or for paying off debts, and to save in another one.',
  bankPrivate: 'The number stays on this screen. The app does not save it or send it anywhere.',
}

export const NUMBER_WORDS = { en: EN, th: TH }

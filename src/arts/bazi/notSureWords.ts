// The words of "Not sure of your birth time?" (NotSure.tsx, J82), in English. The Thai is in notSureWords.th.ts.
import type { NotSureWords } from './notSureWords.types.ts'
import { pad2 } from '../../core/time/index.ts'
import { NOT_SURE_TH } from './notSureWords.th.ts'


const list = (xs: string[]) => (xs.length < 2 ? xs.join('') : `${xs.slice(0, -1).join(', ')} and ${xs[xs.length - 1]}`)
const minutesOf = (n: number) => `${n} ${n === 1 ? 'minute' : 'minutes'}`

export const NOT_SURE_EN: NotSureWords = {
  list,
  span: (from, to) => `${pad2(from)}:00 to ${pad2(to)}:00`,
  title: 'Not sure of your birth time?',
  sameAll: (e) => `You don’t need it for this: ${e} helps you most at every hour of your birth date, so your lucky colours are safe.`,
  sameMost: (e, n) => `${e} helps you most at ${n} of the 12 hours of your birth date, so it’s very likely yours.`,
  depends: 'Which element helps you most depends on your birth hour, and so do your lucky colours.',
  group: (h, e, s) => `Born ${h}: ${e}${s ? `, then ${s}` : ''}.`,
  holds: (image) => `Two things stay the same at any hour: at heart you are like ${image}, and your ten-year periods come in the same order, though they may start a few months earlier or later.`,
  changeMonth: (at) => `A new month of the Chinese calendar began at ${at} on your birth date, so the month in your chart depends on the hour too. Without a time the app counts noon.`,
  changeYear: (at, a, b) => `The Chinese year used for birth charts changed at ${at} on your birth date. Born before that, your animal is the ${a}; after it, the ${b}. Without a time the app counts noon.`,
  pickTitle: 'Try an hour',
  pickHelp: 'If your family remembers roughly when it was, choose that hour. The app keeps it as a guess in every reading, and you can take it back at any time.',
  locked: 'This person is locked. Unlock them in Birth details to try an hour.',
  after23: 'Born after 23:00? Chinese astrology counts that as the next day. Put a time such as 23:30 in Birth details.',
  near: { hour: 'Your birth is close to a change of hour', night: 'You were born just before midnight', term: 'You were born close to a change of month' },
  compare: 'Compare the two charts',
  why: {
    near: (n, after, sun) => `The hour in your chart changes every two hours. ${sun ? 'By the sun at your birth place' : 'By the clock'}, you were born ${n === 0 ? 'right at a change' : `${minutesOf(n)} ${after ? 'after' : 'before'} a change`}, so a clock a few minutes out would give you the other chart.`,
    sun: 'The hour in your chart changes every two hours. Your birth is in one slot by the sun at your birth place and in another by the clock. The app follows the sun, but some teachers follow the clock.',
    night: 'For a birth from 23:00 to midnight, some teachers count the day that was ending and others the day that was starting. The app counts the day that was starting.',
    term: (n, after, year) => `A new ${year ? 'year' : 'month'} for Chinese birth charts began at a set moment that day. You were born ${n === 0 ? 'at that very moment' : `${minutesOf(n)} ${after ? 'after' : 'before'} it`}, so a clock that was out would give you the other chart.`,
  },
  night: ['The day that was ending', 'The day that was starting'],
  term: ['The month that was ending', 'The month that was starting'],
  animalYear: (a) => `Year of the ${a}`,
  shown: 'shown in the app',
  rows: { like: 'At heart you are like', helps: 'What helps you most', ease: 'What to go easy on', now: 'The ten years you are in' },
  same: 'The same in both charts.',
  nothing: 'nothing in particular',
  what: 'If you find a more exact time, change it in Birth details and the whole app follows.',
  colours: {
    first: (e) => `By your birth date alone, ${e} helps you most, but your birth hour could change that`,
    note: (gs) => `Your birth hour decides these colours, and the app doesn’t have it yet. ${gs.map((g) => `Born ${g.hours}: ${g.colours}.`).join(' ')} `,
  },
}

export const NOT_SURE_WORDS = { en: NOT_SURE_EN, th: NOT_SURE_TH }

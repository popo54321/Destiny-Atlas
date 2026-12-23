// The English words of the note about details nobody has given yet. The Thai is in dateOnlyWords.th.ts.
import type { DateOnlyWords } from './dateOnlyWords.types.ts'
import { TH } from './dateOnlyWords.th.ts'

const WHAT = { both: 'place and sex', place: 'place', sex: 'sex' }
const EN: DateOnlyWords = {
  restsOn: (date) => `This rests on the birth date alone (${date}). The birth time counts as unknown.`,
  short: (date) => `From your birth date alone: ${date}`,
  assumed: { both: 'You haven’t told us the birth place or sex, so for now the app uses Bangkok and male.', place: 'You haven’t told us the birth place, so for now the app uses Bangkok.', sex: 'You haven’t told us the sex, so for now the app uses male.' },
  mayChange: 'Some answers may change once you add the rest.',
  thaiDay: 'The Thai day starts at 06:00, so a birth before that belongs to the day before.',
  thaiWednesday: 'A birth after 18:00 on a Wednesday counts as Wednesday night, which has colours of its own.',
  add: (what, noTime) => `Add ${noTime ? (what === 'both' ? 'time, ' : 'time and ') : ''}${WHAT[what]}`,
  usesTime: 'The time gives the rising sign and the best hours that suit you.',
  usesPlace: 'The place sets the clock right.',
  usesSex: 'The sex counts in a few arts, such as Chinese ten-year periods.',
  right: (what, noTime) => `${{ both: 'Bangkok and male are right', place: 'Bangkok is right', sex: 'Male is right' }[what]}${noTime ? ', and I don’t know the time' : ''}`,
  guessShort: (time) => `With a guessed birth time: ${time}`,
  guess: (time) => `Your birth time is a guess (around ${time}). Anything that depends on the hour is only as sure as that guess.`,
  guessBack: 'Take the guess back',
  guessRight: 'The time is right',
}

export const DATE_ONLY_WORDS = { en: EN, th: TH }

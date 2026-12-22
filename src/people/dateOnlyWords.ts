// The English words of the note for someone who gave only their birth date. The Thai is in dateOnlyWords.th.ts.
import type { DateOnlyWords } from './dateOnlyWords.types.ts'
import { TH } from './dateOnlyWords.th.ts'

const EN: DateOnlyWords = {
  restsOn: (date) => `This rests on the birth date alone (${date}). The birth time counts as unknown, and for now the app uses Bangkok and male. Some answers may change once you add the rest.`,
  short: (date) => `From your birth date alone: ${date}`,
  thaiDay: 'The Thai day starts at 06:00, so a birth before that belongs to the day before.',
  thaiWednesday: 'A birth after 18:00 on a Wednesday counts as Wednesday night, which has colours of its own.',
  add: 'Add time, place and sex',
  uses: 'The time gives the rising sign and the best hours that suit you. The place sets the clock right. The sex counts in a few arts, such as Chinese ten-year periods.',
  right: 'Bangkok and male are right, and I don’t know the time',
  guessShort: (time) => `With a guessed birth time: ${time}`,
  guess: (time) => `Your birth time is a guess (around ${time}). Anything that depends on the hour is only as sure as that guess.`,
  guessAssumed: 'The app still uses Bangkok and male.',
  guessBack: 'Take the guess back',
  guessRight: 'The time is right',
}

export const DATE_ONLY_WORDS = { en: EN, th: TH }

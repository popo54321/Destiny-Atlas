// The shape of the words in dateOnlyWords.ts and dateOnlyWords.th.ts, as a type only.
export interface DateOnlyWords {
  /** What the reading rests on, with the birth date. */
  restsOn: (date: string) => string
  /** The same in a few words, over an answer. */
  short: (date: string) => string
  /** The Thai day starts at 06:00; on a Wednesday the evening counts apart too. */
  thaiDay: string
  thaiWednesday: string
  add: string
  /** What each missing detail is for. */
  uses: string
  right: string
  /** A birth time that is only a guess, in a few words and in full (J82). */
  guessShort: (time: string) => string
  guess: (time: string) => string
  guessAssumed: string
  guessBack: string
  guessRight: string
}

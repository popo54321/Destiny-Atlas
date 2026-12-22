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
}

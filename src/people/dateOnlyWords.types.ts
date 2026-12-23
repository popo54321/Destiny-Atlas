// The shape of the words in dateOnlyWords.ts and dateOnlyWords.th.ts, as a type only.

/** What nobody has given yet, so the app uses its own: Bangkok, a man, or both. */
export type Assumed = 'both' | 'place' | 'sex'

export interface DateOnlyWords {
  /** With no birth time: what the reading rests on, with the birth date. */
  restsOn: (date: string) => string
  /** The same in a few words, over an answer. */
  short: (date: string) => string
  /** What the app uses for now. */
  assumed: Record<Assumed, string>
  mayChange: string
  /** The Thai day starts at 06:00; on a Wednesday the evening counts apart too. */
  thaiDay: string
  thaiWednesday: string
  add: (what: Assumed, noTime: boolean) => string
  /** What each missing detail is for. */
  usesTime: string
  usesPlace: string
  usesSex: string
  right: (what: Assumed, noTime: boolean) => string
  /** A birth time that is only a guess, in a few words and in full (J82). */
  guessShort: (time: string) => string
  guess: (time: string) => string
  guessBack: string
  guessRight: string
}

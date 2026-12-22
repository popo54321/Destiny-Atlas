// The shape of the words in yearLordWords.ts and yearLordWords.th.ts, as types only.
import type { Sign } from '../../astro/ephemeris.ts'
import type { Lord } from './yearLord.ts'

/** An area of life (a whole-sign house): a short name, and the theme of a year in one sentence. */
export interface AreaText {
  name: string
  theme: string
}
/** `well` is always said; `care` only after it, never alone. */
export interface LordText {
  well: string
  care: string
}
export type YearSubject = 'love' | 'work' | 'money' | 'health' | 'family'

export interface YearLordWords {
  /** The planet inside a sentence ("the Sun", "Saturn"). */
  planet: Record<Lord, string>
  sign: Record<Sign, string>
  /** Between a sentence and the one after it in a list. */
  stop: string
  /** The twelve areas, house 1 first. `childArea` and the other child versions replace a line for anyone under 18. */
  area: AreaText[]
  childArea: Partial<Record<number, AreaText>>
  lord: Record<Lord, LordText>
  childLord: Partial<Record<Lord, LordText>>
  /** A planet born in the year's sign: what it adds. */
  here: Record<Lord, string>
  childHere: Partial<Record<Lord, string>>
  /** Good things often come through … / your own choices count most in …, by house. */
  fortune: string[]
  childFortune: Partial<Record<number, string>>
  spirit: string[]
  childSpirit: Partial<Record<number, string>>

  /** The reading's part on the year. The plain lines name no planet; the full ones do. */
  year: {
    title: string
    native: string
    plainTitle: string
    when: (from: string, to: string) => string
    second: (name: string) => string
    secondSame: string
    sameAge: string
    full: (o: { house: number; sign: Sign; lord: Lord; lordHouse: number; lordSign: Sign; dignity: 'strong' | 'effort' | null; retro: boolean }) => string
    counted: string
    /** Shown under the full version in one language only: Thai astrology has a count much like this one. */
    localCount: string | null
  }
  /** The reading's part on day and night births and the two lots. */
  helpers: {
    title: string
    native: string
    plainTitle: string
    born: (day: boolean) => string
    helps: Record<'Jupiter' | 'Venus', string>
    helperArea: (name: string) => string
    patienceArea: (name: string) => string
    fortune: (x: string) => string
    spirit: (x: string) => string
    together: (name: string) => string
    edge: (at: 'sunrise' | 'sunset') => string
    fullTeams: (day: boolean) => string
    fullHelper: (o: { planet: Lord; house: number; sign: Sign }) => string
    fullPatience: (o: { planet: Lord; house: number; sign: Sign }) => string
    fullFortune: (deg: string, house: number) => string
    fullSpirit: (deg: string, house: number) => string
    /** What a day birth would change, for someone born close to sunrise or sunset. */
    fullEdge: (at: 'sunrise' | 'sunset', withPatience: boolean) => string
    oldLine: string
    /** One language only: day and night here are not พุธกลางวัน and พุธกลางคืน. */
    localDay: string | null
  }
  /** The rising sign changes within five minutes of the birth time. */
  risingEdge: string
  wheel: string

  /** The card on Year ahead. */
  card: {
    heading: string
    intro: string
    planet: (p: Lord) => string
    term: (sign: Sign) => string
    also: string
    alsoSame: string
    here: (p: Lord) => string
    sameAge: string
    notCounted: string
  }
  /** One sentence for a month whose slow planets touch the planet of the year. */
  month: string
  birthday: (name: string) => string
  /** The fact in the main results card. */
  fact: { label: string; value: (name: string, to: string) => string }

  /** Readings by subject. */
  subject: {
    year: Record<YearSubject, Partial<Record<number, string>>>
    lord: Record<YearSubject, Partial<Record<Lord, string>>>
    helper: Record<YearSubject, string>
    patience: Record<Exclude<YearSubject, 'health'>, Record<'Mars' | 'Saturn', string>>
    childMoney: string
    energy: (x: string) => string
  }
}

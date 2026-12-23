// How the arts are combined (Po approved, 16 December 2026): the shapes and the fixed numbers.
// Pure data, no React and no imports, so any file may use it (HANDOVER "How the arts are combined").

/** What a day or a month is read for. */
export type DayTopic = 'work' | 'money' | 'love' | 'health' | 'travel' | 'study' | 'home'
export const DAY_TOPICS: readonly DayTopic[] = ['work', 'money', 'love', 'health', 'travel', 'study', 'home']

/** What two people are compared on. 'overall' is each art's whole verdict. */
export type MatchTopic = 'talking' | 'money' | 'family' | 'passion'
export const MATCH_TOPICS: readonly MatchTopic[] = ['talking', 'money', 'family', 'passion']

/**
 * The traditions the arts come from: five for the first nine, and one for each culture that came later. Arts are averaged inside their tradition first,
 * so a tradition with four arts does not outvote one with a single art.
 */
export type TraditionId = 'chinese' | 'japanese' | 'korean' | 'thaiIndian' | 'western' | 'burmese' | 'tibetan' | 'javabali'
export const TRADITIONS: readonly TraditionId[] = ['chinese', 'japanese', 'korean', 'thaiIndian', 'western', 'burmese', 'tibetan', 'javabali']
export const isTradition = (v: unknown): v is TraditionId => TRADITIONS.includes(v as TraditionId)

/** The five results, best first, then "no view" (null) where no tradition says anything. */
export type Verdict = 'veryGood' | 'good' | 'split' | 'mixed' | 'avoid'
/** The order used for ranking: Split ranks below Good and above Mixed. */
export const VERDICT_RANK: Record<Verdict, number> = { veryGood: 4, good: 3, split: 2, mixed: 1, avoid: 0 }

/**
 * The thresholds, on the scale every art reports in: −2 strongly bad, −1 bad, 0 neither,
 * +1 good, +2 strongly good. `score` is the weighted average of the traditions that have a view
 * (a tradition whose arts all say "neither" is left out, so it does not drag the score to 0).
 * Calibrated on 2027 for two test people (HANDOVER "How the arts are combined"):
 * - Very good: score ≥ 0.5. Good: score ≥ 0.1. Avoid: score ≤ −0.35. Mixed: in between.
 * - Split (checked first): at least one tradition at +1 or more and one at −1 or less, while the
 *   score stays between −0.35 and +0.1 (both ends left out). Strong views on both sides that cancel out.
 * - A tradition "agrees" with a Good result at +0.1 or more, with Avoid at −0.35 or less, and with
 *   Mixed in between.
 */
export const CUT = { veryGood: 0.5, good: 0.1, avoid: -0.35, strong: 1 } as const
/** Where one art's own score becomes a yes (or a no, below zero), and a strong one: its grades are whole numbers. */
export const SOLO_CUT = { yes: 0.5, strong: 1.5 } as const

/** How many traditions must give a firm don't before it caps the result (the user's own tradition caps alone). */
export const FIRM_TRADITIONS = 2

/** Weights. Arts that give one mood for the whole day, or that need an unknown birth hour, count half. */
export const WEIGHT = { half: 0.5, purpose: 2, own: 2 } as const

/** One art's view of one topic. `score` is −2 to +2, or null for no view. */
export interface ArtScore {
  art: string
  tradition: TraditionId
  /** 1, or 0.5 for a one-mood art or a missing birth hour. */
  weight: number
  score: number | null
  /** Firm don'ts this art gives for the topic: a rule it treats as a ban, in its own words. */
  firm?: string[]
  /** The art's main reason, in its plain words, for the detail view. */
  why?: string
  /** Why the art counts half, if it does. */
  half?: 'mood' | 'hour'
  /** How much its tradition counts, 1 when left out (ArtTopics.voice). */
  voice?: number
  /** The art's own word for its view, in place of the usual one, for when it is the only art shown (ArtDay.word). */
  word?: { en: string; th?: string }
}

/** One tradition's view: the weighted average of its arts. */
export interface TraditionView {
  tradition: TraditionId
  score: number
  /** Every art with a view says "neither" (0): shown, but left out of the combined score. */
  neutral?: boolean
  /** The tradition's weight in the topic: 1, ×2 for the purpose, ×2 for the user's own. */
  weight: number
  arts: ArtScore[]
}

/** The combined result for one topic (or for the purpose, or for one hour). */
export interface RowResult {
  /** null: no tradition has a view. */
  verdict: Verdict | null
  /** Before the firm-don't cap and the user's tradition settling a split. */
  raw: Verdict | null
  score: number
  /** Traditions with a view, in TRADITIONS order. */
  traditions: TraditionView[]
  /** Traditions on the result's side ("N of M traditions agree"). */
  agree: number
  total: number
  /** Every firm don't, by art. Each always shows. */
  firm: { art: string; text: string; tradition?: TraditionId }[]
  /**
   * The firm don'ts keep the result at Mixed or below: they come from two or more traditions, or
   * from the user's own. One art's ban alone is common (Thai bans about half of all days), so on
   * its own it counts as a strong no in its tradition and shows, without the cap.
   */
  capped?: boolean
  /** For a split: the traditions for (+0.1 or more) and against (−0.35 or less), strongest first. */
  sides?: { yes: TraditionView[]; no: TraditionView[] }
  /** The user's own tradition settled the split. */
  settledBy?: TraditionId
  /** Only one art is shown, so this is its own answer: no counts and no "most agree". */
  solo?: true
}

/** What one combine is asked to do. */
export interface CombineOptions {
  /** Traditions known for this purpose (×2). */
  boost?: readonly TraditionId[]
  /** The user's own tradition (×2, and it settles a split). */
  own?: TraditionId | null
  /** Let the own tradition settle a split (not on Compatibility). Default true. */
  settle?: boolean
  /**
   * Only one art is shown. Its own grade stands: the thresholds above are for averages of several
   * traditions, and would turn one art's plain "Good" into "Very good" (ROADMAP J22).
   */
  solo?: boolean
}

// Shared types and helpers for the Compatibility page: two people compared in each art.
import type { GdPerson } from '../calendar/gooddays/person.ts'
import type { NameEntry } from '../arts/numerology/names.ts'
import { EN } from './words.ts'
import type { MatchWords } from './words.types.ts'
import type { MatchTone, ReadingTone } from '../core/tone/index.ts'
import type { ArtId } from '../arts/ids.ts'
import type { Bond, Purpose, Topic } from './kinds.ts'
import type { MatchTopic } from '../core/agree/types.ts'

export type { Bond, Purpose, Topic } from './kinds.ts'

export const PURPOSES: Purpose[] = ['love', 'business', 'coworker', 'friend', 'parent', 'siblings']
export const bondOf = (p: Purpose): Bond => (p === 'love' ? 'love' : p === 'business' || p === 'coworker' ? 'work' : 'kin')
/** A weight for a couple, for people who work together, and halfway between for family and friends. */
export const byPurpose = (purpose: Purpose, love: number, business: number) => {
  const b = bondOf(purpose)
  return b === 'love' ? love : b === 'work' ? business : (love + business) / 2
}
export const isPurpose = (x: unknown): x is Purpose => PURPOSES.includes(x as Purpose)
export type { MatchTone } from '../core/tone/index.ts'

export interface MatchPerson extends GdPerson {
  /** The names saved on the Numerology page, when there are any. */
  names?: NameEntry
}

export interface MatchPoint {
  /** 'note' explains without moving the score. */
  tone: 'good' | 'hard' | 'note'
  text: string
  /** Points added to (or taken from) the art's score of 50. */
  weight: number
  /** For a hard point: what it is about. */
  topic?: Topic
  /** The same point in everyday words, for the screen (plainView.ts). The text stays as it was, for "Copy for Claude". */
  plain?: string
  /** The art's own words for the point, shown after the plain words in small grey type. */
  term?: string
  /** What the point is about when the arts are combined by topic (talking, money, family, passion). */
  about?: MatchTopic[]
}

export interface ArtMatch {
  art: ArtId
  name: string
  native: string
  /** 0 to 100; 50 is neither helped nor hindered. */
  score: number
  tone: MatchTone
  /** One line: the art's verdict. */
  headline: string
  points: MatchPoint[]
  /** What the art compared, in a few words. */
  method: string
  /**
   * The match topic by topic, −2 to +2, from the points tagged with each topic (their weights
   * added up, every 6 points one step); missing: no view. A one-mood art (`mood`) gives its
   * whole verdict to every topic and counts half.
   */
  topics?: Partial<Record<MatchTopic, number>>
  mood?: boolean
  /** Zi Wei, when both birth times are known: the ten years each is in, and how another school reads the two (ROADMAP J85). Words only, like `years`. */
  lives?: { title: string; people: { name: string; text: string }[]; together: string; note: string; school: { title: string; lines: { text: string; term?: string }[]; note: string } }
  /**
   * An art that names a kind of tie and gives no mark (Sukuyō): the name, shown where other arts show their
   * score, with the art's own headline above it. Its score is only for combining the arts.
   */
  tie?: string
  /** For an art with a `tie` that names no tie: its own sentence in place of "names the kind of tie you have" (the Tibetan art). */
  tieLine?: string
  /** The art gives a sentence and no mark at all: no "Good match" or "Needs care" is shown for it (Mahabote). It has a `tie` too. */
  noMark?: true
  /** The art has no answer for this pair, or the answer is counted elsewhere: shown, and left out when the arts are combined. */
  uncounted?: true
  /** Lines that stand under every result, and on the picture to share too (Java). They are also among the points. */
  always?: readonly string[]
  /** The rules behind the answer are another art's too: with that art in the choice this one isn't counted, and `why` says so. */
  sharedWith?: { art: ArtId; why: string }
  /** Thai, for a couple only: what the old books say of the two birth years (ROADMAP J66). Words only: it is not a point, so no score, topic or advice ever sees it. */
  years?: { pair: string; line: string; others: string[]; chinese: 'clash' | 'harmony' | null }
  /** What the year, or the years ahead, hold for the two of them (Nine Star Ki, ROADMAP J91; Bazi, J83). Words only, like `years`: nothing here moves the score. */
  now?: MatchNow
}

export interface MatchNow {
  title: string
  /** A line that holds in any year. */
  first?: string
  parts: { head: string; lines: string[] }[]
  /** Year by year for each of the two, behind a tap (Bazi, ROADMAP J83). */
  table?: { title: string; head: [year: string, a: string, b: string]; rows: { year: string; marks: { tone: ReadingTone; text: string }[] }[] }
  /** How it was worked out, and the art's own words for it. */
  basis: string
  term: string
}

const clamp = (n: number) => Math.max(0, Math.min(100, Math.round(n)))

export const good = (text: string, weight: number): MatchPoint => ({ tone: 'good', text, weight })
export const hard = (text: string, weight: number, topic?: Topic): MatchPoint => ({ tone: 'hard', text, weight: -Math.abs(weight), ...(topic ? { topic } : {}) })
export const note = (text: string): MatchPoint => ({ tone: 'note', text, weight: 0 })
/** Tags a point with the match topics it is about. */
export const on = (p: MatchPoint, ...about: MatchTopic[]): MatchPoint => ({ ...p, about })

/** An art's overall score (0 to 100) on the −2 to +2 scale: 50 is 0, every 10 points one step. */
export const overallScore = (score: number) => Math.max(-2, Math.min(2, Math.round((score - 50) / 5) / 2))

/** The topics from the tagged points: their weights added up, every 6 points one step, within ±2. */
export function topicsOf(points: MatchPoint[]): Partial<Record<MatchTopic, number>> {
  const sum: Partial<Record<MatchTopic, number>> = {}
  for (const p of points) if (p.tone !== 'note') for (const t of p.about ?? []) sum[t] = (sum[t] ?? 0) + p.weight
  return Object.fromEntries(Object.entries(sum).map(([t, v]) => [t, Math.max(-2, Math.min(2, Math.round(((v as number) / 6) * 2) / 2))]))
}

/** Adds the everyday words and the art's term to a point. */
export const say = (p: MatchPoint, plain: string, term = ''): MatchPoint => ({ ...p, plain, ...(term ? { term } : {}) })

/** The usual reading of a score: good from 60, hard at 40 or below. */
const toneOf = (score: number): MatchTone => (score >= 60 ? 'good' : score <= 40 ? 'hard' : 'mixed')

/** Builds an art's result from its points: 50 plus the weights, kept within 0 to 100. The headline comes from the word set. */
export function finish(art: Omit<ArtMatch, 'score' | 'tone' | 'headline'> & { headline?: string; purpose: Purpose; score?: number; tone?: MatchTone }, w: MatchWords = EN): ArtMatch {
  const score = art.score ?? clamp(50 + art.points.reduce((s, p) => s + p.weight, 0))
  const tone = art.tone ?? toneOf(score)
  const { purpose, ...rest } = art
  const topics = art.topics ?? (art.mood ? undefined : topicsOf(art.points))
  return { ...rest, score, tone, headline: art.headline ?? w.headline[tone][purpose], ...(topics ? { topics } : {}) }
}

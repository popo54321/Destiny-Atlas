// Good days for two people at once (ROADMAP J38): each day read for each of them by the same arts,
// then set side by side. A day is only as good for the two as it is for the one it suits least, and
// a day either of them is told to avoid is left out of the best days.
import type { DayResult } from './finder.ts'
import type { ArtDay, Grade, TimeSlot } from './types.ts'
import { WAKING } from '../../core/time/index.ts'
import type { ArtId } from '../../arts/ids.ts'

/** Who a day suits: both, only the first or second person, neither in particular, or a day to avoid for both. */
export type PairFit = 'both' | 'a' | 'b' | 'plain' | 'neither'

/** Why a day suits one person less: the art and its own line, one the other person does not have. */
export interface PairWhy {
  art: ArtId
  text: string
}

export interface PairDay {
  iso: string
  /** The day for each person. */
  a: DayResult
  b: DayResult
  /** The weaker of the two grades. */
  grade: Grade
  fit: PairFit
  /** What holds the day back for each person, when an art has a personal rule for it. */
  whyA: PairWhy | null
  whyB: PairWhy | null
  /** What the day has for each person that it does not have for the other. */
  plusA: PairWhy | null
  plusB: PairWhy | null
}

const RANK: Record<Grade, number> = { Avoid: 0, Fair: 1, Good: 2, Excellent: 3 }
const isGood = (g: Grade) => RANK[g] >= RANK.Good

const against = (x: ArtDay) => [...new Set([...(x.bans ?? []), ...x.warnings])]

/** The strongest warning one person has and the other does not, from the art that rates the day lowest. */
function personalWhy(me: DayResult, other: DayResult): PairWhy | null {
  for (const x of [...me.arts].sort((p, q) => RANK[p.grade] - RANK[q.grade])) {
    const same = other.arts.find((y) => y.art === x.art)
    const shared = new Set(same ? against(same) : [])
    const text = against(x).find((t) => !shared.has(t))
    if (text) return { art: x.art, text }
  }
  return null
}

/** The first good reason one person has and the other does not, from the art that rates the day highest. */
function personalPlus(me: DayResult, other: DayResult): PairWhy | null {
  for (const x of [...me.arts].sort((p, q) => RANK[q.grade] - RANK[p.grade])) {
    const same = other.arts.find((y) => y.art === x.art)
    const text = same && x.reasons.find((t) => !same.reasons.includes(t))
    if (text) return { art: x.art, text }
  }
  return null
}

export function fitOf(a: Grade, b: Grade): PairFit {
  if (isGood(a) && isGood(b)) return 'both'
  if (isGood(a)) return 'a'
  if (isGood(b)) return 'b'
  return a === 'Avoid' && b === 'Avoid' ? 'neither' : 'plain'
}

/** The same days read for two people, side by side. A day missing for either is left out. */
export function pairDays(forA: DayResult[], forB: DayResult[]): PairDay[] {
  const byIso = new Map(forB.map((d) => [d.iso, d]))
  return forA.flatMap((a) => {
    const b = byIso.get(a.iso)
    if (!b) return []
    return [{ iso: a.iso, a, b, grade: RANK[a.grade] <= RANK[b.grade] ? a.grade : b.grade, fit: fitOf(a.grade, b.grade), whyA: personalWhy(a, b), whyB: personalWhy(b, a), plusA: personalPlus(a, b), plusB: personalPlus(b, a) }]
  })
}

/** Best first: the weaker grade, then the weaker score, then the two scores together, then the date. */
export const byPair = (x: PairDay, y: PairDay) =>
  RANK[y.grade] - RANK[x.grade] ||
  Math.min(y.a.score, y.b.score) - Math.min(x.a.score, x.b.score) ||
  y.a.score + y.b.score - (x.a.score + x.b.score) ||
  x.iso.localeCompare(y.iso)

/** Days worth choosing for the two, best first: none that either is told to avoid. */
export const rankPairs = (days: PairDay[]) => days.filter((d) => d.grade !== 'Avoid').sort(byPair)

/** Days good for one of them and not for the other, the better ones first. */
export const oneSided = (days: PairDay[]) => days.filter((d) => d.fit === 'a' || d.fit === 'b').sort(byPair)

export interface Stretch {
  from: number
  to: number
}

/** The stretches rated good, with neighbours joined. */
function goodRuns(slots: TimeSlot[]): Stretch[] {
  const out: Stretch[] = []
  for (const s of slots.filter((x) => x.rating === 'good').sort((x, y) => x.from - y.from)) {
    const last = out[out.length - 1]
    if (last && last.to >= s.from) last.to = Math.max(last.to, s.to)
    else out.push({ from: s.from, to: s.to })
  }
  return out
}

/** Hours between 07:00 and 21:00 rated good for both people, at least half an hour long, in time order. */
export function sharedHours(a: TimeSlot[], b: TimeSlot[]): Stretch[] {
  const out: Stretch[] = []
  for (const x of goodRuns(a))
    for (const y of goodRuns(b)) {
      const from = Math.max(x.from, y.from, WAKING.from)
      const to = Math.min(x.to, y.to, WAKING.to)
      if (to - from >= 30) out.push({ from, to })
    }
  return out.sort((x, y) => x.from - y.from)
}

/** The longest of the shared hours, the earlier one when two are as long. */
export const longest = (xs: Stretch[]): Stretch | undefined => [...xs].sort((x, y) => y.to - y.from - (x.to - x.from) || x.from - y.from)[0]

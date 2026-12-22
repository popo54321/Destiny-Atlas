// One art's match sorted for its card (ROADMAP J38): what goes well, where the two will rub, grouped
// by what it is about so each piece of advice is given once, and what is only good to know.
import type { MatchTopic } from '../core/agree/types.ts'
import type { ArtMatch, MatchPoint } from './types.ts'
import type { Topic } from './kinds.ts'

export interface ArtCardParts {
  goes: MatchPoint[]
  /** The hard points by topic, the heaviest topic first; a point with no topic of its own stands last. */
  rubs: { topic: Topic | null; points: MatchPoint[] }[]
  notes: MatchPoint[]
  /** What the helpful points are mostly about, for the advice on using them; 'all' for an art with one overall mood; null when nothing helps. */
  use: MatchTopic | 'all' | null
}

const total = (xs: MatchPoint[]) => xs.reduce((s, p) => s + Math.abs(p.weight), 0)

export function artCard(m: ArtMatch): ArtCardParts {
  const goes = m.points.filter((p) => p.tone === 'good').sort((x, y) => y.weight - x.weight)
  const byTopic = new Map<Topic | null, MatchPoint[]>()
  for (const p of m.points) if (p.tone === 'hard') byTopic.set(p.topic ?? null, [...(byTopic.get(p.topic ?? null) ?? []), p])
  const rubs = [...byTopic].map(([topic, points]) => ({ topic, points: points.sort((x, y) => x.weight - y.weight) })).sort((x, y) => Number(!x.topic) - Number(!y.topic) || total(y.points) - total(x.points))
  const about = new Map<MatchTopic, number>()
  // Points that carry no weight of their own (the Hindu checks) count as one each.
  for (const p of goes) for (const t of p.about ?? []) about.set(t, (about.get(t) ?? 0) + (p.weight || 1) / p.about!.length)
  const top = [...about].sort((x, y) => y[1] - x[1])[0]
  return { goes, rubs, notes: m.points.filter((p) => p.tone === 'note'), use: goes.length ? (top?.[0] ?? 'all') : null }
}

/** For each art's card in order, the topics whose advice was already given above it. */
export function tipsTold(arts: ArtMatch[], first: readonly Topic[] = []): Set<Topic>[] {
  const seen = new Set<Topic>(first)
  return arts.map((m) => {
    const before = new Set(seen)
    for (const p of m.points) if (p.tone === 'hard' && p.topic) seen.add(p.topic)
    return before
  })
}

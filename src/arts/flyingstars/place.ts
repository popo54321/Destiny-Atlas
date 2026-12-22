// The home beyond its rooms (J86, docs/world-2026/core/ziwei-fengshui.md, rules 6, 7 and 10): the
// stove for one person, a bed for two, luck resting in the middle of the home, and what stands
// outside. Rules only; the words are in placeWords.ts.
import type { Star } from '../../core/luoshu/index.ts'
import { BAD_MANSIONS, FLIGHT, GOOD_MANSIONS, periodStart, type KuaProfile, type MansionStar, type NatalChart, type Palace } from './flyingstars.ts'
import { OUTSIDE_KINDS, type OutsideKind, type OutsidePlan } from './home.types.ts'

const mansionAt = (k: KuaProfile, p: Palace) => (Object.keys(k.dirs) as MansionStar[]).find((m) => k.dirs[m] === p)

// ---------- The stove ----------

/** 坐凶向吉: the stove stands in one of the person's less good parts, and its knobs face one of the good ways. */
export interface StoveFacts {
  /** The part of the home it is in is a good one for this person's stove. */
  good: boolean
  /** The ways for the side with the knobs to face, best first. */
  knobs: Palace[]
}

export const stoveFacts = (k: KuaProfile, at: Palace): StoveFacts => ({ good: BAD_MANSIONS.some((m) => k.dirs[m] === at), knobs: GOOD_MANSIONS.map((m) => k.dirs[m]) })

// ---------- A bed for two ----------

/** The person's good directions for the head of a bed, best first. */
export const BED_TURN: readonly MansionStar[] = ['tianYi', 'yanNian', 'fuWei', 'shengQi']

export interface BedForTwo {
  /** The way to point the head of the bed. Never west, as Thai custom avoids it. */
  turn: Palace
  /** Whose good way it is: both, the person reading, or the other one. */
  goodFor: 'both' | 'me' | 'other'
}

/**
 * One way to point the head of a bed two people share: good for both when there is one, else good for
 * one and only mildly bad for the other, never 絕命 or 五鬼. Neither person comes first; on a tie the
 * better good direction wins, and then the person whose chart it is.
 */
export function bedForTwo(me: KuaProfile, other: KuaProfile): BedForTwo {
  const rank = (k: KuaProfile, p: Palace) => BED_TURN.indexOf(mansionAt(k, p)!)
  const mild = (k: KuaProfile, p: Palace) => ['huoHai', 'liuSha'].indexOf(mansionAt(k, p)!)
  const outer = FLIGHT.filter((p) => p !== 'C' && p !== 'W')
  const both = outer.filter((p) => rank(me, p) >= 0 && rank(other, p) >= 0).sort((a, b) => rank(me, a) + rank(other, a) - rank(me, b) - rank(other, b))
  if (both.length) return { turn: both[0], goodFor: 'both' }
  const one = outer.flatMap((p) => [
    ...(rank(me, p) >= 0 && mild(other, p) >= 0 ? [{ turn: p, goodFor: 'me' as const, cost: mild(other, p) * 10 + rank(me, p) }] : []),
    ...(rank(other, p) >= 0 && mild(me, p) >= 0 ? [{ turn: p, goodFor: 'other' as const, cost: mild(me, p) * 10 + rank(other, p) }] : []),
  ])
  const { turn, goodFor } = one.sort((a, b) => a.cost - b.cost)[0]
  return { turn, goodFor }
}

// ---------- Luck resting in the middle (入囚) ----------

export interface RestingLuck {
  kind: 'money' | 'people'
  /** The last year of the 20 years it rests for. */
  until: number
  /** The part with the 5 of the same kind, where an open view is the usual remedy. */
  view: Palace
}

/** The star of the period running now, when it sits in the middle of the chart. A 5 there is not counted as resting. */
export function restingLuck(c: NatalChart, now: Star, nearYear: number): RestingLuck[] {
  if (now === 5) return []
  const until = periodStart(now, nearYear) + 19
  return ([['money', c.facingStars], ['people', c.mountainStars]] as const).filter(([, b]) => b.C === now).map(([kind, b]) => ({ kind, until, view: FLIGHT.find((p) => b[p] === 5)! }))
}

// ---------- What stands outside (形勢) ----------

/** What the home's own chart makes of a side: in line with it, the other way round, or no wish either way. */
export type OutsideView = 'moneyOpen' | 'moneyHigh' | 'peopleHigh' | 'peopleOpen' | 'none'
/** What the 20 years make of north and south, for any building (零神 and 正神). */
export type AreaView = 'waterGood' | 'waterLess' | 'highGood' | null

export interface OutsideFacts {
  at: Palace
  kind: OutsideKind
  home: OutsideView
  area: AreaView
}

/** The sides that like to be open and the sides that like something tall, for this home now. */
export const outsideWish = (c: NatalChart, now: Star) => {
  const at = (b: NatalChart['base']) => FLIGHT.find((p) => p !== 'C' && b[p] === now) ?? null
  return { open: at(c.facingStars), high: at(c.mountainStars) }
}

/** Where water is welcome (零神) and where height is (正神). Only the periods with a source: 9 and 1. */
const AREA: Partial<Record<Star, { water: Palace; high: Palace }>> = { 9: { water: 'N', high: 'S' }, 1: { water: 'S', high: 'N' } }

export function outsideFacts(c: NatalChart, plan: OutsidePlan | undefined, now: Star): OutsideFacts[] {
  const wish = outsideWish(c, now)
  const area = AREA[now]
  return FLIGHT.flatMap((at) => {
    const kind = plan?.[at]
    if (!kind || at === 'C') return []
    const high = kind === 'high'
    // A side with both stars is content with either.
    const home: OutsideView = high ? (at === wish.high ? 'peopleHigh' : at === wish.open ? 'moneyHigh' : 'none') : at === wish.open ? 'moneyOpen' : at === wish.high ? 'peopleOpen' : 'none'
    const view: AreaView = kind === 'water' ? (at === area?.water ? 'waterGood' : at === area?.high ? 'waterLess' : null) : high && at === area?.high ? 'highGood' : null
    return [{ at, kind, home, area: view }]
  })
}

/** Says what is outside a side, or takes it back when it is said already. */
export function toggleOutside(plan: OutsidePlan | undefined, at: Palace, kind: OutsideKind): OutsidePlan {
  const { [at]: now, ...rest } = plan ?? {}
  return now === kind ? rest : { ...rest, [at]: kind }
}

/** A saved plan with only what can be read. */
export function cleanOutside(x: unknown): OutsidePlan | undefined {
  if (!x || typeof x !== 'object') return undefined
  const from = x as Record<string, unknown>
  const out = Object.fromEntries(FLIGHT.filter((p) => p !== 'C').flatMap((p) => { const k = OUTSIDE_KINDS.find((o) => o === from[p]); return k ? [[p, k]] : [] })) as OutsidePlan
  return Object.keys(out).length ? out : undefined
}

// How an outside pillar (a luck pillar, a year, a month or a day) acts on a natal chart.
// Used by the luck and annual tables, the reading and the good-day finder. Bazi asks meetPillar for a
// ten-year stretch or a day, meetYear for a year and meetMonth for a month
// (docs/world-2026/core/bazi.md, section 10, job 3). assessPillar is the older sum Korean Saju starts from.
import { BRANCH_INFO, BRANCHES, SIX_CLASH, SIX_COMBINE, STEMS, STEM_COMBINE, STEM_INFO, findFrames, pairKey, tenGod, type Branch, type Element, type Pillar, type Stem, type TenGod, interact, type Relation } from '../../core/ganzhi/index.ts'
import type { PillarKey, SimplePillar } from './pillars.ts'
import type { StrengthResult } from './strength.ts'
import type { ReadingTone } from '../../core/tone/index.ts'

export type Verdict = ReadingTone

export interface FlowAssessment {
  stem: Stem
  branch: Branch
  stemTenGod: TenGod
  branchTenGod: TenGod
  stemElement: Element
  branchElement: Element
  relations: Relation[]
  score: number
  verdict: Verdict
  notes: string[]
  /** Pillars the outside branch clashes with where a combination takes the edge off (會合可以解沖). */
  eased?: PillarKey[]
  /** A year only: it clashes with the ten-year stretch it falls in, and the side the chart needs does not win. */
  turns?: boolean
  /** A year only: the same pillar as the ten-year stretch it falls in (歲運並臨), so its theme comes round again. */
  repeats?: boolean
  /** What stands behind a year (its ten years) or a month (its year), when that moved the verdict up or down. */
  behind?: { what: 'ten' | 'year'; good: boolean }
}

/** Korean Saju's sum (arts/saju/daeun.ts turns it into its own verdict). Bazi itself uses meetPillar. */
export function assessPillar(stem: Stem, branch: Branch, natal: SimplePillar[], strength: StrengthResult): FlowAssessment {
  const day = natal.find((p) => p.key === 'day')!
  const dm = day.stem
  const chart = Object.fromEntries(natal.map((p) => [p.key, { stem: p.stem, branch: p.branch }])) as Record<PillarKey, { stem: Stem; branch: Branch }>
  const i = interact({ stem, branch }, chart as never)
  const sEl = STEM_INFO[stem].element
  const bEl = BRANCH_INFO[branch].element
  const notes: string[] = []
  let score = 0
  const weigh = (el: Element, w: number, what: string) => {
    if (strength.favourable.includes(el)) {
      score += w
      notes.push(`${what} ${el} is favourable`)
    } else if (strength.unfavourable.includes(el)) {
      score -= w
      notes.push(`${what} ${el} is unfavourable`)
    }
  }
  weigh(sEl, 1, 'Stem')
  // The branch carries the season's weight, so it counts a little more.
  weigh(bEl, 1.5, 'Branch')
  for (const r of i.relations) {
    const touchesDay = r.with.includes('day')
    if (r.type === 'clash') {
      score -= touchesDay ? 2 : 1
      notes.push(`clashes your ${r.with.join(' and ')} branch (${r.detail})`)
    } else if (r.type === 'fan-yin') {
      score -= 1
    } else if (r.tone === 'tension') {
      score -= touchesDay ? 1 : 0.5
    } else if (r.type === 'six-combine') {
      // Two branches that get on: a small plus, when it is the person's own (day) branch.
      if (touchesDay) score += 0.5
    } else if (r.tone === 'harmony') {
      // A frame or a stem pair brings the element it forms, so it helps or hurts as that element does.
      const el = r.note as Element
      const w = r.type === 'three-harmony' || r.type === 'directional' ? 1 : touchesDay ? 0.5 : 0.25
      if (strength.favourable.includes(el)) score += w
      else if (strength.unfavourable.includes(el)) score -= w
    }
  }
  const verdict: Verdict = score >= 1.5 ? 'favourable' : score <= -1.5 ? 'challenging' : 'mixed'
  return {
    stem,
    branch,
    stemTenGod: tenGod(dm, stem),
    branchTenGod: tenGod(dm, BRANCH_INFO[branch].hidden[0]),
    stemElement: sEl,
    branchElement: bEl,
    relations: i.relations,
    score: Math.round(score * 10) / 10,
    verdict,
    notes,
  }
}

/** Year pillar of a Gregorian year (counted from its Start of Spring). */
export function yearGanZhi(year: number): { stem: Stem; branch: Branch } {
  return { stem: STEMS[(((year - 4) % 10) + 10) % 10], branch: BRANCHES[(((year - 4) % 12) + 12) % 12] }
}

// ---------- Bazi's own verdict ----------
// The books give the principles (滴天髓闡微 歲運, 子平真詮 on clashes); the points are the app's settings,
// tried on thousands of charts so that hard years don't drown the rest.

/** From this many points a period is good, and from as many below zero it needs care. */
const TURNING_POINT = 1.25
const verdictOf = (score: number): Verdict => (score >= TURNING_POINT ? 'favourable' : score <= -TURNING_POINT ? 'challenging' : 'mixed')
const round = (n: number) => Math.round(n * 100) / 100

/** Whether a branch is held by a 六合 or a full frame with the others there. */
const isHeld = (b: Branch, others: Branch[]) =>
  others.some((o) => SIX_COMBINE.has(pairKey(b, o))) || findFrames((x) => others.filter((o) => o === x), b).some((f) => f.kind !== 'half-three-harmony')

/** A ten-year stretch or a day against the chart. `within` is the ten-year pillar a year falls in: it counts as a fifth pillar. */
export function meetPillar(stem: Stem, branch: Branch, natal: SimplePillar[], strength: StrengthResult, within?: Pillar): FlowAssessment {
  const base = assessPillar(stem, branch, natal, strength)
  const { favourable: good, unfavourable: bad } = strength
  const sign = (el: Element) => (good.includes(el) ? 1 : bad.includes(el) ? -1 : 0)
  // The third of three harmful elements hurts half as much.
  const elementPoints = (el: Element) => sign(el) * (bad.length > 2 && el === bad[2] ? 0.5 : 1)
  const outside: Pick<Pillar, 'stem' | 'branch'>[] = within ? [...natal, within] : natal
  let score = elementPoints(base.stemElement) + 1.5 * elementPoints(base.branchElement)

  for (const p of outside) {
    const el = STEM_COMBINE.get(pairKey(stem, p.stem))
    if (el) score += 0.25 * sign(el as Element)
  }
  for (const f of findFrames((b) => outside.filter((p) => p.branch === b), branch)) score += (f.kind === 'half-three-harmony' ? 0.25 : 1) * sign(f.element as Element)

  const eased: PillarKey[] = []
  for (const p of natal) {
    if (!SIX_CLASH.has(pairKey(branch, p.branch))) continue
    // Shaking out a harmful element helps; shaking a helpful one costs most.
    const hit = { '-1': 0.5, '1': -1, '0': -0.5 }[sign(BRANCH_INFO[p.branch].element) as -1 | 0 | 1]
    const rest = outside.filter((x) => x !== p).map((x) => x.branch)
    const held = isHeld(branch, rest) || isHeld(p.branch, rest)
    if (held) eased.push(p.key)
    score += held ? hit / 2 : hit
  }
  const rubs = base.relations.filter((r) => ['harm', 'punishment', 'self-punishment', 'destruction', 'stem-clash'].includes(r.type)).length
  score -= Math.min(0.5, rubs * 0.25)

  return { ...base, score: round(score), verdict: verdictOf(score), eased }
}

const RANK: Record<Verdict, number> = { challenging: 0, mixed: 1, favourable: 2 }
function behindOf(what: 'ten' | 'year', own: Verdict, now: Verdict): FlowAssessment['behind'] {
  return own === now ? undefined : { what, good: RANK[now] > RANK[own] }
}

/** The ten-year pillar a calendar year falls in. */
export const stretchOfYear = <P extends { startYear: number; endYear: number }>(luck: P[] | undefined, year: number): P | undefined => luck?.find((l) => l.startYear <= year && year <= l.endYear)

type Stretch = Pillar & { startYear: number; endYear: number }

/**
 * A year inside its ten-year stretch: seven parts the year, three parts the stretch. "The ten years are the place you
 * live in, the year someone you meet there" (滴天髓闡微). When the two clash, the side the chart needs should be the stronger.
 */
export function meetYear(year: number, natal: SimplePillar[], strength: StrengthResult, luck?: Stretch[]): FlowAssessment {
  const { stem, branch } = yearGanZhi(year)
  const ten = stretchOfYear(luck, year)
  if (!ten) return meetPillar(stem, branch, natal, strength)
  const own = meetPillar(stem, branch, natal, strength, ten)
  let turns = false
  if (SIX_CLASH.has(pairKey(branch, ten.branch))) {
    const helps = (b: Branch) => strength.favourable.includes(BRANCH_INFO[b].element)
    const rules = (b: Branch) => [...natal, ten, { branch }].filter((p) => BRANCH_INFO[p.branch].element === BRANCH_INFO[b].element).length
    const [a, b] = helps(branch) ? [branch, ten.branch] : [ten.branch, branch]
    turns = !helps(a) || (!helps(b) && rules(a) <= rules(b))
  }
  const score = 0.7 * own.score + 0.3 * meetPillar(ten.stem, ten.branch, natal, strength).score - (turns ? 0.5 : 0)
  const verdict = verdictOf(score)
  return { ...own, score: round(score), verdict, turns, repeats: stem === ten.stem && branch === ten.branch, behind: behindOf('ten', own.verdict, verdict) }
}

/** A month with its year behind it. `year` is the year the month belongs to, counted from the Start of Spring. */
export function meetMonth(stem: Stem, branch: Branch, year: number, natal: SimplePillar[], strength: StrengthResult, luck?: Stretch[]): FlowAssessment {
  const own = meetPillar(stem, branch, natal, strength)
  const score = 0.7 * own.score + 0.3 * meetYear(year, natal, strength, luck).score
  const verdict = verdictOf(score)
  return { ...own, score: round(score), verdict, behind: behindOf('year', own.verdict, verdict) }
}

/** The first good year from `from` on, while the chart's ten-year stretches last. */
export function nextGoodYear(from: number, natal: SimplePillar[], strength: StrengthResult, luck: Stretch[]): number | null {
  const last = luck[luck.length - 1]?.endYear ?? 0
  for (let y = from; y <= last; y++) if (meetYear(y, natal, strength, luck).verdict === 'favourable') return y
  return null
}

export interface FlowYear extends FlowAssessment {
  year: number
  age: number
}

export function flowYears(from: number, to: number, birthYear: number, natal: SimplePillar[], strength: StrengthResult, luck?: Stretch[]): FlowYear[] {
  const out: FlowYear[] = []
  for (let y = from; y <= to; y++) {
    out.push({ year: y, age: y - birthYear, ...meetYear(y, natal, strength, luck) })
  }
  return out
}


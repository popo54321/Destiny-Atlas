// The Bazi chart's weighted points (Ten Gods, the five structures and the five elements), the
// Day Master's strength and the favourable elements. Pure functions of the pillars.
import { BRANCH_INFO, CONTROLS, ELEMENTS, GENERATES, STEM_INFO, tenGod, type Branch, type Element, type Stem, type TenGod } from '../../core/ganzhi/index.ts'
import type { SimplePillar } from './pillars.ts'

// ---------- Weighted strength (10-point scheme) ----------
// Each stem scores 10. Each branch scores 10, shared among its hidden stems
// (one stem 10; two stems 7/3; three stems 6/3/1). The month branch counts double,
// because it sets the season. This is a widely used teaching scheme and the one
// the bazi.fengshuix.com chart uses, so results line up with it.

const HIDDEN_SHARE: Record<number, number[]> = { 1: [10], 2: [7, 3], 3: [6, 3, 1] }

const TEN_GODS: TenGod[] = ['比肩', '劫财', '食神', '伤官', '偏财', '正财', '七杀', '正官', '偏印', '正印']

export type Structure = 'Companion' | 'Output' | 'Wealth' | 'Influence' | 'Resource'
export const STRUCTURE_OF: Record<TenGod, Structure> = {
  比肩: 'Companion',
  劫财: 'Companion',
  食神: 'Output',
  伤官: 'Output',
  偏财: 'Wealth',
  正财: 'Wealth',
  七杀: 'Influence',
  正官: 'Influence',
  偏印: 'Resource',
  正印: 'Resource',
}
export const STRUCTURE_ZH: Record<Structure, string> = {
  Companion: '比劫',
  Output: '食傷',
  Wealth: '財',
  Influence: '官殺',
  Resource: '印',
}
export const STRUCTURES: Structure[] = ['Companion', 'Output', 'Wealth', 'Influence', 'Resource']

export interface Score<K extends string> {
  key: K
  points: number
  percent: number
}

const pct = (n: number, total: number) => (total ? Math.round((n / total) * 10000) / 100 : 0)

export function weightedPoints(pillars: SimplePillar[]) {
  const dm = pillars.find((p) => p.key === 'day')!.stem
  const gods = Object.fromEntries(TEN_GODS.map((g) => [g, 0])) as Record<TenGod, number>
  const elements = Object.fromEntries(ELEMENTS.map((e) => [e, 0])) as Record<Element, number>
  const add = (stem: Stem, pts: number) => {
    // The Day Master counts as a Friend of itself.
    gods[tenGod(dm, stem)] += pts
    elements[STEM_INFO[stem].element] += pts
  }
  for (const p of pillars) {
    add(p.stem, 10)
    const hidden = BRANCH_INFO[p.branch].hidden
    const mult = p.key === 'month' ? 2 : 1
    hidden.forEach((h, i) => add(h, HIDDEN_SHARE[hidden.length][i] * mult))
  }
  const total = Object.values(gods).reduce((a, b) => a + b, 0)
  const structures = Object.fromEntries(STRUCTURES.map((s) => [s, 0])) as Record<Structure, number>
  for (const g of TEN_GODS) structures[STRUCTURE_OF[g]] += gods[g]
  return {
    total,
    tenGods: TEN_GODS.map((g) => ({ key: g, points: gods[g], percent: pct(gods[g], total) })).sort((a, b) => b.points - a.points),
    structures: STRUCTURES.map((s) => ({ key: s, points: structures[s], percent: pct(structures[s], total) })),
    elements: ELEMENTS.map((e) => ({ key: e, points: elements[e], percent: pct(elements[e], total) })),
  }
}

// ---------- Day Master strength and favourable elements ----------

export const STRENGTH_NOTE =
  'Strength uses the 10-point scheme with the month branch doubled. When the points are close, roots and the birth season decide, and then comes heat and cold. Masters may weigh these differently, so read this as a strong first opinion.'

export type StrengthLabel = 'Very strong' | 'Strong' | 'Balanced' | 'Weak' | 'Very weak'

export interface StrengthResult {
  label: StrengthLabel
  /** Share of points that support the Day Master (Companion + Resource). */
  supportPercent: number
  /** Month branch element and how it relates to the Day Master. */
  season: { branch: Branch; element: Element; supports: boolean; state: '旺' | '相' | '休' | '囚' | '死' }
  favourable: Element[]
  unfavourable: Element[]
  reasoning: string[]
}

function seasonState(dmEl: Element, seasonEl: Element): StrengthResult['season']['state'] {
  if (dmEl === seasonEl) return '旺'
  if (GENERATES[seasonEl] === dmEl) return '相'
  if (GENERATES[dmEl] === seasonEl) return '休'
  if (CONTROLS[dmEl] === seasonEl) return '囚'
  return '死'
}

export const generatorOf = (e: Element) => ELEMENTS.find((x) => GENERATES[x] === e)!
export const controllerOf = (e: Element) => ELEMENTS.find((x) => CONTROLS[x] === e)!

/** Why the Day Master gets its useful elements: which case of the support-or-restrain rule applied. */
export type StrengthCase =
  | { kind: 'resource'; resource: Element; wealth: Element; output: Element; influence: Element }
  | { kind: 'companion'; dmEl: Element; influence: Element; output: Element; wealth: Element }
  | { kind: 'wealthDrain'; wealth: Element; dmEl: Element; resource: Element }
  | { kind: 'drain'; drain: Element; resource: Element; dmEl: Element }

/** Support the weak, restrain the strong (扶抑): what helps once it is settled which side the chart is on. */
export function usefulBySide(dmEl: Element, s: Record<Structure, number>, strong: boolean): { favourable: Element[]; unfavourable: Element[]; why: StrengthCase } {
  const resource = generatorOf(dmEl)
  const output = GENERATES[dmEl]
  const wealth = CONTROLS[dmEl]
  const influence = controllerOf(dmEl)
  if (strong) {
    // Too much Resource: Wealth breaks it, Output drains the Day Master.
    // Influence would feed the Resource, so it is unhelpful here.
    if (s.Resource > s.Companion) return { favourable: [wealth, output], unfavourable: [resource, dmEl, influence], why: { kind: 'resource', resource, wealth, output, influence } }
    return { favourable: [influence, output, wealth], unfavourable: [dmEl, resource], why: { kind: 'companion', dmEl, influence, output, wealth } }
  }
  const drains = [
    { el: output, pts: s.Output },
    { el: wealth, pts: s.Wealth },
    { el: influence, pts: s.Influence },
  ].sort((a, b) => b.pts - a.pts)
  const unfavourable = drains.map((d) => d.el)
  if (drains[0].el === wealth) return { favourable: [dmEl, resource], unfavourable, why: { kind: 'wealthDrain', wealth, dmEl, resource } }
  return { favourable: [resource, dmEl], unfavourable, why: { kind: 'drain', drain: drains[0].el, resource, dmEl } }
}

/**
 * Strength by points alone. Korean Saju starts from this (arts/saju/chart.ts). Bazi's own answer is
 * helpingElement in helping.ts, which goes on to look at roots, follow charts and the season.
 */
export function dayMasterStrength(pillars: SimplePillar[]): StrengthResult {
  const day = pillars.find((p) => p.key === 'day')!
  const month = pillars.find((p) => p.key === 'month')!
  const dmEl = STEM_INFO[day.stem].element
  const w = weightedPoints(pillars)
  const s = Object.fromEntries(w.structures.map((x) => [x.key, x.points])) as Record<Structure, number>
  const support = s.Companion + s.Resource
  const supportPercent = pct(support, w.total)
  const seasonEl = BRANCH_INFO[month.branch].element
  const state = seasonState(dmEl, seasonEl)
  const seasonSupports = state === '旺' || state === '相'

  let label: StrengthLabel
  if (supportPercent >= 80) label = 'Very strong'
  else if (supportPercent >= 55) label = 'Strong'
  else if (supportPercent > 45) label = seasonSupports ? 'Strong' : 'Weak'
  else if (supportPercent > 20) label = 'Weak'
  else label = 'Very weak'
  // A borderline score is called by the season; say so.
  const reasoning = [
    `Supporting points (Companion and Resource) are ${supportPercent}% of the chart.`,
    `The month branch ${month.branch} is ${seasonEl}, so the Day Master is ${state} in its season${seasonSupports ? ' (supported)' : ' (not supported)'}.`,
  ]
  if (supportPercent > 45 && supportPercent < 55) reasoning.push('The score is close to even, so the season decides the call.')

  const { favourable, unfavourable, why } = usefulBySide(dmEl, s, label === 'Strong' || label === 'Very strong')
  if (why.kind === 'resource') reasoning.push(`Resource (${why.resource}) is the main source of strength, so ${why.wealth} (Wealth) to control it comes first, then ${why.output} (Output) to release it. ${why.influence} would feed the ${why.resource}, so it counts against.`)
  else if (why.kind === 'companion') reasoning.push(`Companions (${why.dmEl}) are the main source of strength, so ${why.influence} (Influence) to discipline them comes first, then ${why.output} and ${why.wealth}.`)
  else if (why.kind === 'wealthDrain') reasoning.push(`Wealth (${why.wealth}) is the heaviest drain, so Companions (${why.dmEl}) to share the load come first, then ${why.resource}.`)
  else reasoning.push(`${why.drain} is the heaviest drain, so Resource (${why.resource}) to support the Day Master comes first, then ${why.dmEl}.`)
  if (label === 'Very strong' || label === 'Very weak')
    reasoning.push('At this extreme some schools read a Follow (從格) chart, which reverses the favourable elements. Treat the list as a first guide.')

  return { label, supportPercent, season: { branch: month.branch, element: seasonEl, supports: seasonSupports, state }, favourable, unfavourable, reasoning }
}

// The helping element (用神) in Bazi: what does this chart need most? The points of strength.ts are
// the picture of the five elements; the answer is decided here, in this order
// (docs/world-2026/core/bazi.md, section 10, job 2):
//   1. strength, by points, and by roots when the points are close (滴天髓闡微, 衰旺);
//   2. charts that lean one way so far that they follow it (從), or may;
//   3. the cold of winter and the heat of summer (窮通寶鑑, 子平真詮 "亦須配氣候而互參之");
//   4. support or restrain (扶抑) for everything else.
// The numbers (weights, 40 to 60, 20 points) are the app's own settings: the books give principles.
// Korean Saju does not use this file.
import { BRANCH_INFO, CONTROLS, GENERATES, STEM_COMBINE, STEM_INFO, pairKey, type Branch, type Element, type Stem } from '../../core/ganzhi/index.ts'
import { johuStems } from './climate.ts'
import type { PillarKey, SimplePillar } from './pillars.ts'
import { controllerOf, dayMasterStrength, generatorOf, usefulBySide, weightedPoints, type StrengthCase, type StrengthResult, type Structure } from './strength.ts'

/** A second way to read the chart, shown beside the first. */
export interface OtherWay {
  kind: 'follow' | 'self' | 'transform' | 'support'
  /** The element the chart would follow, turn into or be built up with. */
  element: Element
  favourable: Element[]
  unfavourable: Element[]
}

export interface HelpResult extends StrengthResult {
  /** The Day Master's roots in the branches and friends in the stems, in the app's weights. */
  roots: { points: number; strong: PillarKey[]; light: PillarKey[]; friends: number }
  /** What settled strong or weak: the points alone, the roots, or the birth season. */
  settledBy: 'points' | 'roots' | 'season'
  /** The support-or-restrain case, whatever came first in the end. */
  why: StrengthCase
  /** `follow` and `self` lead with the element the chart leans to; everything else is ordinary. */
  chart: 'ordinary' | 'follow' | 'self'
  /**
   * Born in winter or summer with fire or water on the climate table. `first`: it leads. `enough`: the chart has
   * plenty already, so it helps but does not lead. `gentle`: strength alone would have said to go easy on it.
   */
  climate?: { season: 'cold' | 'hot'; element: Element; state: 'first' | 'enough'; gentle: boolean }
  other?: OtherWay
  /** The first helping element by points alone, which the app gave before 22 December 2026. */
  before: Element
}

const STRONG_ROOT: Record<Element, string> = { Wood: '寅卯亥', Fire: '巳午寅', Earth: '巳午辰戌丑未', Metal: '申酉巳', Water: '亥子申' }
const LIGHT_ROOT: Record<Element, string> = { Wood: '辰未', Fire: '未戌', Earth: '', Metal: '戌丑', Water: '丑辰' }
/** The months in which a pair of stems can turn into its new element. */
const TURNING_MONTHS: Record<Element, string> = { Earth: '辰戌丑未', Metal: '申酉', Water: '亥子', Wood: '寅卯', Fire: '巳午' }
/** Points at which a cold chart is warm enough, or a hot one cool enough. */
const CLIMATE_ENOUGH = 20
/** Points under which the element that feeds you counts as thin. */
const THIN = 10
/** Three sides no further apart than one full character count as level. */
const LEVEL = 10

const mainOf = (b: Branch): Element => STEM_INFO[BRANCH_INFO[b].hidden[0]].element
const hides = (b: Branch, e: Element) => BRANCH_INFO[b].hidden.some((h) => STEM_INFO[h].element === e)

function rootsOf(dmEl: Element, pillars: SimplePillar[]): HelpResult['roots'] {
  const strong = pillars.filter((p) => STRONG_ROOT[dmEl].includes(p.branch)).map((p) => p.key)
  const light = pillars.filter((p) => LIGHT_ROOT[dmEl].includes(p.branch)).map((p) => p.key)
  const friends = pillars.filter((p) => p.key !== 'day' && STEM_INFO[p.stem].element === dmEl).length
  return { points: strong.length * 2 + light.length + friends * 0.5, strong, light, friends }
}

/**
 * The side a follow chart goes with, and what helps it (滴天髓闡微, 從象 and 順局): wealth, with output to feed it;
 * rank, with wealth to feed it; output, with wealth for it to make, where support harms most and rank next
 * ("最忌印運，次忌官運"). When the three are about level, the one in season leads, or else wealth, then rank.
 */
function followed(dmEl: Element, s: Record<Structure, number>, month: Element): OtherWay {
  const output = GENERATES[dmEl]
  const wealth = CONTROLS[dmEl]
  const influence = controllerOf(dmEl)
  const resource = generatorOf(dmEl)
  const level = Math.max(s.Wealth, s.Influence, s.Output) - Math.min(s.Wealth, s.Influence, s.Output) <= LEVEL
  const lead = level
    ? month === influence || month === output ? month : wealth
    : [{ el: wealth, pts: s.Wealth }, { el: influence, pts: s.Influence }, { el: output, pts: s.Output }].sort((a, b) => b.pts - a.pts)[0].el
  if (lead === output) return { kind: 'follow', element: output, favourable: [output, wealth], unfavourable: [resource, influence] }
  const second = lead === wealth ? (level ? influence : output) : wealth
  return { kind: 'follow', element: lead, favourable: [lead, second], unfavourable: [dmEl, resource] }
}

/** The element the day stem may turn into with the month or hour stem (化), when the month backs it and no stem breaks the pair. */
function turnsInto(pillars: SimplePillar[]): Element | null {
  const day = pillars.find((p) => p.key === 'day')!
  const month = pillars.find((p) => p.key === 'month')!.branch
  for (const p of pillars) {
    if (p.key !== 'month' && p.key !== 'hour') continue
    const el = STEM_COMBINE.get(pairKey(day.stem, p.stem)) as Element | undefined
    if (!el || !TURNING_MONTHS[el].includes(month)) continue
    // A second suitor for either stem, or a stem that controls the new element, breaks it.
    const rest: Stem[] = pillars.filter((x) => x !== day && x !== p).map((x) => x.stem)
    if (rest.some((x) => x === day.stem || x === p.stem || STEM_INFO[x].element === controllerOf(el))) continue
    return el
  }
  return null
}

export function helpingElement(pillars: SimplePillar[]): HelpResult {
  const base = dayMasterStrength(pillars)
  const day = pillars.find((p) => p.key === 'day')!
  const dmEl = STEM_INFO[day.stem].element
  const resource = generatorOf(dmEl)
  const w = weightedPoints(pillars)
  const points = Object.fromEntries(w.structures.map((x) => [x.key, x.points])) as Record<Structure, number>
  const ofElement = (e: Element) => w.elements.find((x) => x.key === e)!.points
  const roots = rootsOf(dmEl, pillars)

  // 1. Strong or weak.
  let label = base.label
  let settledBy: HelpResult['settledBy'] = 'points'
  if (base.supportPercent >= 40 && base.supportPercent <= 60) {
    // A month that feeds the Day Master stands in for a strong root, or winter Wood would be called weak in deep water.
    const held = roots.points + (base.season.state === '相' && !roots.strong.includes('month') ? 2 : 0)
    settledBy = held >= 3 || held < 2 ? 'roots' : 'season'
    label = held >= 3 || (held >= 2 && base.season.supports) ? 'Strong' : 'Weak'
  }
  const strong = label === 'Strong' || label === 'Very strong'
  const useful = usefulBySide(dmEl, points, strong)
  let { favourable, unfavourable } = useful

  // 2. Charts that follow.
  const outside = pillars.filter((p) => p.key !== 'day').map((p) => STEM_INFO[p.stem].element)
  const helpers = outside.filter((e) => e === dmEl || e === resource).length
  const backed = pillars.some((p) => [dmEl, resource].includes(mainOf(p.branch)))
  const rooted = pillars.some((p) => hides(p.branch, dmEl))
  const hourKnown = pillars.some((p) => p.key === 'hour')
  let chart: HelpResult['chart'] = 'ordinary'
  let other: OtherWay | undefined
  const usual: OtherWay = { kind: 'support', element: useful.favourable[0], favourable: useful.favourable, unfavourable: useful.unfavourable }
  if (!backed && helpers <= 1) {
    const way = followed(dmEl, points, base.season.element)
    // Without the hour a root may still be hiding, so nothing is sure.
    if (!helpers && !rooted && hourKnown) {
      chart = 'follow'
      ;({ favourable, unfavourable } = way)
      other = usual
    } else other = way
  } else if (base.supportPercent >= 80) {
    const against = [...outside, ...pillars.map((p) => mainOf(p.branch))].filter((e) => e !== dmEl && e !== resource).length
    if (against <= 1) {
      // 從旺: rank and money both go against the current (滴天髓闡微).
      const way: OtherWay = { kind: 'self', element: dmEl, favourable: [dmEl, resource, ...(points.Resource < THIN ? [GENERATES[dmEl]] : [])], unfavourable: [controllerOf(dmEl), CONTROLS[dmEl]] }
      if (hourKnown) {
        chart = 'self'
        ;({ favourable, unfavourable } = way)
        other = usual
      } else other = way
    }
  }
  const turned = chart === 'ordinary' && !other ? turnsInto(pillars) : null
  if (turned) other = { kind: 'transform', element: turned, favourable: [turned, generatorOf(turned)], unfavourable: [controllerOf(turned)] }

  // 3. Cold and heat.
  let climate: HelpResult['climate']
  const season = '亥子丑'.includes(base.season.branch) ? 'cold' : '巳午未'.includes(base.season.branch) ? 'hot' : null
  if (chart === 'ordinary' && season) {
    const element: Element = season === 'cold' ? 'Fire' : 'Water'
    if (johuStems(day.stem, base.season.branch).slice(0, 2).some((s) => STEM_INFO[s].element === element)) {
      const enough = ofElement(element) >= CLIMATE_ENOUGH
      const gentle = unfavourable.includes(element)
      const rest = favourable.filter((e) => e !== element)
      // Among the others, what puts the first one out comes last.
      const quenches = (e: Element) => (CONTROLS[e] === element ? 1 : 0)
      if (!enough) favourable = [element, ...rest.sort((a, b) => quenches(a) - quenches(b))]
      else if (gentle) favourable = [...favourable, element]
      unfavourable = unfavourable.filter((e) => e !== element)
      climate = { season, element, state: enough ? 'enough' : 'first', gentle }
    }
  }

  return { ...base, label, favourable, unfavourable, roots, settledBy, why: useful.why, chart, climate, other, before: base.favourable[0] }
}


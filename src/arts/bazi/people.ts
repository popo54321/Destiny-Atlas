// The people in a Bazi chart (ROADMAP J83; docs/world-2026/core/bazi.md, job 9): each has a place (a
// pillar) and a star (子平真詮 論宮分用神配六親, 淵海子平 for children). Three facts for each: is the star
// there, does its element help, is the place at peace. Facts only; the words are in peopleWords.ts.
// Nothing here says that anyone is ill, dies, leaves or is missing, and children are never counted.
import type { ChartResult } from '../../chart/engine/chart.ts'
import { STEM_INFO, type Branch, type Element, type Stem, type TenGod } from '../../core/ganzhi/index.ts'
import { isAdult } from '../../core/time/age.ts'
import { todayYmd } from '../../core/time/index.ts'
import type { PillarKey } from './pillars.ts'

export const PEOPLE = ['mother', 'father', 'siblings', 'partner', 'children'] as const
export type PersonKey = (typeof PEOPLE)[number]

export interface ChartPerson {
  key: PersonKey
  place: PillarKey
  /** The branch of the place; missing for the hour pillar of a birth with no time. */
  branch?: Branch
  /** The star that speaks for them, and where it stands; missing when the chart has none. */
  star?: { god: TenGod; stem: Stem; element: Element; pillar: PillarKey; hidden: boolean }
  /** Whether the star's element is one the chart needs. */
  tone: 'helps' | 'costs' | 'even' | 'none'
  /** A clash (六沖) on the place, a link (六合 or a frame), or neither. Both together settle each other (會合可以解沖). */
  peace: 'clash' | 'close' | 'calm'
}

const PLACE: Record<PersonKey, PillarKey> = { mother: 'month', father: 'month', siblings: 'month', partner: 'day', children: 'hour' }

/** The stars to look for, the first choice first; a group counts as one choice. */
function starsFor(key: PersonKey, female: boolean): TenGod[][] {
  switch (key) {
    case 'mother':
      return [['正印'], ['偏印']]
    case 'father':
      return [['偏财']]
    case 'siblings':
      return [['比肩', '劫财']]
    case 'partner':
      return female ? [['正官'], ['七杀']] : [['正财'], ['偏财']]
    case 'children':
      return female ? [['食神', '伤官']] : [['正官', '七杀']]
  }
}

/** Where a star stands: a visible stem counts before a hidden one, and its own place before the others. */
function find(chart: ChartResult, gods: TenGod[], place: PillarKey): ChartPerson['star'] {
  const pillars = [...chart.pillars].sort((a, b) => Number(b.key === place) - Number(a.key === place))
  for (const p of pillars) if (p.stemTenGod && gods.includes(p.stemTenGod)) return { god: p.stemTenGod, stem: p.stem, element: STEM_INFO[p.stem].element, pillar: p.key, hidden: false }
  for (const p of pillars) {
    const h = p.hidden.find((x) => gods.includes(x.tenGod))
    if (h) return { god: h.tenGod, stem: h.stem, element: h.element, pillar: p.key, hidden: true }
  }
  return undefined
}

export function peopleOf(chart: ChartResult, today: Date): ChartPerson[] {
  const { help, interactions } = chart.analysis
  const adult = isAdult(chart.input.date, todayYmd(today))
  return PEOPLE.filter((k) => adult || (k !== 'partner' && k !== 'children')).map((key) => {
    const place = PLACE[key]
    const star = starsFor(key, chart.input.gender === 'female').map((g) => find(chart, g, place)).find(Boolean)
    const here = interactions.filter((r) => r.pillars.includes(place))
    const clash = here.some((r) => r.zh === '六沖')
    const close = here.some((r) => ['六合', '三合', '三會', '半合'].includes(r.zh))
    return {
      key,
      place,
      branch: chart.pillars.find((p) => p.key === place)?.branch,
      star,
      tone: !star ? 'none' : help.favourable.includes(star.element) ? 'helps' : help.unfavourable.includes(star.element) ? 'costs' : 'even',
      peace: clash === close ? 'calm' : clash ? 'clash' : 'close',
    }
  })
}

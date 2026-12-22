// The person's good and bad directions for the Lucky home page, from the Flying
// Stars art's own Eight Mansions working (八宅), so the two pages always agree.
// Pages may not reach inside an art's folder (structure.test.ts), so they come here.
import type { ChartResult } from '../../chart/engine/chart.ts'
import type { Lang } from '../../i18n/lang.ts'
import { solarYearMonth } from '../../core/luoshu/index.ts'
import { BAD_MANSIONS, FLIGHT, GOOD_MANSIONS, kuaProfile, periodOfYear, yearOverlay, type MansionStar, type Palace } from '../../arts/flyingstars/flyingstars.ts'
import { visitKinds } from '../../arts/flyingstars/home.ts'
import { FLYINGSTARS_WORDS } from '../../arts/flyingstars/words.ts'
import { PLAIN_FS_VIEW } from '../../arts/flyingstars/plainView.ts'

export type { MansionStar, Palace }

export interface DirectionRow {
  star: MansionStar
  palace: Palace
  /** The direction: "North-east". */
  dir: string
  /** What it brings, in a few plain words. */
  meaning: string
  /** The star's Chinese name: 生氣. */
  zh: string
}

export interface PersonDirections {
  /** The feng shui year (it starts on about 4 February). */
  solarYear: number
  male: boolean
  good: DirectionRow[]
  bad: DirectionRow[]
}

export function personDirections(chart: ChartResult, lang: Lang): PersonDirections {
  const kua = kuaProfile(solarYearMonth(chart.utcMillis).year, chart.input.gender)
  const fs = FLYINGSTARS_WORDS[lang]
  const row = (star: MansionStar): DirectionRow => ({ star, palace: kua.dirs[star], dir: fs.palace[kua.dirs[star]], meaning: PLAIN_FS_VIEW[lang].mansion[star], zh: fs.mansion[star].zh })
  return { solarYear: kua.solarYear, male: kua.gender === 'male', good: GOOD_MANSIONS.map(row), bad: BAD_MANSIONS.map(row) }
}

/** How Thai custom sees a direction: a favourite, accepted, or not mentioned. */
export type ThaiView = 'favours' | 'accepts' | 'silent'
export interface Settled {
  star: MansionStar
  palace: Palace
  dir: string
  thai: ThaiView
}
export interface Agreement {
  /** The best direction for this that is good in feng shui and that Thai custom does not avoid, then the next one. */
  picks: Settled[]
  /** West is a good direction for the person in feng shui, though Thai custom avoids it. */
  west: MansionStar | null
}

// Thai custom as told in the tips sleeping-direction and house-facing (thai.ts, with their sources).
const THAI = {
  bed: { favours: ['E', 'N'], accepts: ['S'], avoid: ['W'], order: ['tianYi', 'yanNian', 'fuWei', 'shengQi'] },
  door: { favours: ['N', 'E'], accepts: [], avoid: ['W'], order: ['shengQi', 'tianYi', 'yanNian', 'fuWei'] },
} as const satisfies Record<string, { favours: readonly Palace[]; accepts: readonly Palace[]; avoid: readonly Palace[]; order: readonly MansionStar[] }>

/** Bed (where the head points) and front door (which way it faces) where feng shui and Thai custom agree for this person. */
export function agree(d: PersonDirections, use: 'bed' | 'door'): Agreement {
  const rule = THAI[use]
  const has = (xs: readonly Palace[], p: Palace) => xs.includes(p)
  const view = (p: Palace): ThaiView => (has(rule.favours, p) ? 'favours' : has(rule.accepts, p) ? 'accepts' : 'silent')
  const rank = { favours: 0, accepts: 1, silent: 2 }
  const picks = rule.order
    .map((star) => d.good.find((g) => g.star === star)!)
    .filter((g) => !has(rule.avoid, g.palace))
    .map((g) => ({ star: g.star, palace: g.palace, dir: g.dir, thai: view(g.palace) }))
    .sort((a, b) => rank[a.thai] - rank[b.thai])
  return { picks: picks.slice(0, 2), west: d.good.find((g) => g.palace === 'W')?.star ?? null }
}

export interface DisturbedSide {
  palace: Palace
  dir: string
  /** What to do about it, in plain words. */
  notes: string[]
  /** The Grand Duke (太歲) is here, so a desk should not face it this year. */
  notToFace: boolean
}
export interface DisturbedYear {
  year: number
  sides: DisturbedSide[]
}

const DISTURBS = ['five', 'two', 'taiSui', 'breaker', 'sanSha']

/** The sides of any home to leave alone in a feng shui year (from about 4 February). */
export function disturbedSides(year: number, lang: Lang): DisturbedYear {
  const o = yearOverlay(year)
  const pv = PLAIN_FS_VIEW[lang]
  const sides = FLIGHT.filter((p) => p !== 'C').flatMap((palace) => {
    const kinds = visitKinds(null, palace, o.board[palace], periodOfYear(year), o.afflictions, 'year').filter((k) => DISTURBS.includes(k))
    return kinds.length ? [{ palace, dir: FLYINGSTARS_WORDS[lang].palace[palace], notes: kinds.map((k) => pv.visit[k]('year')), notToFace: kinds.includes('taiSui') }] : []
  })
  return { year, sides }
}

/** This year's sides, and from December the coming year's too, so there is time to plan. */
export function disturbedNow(today: Date, lang: Lang): DisturbedYear[] {
  const { year } = solarYearMonth(today.getTime())
  const soon = solarYearMonth(today.getTime() + 66 * 86_400_000).year
  return (soon > year ? [year, soon] : [year]).map((y) => disturbedSides(y, lang))
}

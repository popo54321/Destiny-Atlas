// Bazi's daily reading of one person (ROADMAP J83, in the frame of J75, arts/daily.types.ts). The day's
// two characters are read against the person's own chart, as flow.ts reads a year or a month:
//   A. the stem: which of the five sides of life it brings, and whether that side helps this chart (喜忌);
//   B. the branch: a clash or a link with the day the person was born on, and their own stars (神煞);
//   C. the month's two characters, which stay for weeks and only break a tie.
// None of it moves the day's grade, which rests on the almanac and the whole pillar (rateDay.ts).
import { Solar } from 'lunar-typescript'
import type { DayCtx } from '../../calendar/gooddays/types.ts'
import { BRANCH_INFO, STEMS, tenGod, clashes, type Branch, type Stem, type TenGod } from '../../core/ganzhi/index.ts'
import { isAdult } from '../../core/time/age.ts'
import type { AreaSigns, ArtDaily, DailyArea } from '../daily.types.ts'
import { BEST_SIDE, BEST_STAR, HOW, SAY, SIDE_DAY, type DayStar } from './dailyTexts.ts'
import { meetPillar } from './flow.ts'
import { sidesThatHelp } from './reading.ts'
import { starBranches } from './stars.ts'
import { STRUCTURE_OF, type Structure } from './strength.ts'

/** The day's stars in the order they are used for "best": the rarer ones first. */
const STARS: DayStar[] = ['驛馬', '文昌', '桃花', '祿神', '將星', '天乙貴人']

const mainGod = (dm: Stem, b: Branch): TenGod => tenGod(dm, BRANCH_INFO[b].hidden[0])

export function baziDaily(ctx: DayCtx): ArtDaily | null {
  const p = ctx.person
  if (!p) return null
  const { year, month, day } = ctx.date
  const l = Solar.fromYmdHms(year, month, day, 12, 0, 0).getLunar()
  const stem = l.getDayGan() as Stem
  const branch = l.getDayZhi() as Branch
  const [mStem, mBranch] = [...l.getMonthInGanZhiExact()] as [Stem, Branch]
  const dm = p.chart.dayMaster
  const helps = sidesThatHelp(dm.element, p.strength)
  const f = meetPillar(stem, branch, p.pillars, p.strength)
  const side = STRUCTURE_OF[f.stemTenGod]
  const other = STRUCTURE_OF[f.branchTenGod]
  const adult = isAdult(p.birth, ctx.date)
  const partner: Structure = p.chart.input.gender === 'female' ? 'Influence' : 'Wealth'
  const clash = clashes(branch, p.dayBranch)
  const joins = !clash && f.relations.some((r) => ['six-combine', 'three-harmony', 'directional', 'half-three-harmony'].includes(r.type) && r.with.includes('day'))
  const stars = STARS.filter((z) => starBranches(z, p.pillars).includes(branch))

  const areas: Partial<Record<DailyArea, AreaSigns>> = {}
  const sign = (a: DailyArea, lean: 1 | -1, why: ArtDaily['term']) => {
    const s = (areas[a] ??= { day: [], slow: 0, why: [] })
    s.day.push(lean)
    s.why.push(why)
  }
  const bring = (a: DailyArea, k: Structure, love = false) => {
    if (side === k || other === k) sign(a, helps[k] ? 1 : -1, love ? SAY.partner(helps[k]) : SAY.side(k, helps[k]))
  }
  bring('money', 'Wealth')
  if (f.stemTenGod === '劫财' && !helps.Companion) sign('money', -1, SAY.rivals)
  if (stars.includes('祿神')) sign('money', 1, SAY.star('祿神'))
  bring('work', 'Influence')
  if (stars.includes('將星')) sign('work', 1, SAY.star('將星'))
  if (adult) bring('love', partner, true)
  if (clash) sign('love', -1, SAY.clash)
  if (joins) sign('love', 1, SAY.joins)
  if (stars.includes('桃花')) sign('love', 1, SAY.star('桃花'))

  // The month's own sides, the same for weeks.
  const monthSides = new Set([STRUCTURE_OF[tenGod(dm.stem, mStem)], STRUCTURE_OF[mainGod(dm.stem, mBranch)]])
  for (const [a, k] of [['money', 'Wealth'], ['work', 'Influence'], ['love', partner]] as const) {
    if (!monthSides.has(k) || (a === 'love' && !adult)) continue
    const s = (areas[a] ??= { day: [], slow: 0, why: [] })
    s.slow += helps[k] ? 1 : -1
    s.why.push(SAY.month(a === 'love' ? 'partner' : k, helps[k]))
  }

  // The two days of one element stand side by side and come back after ten, so the wording moves on each time.
  const at = STEMS.indexOf(stem)
  const turn = Math.floor((Date.UTC(year, month - 1, day) / 86_400_000 - at) / 10) + (at % 2)
  const own = clash ? 'clash' : stars[0]
  const best = own ? BEST_STAR[own] : BEST_SIDE[other][helps[other] ? 'helps' : 'costs']
  const pillars = Object.fromEntries(p.pillars.map((x) => [x.key, x.branch]))
  const yBranch = l.getYearInGanZhiExact()[1] as Branch
  return {
    lead: { text: SIDE_DAY[side][helps[side] ? 'helps' : 'costs'][turn % 3], why: SAY.because(stem, side, helps[side]) },
    best: { text: best.lines[turn % 2], small: best.small, why: own ? SAY.star(own) : SAY.side(other, helps[other]), area: best.area },
    areas,
    needsTime: !p.timeKnown || undefined,
    term: HOW.term(`${stem}${branch}`, f.stemTenGod, f.branchTenGod, [...(clash ? [`沖${pillars.day}`] : []), ...stars]),
    how: [HOW.rules, ...(branch === mBranch && branch === yBranch ? [HOW.three(branch)] : []), ...(p.timeKnown ? [] : [HOW.noTime])],
  }
}

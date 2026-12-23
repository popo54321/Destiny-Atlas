// Korean Saju's daily reading of one person (일진; ROADMAP J88; docs/world-2026/core/korean.md, rule 2):
//   1. The day pillar's top sign against the person's day stem gives the day's subject (십성).
//   2. The pillar against the chart by the rule for years and months (pillarMeets) says whether it helps.
//   3. The day's bottom sign against the person's own day sign adds a line about people and plans.
// The best hours are the Korean hour table's, which the pages already show. None of it moves the day's grade.
import { STEM_INFO, tenGod, type TenGod } from '../../core/ganzhi/index.ts'
import { animalOf, branchRelation } from '../../match/branches.ts'
import { isAdult } from '../../core/time/age.ts'
import type { DayCtx } from '../../calendar/gooddays/types.ts'
import { STRUCTURE_OF, type Structure } from '../bazi/strength.ts'
import type { AreaSigns, ArtDaily, DailyArea } from '../daily.types.ts'
import { dayPillar } from './almanac.ts'
import { pillarMeets } from './daeun.ts'
import { DAY_KIND, HOW, MEETING, SAY, type Lean, type Meeting } from './dailyTexts.ts'
import { godKo, gzKo } from './korean.ts'
import { chartOf } from './yearAhead.ts'
import { loveStars } from './when.ts'

/** The part of everyday life each side of a chart speaks to. */
const AREA_OF: Record<Structure, DailyArea> = { Companion: 'work', Output: 'work', Wealth: 'money', Influence: 'work', Resource: 'work' }
const MEETING_LEAN: Record<Meeting, Lean> = { combine: 1, trine: 1, clash: -1, wonjin: -1, same: 0 }

export function sajuDaily(ctx: DayCtx): ArtDaily | null {
  if (!ctx.person) return null
  const c = chartOf(ctx.person)
  const { year, month, day } = ctx.date
  const { stem, branch } = dayPillar(year, month, day)
  const god: TenGod = tenGod(c.dm, stem)
  const side = STRUCTURE_OF[god]
  const kind = DAY_KIND[god]

  // The whole pillar's verdict; when that is mixed, its top sign alone, since that is the day's subject.
  const { verdict } = pillarMeets(c, stem, branch)
  const el = STEM_INFO[stem].element
  const { yongsin, huisin, gisin, gusin } = c.yongsin
  const lean: Lean = verdict === 'favourable' ? 1 : verdict === 'challenging' ? -1 : el === yongsin || el === huisin ? 1 : el === gisin || el === gusin ? -1 : 0

  const areas: Partial<Record<DailyArea, AreaSigns>> = {}
  const add = (a: DailyArea, n: Lean, why: AreaSigns['why'][number]) => {
    const s = (areas[a] ??= { day: [], slow: 0, why: [] })
    if (n) s.day.push(n)
    s.why.push(why)
  }
  // A rivals day (겁재) takes money out unless the elements help; then it is a day to dare.
  const rivals = god === '劫财' && lean < 1
  const area = rivals ? 'money' : AREA_OF[side]
  add(area, rivals ? -1 : lean, rivals ? SAY.rivals : SAY.area(area, lean))
  if (loveStars(c.gender).includes(god) && isAdult(ctx.person.birth, ctx.date)) add('love', lean, SAY.area('love', lean))

  const mine = c.pillars.find((p) => p.key === 'day')!.branch
  const rel = mine === branch ? 'same' : branchRelation(mine, branch, true)
  const meeting = rel in MEETING ? (rel as Meeting) : null
  const animal = (b: typeof branch) => ({ en: animalOf(b, 'en'), th: animalOf(b, 'th') })
  if (meeting && meeting !== 'same') add('love', MEETING_LEAN[meeting], SAY.meets(meeting, animal(branch), animal(mine)))

  // The same kind of day comes back after ten days; its two lines take turns.
  const round = Math.floor(Date.UTC(year, month - 1, day) / 864_000_000) % 2
  const { timeKnown } = ctx.person
  return {
    lead: { text: meeting ? { en: `${kind.about.en} ${MEETING[meeting].en}`, th: `${kind.about.th} ${MEETING[meeting].th}` } : kind.about, why: SAY.because(el, side) },
    best: { text: lean < 0 ? kind.small : kind.good[round], small: kind.small, why: SAY.mark(lean), area },
    areas,
    needsTime: !timeKnown || undefined,
    term: HOW.term(gzKo(stem, branch), godKo(god)),
    how: [HOW.rules, ...(timeKnown ? [] : [HOW.noTime])],
  }
}

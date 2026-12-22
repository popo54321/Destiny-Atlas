// Korean Saju's 대운 (大運, ten-year luck) and 세운 (歲運, the year's pillar): how each outside
// pillar meets the chart, judged against the 용신 and 희신 (via arts/bazi/flow.ts), with its 십성,
// 12운성, 신살, relations and, for a year, 삼재. chart.ts builds the 대운 list with daeunOf.
import type { ChartResult } from '../../chart/engine/chart.ts'
import { lifeStage } from '../../chart/engine/chart.ts'
import type { SimplePillar } from '../bazi/pillars.ts'
import { assessPillar, yearGanZhi, type Verdict } from '../bazi/flow.ts'
import { BRANCH_INFO, STEM_INFO, tenGod, type Branch, type Element, type Stem } from '../../core/ganzhi/index.ts'
import type { SajuChart, Yongsin } from './chart.types.ts'
import { mainQi } from './korean.ts'
import { flowLinks, flowRelations } from './relations.ts'
import { samjaeOf, shinsal12 } from './sinsal.ts'
import type { Daeun, SeunYear } from './daeun.types.ts'

export type { Daeun, SeunYear } from './daeun.types.ts'

/**
 * A year or ten-year stretch is judged by the elements it brings, as 용신 reading does: its stem
 * counts 1 and its branch 1.5, for (용신, 희신) or against (기신, 구신). Its clashes and combinations
 * with the birth chart move the result by half a point at most, so they can tip a year and never
 * make one: before, any clash was enough, and 47 years in 100 came out hard against 16 good.
 * Easy or hard takes 2 points: both elements, or the branch with the relations behind it.
 */
export function sajuVerdict(score: number, stem: Stem, branch: Branch, y: Yongsin): Verdict {
  const of = (e: Element) => (e === y.yongsin || e === y.huisin ? 1 : e === y.gisin || e === y.gusin ? -1 : 0)
  const elements = of(STEM_INFO[stem].element) + 1.5 * of(BRANCH_INFO[branch].element)
  const total = elements + Math.max(-0.5, Math.min(0.5, score - elements))
  return total >= 2 ? 'favourable' : total <= -2 ? 'challenging' : 'mixed'
}

/** The 대운 list: the shared engine's luck pillars with 대운수, ages and verdicts in Saju's terms. */
export function daeunOf(base: ChartResult, simple: SimplePillar[], yong: Yongsin): Daeun {
  const dm = base.dayMaster.stem
  const year = simple.find((p) => p.key === 'year')!
  const sa = base.luck.startAfter
  const daeunsu = Math.max(1, Math.round(sa.years + sa.months / 12 + sa.days / 365))
  const y = base.input.date.year
  const pseudo = { ...base.analysis.strength, favourable: [yong.yongsin, yong.huisin], unfavourable: [yong.gisin, yong.gusin] }
  return {
    forward: base.luck.forward,
    daeunsu,
    startDate: base.luck.startDate,
    pillars: base.luck.pillars.map((l, i) => {
      const a = assessPillar(l.stem, l.branch, simple, pseudo)
      return {
        index: l.index,
        stem: l.stem,
        branch: l.branch,
        stemGod: l.stemTenGod,
        branchGod: tenGod(dm, mainQi(l.branch)),
        stage: lifeStage(dm, l.branch),
        byYear: shinsal12(year.branch, l.branch),
        startYear: l.startYear,
        endYear: l.endYear,
        ageMan: daeunsu + 10 * i,
        ageKorean: l.startYear - y + 1,
        verdict: sajuVerdict(a.score, l.stem, l.branch, yong),
        relations: flowRelations(l.branch, a.relations, simple),
        links: flowLinks(l.branch, a.relations, simple),
      }
    }),
  }
}

/** What an outside pillar (a year's 세운 or a month's 월운) is to the person. */
type OutsidePillar = Pick<SeunYear, 'stem' | 'branch' | 'stemGod' | 'branchGod' | 'verdict' | 'relations' | 'links'>

/** One outside pillar against the chart: its 십성, its clashes and combinations, and the verdict by 용신 and 희신. */
export function pillarMeets(c: SajuChart, stem: Stem, branch: Branch): OutsidePillar {
  const simple: SimplePillar[] = c.pillars.map((p) => ({ key: p.key, stem: p.stem, branch: p.branch }))
  const pseudo = { ...c.base.analysis.strength, favourable: [c.yongsin.yongsin, c.yongsin.huisin], unfavourable: [c.yongsin.gisin, c.yongsin.gusin] }
  const a = assessPillar(stem, branch, simple, pseudo)
  return {
    stem,
    branch,
    stemGod: tenGod(c.dm, stem),
    branchGod: tenGod(c.dm, mainQi(branch)),
    verdict: sajuVerdict(a.score, stem, branch, c.yongsin),
    relations: flowRelations(branch, a.relations, simple),
    links: flowLinks(branch, a.relations, simple),
  }
}

/** 세운 (歲運): how a calendar year's pillar meets the chart. Years turn at 입춘 in saju. */
export function seun(c: SajuChart, from: number, count: number): SeunYear[] {
  const y0 = c.base.input.date.year
  const yearB = c.pillars.find((p) => p.key === 'year')!.branch
  const dayB = c.pillars.find((p) => p.key === 'day')!.branch
  const out: SeunYear[] = []
  for (let y = from; y < from + count; y++) {
    const { stem, branch } = yearGanZhi(y)
    out.push({
      ...pillarMeets(c, stem, branch),
      year: y,
      stage: lifeStage(c.dm, branch),
      byYear: shinsal12(yearB, branch),
      byDay: shinsal12(dayB, branch),
      samjae: samjaeOf(yearB, branch),
      ageKorean: y - y0 + 1,
    })
  }
  return out
}

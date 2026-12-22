// Bazi in the Life periods view (src/lifeperiods/): its long stretches of life.
import { assessPillar } from './flow.ts'
import { PLAIN_LUCK } from './plainLuck.ts'
import { decYmd, VERDICT_TONE } from '../../lifeperiods/scale.ts'
import type { SimplePillar } from './pillars.ts'
import type { ChartResult } from '../../chart/engine/chart.ts'
import type { ArtPeriods, LpContext, LpStretch } from '../../lifeperiods/types.ts'

function read(c: ChartResult, { w, lang }: LpContext): LpStretch[] {
  const pillars: SimplePillar[] = c.pillars.map((p) => ({ key: p.key, stem: p.stem, branch: p.branch }))
  const god = PLAIN_LUCK[lang].godShort
  const first = decYmd(c.luck.startDate)
  return c.luck.pillars.map((lp) => {
    const from = first + 10 * (lp.index - 1)
    const a = assessPillar(lp.stem, lp.branch, pillars, c.analysis.strength)
    return { from, to: from + 10, plain: w.halves(god[lp.stemTenGod], god[lp.branchTenGod]), term: w.terms.bazi(lp.stem + lp.branch), tone: VERDICT_TONE[a.verdict] }
  })
}

export const baziPeriods: ArtPeriods = {
  name: {
    en: { name: 'Bazi', kind: 'ten-year stretches', term: '大運' },
    th: { name: 'ดวงจีน', kind: 'ช่วงละสิบปี', term: '大運' },
  },
  read,
}

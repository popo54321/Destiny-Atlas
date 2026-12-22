// Korean Saju in the Life periods view (src/lifeperiods/): its long stretches of life.
import { PLAIN_LUCK } from '../bazi/plainLuck.ts'
import { sajuChart } from './chart.ts'
import { decYmd, VERDICT_TONE } from '../../lifeperiods/scale.ts'
import type { ChartResult } from '../../chart/engine/chart.ts'
import type { ArtPeriods, LpContext, LpStretch } from '../../lifeperiods/types.ts'

function read(c: ChartResult, { w, lang }: LpContext): LpStretch[] {
  const s = sajuChart(c)
  const god = PLAIN_LUCK[lang].godShort
  const first = decYmd(s.daeun.startDate)
  return s.daeun.pillars.map((p, i) => {
    const from = first + 10 * i
    return { from, to: from + 10, plain: w.halves(god[p.stemGod], god[p.branchGod]), term: w.terms.saju(p.stem + p.branch), tone: VERDICT_TONE[p.verdict] }
  })
}

export const sajuPeriods: ArtPeriods = {
  name: {
    en: { name: 'Korean Saju', kind: 'ten-year stretches', term: '대운 大運' },
    th: { name: 'ซาจู (เกาหลี)', kind: 'ช่วงละสิบปี', term: '대운 大運' },
  },
  read,
}

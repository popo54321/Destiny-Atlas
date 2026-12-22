// Zi Wei Dou Shu in the Life periods view (src/lifeperiods/): its long stretches of life.
import { ziweiChart } from './chart.ts'
import type { ChartResult } from '../../chart/engine/chart.ts'
import type { ArtPeriods, LpContext, LpStretch } from '../../lifeperiods/types.ts'

function read(c: ChartResult, { w }: LpContext): LpStretch[] | null {
  const z = ziweiChart(c)
  if (!z) return null
  // Nominal ages: 1 in the lunar year of birth. A lunar year starts in late January or February.
  const at = (age: number) => z.input.lunarYear + age - 1 + 0.1
  return z.palaces
    .filter((p) => p.decade)
    .sort((a, b) => a.decade!.start - b.decade!.start)
    .map((p) => ({ from: at(p.decade!.start), to: at(p.decade!.end + 1), plain: w.focus[p.name], term: w.terms.ziwei(p.name), tone: 'neutral' as const }))
}

export const ziweiPeriods: ArtPeriods = {
  name: {
    en: { name: 'Zi Wei Dou Shu', kind: 'ten-year stretches', term: '大限' },
    th: { name: 'จื่อเวยโต้วซู่', kind: 'ช่วงละสิบปี', term: '大限' },
  },
  read,
  needsTime: true,
}

// Thai astrology in the Life periods view (src/lifeperiods/): its long stretches of life.
import { thaiOf } from './thai.ts'
import { decYmd } from '../../lifeperiods/scale.ts'
import type { ChartResult } from '../../chart/engine/chart.ts'
import type { ArtPeriods, LpContext, LpStretch } from '../../lifeperiods/types.ts'

function read(c: ChartResult, { w, today }: LpContext): LpStretch[] | null {
  return thaiOf(c, today)?.mahaRound.map((r) => ({ from: decYmd(r.start), to: decYmd(r.end), plain: w.maha[r.lord], term: w.terms.thai(r.lord), tone: 'neutral' as const })) ?? null
}

export const thaiPeriods: ArtPeriods = {
  name: {
    en: { name: 'Thai astrology', kind: 'chapters, each ruled by a planet', term: 'ดาวเสวยอายุ, มหาทักษา' },
    th: { name: 'โหราศาสตร์ไทย', kind: 'ช่วงยาวที่มีดาวเป็นเจ้าของ', term: 'ดาวเสวยอายุ มหาทักษา' },
  },
  read,
}

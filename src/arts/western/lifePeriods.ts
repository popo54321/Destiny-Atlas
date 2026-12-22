// Western astrology in the Life periods view (src/lifeperiods/): its long stretches of life.
import { progressed, westernFromChart } from './western.ts'
import { YEAR_MS } from '../../lifeperiods/scale.ts'
import type { ChartResult } from '../../chart/engine/chart.ts'
import type { ArtPeriods, LpContext, LpStretch } from '../../lifeperiods/types.ts'

function read(c: ChartResult, { w, birth, end }: LpContext): LpStretch[] {
  const natal = westernFromChart(c)
  const t0 = natal.utc.getTime()
  const signAt = (age: number) => progressed(natal, new Date(t0 + age * YEAR_MS)).sun.sign
  const out: LpStretch[] = []
  let from = 0
  let sign = signAt(0)
  // The progressed Sun moves about a degree a year, so it changes sign every thirty years or so.
  for (let age = 0.25; birth + age <= end; age += 0.25) {
    const s = signAt(age)
    if (s === sign) continue
    out.push({ from: birth + from, to: birth + age, plain: w.sign[sign], term: w.terms.western(sign), tone: 'neutral' })
    from = age
    sign = s
  }
  out.push({ from: birth + from, to: end, plain: w.sign[sign], term: w.terms.western(sign), tone: 'neutral' })
  return out
}

export const westernPeriods: ArtPeriods = {
  name: {
    en: { name: 'Western astrology', kind: 'long moods, about thirty years each', term: 'progressed Sun' },
    th: { name: 'โหราศาสตร์ตะวันตก', kind: 'เรื่องที่ใส่ใจในช่วงนั้น ช่วงละราวสามสิบปี', term: 'ดาวอาทิตย์โปรเกรส' },
  },
  read,
}

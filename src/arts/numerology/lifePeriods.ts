// Numerology in the Life periods view (src/lifeperiods/): its long stretches of life.
import { dateNumbers, single } from './numerology.ts'
import { NUMEROLOGY_WORDS } from './words.ts'
import { pick } from '../../i18n/lang.ts'
import type { ChartResult } from '../../chart/engine/chart.ts'
import type { ArtPeriods, LpContext, LpStretch } from '../../lifeperiods/types.ts'

function read(c: ChartResult, { w, lang, birth, end }: LpContext): LpStretch[] {
  const short = pick(NUMEROLOGY_WORDS, lang).plain.shortTheme
  return dateNumbers(c.input.date).pinnacles.map((p, i) => ({
    from: birth + p.from,
    to: p.to === null ? end : birth + p.to,
    plain: short[single(p.number.value)],
    term: w.terms.numerology(i + 1, p.number.value),
    tone: 'neutral' as const,
  }))
}

export const numerologyPeriods: ArtPeriods = {
  name: {
    en: { name: 'Numerology', kind: 'four big chapters', term: 'pinnacles' },
    th: { name: 'เลขศาสตร์', kind: 'ชีวิตสี่ช่วง', term: 'โอกาสของช่วงนี้' },
  },
  read,
}

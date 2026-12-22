// Nine Star Ki in the Life periods view (src/lifeperiods/): its long stretches of life.
import { CYCLE_JA, CYCLE_KIND, PALACE_JA, board, nineStarChart, palaceOf, yearStar } from './ninestar.ts'
import { NINESTAR_WORDS } from './words.ts'
import { pick } from '../../i18n/lang.ts'
import type { ChartResult } from '../../chart/engine/chart.ts'
import type { ArtPeriods, LpContext, LpStretch } from '../../lifeperiods/types.ts'

const NS_TONE = { good: 'good', rest: 'rest', care: 'mixed' } as const

function read(c: ChartResult, { w, lang, end }: LpContext): LpStretch[] {
  const ns = nineStarChart(c)
  const plain = pick(NINESTAR_WORDS, lang).periodPlain
  const out: LpStretch[] = []
  // A Nine Star year starts at 立春, about 4 February.
  for (let y = ns.solarYear; y + 0.09 < end; y++) {
    const p = palaceOf(board(yearStar(y)), ns.honmei)
    out.push({ from: y + 0.09, to: y + 1.09, plain: plain[p].short, term: w.terms.ninestar(PALACE_JA[p], CYCLE_JA[p]), tone: NS_TONE[CYCLE_KIND[p]] })
  }
  return out
}

export const ninestarPeriods: ArtPeriods = {
  name: {
    en: { name: 'Nine Star Ki', kind: 'a round of nine years', term: '九星 nine-year cycle' },
    th: { name: 'เก้าดาว', kind: 'รอบละเก้าปี', term: '九星 รอบเก้าปี' },
  },
  read,
  yearly: true,
}

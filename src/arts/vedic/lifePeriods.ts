// Indian astrology in the Life periods view (src/lifeperiods/): its long stretches of life.
import { vedicFromChart, strength as grahaStrength } from './reading.ts'
import { VEDIC_WORDS } from './words.ts'
import { pick } from '../../i18n/lang.ts'
import { decMs } from '../../lifeperiods/scale.ts'
import type { ChartResult } from '../../chart/engine/chart.ts'
import type { ArtPeriods, LpContext, LpStretch } from '../../lifeperiods/types.ts'

const STRENGTH_TONE = { strong: 'good', mixed: 'mixed', weak: 'hard' } as const

function read(c: ChartResult, { w, lang, birth }: LpContext): LpStretch[] {
  const v = vedicFromChart(c)
  const plain = pick(VEDIC_WORDS, lang).planetPlain
  return v.dasha.mahas.map((m) => ({
    from: Math.max(birth, decMs(m.start)),
    to: decMs(m.end),
    plain: plain[m.lord].short,
    term: w.terms.vedic(m.lord),
    tone: STRENGTH_TONE[grahaStrength(v, m.lord)],
  }))
}

export const vedicPeriods: ArtPeriods = {
  name: {
    en: { name: 'Indian astrology', kind: 'chapters, each ruled by a planet', term: 'Vimshottari mahadasha' },
    th: { name: 'โหราศาสตร์อินเดีย', kind: 'ช่วงยาวที่มีดาวเป็นเจ้าของ', term: 'มหาทศา (วิมโศตตรี)' },
  },
  read,
}

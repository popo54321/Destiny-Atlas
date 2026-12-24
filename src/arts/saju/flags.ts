// Korean Saju's green and red flags (systems/flags.ts): the stem of the birth day. Bazi reads the same stem.
import { pick } from '../../i18n/lang.ts'
import { flagText } from '../../systems/flagLine.ts'
import type { FlagLine, ReadFlags } from '../../systems/flags.types.ts'
import { STEM_CARE_TH } from '../bazi/flagWords.ts'
import { SAJU_WORDS } from './words.ts'

export const sajuFlags: ReadFlags = (x) => {
  const { stem } = x.saju().base.dayMaster
  const me = pick(SAJU_WORDS, x.lang).dayMaster[stem]
  // Bazi's day can differ from the Korean one near midnight; only the same stem is said once.
  const line = (text: string): FlagLine => ({ text: flagText(text), from: 'day', term: stem, ...(stem === x.base.dayMaster.stem ? { same: 'stem' } : {}) })
  return { good: [line(me.strengths)], care: [line(x.lang === 'th' ? STEM_CARE_TH[stem] : me.cautions)] }
}

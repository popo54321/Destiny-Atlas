// Bazi's green and red flags (systems/flags.ts): the stem of the birth day. Saju reads the same stem.
import { pick } from '../../i18n/lang.ts'
import { flagText } from '../../systems/flagLine.ts'
import type { FlagLine, ReadFlags } from '../../systems/flags.types.ts'
import { STEM_CARE_TH } from './flagWords.ts'
import { BAZI_WORDS } from './words.ts'

export const baziFlags: ReadFlags = (x) => {
  const { stem } = x.base.dayMaster
  const me = pick(BAZI_WORDS, x.lang).dayMaster[stem]
  const line = (text: string): FlagLine => ({ text: flagText(text), from: 'day', term: stem, same: 'stem' })
  return { good: [line(me.strengths)], care: [line(x.lang === 'th' ? STEM_CARE_TH[stem] : me.cautions)] }
}

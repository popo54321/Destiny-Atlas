// Zi Wei's green and red flags (systems/flags.ts): the main star of the life palace. It needs a birth time.
import { pick } from '../../i18n/lang.ts'
import { flagText } from '../../systems/flagLine.ts'
import type { FlagLine, ReadFlags } from '../../systems/flags.types.ts'
import { speakingMain } from './reading.ts'
import { ZIWEI_WORDS } from './words.ts'

export const ziweiFlags: ReadFlags = (x) => {
  const c = x.ziwei()
  const star = c && speakingMain(c, c.palaces.find((p) => p.name === '命宮')!)
  if (!star) return null
  const w = pick(ZIWEI_WORDS, x.lang)
  const line = (text: string): FlagLine => ({ text: flagText(text), from: 'star', term: w.mainStar[star].en })
  return { good: [line(w.plainStar[star].gift)], care: [line(w.plainStar[star].watch)] }
}

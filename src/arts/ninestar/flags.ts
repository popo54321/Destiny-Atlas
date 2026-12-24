// Nine Star Ki's green and red flags (systems/flags.ts): the main star.
import { pick } from '../../i18n/lang.ts'
import { flagText } from '../../systems/flagLine.ts'
import type { FlagLine, ReadFlags } from '../../systems/flags.types.ts'
import { NINESTAR_WORDS } from './words.ts'

export const ninestarFlags: ReadFlags = (x) => {
  const w = pick(NINESTAR_WORDS, x.lang)
  const { honmei } = x.nineStar()
  const me = w.starText[honmei]
  const line = (text: string): FlagLine => ({ text: flagText(text), from: 'star', term: w.starEn[honmei] })
  return { good: [line(me.strengths)], care: [line(me.watch)] }
}

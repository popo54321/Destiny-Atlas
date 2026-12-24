// The Tibetan art's green and red flags (systems/flags.ts): the animal of the birth year. Its second line is a habit to grow out of.
import { pick } from '../../i18n/lang.ts'
import { flagText } from '../../systems/flagLine.ts'
import type { FlagLine, ReadFlags } from '../../systems/flags.types.ts'
import { tibetanOf } from './tibetan.ts'
import { TIBETAN_WORDS } from './words.ts'

export const tibetanFlags: ReadFlags = (x) => {
  const me = tibetanOf(x.base)
  if (!me) return null
  const a = pick(TIBETAN_WORDS, x.lang).animals[me.animal]
  const line = (text: string): FlagLine => ({ text, from: 'year', term: a.name })
  // The habit and what to do about it stay together: "You do a lot for others" is no fault on its own.
  return { good: [line(flagText(a.is))], care: [line(a.grow.replace(/\.$/, ''))] }
}

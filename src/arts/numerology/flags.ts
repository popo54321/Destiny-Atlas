// Numerology's green and red flags (systems/flags.ts): the main number, from the birth date.
import { pick } from '../../i18n/lang.ts'
import { flagText } from '../../systems/flagLine.ts'
import type { FlagLine, ReadFlags } from '../../systems/flags.types.ts'
import { single } from './numerology.ts'
import { NUMEROLOGY_WORDS } from './words.ts'

export const numerologyFlags: ReadFlags = (x) => {
  const plain = pick(NUMEROLOGY_WORDS, x.lang).plain.p
  const n = x.numerology().date.lifePath.value
  const me = plain[n] ?? plain[single(n)]
  const line = (text: string): FlagLine => ({ text: flagText(text), from: 'number', term: String(n) })
  return { good: [line(me.strengths)], care: [line(me.watch)] }
}

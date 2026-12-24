// Indian astrology's green and red flags (systems/flags.ts): what the first strong planet brings, and what the first weak one asks for.
import { pick } from '../../i18n/lang.ts'
import { flagText } from '../../systems/flagLine.ts'
import type { FlagLine, ReadFlags } from '../../systems/flags.types.ts'
import { strength } from './reading.ts'
import { GRAHAS } from './vedic.ts'
import { VEDIC_WORDS } from './words.ts'

export const vedicFlags: ReadFlags = (x) => {
  const c = x.vedic()
  const w = pick(VEDIC_WORDS, x.lang)
  const lines = (k: 'strong' | 'weak'): FlagLine[] =>
    GRAHAS.filter((g) => strength(c, g) === k)
      .slice(0, 2)
      .map((g) => ({ text: flagText(w.planetPlain[g][k]), from: k, term: w.graha(g) }))
  return { good: lines('strong'), care: lines('weak') }
}

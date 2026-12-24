// Western astrology's green and red flags (systems/flags.ts): the Sun, Venus for love, and the work sign when the birth time is known.
import type { Sign } from '../../astro/ephemeris.ts'
import { pick } from '../../i18n/lang.ts'
import { flagText } from '../../systems/flagLine.ts'
import type { FlagFrom, FlagLine, ReadFlags } from '../../systems/flags.types.ts'
import type { Key } from './words.types.ts'
import { WESTERN_WORDS } from './words.ts'

export const westernFlags: ReadFlags = (x) => {
  const c = x.western()
  const w = pick(WESTERN_WORDS, x.lang)
  const sign = (key: string) => c.planets.find((p) => p.key === key)!.sign
  const parts: { from: FlagFrom; key: Key; sign: Sign }[] = [
    { from: 'heart', key: 'Sun', sign: sign('Sun') },
    { from: 'love', key: 'Venus', sign: sign('Venus') },
    ...(c.mc ? [{ from: 'work', key: 'Midheaven', sign: c.mc.sign } as const] : []),
  ]
  // Two parts in one sign say the same: the first says it.
  const own = parts.filter((p, i) => parts.findIndex((q) => q.sign === p.sign) === i)
  const lines = (side: 'gift' | 'shadow') =>
    own.map((p): FlagLine => ({ text: flagText(w.signText[p.sign][side]), from: p.from, term: x.lang === 'th' ? `${w.point[p.key]} ราศี${w.sign[p.sign].replace(/^ราศี/, '')}` : `${w.point[p.key]} in ${w.sign[p.sign]}` }))
  return { good: lines('gift'), care: lines('shadow') }
}

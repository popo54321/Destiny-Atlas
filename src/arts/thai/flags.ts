// Thai astrology's green and red flags (systems/flags.ts): the birth day, then the strongest and the weakest planet.
import { pick } from '../../i18n/lang.ts'
import { flagText } from '../../systems/flagLine.ts'
import type { FlagLine, ReadFlags } from '../../systems/flags.types.ts'
import type { ThaiPlanet } from './thai.ts'
import { dignityScore } from './weigh.ts'
import { THAI_WORDS } from './words.ts'

export const thaiFlags: ReadFlags = (x) => {
  const c = x.thai()
  if (!c) return null
  const w = pick(THAI_WORDS, x.lang)
  const day = w.weekday[c.weekday.planet]
  const phrase = (semi: string) => flagText(w.list(semi.split(/;\s*/)))
  const born = (text: string): FlagLine => ({ text: phrase(text), from: 'day', term: day.day })
  const ranked = [...c.planets].sort((a, b) => dignityScore(b) - dignityScore(a))
  const [top, low] = [ranked[0], ranked[ranked.length - 1]]
  const planet = (p: ThaiPlanet, side: 'gift' | 'watch', from: 'strong' | 'weak'): FlagLine => ({ text: flagText(w.plainBody[p.key][side]), from, term: w.body(p.key) })
  return {
    good: [born(day.strengths), ...(dignityScore(top) > 0 ? [planet(top, 'gift', 'strong')] : [])],
    care: [born(day.cautions), ...(dignityScore(low) < 0 ? [planet(low, 'watch', 'weak')] : [])],
  }
}

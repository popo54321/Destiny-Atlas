// Bazi's words on the Read together card (systems/togetherWords.ts puts them under `bazi`). The
// notes there that compare Bazi with Zi Wei, feng shui, Nine Star Ki and Saju stay in the shared
// file, because they use more than one art.
import type { Element, Stem } from '../../core/ganzhi/index.ts'
import { andList as list } from '../../core/text/index.ts'
import { ELEMENT_PLAIN } from './plain.ts'
import type { Verdict } from './flow.ts'
import type { HelpResult } from './helping.ts'
import type { StrengthLabel } from './strength.ts'

export interface BaziTogetherWords {
  dm: string
  dmValue: (stem: Stem, polarity: 'Yang' | 'Yin', el: Element) => string
  strength: string
  strengthValue: (label: StrengthLabel, percent: number, chart?: HelpResult['chart']) => string
  useful: string
  unhelpful: string
  usefulValue: (els: Element[]) => string
  elements: (els: Element[]) => string
  luck: string
  luckValue: (o: { gz: string; start: number; end: number; verdict: Verdict }) => string
}

/** What a strong or a weak element of your own means for you. */
const STRENGTH_PLAIN: Record<StrengthLabel, string> = {
  'Very strong': 'so give that energy plenty to do',
  Strong: 'so give that energy something to do',
  Balanced: 'so keep things as even as they are',
  Weak: 'so you do best with support',
  'Very weak': 'so you do best with plenty of support',
}
/** A ten-year stretch in the words the Life periods card uses. */
export const STRETCH_EN: Record<Verdict, string> = { favourable: 'good', mixed: 'mixed', challenging: 'needs care' }

export const BAZI_TOGETHER_EN: BaziTogetherWords = {
  dm: 'Your own element (日主)',
  dmValue: (stem, polarity, el) => `${el} (${polarity.toLowerCase()}, ${stem})`,
  strength: 'How strong that element is (旺衰)',
  strengthValue: (label, percent, chart) => `${label}, ${chart === 'follow' ? 'so you do best by joining what is already strong around you' : chart === 'self' ? 'so you do best by going your own way' : STRENGTH_PLAIN[label]}. ${Math.round(percent)}% of your chart backs it`,
  useful: 'Elements that help you (喜用)',
  usefulValue: (els) => list(els.map((e) => `${e} (${ELEMENT_PLAIN[e].means})`)),
  unhelpful: 'Elements to go easy on (忌)',
  elements: list,
  luck: 'These ten years (大運)',
  luckValue: (o) => `${o.start} to ${o.end}: ${STRETCH_EN[o.verdict]} (${o.gz})`,
}

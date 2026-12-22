// Korean Saju's words on the Read together card (systems/togetherWords.ts puts them under `saju`).
// The notes there that compare Saju with Bazi stay in the shared file, because they use both arts.
import type { Verdict } from '../bazi/flow.ts'
import { STEM_INFO, type Element, type Stem } from '../../core/ganzhi/index.ts'
import type { StrengthLabel } from '../bazi/strength.ts'
import { elKo } from './korean.ts'
import { VERDICT_PLAIN } from './plainTexts.ts'

export interface SajuTogetherWords {
  day: string
  dayValue: (stem: Stem, gz: string) => string
  strength: string
  strengthValue: (label: StrengthLabel, ko: string) => string
  useful: string
  usefulValue: (o: { yongsin: Element; method: '억부' | '조후'; huisin: Element; gisin: Element; gusin: Element }) => string
  luck: string
  luckValue: (o: { gz: string; start: number; end: number; verdict: Verdict }) => string
  samjae: string
  samjaeValue: (from: number, to: number) => string
}

/** What a strong or a weak element of your own means for you. */
const STRENGTH_PLAIN: Record<StrengthLabel, string> = {
  'Very strong': 'so give that energy plenty to do',
  Strong: 'so give that energy something to do',
  Balanced: 'so keep things as even as they are',
  Weak: 'so you do best with support',
  'Very weak': 'so you do best with plenty of support',
}

export const SAJU_TOGETHER_EN: SajuTogetherWords = {
  day: 'Your own element, from the day you were born (일주)',
  dayValue: (s, gz) => `${STEM_INFO[s].element} (${STEM_INFO[s].polarity.toLowerCase()}, ${gz})`,
  strength: 'How strong that element is (신강/신약)',
  strengthValue: (l, ko) => `${l}, ${STRENGTH_PLAIN[l]} (${ko})`,
  useful: 'Elements that help you (용신)',
  usefulValue: (o) => `${o.yongsin} first, then ${o.huisin}. Go easy on ${o.gisin} and ${o.gusin} (${elKo(o.yongsin)})`,
  luck: 'These ten years (대운)',
  luckValue: (o) => `${o.start} to ${o.end}: ${VERDICT_PLAIN[o.verdict]} (${o.gz})`,
  samjae: 'Three years to take care in (삼재)',
  samjaeValue: (a, b) => `${a} to ${b}`,
}

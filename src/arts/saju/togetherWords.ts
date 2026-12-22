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

export const SAJU_TOGETHER_EN: SajuTogetherWords = {
  day: 'Your birth-day sign (일주)',
  dayValue: (s, gz) => `${STEM_INFO[s].polarity} ${STEM_INFO[s].element} (${gz})`,
  strength: 'How strong your own element is (신강/신약)',
  strengthValue: (l, ko) => `${l} (${ko})`,
  useful: 'What helps you (용신)',
  usefulValue: (o) => `${o.yongsin} first, then ${o.huisin}. Go easy on ${o.gisin} and ${o.gusin} (용신 ${elKo(o.yongsin)}, by ${o.method})`,
  luck: 'These ten years (대운)',
  luckValue: (o) => `${o.start} to ${o.end}: ${VERDICT_PLAIN[o.verdict]} (${o.gz})`,
  samjae: 'Three years to take care in (삼재)',
  samjaeValue: (a, b) => `${a} to ${b}`,
}

// The words the Good days scorers write: reasons, warnings, best times, slot labels and slot notes.
// The rules (scores, which case applies) stay in each art's scorer and the wording in its own
// goodDaysWords files. Each art has four sets: the ordinary wording in English and Thai, used by
// calendar files, Export and Today, and the plain wording of the Good days screen in both, which leads
// with everyday words and keeps the art's term apart (term.ts). Newer arts pick their own words.
import type { Lang } from '../../i18n/lang.ts'
import { thaiList } from '../../i18n/thai.ts'
import { joinTermed, termOf, textOf, withTerm } from './term.ts'
import type { GoodDaysWords } from './words.types.ts'
import { BAZI_GD_EN } from '../../arts/bazi/goodDaysWords.ts'
import { BAZI_GD_TH } from '../../arts/bazi/goodDaysWords.th.ts'
import { BAZI_GD_PLAIN_EN } from '../../arts/bazi/goodDaysWords.plain.ts'
import { BAZI_GD_PLAIN_TH } from '../../arts/bazi/goodDaysWords.plain.th.ts'
import { THAI_GD_EN, THAI_GD_PLAIN_EN } from '../../arts/thai/goodDaysWords.ts'
import { THAI_GD_PLAIN_TH, THAI_GD_TH } from '../../arts/thai/goodDaysWords.th.ts'
import { WESTERN_GD_EN } from '../../arts/western/goodDaysWords.ts'
import { WESTERN_GD_TH } from '../../arts/western/goodDaysWords.th.ts'
import { WESTERN_GD_PLAIN_EN } from '../../arts/western/goodDaysWords.plain.ts'
import { WESTERN_GD_PLAIN_TH } from '../../arts/western/goodDaysWords.plain.th.ts'
import { NINESTAR_GD_EN, NINESTAR_GD_PLAIN_EN } from '../../arts/ninestar/goodDaysWords.ts'
import { NINESTAR_GD_PLAIN_TH, NINESTAR_GD_TH } from '../../arts/ninestar/goodDaysWords.th.ts'
import { SAJU_GD_EN } from '../../arts/saju/goodDaysWords.ts'
import { SAJU_GD_TH } from '../../arts/saju/goodDaysWords.th.ts'
import { SAJU_GD_PLAIN_EN } from '../../arts/saju/goodDaysWords.plain.ts'
import { SAJU_GD_PLAIN_TH } from '../../arts/saju/goodDaysWords.plain.th.ts'
import { NUMEROLOGY_GD_EN, NUMEROLOGY_GD_PLAIN_EN } from '../../arts/numerology/goodDaysWords.ts'
import { NUMEROLOGY_GD_PLAIN_TH, NUMEROLOGY_GD_TH } from '../../arts/numerology/goodDaysWords.th.ts'
import { FLYINGSTARS_GD_EN, FLYINGSTARS_GD_PLAIN_EN } from '../../arts/flyingstars/goodDaysWords.ts'
import { FLYINGSTARS_GD_PLAIN_TH, FLYINGSTARS_GD_TH } from '../../arts/flyingstars/goodDaysWords.th.ts'
import { ZIWEI_GD_EN } from '../../arts/ziwei/goodDaysWords.ts'
import { ZIWEI_GD_TH } from '../../arts/ziwei/goodDaysWords.th.ts'
import { ZIWEI_GD_PLAIN_EN } from '../../arts/ziwei/goodDaysWords.plain.ts'
import { ZIWEI_GD_PLAIN_TH } from '../../arts/ziwei/goodDaysWords.plain.th.ts'
import { VEDIC_GD_EN } from '../../arts/vedic/goodDaysWords.ts'
import { VEDIC_GD_TH } from '../../arts/vedic/goodDaysWords.th.ts'
import { VEDIC_GD_PLAIN_EN } from '../../arts/vedic/goodDaysWords.plain.ts'
import { VEDIC_GD_PLAIN_TH } from '../../arts/vedic/goodDaysWords.plain.th.ts'

const EN: GoodDaysWords = {
  comma: (xs) => xs.join(', '),
  semi: (xs) => xs.join('; '),
  chinese: BAZI_GD_EN, thai: THAI_GD_EN, western: WESTERN_GD_EN, japanese: NINESTAR_GD_EN, korean: SAJU_GD_EN,
  numerology: NUMEROLOGY_GD_EN, flyingstars: FLYINGSTARS_GD_EN, ziwei: ZIWEI_GD_EN, vedic: VEDIC_GD_EN,
}
const TH: GoodDaysWords = {
  comma: thaiList,
  semi: (xs) => xs.join(' · '),
  chinese: BAZI_GD_TH, thai: THAI_GD_TH, western: WESTERN_GD_TH, japanese: NINESTAR_GD_TH, korean: SAJU_GD_TH,
  numerology: NUMEROLOGY_GD_TH, flyingstars: FLYINGSTARS_GD_TH, ziwei: ZIWEI_GD_TH, vedic: VEDIC_GD_TH,
}
const PLAIN_EN: GoodDaysWords = {
  comma: (xs) => joinTermed(xs, ', '),
  semi: (xs) => joinTermed(xs, '; '),
  chinese: BAZI_GD_PLAIN_EN, thai: THAI_GD_PLAIN_EN, western: WESTERN_GD_PLAIN_EN, japanese: NINESTAR_GD_PLAIN_EN, korean: SAJU_GD_PLAIN_EN,
  numerology: NUMEROLOGY_GD_PLAIN_EN, flyingstars: FLYINGSTARS_GD_PLAIN_EN, ziwei: ZIWEI_GD_PLAIN_EN, vedic: VEDIC_GD_PLAIN_EN,
}
const PLAIN_TH: GoodDaysWords = {
  comma: (xs) => withTerm(thaiList(xs.map(textOf)), ...xs.map(termOf)),
  semi: (xs) => joinTermed(xs, ' · '),
  chinese: BAZI_GD_PLAIN_TH, thai: THAI_GD_PLAIN_TH, western: WESTERN_GD_PLAIN_TH, japanese: NINESTAR_GD_PLAIN_TH, korean: SAJU_GD_PLAIN_TH,
  numerology: NUMEROLOGY_GD_PLAIN_TH, flyingstars: FLYINGSTARS_GD_PLAIN_TH, ziwei: ZIWEI_GD_PLAIN_TH, vedic: VEDIC_GD_PLAIN_TH,
}

/** English unless Thai is asked for (never the app's current language by default); plain only when asked. */
export const gdWords = (lang: Lang = 'en', plain = false): GoodDaysWords => (plain ? (lang === 'th' ? PLAIN_TH : PLAIN_EN) : lang === 'th' ? TH : EN)

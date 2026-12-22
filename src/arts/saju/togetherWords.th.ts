// Korean Saju's Read together words in Thai (see togetherWords.ts). The verdicts are named as the
// art's own Thai word set names them (words.th.ts).
import type { SajuTogetherWords } from './togetherWords.ts'
import type { StrengthLabel } from '../bazi/strength.ts'
import { elKo } from './korean.ts'
import { TH as SJ } from './words.th.ts'
import { STEM_INFO, type Element } from '../../core/ganzhi/index.ts'
import { thaiYear } from '../../i18n/thai.ts'

const EL: Record<Element, string> = { Wood: 'ไม้', Fire: 'ไฟ', Earth: 'ดิน', Metal: 'ทอง', Water: 'น้ำ' }

const STRENGTH_PLAIN: Record<StrengthLabel, string> = {
  'Very strong': 'แข็งมาก ควรมีเรื่องให้ลงแรงเยอะๆ',
  Strong: 'แข็ง ควรมีเรื่องให้ลงแรง',
  Balanced: 'สมดุล รักษาความพอดีนี้ไว้',
  Weak: 'อ่อน จะไปได้ดีเมื่อมีคนช่วย',
  'Very weak': 'อ่อนมาก จะไปได้ดีเมื่อมีคนช่วยเยอะๆ',
}

export const SAJU_TOGETHER_TH: SajuTogetherWords = {
  day: 'ธาตุประจำตัวของคุณ ดูจากวันเกิด (일주)',
  dayValue: (s, gz) => `ธาตุ${EL[STEM_INFO[s].element]} (${STEM_INFO[s].polarity === 'Yang' ? 'หยาง' : 'หยิน'} ${gz})`,
  strength: 'ธาตุประจำตัวแข็งแค่ไหน (신강/신약)',
  strengthValue: (l, ko) => `${STRENGTH_PLAIN[l]} (${ko})`,
  useful: 'ธาตุที่ช่วยคุณ (용신)',
  usefulValue: (o) => `${EL[o.yongsin]} รองลงมาคือ${EL[o.huisin]} ส่วน${EL[o.gisin]}กับ${EL[o.gusin]}ใช้แต่น้อย (${elKo(o.yongsin)})`,
  luck: 'ช่วงสิบปีนี้ (대운)',
  luckValue: (o) => `ปี ${thaiYear(o.start)} ถึง ${thaiYear(o.end)}: ${SJ.verdictPlain[o.verdict]} (${o.gz})`,
  samjae: 'สามปีที่ต้องระวัง (삼재)',
  samjaeValue: (a, b) => `ปี ${thaiYear(a)} ถึง ${thaiYear(b)}`,
}

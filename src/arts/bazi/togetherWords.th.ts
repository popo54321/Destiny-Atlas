// Bazi's Read together words in Thai (see togetherWords.ts). The element names and verdicts are
// also used by the notes in systems/togetherWords.th.ts that compare Bazi with other arts.
import type { Element } from '../../core/ganzhi/index.ts'
import { thaiList as list, thaiYear } from '../../i18n/thai.ts'
import type { Verdict } from './flow.ts'
import type { StrengthLabel } from './strength.ts'
import type { BaziTogetherWords } from './togetherWords.ts'

/** The five elements in Thai. */
export const E: Record<Element, string> = { Wood: 'ไม้', Fire: 'ไฟ', Earth: 'ดิน', Metal: 'ทอง', Water: 'น้ำ' }
/** Elements in a Thai list: "ไม้ และน้ำ". */
export const els = (xs: Element[]) => list(xs.map((e) => E[e]))
const STRENGTH: Record<StrengthLabel, string> = { 'Very strong': 'แข็งมาก', Strong: 'แข็ง', Balanced: 'สมดุล', Weak: 'อ่อน', 'Very weak': 'อ่อนมาก' }
/** A Bazi verdict in Thai. */
export const VERDICT: Record<Verdict, string> = { favourable: 'ดี', mixed: 'กลางๆ', challenging: 'ต้องระวัง' }

const STRENGTH_PLAIN: Record<StrengthLabel, string> = {
  'Very strong': 'ควรมีเรื่องให้ลงแรงเยอะๆ',
  Strong: 'ควรมีเรื่องให้ลงแรง',
  Balanced: 'รักษาความพอดีนี้ไว้',
  Weak: 'จะไปได้ดีเมื่อมีคนช่วย',
  'Very weak': 'จะไปได้ดีเมื่อมีคนช่วยเยอะๆ',
}
/** The same words as the Life periods card. */
export const STRETCH: Record<Verdict, string> = { favourable: 'ดี', mixed: 'กลางๆ', challenging: 'ต้องระวัง' }
const MEANS: Record<Element, string> = {
  Wood: 'การเติบโตและการเรียนรู้',
  Fire: 'ความอบอุ่นและการได้แสดงตัว',
  Earth: 'ความมั่นคงและความสม่ำเสมอ',
  Metal: 'ระเบียบและกติกาที่ชัดเจน',
  Water: 'การพักผ่อน การทบทวนตัวเอง และการปรับตัว',
}

export const BAZI_TOGETHER_TH: BaziTogetherWords = {
  dm: 'ธาตุประจำตัวของคุณ (日主)',
  dmValue: (stem, polarity, el) => `ธาตุ${E[el]} (${polarity === 'Yang' ? 'หยาง' : 'หยิน'} ${stem})`,
  strength: 'ธาตุประจำตัวแข็งแค่ไหน (旺衰)',
  strengthValue: (label, percent, chart) => `${STRENGTH[label]} ${chart === 'follow' ? 'จะไปได้ดีถ้าไปกับคนหรืองานที่กำลังไปได้ดีอยู่แล้ว' : chart === 'self' ? 'จะไปได้ดีถ้าทำในแบบของตัวเอง' : STRENGTH_PLAIN[label]} (มีแรงหนุน ${Math.round(percent)}% ของดวง)`,
  useful: 'ธาตุที่ช่วยคุณ (喜用)',
  usefulValue: (xs) => xs.map((e) => `ธาตุ${E[e]} (${MEANS[e]})`).join(' และ'),
  unhelpful: 'ธาตุที่ควรใช้แต่น้อย (忌)',
  elements: els,
  luck: 'ช่วงสิบปีนี้ (大運)',
  luckValue: (o) => `ปี ${thaiYear(o.start)} ถึง ${thaiYear(o.end)} ${STRETCH[o.verdict]} (${o.gz})`,
}

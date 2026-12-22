// Plain words for the Bazi analysis cards under the four pillars (strength,
// roles, signs, clashes and deeper layers), so each card leads with everyday
// words. The Chinese terms stay as small grey notes or under "Details".
import type { Element } from '../../core/ganzhi/index.ts'
import type { Lang } from '../../i18n/lang.ts'
import type { HelpResult } from './helping.ts'
import type { StrengthLabel, Structure } from './strength.ts'
import { ELEMENT_PLAIN } from './plain.ts'

export interface PlainAnalysisWords {
  strengthTitle: string
  strength: (label: StrengthLabel, percent: number, chart?: HelpResult['chart']) => string
  patternLead: string
  helps: string
  goEasy: string
  /** What each element brings, in a few words. */
  elementMeans: Record<Element, string>
  details: string
  structuresTitle: string
  structure: Record<Structure, string>
  points: (n: number) => string
  starCols: [string, string, string]
  countedFrom: (pillars: string[]) => string
  noVoid: string
  void: (areas: string) => string
  together: (areas: string) => string
  rub: (areas: string) => string
  mixed: (areas: string) => string
  /** Everyday names for the four hidden palaces. */
  palace: Record<string, string>
  gua: string
  and: string
}

const EN: PlainAnalysisWords = {
  strengthTitle: 'How strong you are and what helps you',
  strength: (label, p, chart) =>
    chart === 'follow' ? `You do best by joining what is already strong around you: only ${p}% of your chart is on your own side.` : ({
      'Very strong': `You have a lot of energy of your own: ${p}% of your chart backs you. Give it somewhere to go.`,
      Strong: `You have plenty of energy of your own: ${p}% of your chart backs you.`,
      Balanced: `Your energy is fairly even: ${p}% of your chart backs you.`,
      Weak: `You do best with backing from others: ${p}% of your chart supports you.`,
      'Very weak': `You lean a lot on the people and things around you: ${p}% of your chart supports you.`,
    })[label],
  patternLead: 'How your life tends to work',
  helps: 'Helps you',
  goEasy: 'Go easy on',
  elementMeans: Object.fromEntries(Object.entries(ELEMENT_PLAIN).map(([e, x]) => [e, x.means])) as Record<Element, string>,
  details: 'Details for Bazi readers',
  structuresTitle: 'The five sides of you',
  structure: { Companion: 'yourself and friends', Output: 'talent and ideas', Wealth: 'money and results', Influence: 'duty and pressure', Resource: 'learning and support' },
  points: (n) => `${n} points`,
  starCols: ['Sign', 'Area of life', 'What it means'],
  countedFrom: (ps) => `counted from the ${ps.join(' and ').toLowerCase()} ${ps.length > 1 ? 'pillars' : 'pillar'}`,
  noVoid: 'No part of your chart sits in an empty spot.',
  void: (areas) => `${areas} may feel empty or slow for a while, until the right year fills the gap.`,
  together: (areas) => `${areas} pull together.`,
  rub: (areas) => `${areas} rub against each other, so expect some change or friction there.`,
  mixed: (areas) => `${areas} both help and rub against each other.`,
  palace: { 胎元: 'What you were born with', 胎息: 'Your private self', 命宮: 'How others see you', 身宮: 'What you build later in life' },
  gua: 'Your best directions',
  and: 'and',
}

const TH: PlainAnalysisWords = {
  strengthTitle: 'ดวงคุณแข็งแค่ไหน และอะไรช่วยคุณได้',
  strength: (label, p, chart) =>
    chart === 'follow' ? `คุณจะไปได้ดีถ้าไปกับคนหรืองานที่กำลังไปได้ดีอยู่แล้ว (ดวงหนุนตัวคุณเองแค่ ${p}%)` : ({
      'Very strong': `คุณเป็นคนเข้มแข็งมาก (ดวงหนุน ${p}%) ควรหางานหรือเป้าหมายให้ได้ใช้ความสามารถเต็มที่`,
      Strong: `คุณเป็นคนเข้มแข็ง พึ่งตัวเองได้ (ดวงหนุน ${p}%)`,
      Balanced: `ดวงคุณค่อนข้างสมดุล (ดวงหนุน ${p}%)`,
      Weak: `คุณไปได้ดีเมื่อมีคนช่วย (ดวงหนุน ${p}%)`,
      'Very weak': `คุณต้องพึ่งคนรอบตัวมาก (ดวงหนุน ${p}%)`,
    })[label],
  patternLead: 'ชีวิตคุณมักเป็นแบบนี้',
  helps: 'ช่วยคุณ',
  goEasy: 'ใช้แต่น้อย',
  elementMeans: { Wood: 'การเติบโตและการเรียนรู้', Fire: 'ความอบอุ่นและการได้แสดงตัว', Earth: 'ความมั่นคงและความสม่ำเสมอ', Metal: 'ระเบียบและกติกาที่ชัดเจน', Water: 'การพักผ่อน การทบทวนตัวเอง และการปรับตัว' },
  details: 'รายละเอียดสำหรับคนที่ดูดวงจีนเป็น',
  structuresTitle: 'ห้าเรื่องในตัวคุณ',
  structure: { Companion: 'ตัวเองและเพื่อน', Output: 'ฝีมือและไอเดีย', Wealth: 'เงินและผลงาน', Influence: 'หน้าที่และแรงกดดัน', Resource: 'ความรู้และคนช่วย' },
  points: (n) => `${n} แต้ม`,
  starCols: ['สัญลักษณ์', 'เรื่องในชีวิต', 'ความหมาย'],
  countedFrom: (ps) => `นับจากเสา${ps.join('และ')}`,
  noVoid: 'ดวงคุณไม่มีส่วนไหนตกจุดว่าง',
  void: (areas) => `เรื่อง${areas}อาจช้ากว่าคนอื่น แต่จะดีขึ้นเมื่อถึงปีที่ช่วยเรื่องนี้`,
  together: (areas) => `เรื่อง${areas}ไปด้วยกันได้ดี`,
  rub: (areas) => `เรื่อง${areas}ขัดกันบ้าง อาจมีเรื่องเปลี่ยนแปลงหรือติดขัด`,
  mixed: (areas) => `เรื่อง${areas}มีทั้งช่วยกันและขัดกัน`,
  palace: { 胎元: 'พื้นฐานที่ติดตัวมา', 胎息: 'ตัวตนที่ไม่ค่อยให้ใครเห็น', 命宮: 'ภาพที่คนอื่นเห็น', 身宮: 'สิ่งที่คุณสร้างในช่วงหลัง' },
  gua: 'ทิศที่ดีของคุณ',
  and: 'กับ',
}

export const PLAIN_ANALYSIS: Record<Lang, PlainAnalysisWords> = { en: EN, th: TH } as Record<Lang, PlainAnalysisWords>

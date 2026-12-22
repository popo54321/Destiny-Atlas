// Thai plain words for the Compatibility page. Same shape as EN in plainView.ts.
// Everyday Thai first; the terms in the small grey notes follow the Thai word
// sets of each art (words.th.ts here, and the Vedic set for ฤกษ์, ตารา, คณะ,
// นาฑี and กุชโทษ), so a term has the same name on the Readings page.
import { SAJU_MATCH_PLAIN_TH } from '../arts/saju/matchWords.th.ts'
import { BAZI_MATCH_PLAIN_TH } from '../arts/bazi/matchWords.th.ts'
import type { Aspect } from '../arts/western/western.ts'
import type { MatchPlainWords } from './plainView.types.ts'
import type { BranchKind } from './kinds.ts'
import { NUMEROLOGY_MATCH_PLAIN_TH } from '../arts/numerology/matchWords.th.ts'
import { THAI_MATCH_PLAIN_TH } from '../arts/thai/matchWords.th.ts'
import { VEDIC_MATCH_PLAIN_TH } from '../arts/vedic/matchWords.th.ts'
import { ZIWEI_MATCH_PLAIN_TH } from '../arts/ziwei/matchWords.th.ts'
import { NINESTAR_MATCH_PLAIN_TH } from '../arts/ninestar/matchWords.th.ts'
import { FLYINGSTARS_MATCH_PLAIN_TH } from '../arts/flyingstars/matchWords.th.ts'

const W_ELEMENT: Record<string, string> = { Fire: 'ไฟ', Earth: 'ดิน', Air: 'ลม', Water: 'น้ำ' }

const BRANCH_FRAG: Record<BranchKind, string> = {
  same: 'จังหวะชีวิตและนิสัยคล้ายกัน',
  combine: 'ผูกพันกันแน่นมาก',
  trine: 'มุ่งไปทางเดียวกัน',
  clash: 'คิดกันคนละทาง ทะเลาะกันง่าย และมักมีเรื่องพลิกกะทันหัน',
  harm: 'เรื่องเล็กที่ทำให้เจ็บใจและเข้าใจผิดสะสมได้',
  punish: 'ขัดใจกันเรื่องเดิมซ้ำๆ ถ้าไม่คุยกันให้จบ',
  destroy: 'แผนที่วางไว้อาจล่มถ้าไม่ตกลงรายละเอียดให้ชัด',
  wonjin: 'หงุดหงิดใส่กันง่ายโดยไม่มีเหตุชัด',
  none: 'ไม่ส่งเสริมและไม่ขัดกัน จะไปกันแบบไหนอยู่ที่สองคนตกลงกันเอง',
}
const BRANCH_TERM: Record<BranchKind, string> = { same: 'กิ่งเดียวกัน', combine: '六合', trine: '三合', clash: '六沖', harm: '六害', punish: '刑', destroy: '破', wonjin: '원진 怨嗔', none: 'ไม่มีความสัมพันธ์พิเศษ' }


/** ดาวอาทิตย์ของคนหนึ่งในเรือนของอีกคน (ดู plainView.ts) */
const SUN_HOUSE: readonly ((me: string, other: string) => string)[] = [
  (me, other) => `${other} สังเกตเห็น ${me} ได้ทันที และเป็นตัวของตัวเองมากขึ้นเมื่ออยู่กับ ${me}`,
  (me, other) => `${me} มีผลต่อความรู้สึกมั่นคงของ ${other} เรื่องเงินและการช่วยเหลือกันจึงสำคัญกับสองคนนี้`,
  (me, other) => `${me} ชวน ${other} คุยได้เรื่อยๆ ชีวิตประจำวันราบรื่น ส่วนเรื่องในใจอาจต้องถามกันบ้าง`,
  (me, other) => `${other} อยู่กับ ${me} แล้วรู้สึกเหมือนอยู่บ้าน และอาจพึ่ง ${me} มาก`,
  (me, other) => `${me} ทำให้ ${other} ขี้เล่นขึ้น ทั้งเรื่องสนุก ความรัก และงานสร้างสรรค์`,
  (me, other) => `${me} เข้ามาช่วยเรื่องประจำวันของ ${other} ช่วยได้มาก แต่ระวังคำแนะนำกลายเป็นคำติ`,
  (me, other) => `${other} มองว่า ${me} เป็นคู่ที่เข้ากันได้ดี แต่แต่ละคนควรมีเรื่องของตัวเองไว้ด้วย`,
  (me, other) => `${me} ทำให้ ${other} รู้สึกลึกซึ้ง ค่อยๆ ไป และบอกกันตรงๆ ว่าแต่ละคนต้องการอะไร`,
  (me, other) => `${me} เปิดโลกให้ ${other} เรื่องเที่ยว เรื่องเรียน และความคิดใหม่ๆ ไปด้วยกันได้ดี`,
  (me, other) => `${me} สนใจเรื่องงานและชื่อเสียงของ ${other} ระวังอย่าให้ใครกลายเป็นเจ้านายของอีกคน`,
  (me, other) => `${me} เป็นเพื่อนของ ${other} ก่อนอย่างอื่น มีแผนและเวลาว่างร่วมกัน และรับกันได้อย่างที่เป็น`,
  (me, other) => `${other} อาจอ่านใจ ${me} ไม่ค่อยออก คิดอะไรให้บอกกันตรงๆ จะได้ไม่เข้าใจผิด`,
]

export const TH: MatchPlainWords = {
  looksAt: (m) => `ดูจาก${m}`,
  details: (art) => `รายละเอียดสำหรับคนที่อ่าน${art}เป็น`,
  compared: (m) => `ตามตำรา ดูจาก ${m}`,
  method: {
    bazi: 'ธาตุเกิดของทั้งคู่เข้ากันแค่ไหน และแต่ละคนเติมอะไรให้อีกฝ่าย',
    ziwei: 'แต่ละคนส่งผลกับเรื่องไหนในชีวิตของอีกฝ่าย ทั้งเรื่องดีและเรื่องที่ต้องระวัง',
    flyingstars: 'เลขฮวงจุ้ยประจำตัวและทิศที่เหมาะกับทั้งคู่',
    ninestar: 'ธาตุของดาวเกิดของทั้งคู่หนุนกันหรือข่มกัน',
    saju: 'ปีเกิด ความใกล้ชิดของทั้งคู่ และสิ่งที่แต่ละคนเติมให้อีกฝ่าย',
    thai: 'วันเกิดของทั้งคู่ และบุคลิกที่คนอื่นเห็น',
    vedic: 'ดาวจันทร์ตอนเกิดของทั้งคู่ เทียบกันแปดข้อ เต็ม 36 คะแนน และโทษดาวอังคารที่ดูก่อนแต่งงาน',
    vedicWork: 'ดาวจันทร์ตอนเกิดของทั้งคู่ เฉพาะสี่ข้อที่ใช้ดูเรื่องงาน',
    vedicKin: 'ดาวจันทร์ตอนเกิดของทั้งคู่ เฉพาะสี่ข้อที่ใช้ดูอุปนิสัยและไมตรี',
    western: 'ดาวในดวงของทั้งคู่เจอกันอย่างไร ทั้งตัวตน ใจ ความรัก สิ่งที่อยากทำ และบุคลิกที่คนอื่นเห็น',
    westernWork: 'ดาวในดวงของทั้งคู่เจอกันอย่างไร ทั้งตัวตน วิธีคิด โชค ความรับผิดชอบ และเป้าหมายการงาน',
    westernKin: 'ดาวในดวงของทั้งคู่เจอกันอย่างไร ทั้งตัวตน ใจ วิธีคิด โชค และความรับผิดชอบ',
    numerology: 'ตัวเลขจากวันเกิดและชื่อ และช่วงชีวิตของแต่ละคนในปีนี้',
  },

  branch: BRANCH_FRAG,
  branchTerm: BRANCH_TERM,
  dayBranch: (love, k) => `${love ? 'เวลาอยู่ด้วยกันสองคน' : 'ในชีวิตประจำวัน'} ${BRANCH_FRAG[k]}`,
  dayTerm: (x, y, love, k) => `กิ่งวัน ${x} กับ ${y} ${BRANCH_TERM[k]}${love ? ' (ตำหนักคู่ชีวิต 夫妻宮)' : ''}`,
  yearAnimals: (x, y, k) => `ปีเกิดของทั้งคู่ (ปี${x}กับปี${y}) ${BRANCH_FRAG[k]}`,
  yearTerm: (x, y, k) => `กิ่งปี ${x} กับ ${y} ${BRANCH_TERM[k]}`,
  ...BAZI_MATCH_PLAIN_TH,
  ...SAJU_MATCH_PLAIN_TH,

  ...ZIWEI_MATCH_PLAIN_TH,

  ...FLYINGSTARS_MATCH_PLAIN_TH,

  ...THAI_MATCH_PLAIN_TH,

  ...VEDIC_MATCH_PLAIN_TH,

  ...NINESTAR_MATCH_PLAIN_TH,
  sunHouse: (me, other, h) => SUN_HOUSE[h - 1](me, other),
  sunHouseTerm: (other, h) => `ดาวอาทิตย์อยู่ในเรือนที่ ${h} ของ ${other}`,
  noTimes: 'คนที่ไม่รู้เวลาเกิด จะไม่ได้ดูเรื่องอารมณ์ความรู้สึก (ดาวจันทร์) กับบุคลิกที่คนอื่นเห็น (ลัคนา) และไม่นับเป็นคะแนน',

  point: {
    Sun: 'ตัวตน',
    Moon: 'ใจและอารมณ์',
    Mercury: 'วิธีคิดและพูด',
    Venus: 'วิธีรัก',
    Mars: 'สิ่งที่อยากทำ',
    Jupiter: 'ความใจกว้าง',
    Saturn: 'ความรับผิดชอบ',
    Uranus: 'ความต้องการอิสระ',
    Neptune: 'ความฝัน',
    Pluto: 'ความจริงจัง',
    Node: 'ทิศทางชีวิต',
    Lilith: 'นิสัยที่ไม่ค่อยให้ใครเห็น',
    Ascendant: 'บุคลิกที่คนอื่นเห็น',
    Midheaven: 'เป้าหมายการงาน',
  } as Record<Aspect['a'], string>,
  verb: { Conjunction: 'ผูกอยู่กับ', Opposition: 'สวนทางกับ', Trine: 'ไปด้วยกันได้ดีกับ', Square: 'ขัดกับ', Sextile: 'เข้ากันได้ดีกับ', Quincunx: 'ไม่ค่อยลงรอยกับ' },
  contact: (a, pa, verb, b, pb) => `${pa}ของ ${a} ${verb}${pb}ของ ${b}`,
  contactTerm: (pa, name, pb, orb) => `${pa} ${name} ${pb} ${orb}°`,
  lighter: (n, easy) => `ยังมีจุดเชื่อมเล็กๆ อีก ${n} จุด ส่วนใหญ่${easy ? 'ราบรื่น' : 'ตึง'}`,
  lighterTerm: 'มุมดาวรอง',
  sameElement: { Sun: 'อยากได้อะไรในชีวิตคล้ายกัน', Moon: 'ต้องการความใส่ใจแบบเดียวกัน' },
  complement: { Sun: 'สิ่งที่แต่ละคนอยากทำช่วยกันได้ดี', Moon: 'รู้ว่าอีกฝ่ายต้องการอะไรทางใจ' },
  elementTerm: (body, x, y) => `${body === 'Sun' ? 'ดาวอาทิตย์' : 'ดาวจันทร์'}อยู่ราศีธาตุ${W_ELEMENT[x] ?? x}${y ? `กับธาตุ${W_ELEMENT[y] ?? y}` : 'ทั้งคู่'}`,

  ...NUMEROLOGY_MATCH_PLAIN_TH,
}

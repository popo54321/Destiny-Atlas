// Thai astrology's Read together words in Thai (see togetherWords.ts).
import type { ThaiTogetherWords } from './togetherWords.ts'
import { TH as TT } from './words.th.ts'
import { THAI_VIEW } from './plainView.ts'
import { DAY_PLANET_TH } from './thai.ts'

/** The manner each rising sign gives: the start of its text in words.th.ts. */
const MANNER = [
  'ใจเร็ว กล้า และตรงไปตรงมา', 'หนักแน่น อดทน และรักความสบาย', 'หัวไว ช่างสงสัย และช่างพูด', 'ห่วงใยคน อ่อนไหว และผูกพันกับบ้าน',
  'ถือศักดิ์ศรี อบอุ่น และสง่า', 'รอบคอบ ละเอียด และถ่อมตัว', 'สุภาพ ยุติธรรม และน่าคบ', 'จริงจัง เก็บตัว และใจเด็ด',
  'เปิดเผย ซื่อตรง และรักอิสระ', 'มีเป้าหมายสูง จริงจัง และลงมือทำจริง', 'เป็นตัวของตัวเอง ช่างคิด และไม่เหมือนใคร', 'ใจดี ช่างฝัน และเห็นใจคนอื่น',
]

export const THAI_TOGETHER_TH: ThaiTogetherWords = {
  born: 'วันเกิด',
  bornValue: (p) => `${TT.weekday[p].day} สีประจำวันคือสี${TT.weekday[p].colour}`,
  rising: 'คนอื่นมองคุณแบบไหน (ลัคนา)',
  moon: 'ความรู้สึกและเรื่องที่ถนัด (ดาวจันทร์)',
  risingValue: (s) => `${TT.sign(s)} ${MANNER[s]}`,
  moonValue: (s, reuk) => `${TT.sign(s)} ถนัดเรื่อง${THAI_VIEW.th.reuk[reuk]}`,
  maha: 'ช่วงชีวิตตอนนี้ (มหาทักษา)',
  mahaValue: (p, a, b) => `${TT.date(a)} ถึง ${TT.date(b)} (ดาว${DAY_PLANET_TH[p]}เสวยอายุ)`,
  animal: 'ปีนักษัตร',
  animalValue: (_en, th) => `ปี${th}`,
}

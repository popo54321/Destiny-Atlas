// Plain words for the Zi Wei board and its notes on the Readings page, so each
// box leads with everyday words. The Chinese star and palace names stay as
// small grey notes and tooltips.
import { CHANGSHENG, type PalaceName } from './chart.ts'
import type { Brightness, Hua, MainStar, StarPlacement } from './stars.ts'
import type { ZiweiWords } from './words.ts'
import type { Lang } from '../../i18n/lang.ts'
import { PLAIN_LUCK } from '../bazi/plainLuck.ts'

export interface ZiweiViewWords {
  /** The board's name, and the line over it on a phone, where it is wider than the screen. */
  board: string
  slide: string
  /** A short everyday name for each palace, for the board. */
  box: Record<PalaceName, string>
  aux: Record<string, string>
  bright: Record<Brightness, string>
  /** The six harsh stars: 廟 means one behaves, 陷 that it does harm, so "strong" would say the opposite. */
  harsh: Record<Brightness, string>
  hua: Record<Hua, string>
  /** A change that the chosen year brings, beside the one from birth. */
  yearHua: (hua: string) => string
  tag: { decade: string; year: string; minor: string; month: string; day: string }
  laterLife: string
  more: (n: number) => string
  ages: (from: number, to: number) => string
  intro: string
  /** The key to the colours and marks, when the intro leaves it out: shown under "How to read". */
  key?: string
  introTerms: string
  title: string
  centreTitle: string
  direction: (forward: boolean) => string
  yinYang: (yang: boolean) => string
  bureau: string
  body: string
  guides: string
  now: (age: number) => string
  cycle: string
  details: string
}

const EN: ZiweiViewWords = {
  board: 'The board of twelve boxes',
  slide: 'Slide the board sideways to see all twelve boxes. Tap a box to read it.',
  box: {
    命宮: 'You', 兄弟: 'Siblings', 夫妻: 'Love', 子女: 'Children', 財帛: 'Money', 疾厄: 'Health',
    遷移: 'Away from home', 交友: 'Friends', 官祿: 'Work', 田宅: 'Home', 福德: 'Peace of mind', 父母: 'Parents',
  },
  aux: {
    左輔: 'helper', 右弼: 'quiet help', 文昌: 'study', 文曲: 'arts', 天魁: 'patron', 天鉞: 'hidden patron', 擎羊: 'sharp edge',
    陀羅: 'delays', 火星: 'haste', 鈴星: 'worry', 地空: 'emptiness', 地劫: 'sudden loss', 祿存: 'savings', 天馬: 'travel',
  },
  bright: { 廟: 'at its best', 旺: 'strong', 得: 'good', 利: 'fair', 平: 'neutral', 不: 'weak', 陷: 'at its weakest' },
  harsh: { 廟: 'well behaved', 旺: 'well behaved', 得: 'fairly well behaved', 利: 'neutral', 平: 'neutral', 不: 'harsh', 陷: 'at its harshest' },
  hua: { 祿: 'gain', 權: 'power', 科: 'fame', 忌: 'snag' },
  yearHua: (h) => `year: ${h}`,
  tag: { decade: 'ten years', year: 'year', minor: 'this age', month: 'month', day: 'day' },
  laterLife: 'later life',
  more: (n) => `+${n} more`,
  ages: (a, b) => `age ${a}–${b}`,
  intro:
    'The twelve boxes are twelve areas of your life. The gold outline is you, blue is what the ten years are about and green is what the year is about. “Later life” marks the area that matters more after about 30. Bold names are the main stars: ▲ is strong there, ▼ is weak. Stars that bring trouble have ✓ when they are mild and ! when they are harsh. The coloured badges mark gain, power, fame and a snag, set by the year you were born, and the outlined ones show the same for the year you choose. Tap a box to read about it.',
  introTerms: '命宮 · 身宮 · 大限 · 流年 · 廟 to 陷 · 化祿 化權 化科 化忌',
  title: 'Zi Wei Dou Shu',
  centreTitle: 'Your Zi Wei chart',
  direction: (f) => (f ? 'ten-year periods run clockwise' : 'ten-year periods run anticlockwise'),
  yinYang: (yang) => (yang ? 'yang year' : 'yin year'),
  bureau: 'Element group',
  body: 'Later life leans towards',
  guides: 'Guiding stars',
  now: (age) => `Now: age ${age} by the Chinese count`,
  cycle: 'Stage of life here',
  details: 'Details for Zi Wei readers',
}

const TH: ZiweiViewWords = {
  board: 'ผังสิบสองช่อง',
  slide: 'ปัดผังไปด้านข้างเพื่อดูให้ครบสิบสองช่อง กดช่องไหนก็ได้เพื่ออ่าน',
  box: {
    命宮: 'ตัวคุณ', 兄弟: 'พี่น้อง', 夫妻: 'ความรัก', 子女: 'ลูก', 財帛: 'เงิน', 疾厄: 'สุขภาพ',
    遷移: 'นอกบ้าน', 交友: 'เพื่อน', 官祿: 'งาน', 田宅: 'บ้าน', 福德: 'ความสุขใจ', 父母: 'พ่อแม่',
  },
  aux: {
    左輔: 'ผู้ช่วย', 右弼: 'คนช่วยอยู่ห่างๆ', 文昌: 'การเรียน', 文曲: 'ศิลปะ', 天魁: 'ผู้ใหญ่คอยช่วย', 天鉞: 'คนช่วยเบื้องหลัง', 擎羊: 'พูดตรงเกินไป',
    陀羅: 'ความล่าช้า', 火星: 'ใจร้อน', 鈴星: 'ความกังวล', 地空: 'ความคิดแปลกใหม่', 地劫: 'เงินออกกะทันหัน', 祿存: 'เงินเก็บ', 天馬: 'การเดินทาง',
  },
  bright: { 廟: 'ดีที่สุด', 旺: 'แรง', 得: 'ดี', 利: 'พอใช้', 平: 'กลางๆ', 不: 'เบา', 陷: 'เบาที่สุด' },
  harsh: { 廟: 'ไม่ก่อเรื่อง', 旺: 'ไม่ก่อเรื่อง', 得: 'ค่อนข้างสงบ', 利: 'กลางๆ', 平: 'กลางๆ', 不: 'ต้องระวัง', 陷: 'ต้องระวังมาก' },
  hua: { 祿: 'ลาภ', 權: 'อำนาจ', 科: 'ชื่อเสียง', 忌: 'อุปสรรค' },
  yearHua: (h) => `ปี: ${h}`,
  tag: { decade: 'สิบปี', year: 'ปี', minor: 'อายุนี้', month: 'เดือน', day: 'วัน' },
  laterLife: 'ช่วงหลัง',
  more: (n) => `อีก ${n} ดวง`,
  ages: (a, b) => `อายุ ${a}–${b}`,
  intro:
    'สิบสองช่องคือสิบสองเรื่องในชีวิต กรอบสีทองคือตัวคุณ กดที่ช่องเพื่ออ่านต่อ',
  key: 'ช่องที่เขียนว่า “ช่วงหลัง” คือเรื่องที่จะสำคัญกับคุณมากขึ้นหลังอายุราว 30 สีฟ้าคือเรื่องของช่วงสิบปี สีเขียวคือเรื่องของปีที่เลือก ชื่อตัวหนาคือดาวหลัก ▲ คือดาวแรงในช่องนั้น ▼ คือดาวเบา มีดาวหกดวงที่มักพาเรื่องยุ่งมา เช่น ใจร้อนกับความล่าช้า ถ้ามี ✓ คือไม่ค่อยก่อเรื่อง ถ้ามี ! คือต้องระวัง ป้ายสีบอกลาภ อำนาจ ชื่อเสียง และอุปสรรคตามปีเกิดของคุณ ส่วนป้ายที่เป็นกรอบบอกเรื่องเดียวกันของปีที่เลือก',
  introTerms: '命宮 · 身宮 · 大限 · 流年 · 廟 ถึง 陷 · 化祿 化權 化科 化忌',
  title: 'จื่อเวยโต้วซู่',
  centreTitle: 'ผังจื่อเวยของคุณ',
  direction: (f) => (f ? 'นับช่วงสิบปีตามเข็มนาฬิกา' : 'นับช่วงสิบปีทวนเข็มนาฬิกา'),
  yinYang: (yang) => (yang ? 'ปีหยาง' : 'ปีหยิน'),
  bureau: 'กลุ่มธาตุ',
  body: 'ช่วงหลังของชีวิตเน้นเรื่อง',
  guides: 'ดาวประจำตัว',
  now: (age) => `ตอนนี้อายุ ${age} ปี (นับแบบจีน)`,
  cycle: 'จังหวะของช่องนี้',
  details: 'รายละเอียดสำหรับคนที่ดูจื่อเวยเป็น',
}

export const ZIWEI_VIEW: Record<Lang, ZiweiViewWords> = { en: EN, th: TH } as Record<Lang, ZiweiViewWords>

/** Marks for the board: ▲ strong and ▼ weak, or for the six harsh stars ✓ well behaved and ! harsh. */
export const brightMark = (b?: Brightness, harsh = false): string => (
  harsh ? (b === '廟' || b === '旺' || b === '得' ? '✓' : b === '不' || b === '陷' ? '!' : '') : b === '廟' || b === '旺' || b === '得' ? '▲' : b === '不' || b === '陷' ? '▼' : ''
)

/** A star's brightness in everyday words. */
export const brightWord = (s: StarPlacement, v: ZiweiViewWords): string | undefined => s.brightness && (s.kind === 'malefic' ? v.harsh : v.bright)[s.brightness]

/** A star's everyday name: the main stars' own words, the helpers' short words, or a minor star's meaning. */
export function starPlain(name: string, w: ZiweiWords, v: ZiweiViewWords, lang: Lang): string {
  const main = w.mainStar[name as MainStar]
  if (main) return lang === 'th' ? main.en : main.en.replace(/ star$/i, '')
  return v.aux[name] ?? w.minor[name] ?? w.aux[name]?.en ?? name
}

/** The twelve-stage cycle name in everyday words, using the chart page's words. */
const SIMPLE = ['长生', '沐浴', '冠带', '临官', '帝旺', '衰', '病', '死', '墓', '绝', '胎', '养']
export function stagePlain(changsheng: string, lang: Lang): string {
  const i = CHANGSHENG.indexOf(changsheng)
  return i < 0 ? changsheng : PLAIN_LUCK[lang].phase[SIMPLE[i]]
}

/** A star's full name, for the centre of the board: "Gate star", "Literary Star". */
export function starFull(name: string, w: ZiweiWords): string {
  return w.mainStar[name as MainStar]?.en ?? w.aux[name]?.en ?? name
}

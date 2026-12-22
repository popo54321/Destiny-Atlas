// The words for when love, money, work, study and a move come up (when.ts; ROADMAP J83), English and
// Thai side by side. A year is a stretch of time with something to try in it, never a promise.
import { andList } from '../../core/text/index.ts'
import { thaiList, thaiYear } from '../../i18n/thai.ts'
import type { Lang } from '../../i18n/lang.ts'
import type { Sign, When, WhenSubject, WhenYear } from './when.ts'

export interface WhenWords {
  title: string
  plainTitle: string
  /** The same for someone under 18, who gets study only. */
  young: string
  intro: string
  introYoung: string
  note: string
  head: Record<WhenSubject, string>
  row: (w: When) => string
  how: string
  /** Every year with a sign, for the details. */
  line: (w: When, verdict: (y: WhenYear) => string) => string
}

/** Each sign in the art's own words, for the details. */
const TERM: Record<Sign, { en: string; th: string }> = {
  partner: { en: 'the partner star comes (財 for a man, 官殺 for a woman)', th: 'ดาวคู่มาถึง (ผู้ชายดู 財 ผู้หญิงดู 官殺)' },
  home: { en: 'the year joins the day branch (六合 or a frame)', th: 'ปีจับคู่กับกิ่งวันเกิด (六合 หรือ 三合)' },
  joy: { en: '紅鸞 or 天喜', th: 'ได้ 紅鸞 หรือ 天喜' },
  ten: { en: 'the year and its ten years form the partner’s element', th: 'ปีกับช่วงสิบปีรวมกันเป็นธาตุของคู่' },
  wealth: { en: '財 comes and helps the chart', th: '財 มาถึงและช่วยดวง' },
  skill: { en: '食傷 comes and feeds 財', th: '食傷 มาถึงและหนุน 財' },
  income: { en: '祿', th: 'ได้ 祿' },
  rank: { en: '官殺 comes and helps the chart', th: '官殺 มาถึงและช่วยดวง' },
  backing: { en: '印 comes beside a strong 官殺', th: '印 มาถึงในดวงที่ 官殺 แรง' },
  lead: { en: '將星', th: 'ได้ 將星' },
  learning: { en: '印 comes and helps the chart', th: '印 มาถึงและช่วยดวง' },
  exam: { en: '文昌', th: 'ได้ 文昌' },
  travel: { en: '驛馬', th: 'ได้ 驛馬' },
  shift: { en: 'the year clashes with the month or day branch', th: 'ปีชงกับกิ่งเดือนหรือกิ่งวัน' },
}

const WHY_EN: Record<Sign, string> = {
  partner: 'it brings the sign of a partner',
  home: 'it gets on with the part of your chart about home and a partner',
  joy: 'old books tie it to weddings and good news',
  ten: 'it pulls together with the ten years around it',
  wealth: 'it brings the sign of money, which suits you',
  skill: 'your skills turn into income more easily',
  income: 'it carries your sign of regular income',
  rank: 'it brings the sign of rank, which suits you',
  backing: 'people above you are more ready to back you',
  lead: 'it carries the sign of leading others',
  learning: 'it brings the sign of learning, which suits you',
  exam: 'it carries the sign of study and exams',
  travel: 'it carries the sign of travel',
  shift: 'it stirs up the part of your chart about work or home',
}
const DO_EN: Record<WhenSubject, string> = {
  love: 'Meet people, or plan something big with the person you love.',
  money: 'Talk about your pay, sell something or start saving for a goal.',
  work: 'Apply for a job, or ask for a bigger role.',
  study: 'Start a course, sit an exam or get your papers in order.',
  move: 'Plan a move, a long trip or time abroad.',
}
const SLOW_EN: Record<WhenSubject, string> = {
  love: 'See people you already like, and leave big steps for later.',
  money: 'Keep what comes in, and leave large sums alone.',
  work: 'Finish what you have before you take on more.',
  study: 'Give yourself extra time, and check every form.',
  move: 'Travel, but take your time over a move.',
}
/** Reasons given in the plain words. The details list every one. */
const WHYS = 2
const inOrder = (ys: WhenYear[]) => ys.map((y) => y.year).sort((a, b) => a - b)
const yearsEn = (ys: WhenYear[]) => andList(inOrder(ys).map(String))

const EN: WhenWords = {
  title: 'When: love, money, work, study and moving',
  plainTitle: 'When love, money and work come up',
  young: 'When study comes up',
  intro: 'These are the years in the next twelve when each subject tends to come up, and something to do in them. A year is a chance to use. None of it is a promise.',
  introYoung: 'These are the years in the next twelve when study tends to come up, and something to do in them. None of it is a promise.',
  note: 'A year here runs from about 4 February to the next.',
  head: { love: 'Love', money: 'Money', work: 'Work and position', study: 'Study and exams', move: 'Moving and travel' },
  row: ({ subject, show }) => {
    const [first, ...rest] = show
    const why = first.signs.slice(0, WHYS).map((s) => WHY_EN[s]).join(', and ')
    if (first.level === 'slow') return `It may come up in ${first.year}: ${why}. That year needs care, so take it slowly. ${SLOW_EN[subject]}`
    const strong = rest.filter((y) => y.level === 'strong')
    const open = rest.filter((y) => y.level === 'open')
    const also = [
      strong.length ? `${yearsEn(strong)} ${strong.length > 1 ? 'are' : 'is'} strong too.` : '',
      open.length ? `${yearsEn(open)} ${first.level === 'open' ? (open.length > 1 ? 'open one too' : 'opens one too') : open.length > 1 ? 'each open a door' : 'opens a door'}.` : '',
    ]
    return [first.level === 'strong' ? `${first.year} is your strongest year: ${why}.` : `A door opens in ${first.year}: ${why}.`, ...also, DO_EN[subject]].filter(Boolean).join(' ')
  },
  how: 'Each of the next twelve years is read with the ten years it falls in, and then searched for signs of each subject. Two signs in a year that isn’t hard make a strong year, and one opens a door. The signs come from the old books (三命通會, 淵海子平, 子平真詮); that the year joins the day branch is common teaching, and counting the signs one by one is this app’s own setting.',
  line: (w, verdict) => `${EN.head[w.subject]}: ${w.all.map((y) => `${y.year} ${y.stem}${y.branch}, ${verdict(y)}: ${y.signs.map((s) => TERM[s].en).join('; ')}`).join('. ')}.`,
}

const WHY_TH: Record<Sign, string> = {
  partner: 'มีเรื่องคู่เข้ามาในดวง',
  home: 'เข้ากันดีกับเรื่องบ้านและคู่ในดวงคุณ',
  joy: 'เป็นปีที่ตำราว่าคู่กับงานแต่งและข่าวดี',
  ten: 'หนุนกันกับช่วงสิบปีที่อยู่พอดี',
  wealth: 'มีเรื่องเงินที่ถูกกับดวงคุณเข้ามา',
  skill: 'ช่วยให้ฝีมือของคุณทำเงินได้ง่ายขึ้น',
  income: 'เป็นปีที่รายได้ประจำเด่น',
  rank: 'มีเรื่องตำแหน่งที่ถูกกับดวงคุณเข้ามา',
  backing: 'มีผู้ใหญ่พร้อมช่วยมากขึ้น',
  lead: 'เป็นปีที่เด่นเรื่องนำคนอื่น',
  learning: 'มีเรื่องเรียนรู้ที่ถูกกับดวงคุณเข้ามา',
  exam: 'เป็นปีที่เด่นเรื่องเรียนและสอบ',
  travel: 'เป็นปีที่เด่นเรื่องเดินทาง',
  shift: 'เป็นปีที่เรื่องงานหรือบ้านมักขยับ',
}
const DO_TH: Record<WhenSubject, string> = {
  love: 'ออกไปเจอคน หรือวางแผนเรื่องใหญ่กับคนที่รัก',
  money: 'คุยเรื่องค่าจ้าง ขายของ หรือเริ่มเก็บเงินก้อน',
  work: 'สมัครงาน หรือขอรับงานที่ใหญ่ขึ้น',
  study: 'เริ่มเรียน สอบ หรือจัดการเอกสารให้เรียบร้อย',
  move: 'วางแผนย้ายบ้าน เที่ยวไกล หรือไปอยู่ต่างประเทศ',
}
const SLOW_TH: Record<WhenSubject, string> = {
  love: 'ใช้เวลากับคนที่คุ้นเคย เรื่องใหญ่ค่อยว่ากันทีหลัง',
  money: 'ได้เงินมาแล้วเก็บไว้ก่อน ยังไม่ต้องยุ่งกับเงินก้อนใหญ่',
  work: 'ทำงานที่มีอยู่ให้เสร็จก่อนรับเพิ่ม',
  study: 'เผื่อเวลาให้มาก และเช็กเอกสารทุกใบ',
  move: 'เที่ยวได้ ส่วนเรื่องย้ายบ้านให้ค่อยๆ คิด',
}
const yearsTh = (ys: WhenYear[]) => `ปี ${thaiList(inOrder(ys).map((y) => String(thaiYear(y))))}`

const TH: WhenWords = {
  title: 'จังหวะของความรัก เงิน งาน การเรียน และการย้าย',
  plainTitle: 'ความรัก เงิน และงาน จะเด่นปีไหน',
  young: 'การเรียนจะเด่นปีไหน',
  intro: 'ใน 12 ปีข้างหน้า แต่ละเรื่องมักเด่นขึ้นมาในปีเหล่านี้ พร้อมสิ่งที่น่าทำ ถือเป็นจังหวะให้ลงมือ ไม่ได้รับรองว่าจะเกิดขึ้น',
  introYoung: 'ใน 12 ปีข้างหน้า เรื่องเรียนมักเด่นขึ้นมาในปีเหล่านี้ พร้อมสิ่งที่น่าทำ ไม่ได้รับรองว่าจะเกิดขึ้น',
  note: 'ปีในที่นี้เริ่มราววันที่ 4 กุมภาพันธ์ ไปจนถึงต้นกุมภาพันธ์ปีถัดไป',
  head: { love: 'ความรัก', money: 'เงิน', work: 'งานและตำแหน่ง', study: 'เรียนและสอบ', move: 'ย้ายที่และเดินทาง' },
  row: ({ subject, show }) => {
    const [first, ...rest] = show
    const why = first.signs.slice(0, WHYS).map((s) => WHY_TH[s]).join(' แล้วยัง')
    if (first.level === 'slow') return `อาจมีเข้ามาในปี ${thaiYear(first.year)} เพราะ${why} แต่เป็นปีที่ต้องระวัง ค่อยๆ ไป ${SLOW_TH[subject]}`
    const strong = rest.filter((y) => y.level === 'strong')
    const open = rest.filter((y) => y.level === 'open')
    return [
      `${first.level === 'strong' ? 'เด่นที่สุดคือ' : 'มีจังหวะดีใน'}ปี ${thaiYear(first.year)} เพราะ${why}`,
      strong.length ? `${yearsTh(strong)} ก็เด่น` : '',
      open.length ? `${yearsTh(open)} ก็มีจังหวะ` : '',
      DO_TH[subject],
    ].filter(Boolean).join(' ')
  },
  how: 'ดูทีละปีใน 12 ปีข้างหน้าพร้อมช่วงสิบปีที่ปีนั้นอยู่ แล้วหาว่าปีไหนมีสัญญาณของเรื่องไหน ถ้ามี 2 สัญญาณขึ้นไปและไม่ใช่ปีที่ต้องระวัง นับเป็นปีที่เด่น ถ้ามี 1 สัญญาณ นับเป็นปีที่มีจังหวะ สัญญาณมาจากตำราเก่า (三命通會 淵海子平 子平真詮) ส่วนเรื่องปีจับคู่กับกิ่งวันเป็นวิธีที่ครูสอนกันทั่วไป และการนับทีละสัญญาณแอปกำหนดเอง',
  line: (w, verdict) => `${TH.head[w.subject]}: ${w.all.map((y) => `ปี ${thaiYear(y.year)} ${y.stem}${y.branch} ${verdict(y)} เพราะ${y.signs.map((s) => TERM[s].th).join(' และ')}`).join(' / ')}`,
}

export const WHEN_WORDS: Record<Lang, WhenWords> = { en: EN, th: TH }

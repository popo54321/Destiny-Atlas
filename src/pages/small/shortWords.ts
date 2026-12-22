// The words of the Short readings page and of the frame round every small art (ROADMAP J98).
import type { SmallNeed, SmallQuestion } from '../../sections/small/registry.ts'
import { andList } from '../../core/text/list.ts'
import { thaiList } from '../../i18n/thai.ts'

interface ShortWords {
  title: string
  cowAlt: string
  intro: string
  notice: string
  /** The page's headings. */
  question: Record<SmallQuestion, string>
  /** Over every card: whose art it is and which birth details it reads. */
  from: (people: string, needs: readonly SmallNeed[]) => string
  /** In place of a card that can't be read yet. */
  missing: (needs: readonly SmallNeed[]) => string
  addBirth: string
  editBirth: string
  fixBirth: string
  needsBirth: string
  /** The choice of a part of the world. */
  filter: string
  anywhere: (n: number) => string
  /** The link from Readings and Year ahead. */
  seeAll: string
  notLoaded: string
  tryAgain: string
}

const NEED_EN: Record<SmallNeed, string> = { date: 'date', time: 'time', sex: 'sex' }
const NEED_TH: Record<SmallNeed, string> = { date: 'วันเกิด', time: 'เวลาเกิด', sex: 'เพศ' }
const needsEn = (needs: readonly SmallNeed[]) => (needs.length === 1 && needs[0] !== 'sex' ? `birth ${NEED_EN[needs[0]]}` : andList(needs.map((n) => (n === 'sex' ? n : `birth ${NEED_EN[n]}`))))
const needsTh = (needs: readonly SmallNeed[]) => thaiList(needs.map((n) => NEED_TH[n]))

const EN: ShortWords = {
  title: 'Short readings',
  cowAlt: 'The Holy Moo cow reading a book',
  intro: 'Small arts from different peoples, each on a card of its own. They stand alone: nothing here changes your Today page, your good days or any combined answer.',
  notice: 'These are personal beliefs, so use your own judgement.',
  question: { birth: 'Your birth', today: 'Today', year: 'Your year' },
  from: (people, needs) => `${people} tradition. ${needs.length ? `Uses your ${needsEn(needs)}.` : 'No birth details needed.'}`,
  missing: (needs) => `This one needs your ${needsEn(needs)}.`,
  addBirth: 'Enter birth details',
  editBirth: 'edit details',
  fixBirth: 'Fix the birth details',
  needsBirth: 'Add your birth date to open the readings that use it.',
  filter: 'Part of the world',
  anywhere: (n) => `All (${n})`,
  seeAll: 'See all short readings',
  notLoaded: 'This device hasn’t downloaded this reading yet. Connect to the internet, then try again.',
  tryAgain: 'Try again',
}

const TH: ShortWords = {
  title: 'คำทำนายสั้นๆ',
  cowAlt: 'น้องวัวอ่านหนังสือ',
  intro: 'ศาสตร์เล็กๆ จากหลายที่ แยกอ่านทีละเรื่องได้เลย แอปไม่เอาไปรวมกับดวงวันนี้ การหาฤกษ์ หรือคำตอบรวมของศาสตร์อื่น',
  notice: 'เป็นความเชื่อส่วนบุคคล โปรดใช้วิจารณญาณ',
  question: { birth: 'ดูจากวันเกิด', today: 'ดูของวันนี้', year: 'ดูทั้งปี' },
  from: (people, needs) => `ที่มา: ${people} · ${needs.length ? `ดูจาก${needsTh(needs)}` : 'ไม่ต้องใส่ข้อมูลวันเกิด'}`,
  missing: (needs) => `เรื่องนี้ต้องใช้${needsTh(needs)}`,
  addBirth: 'ใส่ข้อมูลวันเกิด',
  editBirth: 'แก้ข้อมูล',
  fixBirth: 'แก้ข้อมูลวันเกิด',
  needsBirth: 'ใส่วันเกิดก่อน แล้วจะอ่านคำทำนายที่ดูจากวันเกิดได้',
  filter: 'มาจากแถบไหน',
  anywhere: (n) => `ทั้งหมด (${n})`,
  seeAll: 'ดูคำทำนายสั้นๆ ทั้งหมด',
  notLoaded: 'เครื่องนี้ยังไม่ได้ดาวน์โหลดคำทำนายนี้ ต่อเน็ตแล้วลองอีกครั้ง',
  tryAgain: 'ลองอีกครั้ง',
}

export const SHORT_WORDS = { en: EN, th: TH }

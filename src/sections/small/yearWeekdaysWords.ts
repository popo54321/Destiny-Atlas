// The words of the card on the Thai year's four weekdays (ROADMAP J79).
import { yearIn } from '../../i18n/dates.ts'
import type { Source } from '../content.types.ts'
import type { YearDay } from './yearWeekdays.ts'

export interface YearWeekdaysWords {
  title: string
  note: string
  intro: string
  head: (year: number) => string
  dates: (from: string, to: string) => string
  what: Record<YearDay, { term: string; what: string; tip: string }>
  days: readonly string[]
  /** A weekday that is good and bad at once. */
  clash: (days: string[]) => string
  next: (year: number) => string
  nextNote: string
  finder: string
  how: string
  howTitle: string
  share: string
  pictureTitle: string
}

const EN: YearWeekdaysWords = {
  title: 'The Thai year’s lucky and unlucky weekdays',
  note: 'Two to use and two to leave, the same for everyone',
  intro: 'Each Thai year has two good weekdays and two to leave. They are read out in the New Year announcement every April.',
  head: (y) => `Year ${yearIn(y, 'en')}`,
  dates: (a, b) => `${a} to ${b}`,
  what: {
    thongchai: { term: 'วันธงชัย', what: 'Starting something', tip: 'A first day at work, a new shop, a new car.' },
    athibodi: { term: 'วันอธิบดี', what: 'Seeing people in charge', tip: 'A new post, a request to your boss.' },
    ubat: { term: 'วันอุบาทว์', what: 'Leave happy events for another day', tip: 'Ordinary days go on as usual.' },
    lokawinat: { term: 'วันโลกาวินาศ', what: 'The one to leave most of all', tip: 'Don’t begin anything big. Routine work is fine.' },
  },
  days: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
  clash: (d) => `${d.join(' and ')} is on both sides this year. Books disagree on which side wins, so for anything big it is easier to pick another day.`,
  next: (y) => `The year after, ${yearIn(y, 'en')}`,
  nextNote: 'Worked out by the same rule. The official announcement comes shortly before the Thai New Year.',
  finder: 'Good dates month by month',
  howTitle: 'Where they come from',
  how: 'The art calls the four กาลโยค. They come from a sum on the old Thai year number, and change on วันเถลิงศก, 16 April in these years. The announcement gives the weekdays only.',
  share: 'Share the four weekdays',
  pictureTitle: 'Thai lucky and unlucky weekdays',
}

const TH: YearWeekdaysWords = {
  title: 'วันธงชัยและวันโลกาวินาศของปี',
  note: 'วันดี 2 วันและวันที่ควรเลี่ยง 2 วัน เหมือนกันทุกคน',
  intro: 'แต่ละปีมีวันดี 2 วันและวันที่ควรเลี่ยง 2 วัน อยู่ในประกาศสงกรานต์ทุกปี',
  head: (y) => `ปี พ.ศ. ${yearIn(y, 'th')}`,
  dates: (a, b) => `${a} ถึง ${b}`,
  what: {
    thongchai: { term: 'วันธงชัย', what: 'เริ่มเรื่องใหม่', tip: 'เริ่มงานวันแรก เปิดร้าน ออกรถ' },
    athibodi: { term: 'วันอธิบดี', what: 'รับตำแหน่งและพบผู้ใหญ่', tip: 'เข้าไปคุยกับหัวหน้า ขอความช่วยเหลือ' },
    ubat: { term: 'วันอุบาทว์', what: 'เลี่ยงงานมงคล', tip: 'เรื่องทั่วไปทำได้ตามปกติ' },
    lokawinat: { term: 'วันโลกาวินาศ', what: 'ควรเลี่ยงที่สุด', tip: 'อย่าเพิ่งเริ่มเรื่องใหญ่ งานประจำทำได้ปกติ' },
  },
  days: ['วันอาทิตย์', 'วันจันทร์', 'วันอังคาร', 'วันพุธ', 'วันพฤหัสบดี', 'วันศุกร์', 'วันเสาร์'],
  clash: (d) => `ปีนี้${d.join('และ')}เป็นทั้งวันดีและวันที่ควรเลี่ยง แต่ละตำราตัดสินไม่เหมือนกัน ถ้าเป็นเรื่องใหญ่เลือกวันอื่นจะสบายใจกว่า`,
  next: (y) => `ดูปีถัดไป พ.ศ. ${yearIn(y, 'th')}`,
  nextNote: 'คิดตามสูตรเดียวกัน ส่วนประกาศสงกรานต์จะออกก่อนสงกรานต์ไม่นาน',
  finder: 'ดูฤกษ์ดีรายเดือน',
  howTitle: 'มาจากไหน',
  how: 'ทั้งสี่วันรวมเรียกว่ากาลโยค คิดจากเลขปีจุลศักราช และเปลี่ยนในวันเถลิงศก ซึ่งช่วงปีนี้ตรงกับวันที่ 16 เม.ย. ในประกาศบอกแค่วันในสัปดาห์',
  share: 'แชร์วันธงชัยเป็นรูป',
  pictureTitle: 'วันดีและวันที่ควรเลี่ยง',
}
export const YEAR_WEEKDAYS_WORDS = { en: EN, th: TH }

export const YEAR_WEEKDAYS_SOURCES: readonly Source[] = [
  { title: 'ประกาศสงกรานต์ พ.ศ. 2569', by: 'เดลินิวส์', year: 2026, url: 'https://www.dailynews.co.th/news/5642291/' },
  { title: 'ประกาศสงกรานต์ พ.ศ. 2567', by: 'สวท. เชียงใหม่', year: 2024, url: 'https://nbtchiangmai.prd.go.th/th/content/category/detail/id/2010/iid/275047' },
  { title: 'กาลโยค', by: 'วิกิพีเดีย', url: 'https://th.wikipedia.org/wiki/กาลโยค' },
]

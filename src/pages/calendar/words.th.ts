// The Thai words of the Calendar tab. The English is in words.ts.
import { thaiFor } from '../../i18n/thai.ts'
import type { CalendarPageWords } from './words.types.ts'

export const TH: CalendarPageWords = {
  calendarOf: 'ปฏิทินแบบ:',
  sunday: 'อาทิตย์',
  monday: 'จันทร์',
  tuesday: 'อังคาร',
  wednesday: 'พุธ',
  thursday: 'พฤหัสบดี',
  friday: 'ศุกร์',
  saturday: 'เสาร์',
  showYourDay: (when) => `ดูดวงประจำวันของคุณ ${when}`,
  yourDayWhen: (when) => `ดวงประจำวันของคุณ ${when}`,
  yourDay: 'ดวงประจำวันของคุณ',
  close: 'ปิด',
  datesFrom: 'วันที่ตามปฏิทิน:',
  everyone: 'ทุกคน',
  monthIntro: (n, s) => `ทุกวันของเดือน${thaiFor(n)} ตัวเล็กใต้วันที่คือ${s} กดวันไหนก็อ่านดวงของวันนั้นได้`,
  legend: 'จุดเขียว วันดีสำหรับคุณ จุดแดง วันที่ต้องระวัง วงเทา มีทั้งดีและไม่ดี จุดเขียวแดง แต่ละศาสตร์เห็นไม่ตรงกัน',
  dotsFrom: (a) => `จุดสีมาจากดวง${a}ของคุณ คิดแบบเดียวกับหน้าวันนี้`,
  dotsAll: 'จุดสีคือทุกศาสตร์ที่คุณเลือกรวมกัน คิดแบบเดียวกับหน้าวันนี้',
  clashMark: 'ชงกับคุณตามปฏิทินจีน',
  legendClash: 'มุมสีแดง วันนั้นชงกับปีเกิดหรือวันเกิดของคุณตามปฏิทินจีน เรื่องใหญ่ให้เลื่อนไปวันอื่น',
  today: 'วันนี้',
  datesTitle: 'ตามปฏิทินแบบเก่า',
  festivalsTitle: 'เทศกาลและวันสำคัญ',
  festivalUntil: (d) => `ถึง ${d}`,
  festivalMore: 'กดที่ชื่อเพื่อดูของไหว้และสิ่งที่คนทำกัน',
  noGood: 'เดือนนี้ไม่มีวันไหนเป็นจุดเขียวสำหรับคุณ',
  monthIntroWide: (n, s) => `ทุกวันของเดือน${thaiFor(n)} ตัวเล็กใต้วันที่คือ${s} คลิกวันไหน ดวงของวันนั้นจะขึ้นข้างปฏิทิน ใช้คีย์บอร์ดก็ได้ ปุ่มลูกศรเลื่อนไปวันอื่น ปุ่ม Esc ปิดวันนั้น`,
  pickADay: 'คลิกวันในปฏิทิน หรือกดปุ่มลูกศรเลื่อนไปที่วันนั้น แล้วดวงของวันนั้นจะขึ้นตรงนี้',
}

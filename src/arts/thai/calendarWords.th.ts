// The Thai words of the Thai astrology calendar. The English is in calendarWords.ts.
import type { ThaiCalendarWords } from './calendarWords.types.ts'
import { thaiYear } from '../../i18n/thai.ts'
import { eraYear } from '../../i18n/years.ts'

export const TH: ThaiCalendarWords = {
  you: 'คุณ',
  thaiCalendar: 'ปฏิทินโหราศาสตร์ไทย',
  year: 'ปี',
  month: 'เดือน',
  get theThaiCalendarHere() {
    return `ปฏิทินนี้ดูได้ตั้งแต่ปี ${eraYear(1890, 'th')} ถึง ${thaiYear(2235)}`
  },
  lunarDatesHolyDays: 'วันทางจันทรคติ วันพระ และเรื่องที่ควรทำหรือควรเลี่ยงของแต่ละวัน คำนวณตามปฏิทินสุริยยาตร์และตำราของหลวงวิศาลดรุณกร วันพระคือวันขึ้นหรือแรม 8 ค่ำ และ 15 ค่ำ (หรือ 14 ค่ำในเดือนขาด)',
  aTraditionalWeddingDay: 'วันดีสำหรับแต่งงานตามธรรมเนียม',
  watchesOfTheDay: 'ยามอัฐกาล',
  each1HourWatch: 'ยามละชั่วโมงครึ่ง แต่ละยามมีดาวประจำ คนนิยมเริ่มเรื่องสำคัญในยามที่ดาวถูกโฉลกกับตัวเองหรือเข้ากับงานนั้น',
  forThisLunarMonth: 'ดิถีมหาสูญของเดือนนี้ (บางตำราให้ระวังไว้บ้าง)',
  moonMansion: 'ฤกษ์ของดวงจันทร์ (เวลาประเทศไทย)',
  planetsChangingSign: 'ดาวย้ายราศี',
  rhyme: 'คำกลอนช้างแก้วของค่ำนี้',
  isanCell: 'อีสานเว้นงาน',
  northCell: 'เหนือเว้นงาน',
}

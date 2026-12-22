// The Thai words of the Hindu astrology calendar. The English is in calendarWords.ts.
import type { VedicCalendarWords } from './calendarWords.types.ts'
import { thaiYear } from '../../i18n/thai.ts'
import { eraYear } from '../../i18n/years.ts'

export const TH: VedicCalendarWords = {
  hinduCalendarPanchang: 'ปฏิทินอินเดีย पञ्चाङ्ग · ปัญจางค์',
  year: 'ปี',
  month: 'เดือน',
  place: 'สถานที่',
  bangkok: 'กรุงเทพฯ',
  get yearRange() {
    return `ปฏิทินนี้ใช้ได้ตั้งแต่ปี ${eraYear(1800, 'th')} ถึง ${thaiYear(2200)} และใช้ไม่ได้ในเขตขั้วโลก`
  },
  today: 'วันนี้',
  generallyGoodForNew: 'โดยรวมเหมาะกับการเริ่มเรื่องใหม่',
  avoidNewStartsEmpty: 'ไม่ควรเริ่มเรื่องใหม่',
  ekadashi: 'เอกาทศี',
  fastingDayAndOther: 'วันถือศีลอดและวันศักดิ์สิทธิ์อื่นๆ',
  moon8thChandrashtama: 'วันที่ควรใจเย็น (จันทราษฏมะ)',
}

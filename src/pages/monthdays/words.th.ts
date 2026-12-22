// The Thai words of the month's good days. The English is in words.ts.
import type { MonthPurpose } from './monthList.ts'
import type { MonthdaysWords } from './words.types.ts'

const PURPOSE: Record<MonthPurpose, string> = { car: 'ออกรถ', wedding: 'แต่งงาน', housewarming: 'ขึ้นบ้านใหม่', business: 'เปิดร้าน', haircut: 'ตัดผม' }

export const TH: MonthdaysWords = {
  title: 'ฤกษ์ดีรายเดือน',
  forEveryone: 'วันที่ดีที่สุดตามตำราไทย ใครดูก็เหมือนกัน',
  pickPurpose: 'ดูวันสำหรับ',
  purpose: PURPOSE,
  listTitle: (p, month) => `ฤกษ์${PURPOSE[p]} ${month}`,
  time: 'เวลาดีที่สุด: ',
  few: 'ช่วงนี้วันดีมีน้อย ถ้ารอเดือนหน้าไม่ได้ วันกลางๆ ที่พอใช้ได้คือ',
  noGood: 'ช่วงนี้ไม่มีวันดี ถ้ารอเดือนหน้าไม่ได้ วันกลางๆ ที่พอใช้ได้คือ',
  none: 'เดือนนี้ไม่มีวันที่ใช้ได้เหลือแล้ว ลองดูเดือนถัดไป',
  restOfMonth: 'นับจากวันนี้ถึงสิ้นเดือน',
  mine: 'หาวันที่เหมาะกับฉัน',
  mineNote: 'รายการนี้ยังไม่ได้ดูวันเกิด บางวันอาจตรงกับวันไม่ถูกโฉลกของคุณ',
  yearDays: (month) => `วันธงชัยและวันที่ควรเลี่ยง ${month}`,
  yearDaysNote: 'เปลี่ยนทุกปีในวันที่ 16 เมษายน',
  kala: {
    thongchai: { name: 'วันธงชัย', what: 'ดีที่สุดสำหรับเริ่มเรื่องใหม่' },
    athibodi: { name: 'วันอธิบดี', what: 'เหมาะกับการรับตำแหน่งและพบผู้ใหญ่' },
    ubat: { name: 'วันอุบาทว์', what: 'เลี่ยงงานมงคล' },
    lokawinat: { name: 'วันโลกาวินาศ', what: 'ควรเลี่ยงที่สุด' },
  },
  clash: 'บางวันเป็นทั้งวันดีและวันที่ควรเลี่ยง บางเว็บนับเป็นวันดี แต่ตำราหลายเล่มให้เลี่ยง รายการด้านบนจึงไม่ใส่วันพวกนี้',
  wholeYear: 'ดูทั้งปี และแชร์เป็นรูป',
  noDates: 'ไม่มี',
}

// The Thai words of the Bazi calendar. The English is in calendarWords.ts.
import { thaiYear } from '../../i18n/thai.ts'
import type { BaziCalendarWords } from './calendarWords.types.ts'

export const TH: BaziCalendarWords = {
  sameAnimal: (a) => `วัน เดือน และปี เป็น${a}เหมือนกันหมด เรื่องเด่นของปีนี้จึงเห็นชัดกว่าวันอื่น`,
  enterAtLeastYear: 'ใส่อย่างน้อยเสาปี เสาเดือน และเสาวัน เช่น 庚午 戊寅 甲子 丙寅',
  forYou: (_v, x) => `สำหรับคุณ: ${x}`,
  harmony: 'เข้ากัน',
  tension: 'ขัดกัน',
  lunarDayDayPillar: (lunar, pillarText) => `วันจันทรคติ ${lunar} เสาวัน ${pillarText}`,
  leapShort: 'แทรก',
  defaultsChartCleared: (x) => `กลับเป็นค่าเริ่มต้นแล้ว ลบดวงที่พิมพ์ไว้ (${x}) แล้ว`,
  defaultsRestored: 'กลับเป็นค่าเริ่มต้นแล้ว',
  copiedAsMarkdownPaste: (_x, x2) => `คัดลอก${x2}แล้ว เอาไปวางใน AI ได้เลย`,
  baziCalendar: 'ปฏิทินดวงจีน 萬年曆',
  year: 'ปี',
  month: 'เดือน',
  timeZoneUtcHours: 'เขตเวลา (UTC ± ชั่วโมง)',
  chartToCompareYear: 'ดวงที่ใช้เทียบ (ปี เดือน วัน ยาม)',
  useMyChart: 'ใช้ดวงของฉัน',
  resetToDefaults: 'กลับไปค่าเริ่มต้น',
  undo: 'ย้อนกลับ',
  yearOutOfRange: (MIN_YEAR, MAX_YEAR) => `ปีต้องอยู่ระหว่าง ${thaiYear(Number(MIN_YEAR))} ถึง ${thaiYear(Number(MAX_YEAR))}`,
  copyMonthForClaude: 'คัดลอกเดือนนี้ไปให้ Claude',
  copyYearForClaude: 'คัดลอกทั้งปีไปให้ Claude',
  downloadYearAsCsv: 'ดาวน์โหลดทั้งปีเป็นไฟล์ตาราง (CSV)',
  solarTerms: (year) => `ยี่สิบสี่สารท ปี ${thaiYear(Number(year))}`,
  startsMonth: (monthBranch) => `เริ่มเดือน ${monthBranch}`,
}

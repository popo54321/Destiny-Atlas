// The Thai words of the Western astrology calendar. The English is in calendarWords.ts.
import { thaiYear } from '../../i18n/thai.ts'
import type { WesternCalendarWords } from './calendarWords.types.ts'
import { eraYear } from '../../i18n/years.ts'

export const TH: WesternCalendarWords = {
  westernAstrologyCalendar: 'ปฏิทินโหราศาสตร์ตะวันตก',
  year: 'ปี',
  month: 'เดือน',
  get yearRange() {
    return `ปฏิทินนี้ดูได้ตั้งแต่ปี ${eraYear(1700, 'th')} ถึง ${thaiYear(2200)}`
  },
  timesHelp: 'เวลาทั้งหมดเป็นเวลาตามเขตเวลาของเครื่องนี้ แต่ละวันบอกราศีของดาวจันทร์ตอนเที่ยง ข้างขึ้นข้างแรม ดาวที่ย้ายราศี และดาวที่เริ่มเดินถอยหลังหรือกลับมาเดินหน้า',
  retrogradesIn: (year) => `ช่วงดาวเดินถอยหลังในปี ${thaiYear(Number(year))}`,
  whenAPlanetSeems: 'เมื่อดาวดูเหมือนเดินถอยหลัง เรื่องที่เกี่ยวกับดาวนั้นมักช้าหรือต้องทำซ้ำ ที่รู้จักกันมากที่สุดคือดาวพุธเดินถอยหลัง ช่วงนั้นให้ตรวจข้อความ การเดินทาง และสัญญาให้ดีอีกรอบ',
  to: 'ถึง',
  moonIn: 'ดาวจันทร์อยู่',
  atNoon: 'ตอนเที่ยง',
  text: 'สว่าง ',
  noExactSlowPlanet: 'วันนี้ไม่มีเรื่องใหญ่เป็นพิเศษในดวงคุณ (ดาวเคลื่อนช้าไม่ได้ทำมุมกับดวง)',
  planetaryHours: 'ชั่วโมงดาว',
  planetsAtNoon: 'ตำแหน่งดาวตอนเที่ยง',
}

// The Thai words of the numerology calendar. The English is in calendarWords.ts.
import { thaiYear } from '../../i18n/thai.ts'
import type { NumerologyCalendarWords } from './calendarWords.types.ts'

export const TH: NumerologyCalendarWords = {
  you: 'คุณ',
  numerologyCalendar: 'ปฏิทินเลขศาสตร์',
  year: 'ปี',
  month: 'เดือน',
  isAUniversalYear: (year, cycleLabel, x, cycleLabel2) => `ปี ${thaiYear(Number(year))} เป็นเลขปีสากล ${cycleLabel} และเดือน${x}เป็นเลขเดือนสากล ${cycleLabel2} มีผลกับทุกคนเหมือนกัน`,
  forLifePathPersonal: (name, label) => `สำหรับ ${name} (เลขเส้นทางชีวิต ${label}) เลขปีส่วนตัว`,
  personalMonth: (x) => ` ${x} เลขเดือนส่วนตัว `,
  eachDayShowsIts: 'แต่ละวันแสดงเลขวันสากล (U) ซึ่งเหมือนกันทุกคน',
  personalDayHelp: (name) => `เลขตัวใหญ่คือเลขวันส่วนตัวของ${name} (เดือนเกิด + วันเกิด + วันที่นั้น แล้วลดเป็นเลขหลักเดียว) สีทองคือวันที่ตรงกับเลขเส้นทางชีวิต ขอบเขียวคือวันที่อยู่กลุ่มเลขเดียวกัน (1-5-7 2-4-8 หรือ 3-6-9) ทำอะไรมักราบรื่น ขอบแดงคือวันที่ตรงกับเลขบททดสอบตอนนี้ อาจเจอเรื่องที่ต้องฝึก เลขศาสตร์ไม่มีวันร้ายจริงๆ มีแต่วันที่เหมาะกับบางเรื่องมากกว่า`,
  choosePerson: 'เลือกคนที่ด้านบนสุดของหน้า เพื่อดูเลขวันส่วนตัว',
  forEveryone: 'สำหรับทุกคน:',
  generalMood: (suits) => `วันนี้เหมาะจะ${suits}`,
  universalDay: (cycleLabel) => `เลขวันสากล ${cycleLabel}`,
  for: (name) => `สำหรับ${name}:`,
  goodForLessGood: (x, x2, x3) => ` เด่นเรื่อง${x} เหมาะจะ${x2} ไม่ค่อยเหมาะกับ${x3}`,
  personalDay: (cycleLabel) => `เลขวันส่วนตัว ${cycleLabel}`,
  passesMaster: (master) => ` วันนี้ผ่านเลขมาสเตอร์ ${master} ลางสังหรณ์ดีขึ้น แต่ก็เครียดง่ายขึ้นด้วย`,
  lifePathDay: (single) => `วันนี้ตรงกับเลขเส้นทางชีวิตของคุณ (${single}) เป็นวันที่คุณเป็นตัวเองที่สุด ตั้งใจทำอะไรมักได้ผล`,
  sameFamilyDay: 'วันนี้อยู่กลุ่มเดียวกับเลขเส้นทางชีวิตของคุณ เรื่องต่างๆ มักราบรื่น',
  challengeDay: (ch, x) => `วันนี้ตรงกับเลขบททดสอบตอนนี้ของคุณ (${ch}) ${x} ใจเย็นกับตัวเองไว้`,
}

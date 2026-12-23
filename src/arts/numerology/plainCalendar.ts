// Plain words for the numerology calendar's day cells (ROADMAP 8e): each day number
// as one or two everyday words for what the day suits. "Personal Day" and
// "Universal Day" stay as small notes; the full meaning is in the day detail.
import { thaiYear } from '../../i18n/thai.ts'
import { yearIn } from '../../i18n/years.ts'
import type { Lang } from '../../i18n/lang.ts'

export interface NumerologyCalendarWords {
  short: Record<number, string>
  everyone: string
  personal: string
  you: string
  numerologyCalendar: string
  year: string
  month: string
  isAUniversalYear: (year: number, cycleLabel: string | number, x: string | number, cycleLabel2: string | number) => string
  forLifePathPersonal: (name: string | number, label: string | number) => string
  personalMonth: (x: string | number) => string
  eachDayShowsIts: string
  personalDayHelp: (name: string | number) => string
  choosePerson: string
  forEveryone: string
  generalMood: (suits: string | number) => string
  universalDay: (cycleLabel: string | number) => string
  for: (name: string | number) => string
  goodForLessGood: (x: string | number, x2: string | number, x3: string | number) => string
  personalDay: (cycleLabel: string | number) => string
  passesMaster: (master: string | number) => string
  lifePathDay: (single: string | number) => string
  sameFamilyDay: string
  challengeDay: (ch: string | number, x: string | number) => string
}

const EN: NumerologyCalendarWords = {
  short: { 1: 'Start', 2: 'Team up', 3: 'Create', 4: 'Work hard', 5: 'Change', 6: 'Family', 7: 'Think', 8: 'Money, work', 9: 'Finish' },
  everyone: 'Day number for everyone',
  personal: 'Your day number',
  you: 'you',
  numerologyCalendar: 'Numerology calendar',
  year: 'Year',
  month: 'Month',
  isAUniversalYear: (year, cycleLabel, x, cycleLabel2) => `${yearIn(year, 'en')} is a Universal Year ${cycleLabel} and ${x} a Universal Month ${cycleLabel2}: the mood everyone shares.`,
  forLifePathPersonal: (name, label) => `For ${name} (Life Path ${label}): Personal Year`,
  personalMonth: (x) => `, ${x}; Personal Month `,
  eachDayShowsIts: 'Each day shows its Universal Day number (U), the same for everyone.',
  personalDayHelp: (name) => `The large number is ${name}'s Personal Day (birth month + birth day + the date, reduced). Gold marks days that equal the Life Path; green edges mark days in the same number family (1-5-7, 2-4-8 or 3-6-9), which flow easily; red edges mark days that equal the current Challenge number, when that lesson tends to show up. Numerology has no truly bad days, only days that suit some things better than others.`,
  choosePerson: 'Choose a person in the header to see Personal Days.',
  forEveryone: 'For everyone:',
  generalMood: (suits) => `a general mood for ${suits}.`,
  universalDay: (cycleLabel) => `Universal Day ${cycleLabel}`,
  for: (name) => `For ${name}:`,
  goodForLessGood: (x, x2, x3) => ` ${x}. Good for ${x2}. Less good for ${x3}.`,
  personalDay: (cycleLabel) => `Personal Day ${cycleLabel}`,
  passesMaster: (master) => ` It passes through the master number ${master}, so intuition and nerves are both heightened.`,
  lifePathDay: (single) => `This day carries your Life Path number, ${single}: a day when you are most yourself and your efforts land well.`,
  sameFamilyDay: 'This day is in the same number family as your Life Path, so things tend to flow.',
  challengeDay: (ch, x) => `This day matches your current Challenge (${ch}): ${x}. Be patient with yourself.`,
}

const TH: NumerologyCalendarWords = {
  short: { 1: 'เริ่มใหม่', 2: 'ร่วมมือ', 3: 'สร้างสรรค์', 4: 'ทำงานหนัก', 5: 'เปลี่ยนแปลง', 6: 'ครอบครัว', 7: 'ทบทวน', 8: 'เงิน งาน', 9: 'ปิดงาน' },
  everyone: 'เลขวันของทุกคน',
  personal: 'เลขวันของคุณ',
  you: 'คุณ',
  numerologyCalendar: 'ปฏิทินเลขศาสตร์',
  year: 'ปี',
  month: 'เดือน',
  isAUniversalYear: (year, cycleLabel, x, cycleLabel2) => `ปี ${thaiYear(year)} เป็นเลขปีสากล ${cycleLabel} และเดือน${x}เป็นเลขเดือนสากล ${cycleLabel2} มีผลกับทุกคนเหมือนกัน`,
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

export const NU_CAL: Record<Lang, NumerologyCalendarWords> = { en: EN, th: TH }

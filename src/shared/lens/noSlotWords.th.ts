// The Thai of noSlotWords.ts.
import type { NoSlotWords } from './noSlotWords.types.ts'

export const TH: NoSlotWords = {
  goodDays: (names) => `${names}ไม่ได้บอกว่าวันไหนดีหรือไม่ดี`,
  match: (names) => `${names}ไม่ได้ใช้ดูดวงคู่`,
  calendar: (names) => `${names}ไม่มีปฏิทินของตัวเอง`,
  export: (names) => `${names}ยังเอาไปถาม AI ไม่ได้`,
  yearAhead: (names) => `${names}ไม่ได้ดูดวงรายเดือน`,
  addAnother: 'ถ้าอยากใช้หน้านี้ ให้เลือกศาสตร์อื่นเพิ่มใน “ดูดวงแบบไหน” (ปุ่ม 👁️ ด้านบน)',
  toReading: 'ดูดวงของฉัน',
}

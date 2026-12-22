// The Thai words of Home's season card. The English is in seasonWords.ts.
import type { SeasonWords } from './seasonWords.types.ts'

export const TH: SeasonWords = {
  title: {
    newyear: (y) => `ปีใหม่ ${y}`,
    chinese: (y) => `ตรุษจีนและปีชง ${y}`,
    songkran: (y) => `สงกรานต์ ปีใหม่ไทย ${y}`,
  },
  count: (n) => (n > 1 ? `อีก ${n} วัน` : n === 1 ? 'พรุ่งนี้' : n === 0 ? 'วันนี้' : 'เพิ่งผ่านไป'),
  newyear: 'ดูว่า 12 เดือนข้างหน้า เดือนไหนดี เดือนไหนต้องระวังหน่อย',
  clashList: (y, animals) => `คนเกิดปีเหล่านี้ชงกับปี ${y} ตามแบบไทย: ${animals}`,
  clashBasis: 'ดูจากวันเกิดที่ใส่ไว้ ตามแบบไทย หลายคนไปไหว้แก้ชงที่วัดจีนช่วงตรุษจีน ขอให้ปีนี้ราบรื่น',
  songkran: (dates) => `${dates} กลับบ้าน ทำบุญ สรงน้ำพระ และรดน้ำดำหัวขอพรผู้ใหญ่`,
  toYear: 'ดูดวง 12 เดือนข้างหน้า',
  toChong: 'เช็กปีชง',
  toChinese: 'ตรุษจีนไหว้อะไร ทำอะไรบ้าง',
  toSongkran: 'สงกรานต์ทำอะไรบ้าง',
  toPray: 'หาที่ไหว้พระทำบุญ',
}

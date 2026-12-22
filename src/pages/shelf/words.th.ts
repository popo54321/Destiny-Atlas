// The Thai words shared by the list sections. The English is in words.ts.
import type { ShelfWords } from './words.types.ts'

export const TH: ShelfWords = {
  all: 'ทั้งหมด',
  fillingTitle: 'กำลังเติมข้อมูล',
  fillingText: 'ส่วนนี้ยังเขียนไม่เสร็จ แวะมาดูใหม่เร็วๆ นี้',
  noMatch: 'ยังไม่มีรายการที่ตรงกับที่เลือก',
  showAll: 'ดูทั้งหมด',
  back: 'กลับไปที่รายการ',
  sources: 'ที่มาของข้อมูล',
  count: (n) => `ตอนนี้มี ${n} รายการ`,
  cowAlt: 'น้องวัวรอให้หน้านี้มีข้อมูล',
  filterTitle: 'เลือกสิ่งที่จะแสดง',
  didYouMean: (words) => `หมายถึง “${words}” หรือเปล่า`,
  notFound: (query) => `ยังไม่มีเรื่อง “${query}”`,
  notFoundTip: 'ลองพิมพ์คำสั้นๆ คำเดียว เช่น ชื่อสัตว์หรือสิ่งที่เห็น',
  closest: 'เรื่องใกล้เคียงที่มี',
  common: 'เรื่องที่คนค้นบ่อย',
  outsideFilter: 'ตรงกับคำที่ค้น แต่อยู่นอกหมวดที่เลือกไว้',
}

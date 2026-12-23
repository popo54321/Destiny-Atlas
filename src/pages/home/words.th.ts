// The Thai words of the home page. The English is in words.ts.
import type { HomePageWords } from './words.types.ts'

export const TH: HomePageWords = {
  hello: (name) => (name ? `สวัสดีจ้า ${name}` : 'สวัสดีจ้า'),
  luck: {
    today: (name) => (name ? `ดวงวันนี้ของ ${name}` : 'ดวงวันนี้'),
    tomorrow: (name) => (name ? `ดวงพรุ่งนี้ของ ${name}` : 'ดวงพรุ่งนี้'),
    week: (name) => (name ? `ดวง 7 วันข้างหน้าของ ${name}` : 'ดวง 7 วันข้างหน้า'),
  },
  generalReading: 'ด้านล่างนี้เป็นดวงวันนี้แบบทั่วไป ยังไม่ได้ดูจากวันเกิดของคุณ',
  seeToday: 'ดูช่วงเวลาดีวันนี้',
  enterBirthDetails: 'ใส่ข้อมูลวันเกิด',
  entertainmentOnly: 'เป็นความเชื่อส่วนบุคคล โปรดใช้วิจารณญาณ',
  pickTopic: 'อยากดูเรื่องไหนดี',
  byCulture: 'ดูดวงตามตำราของแต่ละชาติ',
  cultureReadings: (name) => `ดูดวงแบบ${name}`,
  comingLater: 'เร็วๆ นี้',
  laterNote: 'หมวดที่กำลังจะเพิ่ม ตอนนี้ยังเปิดดูไม่ได้',
  placeholder: 'เร็วๆ นี้',
  more: 'เพิ่มเติม',
  cowHello: 'น้องวัว Holy Moo มีวงทองลอยเหนือหัว กำลังโบกมือทักทาย',
}

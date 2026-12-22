// The Thai words of the home page. The English is in words.ts.
import type { HomePageWords } from './words.types.ts'

export const TH: HomePageWords = {
  hello: (name) => (name ? `สวัสดีจ้า ${name}` : 'สวัสดีจ้า'),
  luckToday: (name) => (name ? `ดวงวันนี้ของ ${name}` : 'ดวงวันนี้'),
  generalReading: 'นี่เป็นดวงแบบทั่วไป ใส่วันเกิดก่อน แล้วน้องวัวจะดูดวงของคุณเองให้ทุกวัน',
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

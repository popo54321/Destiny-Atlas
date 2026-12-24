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
  needTitle: 'วันนี้มีเรื่องอะไรในใจ',
  need: {
    bigDay: { label: 'มีงานสำคัญ', note: 'หาฤกษ์แต่งงาน ย้ายบ้าน หรือเปิดร้าน' },
    worry: { label: 'มีเรื่องไม่สบายใจ', note: 'ไปไหว้ที่ไหนดี ทั้งความรัก การงาน การเงิน และสุขภาพ' },
    dream: { label: 'เมื่อคืนฝัน', note: 'ฝันแบบนี้หมายถึงอะไร ได้เลขอะไร' },
    two: { label: 'เราสองคน', note: 'เข้ากันไหม ทั้งคู่รัก เพื่อน และคนทำงานด้วยกัน' },
    year: { label: 'ปีข้างหน้าของฉัน', note: '12 เดือนข้างหน้า เดือนไหนดี เดือนไหนควรระวัง' },
  },
  pickTopic: 'ทุกอย่างใน Holy Moo',
  byCulture: 'ดูดวงตามตำราของแต่ละชาติ',
  cultureReadings: (name) => `ดูดวงแบบ${name}`,
  more: 'เพิ่มเติม',
  appAndUpdates: 'แอป Android iPhone และอัปเดต',
  cowHello: 'น้องวัว Holy Moo มีวงทองลอยเหนือหัว กำลังโบกมือทักทาย',
}

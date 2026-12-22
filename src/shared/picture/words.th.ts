import type { PictureWords } from './words.types.ts'

export const TH: PictureWords = {
  open: 'แชร์เป็นรูป',
  title: 'แชร์เป็นรูป',
  done: 'ปิด',
  making: 'กำลังวาดรูป…',
  failed: 'เครื่องนี้สร้างรูปไม่ได้',
  alt: 'รูปที่จะแชร์',
  whatIsOn: 'ในรูปมีอะไรบ้าง',
  noNames: 'รูปจะไม่มีชื่อและวันเกิด ถ้าไม่ได้เปิดไว้',
  showNames: () => 'ใส่ชื่อ',
  showBirth: () => 'ใส่วันเกิด',
  share: 'แชร์',
  save: 'บันทึกรูป',
  saveOrShare: 'บันทึกหรือแชร์',
  howApp: 'เลือกแอปที่จะส่ง หรือเลือกแอปรูปภาพหรือแอปไฟล์เพื่อเก็บไว้ในเครื่อง',
  howWeb: 'รูปนี้สร้างในเครื่อง กดที่รูปค้างไว้เพื่อบันทึกก็ได้',
  born: (name, day) => `${name} เกิดวันที่ ${day}`,
  forWhom: (name) => `สำหรับ ${name}`,
  forFun: 'เป็นความเชื่อส่วนบุคคล โปรดใช้วิจารณญาณ',
}

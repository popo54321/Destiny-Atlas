// The Thai words of the person's profile page. The English is in profileWords.ts.
import type { ProfileWords } from './profileWords.types.ts'

export const TH: ProfileWords = {
  loadedFrom: (n, _x, name) => `เปิดรายชื่อจาก ${name} แล้ว ได้ ${n} คน`,
  addPerson: '+ เพิ่มคน',
  downloadAll: 'บันทึกรายชื่อเป็นไฟล์',
  loadFromFile: 'เปิดรายชื่อจากไฟล์',
  unlock: (label) => `🔓 ปลดล็อก ${label}`,
  lock: (label) => `🔒 ล็อก ${label}`,
  removeFromThisBrowser: (label, vows) => `ลบข้อมูลของ ${label} ใช่ไหม ลบแล้วเอาคืนไม่ได้ ถ้ามีไดอารี่ความฝันจะถูกลบไปด้วย${vows ? ` รวมถึงเรื่องที่บนไว้ ${vows} เรื่อง` : ''}`,
  remove: (label) => `ลบ ${label}`,
  exampleNote: 'วันเกิดและที่เกิดด้านล่างเป็นแค่ตัวอย่าง แก้เป็นของตัวเองแล้วดวงจะขึ้นให้',
  exampleIsRight: 'ข้อมูลถูกแล้ว แต่ไม่รู้เวลาเกิด',
  storageNote: 'ข้อมูลทั้งหมดเก็บอยู่ในเครื่องนี้ ไม่ได้ส่งไปไหน บันทึกเป็นไฟล์สำรองไว้หรือย้ายไปเครื่องอื่นได้ ในไฟล์มีไดอารี่ความฝันและเรื่องที่บนไว้ด้วย ควรเก็บไว้ในที่ส่วนตัว',
  lockedNote: (label) => `${label} ล็อกอยู่ จะได้ไม่เผลอแก้หรือลบ ถ้าอยากแก้ กดปลดล็อกที่ด้านล่างของหน้า`,
  yourChineseBirthChart: 'ดวงจีนของคุณแบบย่อ มี 4 เสา คือ ปี เดือน วัน และยามที่เกิด ใต้แต่ละเสาบอกธาตุกับนักษัตร อยากรู้ว่าหมายถึงอะไร กดดูดวงได้เลย',
  thisIsYouMarked: 'คนนี้คือคุณ มีป้าย “ฉัน” ในรายชื่อด้านบนของหน้า',
  thisPersonIsMe: 'คนนี้คือฉัน',
  today: (name) => (name ? `ดูดวงวันนี้ของ ${name}` : 'ดูดวงวันนี้'),
  read: (name) => (name ? `ดูดวงของ ${name} →` : 'ดูดวงเต็มๆ →'),
}

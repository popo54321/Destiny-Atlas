// The Thai words of the person's profile page. The English is in profileWords.ts.
import type { ProfileWords } from './profileWords.types.ts'

export const TH: ProfileWords = {
  loadedFrom: (n, _x, name) => `โหลด ${n} คนจาก ${name} แล้ว`,
  addPerson: '+ เพิ่มคน',
  downloadAll: 'บันทึกรายชื่อเป็นไฟล์',
  loadFromFile: 'เปิดรายชื่อจากไฟล์',
  unlock: (label) => `🔓 ปลดล็อก ${label}`,
  lock: (label) => `🔒 ล็อก ${label}`,
  removeFromThisBrowser: (label, vows) => `ลบข้อมูลของ ${label} ใช่ไหม ลบแล้วเอาคืนไม่ได้ ถ้ามีไดอารี่ความฝันจะถูกลบไปด้วย${vows ? ` รวมถึงเรื่องที่บนไว้ ${vows} เรื่อง` : ''}`,
  remove: (label) => `ลบ ${label}`,
  exampleNote: 'วัน เวลา และสถานที่ด้านล่างเป็นแค่ตัวอย่าง แก้เป็นของตัวเองแล้วดวงจะขึ้นให้',
  exampleIsRight: 'ข้อมูลถูกแล้ว ใช้อันนี้เลย',
  storageNote: 'ข้อมูลทั้งหมดเก็บอยู่ในเครื่องนี้ ไม่ได้ส่งไปไหน ดาวน์โหลดเป็นไฟล์เก็บไว้สำรอง หรือใช้ย้ายรายชื่อไปเครื่องอื่นได้ ในไฟล์มีไดอารี่ความฝันและเรื่องที่บนไว้ด้วย จึงควรเก็บไว้ในที่ส่วนตัว',
  lockedNote: (label) => `${label} ล็อกอยู่ จะได้ไม่เผลอแก้หรือลบ กดปลดล็อกด้านบนถ้าต้องการแก้`,
  yourChineseBirthChart: 'ดวงจีนของคุณแบบย่อ มี 4 เสา คือ ปี เดือน วัน และยามที่เกิด ใต้แต่ละเสาบอกธาตุกับนักษัตร กดอ่านดวงเพื่อดูว่าหมายถึงอะไรสำหรับคุณ',
  thisIsYouMarked: 'คนนี้คือคุณ มีป้าย “ฉัน” ในรายชื่อด้านบนของหน้า',
  thisPersonIsMe: 'คนนี้คือฉัน',
  read: (label) => `อ่านดวงของ ${label} →`,
}

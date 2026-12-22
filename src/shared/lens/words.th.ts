// The Thai words of the "What to see" choice. The English is in words.ts.
import type { LensWords } from './words.types.ts'

export const TH: LensWords = {
  whatToSee: 'ดูศาสตร์ไหน',
  panelHelp: 'ทุกหน้าจะแสดงแค่สิ่งที่เลือกตรงนี้ เลือกได้หลายอย่าง จะผสมชาติไหนกับศาสตร์ไหนก็ได้ แตะซ้ำเพื่อเอาออก',
  everything: 'ทั้งหมด',
  everythingNote: 'ครบทั้ง 6 ชาติ 9 ศาสตร์',
  andMore: (first, more) => `${first} + อีก ${more}`,
  family: (name) => name,
  allOfFamily: (name) => `${name} ทั้งหมด`,
  orOneArt: 'หรือเลือกทีละศาสตร์:',
  combine: 'รวมทุกศาสตร์เป็นคำตอบเดียว',
  combineHelp: 'เพิ่มคำตอบรวมจากทุกศาสตร์ที่เลือก เช่น “4 ใน 6 ชาติเห็นตรงกัน” ถ้าปิดไว้ แต่ละศาสตร์จะบอกของตัวเองแยกกัน',
  done: 'เสร็จ',
  welcomeTitle: 'ดูดวงตามตำราไหน',
  welcomeBody: 'Holy Moo ดูดวงได้ตามตำราหลายชาติ เลือกแบบที่เชื่อ แล้วทุกหน้าจะแสดงแค่แบบนั้น เพิ่มหรือเปลี่ยนได้ตลอดจากปุ่มด้านบน',
  later: 'ตอนนี้ขอดูทั้งหมดก่อน',
  eachOnItsOwn: 'ด้านล่างนี้แต่ละศาสตร์ตอบแยกกัน',
  turnOnCombine: 'รวมเป็นคำตอบเดียว',
  allTogether: 'ทุกศาสตร์รวมกัน',
  otherTraditions: 'ตำราชาติอื่นว่าอย่างไร',
  onlyFrom: (name) => `แสดงเฉพาะตำรา${name} ตามที่เลือกไว้ที่ปุ่ม “ดูศาสตร์ไหน” ด้านบน`,
  showAll: 'ดูทั้งหมด',
  noneYet: (name) => `ตรงนี้ยังไม่มีของตำรา${name} เลยแสดงให้ดูทั้งหมด`,
}

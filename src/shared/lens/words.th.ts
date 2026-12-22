// The Thai words of the "What to see" choice. The English is in words.ts.
import type { LensWords } from './words.types.ts'

export const TH: LensWords = {
  whatToSee: 'ดูดวงแบบไหน',
  panelHelp: 'ทุกหน้าจะแสดงแค่ที่เลือกตรงนี้ ตำราคือของแต่ละชาติ เช่น จีน ส่วนศาสตร์คือวิธีดูแต่ละแบบ เช่น ฮวงจุ้ย เลือกได้หลายอย่าง กดซ้ำเพื่อเอาออก',
  everything: 'ทั้งหมด',
  everythingNote: 'ครบทั้ง 6 ตำรา 9 ศาสตร์',
  firstNine: '9 ศาสตร์แรก',
  andMore: (first, more) => `${first} + อีก ${more}`,
  family: (name) => name,
  allOfFamily: (name) => `${name} ทั้งหมด`,
  orOneArt: 'หรือเลือกทีละศาสตร์:',
  artNote: { bazi: 'ดูจากวันและเวลาเกิด', ziwei: 'ผังดาวตอนเกิด', flyingstars: 'ดูบ้านและทิศ', western: 'ดูราศีและดวงดาว', numerology: 'ดูตัวเลขในวันเกิดและชื่อ' },
  combine: 'รวมทุกศาสตร์เป็นคำตอบเดียว',
  combineHelp: 'เพิ่มคำตอบรวมจากทุกศาสตร์ที่เลือก เช่น “4 ใน 6 ตำราเห็นตรงกัน” ถ้าปิดไว้ แต่ละศาสตร์จะตอบแยกกัน',
  done: 'เสร็จ',
  welcomeTitle: 'ดูดวงตามตำราไหน',
  welcomeBody: 'Holy Moo ดูดวงได้ 6 ตำรา เลือกแบบที่เชื่อ แล้วทุกหน้าจะแสดงแค่แบบนั้น ถ้ายังไม่แน่ใจ กด “ตอนนี้ขอดูทั้งหมดก่อน” เปลี่ยนได้ตลอดที่ปุ่ม 👁️ ด้านบน',
  later: 'ตอนนี้ขอดูทั้งหมดก่อน',
  eachOnItsOwn: 'ด้านล่างนี้แต่ละศาสตร์ตอบแยกกัน',
  turnOnCombine: 'รวมเป็นคำตอบเดียว',
  allTogether: 'ทุกศาสตร์รวมกัน',
  otherTraditions: 'ตำราอื่นว่าอย่างไร',
  onlyFrom: (name) => `แสดงเฉพาะตำรา${name} ตามที่เลือกไว้ใน “ดูดวงแบบไหน” (ปุ่ม 👁️ ด้านบน)`,
  showAll: 'ดูทั้งหมด',
  noneYet: (name) => `ตรงนี้ยังไม่มีของตำรา${name} เลยแสดงให้ดูทั้งหมด`,
}

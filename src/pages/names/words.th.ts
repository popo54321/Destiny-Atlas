// The Thai words of the Lucky numbers page. The English is in words.ts.
import type { NamesWords } from './words.types.ts'

export const TH: NamesWords = {
  title: 'เบอร์มงคล ทะเบียนรถ บ้านเลขที่',
  intro: 'ตำราไทยให้ตัวเลขทุกตัวมีดาวประจำ เลขไหนถูกโฉลกกับเราดูจากวันเกิด ลองเช็กเบอร์โทร ทะเบียนรถ บ้านเลขที่ หรือเลขบัญชีได้ที่นี่',
  notice: 'เป็นความเชื่อส่วนบุคคล โปรดใช้วิจารณญาณ',
  cowAlt: 'น้องวัวพร้อมช่วยเช็กตัวเลข',
  birthDay: 'เกิดวัน',
  bornOn: (day) => `เกิดวัน${day}`,
  fromPerson: (name, day) => `${name}: ${day} (จากข้อมูลวันเกิด)`,
  dayNote: 'ทางโหราศาสตร์ไทย วันใหม่เริ่มตอน 06:00 น. ใครเกิดก่อน 06:00 น. ให้นับเป็นวันก่อนหน้า ส่วนวันพุธแบ่งเป็นสองช่วง ตั้งแต่ราว 18:00 น. เป็นพุธกลางคืน',
  pickDay: 'เลือกวันเกิด จะได้เช็กเลขที่ไม่ถูกโฉลกด้วย',

  compareTitle: { phone: 'เทียบหลายเบอร์', plate: 'เทียบหลายทะเบียน', house: 'เทียบหลายบ้านเลขที่' },
  compareIntro: (n) => `พิมพ์บรรทัดละหนึ่งอัน ใส่ได้ถึง ${n} อัน แอปจะเรียงให้ อันที่เข้ากับวันเกิดนี้ที่สุดอยู่บนสุด`,
  compareAdd: (text) => `เพิ่ม ${text} ในลิสต์`,
  compareLabel: 'ลิสต์ของคุณ',
  comparePlaceholder: { phone: '081-465-6545\n065-165-4565', plate: '1กข 4567\n9กด 9999', house: '122/19\n88/4' },
  compareResult: 'เรียงจากดีที่สุด',
  compareTap: 'กดเพื่อดูผลเช็กแบบเต็ม',
  compareUnread: (text) => `อ่านไม่ได้: ${text}`,
  compareKept: 'ลิสต์นี้เก็บไว้ในเครื่องจนกว่าจะลบ',
  rowPairs: (n) => `คู่เลขดี ${n} คู่จาก 6 คู่`,
  rowTotal: (n, grade) => (grade ? `ผลรวม ${n} (${grade})` : `ผลรวม ${n}`),
  rowDigitLast: (d) => `มีเลขที่ไม่ถูกโฉลก ${d} ในสี่ตัวท้าย`,
  rowDigitMiddle: (d) => `มีเลขที่ไม่ถูกโฉลก ${d} กลางเบอร์`,
  rowDigitPrefix: (d) => `มี ${d} แค่ส่วนเครือข่าย`,
  rowDigit: (d) => `มีเลขที่ไม่ถูกโฉลก ${d}`,
  rowLetters: (letters) => `มีอักษรที่ไม่ถูกโฉลก ${letters}`,
  rowCarPair: (pair) => `มีคู่ ${pair} ไม่เหมาะกับรถ`,
  rowHouse: (n) => `รวมเหลือ ${n}`,
  goodDay: { phone: 'หาฤกษ์เริ่มใช้เบอร์ใหม่', plate: 'หาฤกษ์เปลี่ยนป้ายทะเบียน' },
}

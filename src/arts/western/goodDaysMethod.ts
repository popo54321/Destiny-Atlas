// What Western astrology weighs when it picks a day, for the Good days page (pages/gooddays/ArtMethods.tsx):
// everyday words first, then the art's own terms under "Details".
import type { GoodDaysMethod } from '../types.ts'

export const westernMethod: GoodDaysMethod = {
  plain: {
    en: 'Western astrology for choosing a time: which sign the Moon is in and whether it is growing or shrinking, times when the Moon is idle, planets that seem to move backwards, eclipses, and how the day’s planets meet your birth chart. The best time is a planet’s hour that suits what you plan.',
    th: 'ใช้โหราศาสตร์ตะวันตกหาเวลา ดูว่าดวงจันทร์อยู่ราศีไหน ข้างขึ้นหรือข้างแรม ช่วงที่ดวงจันทร์ไม่ทำมุมกับดาวใด ดาวที่ดูเหมือนเดินถอยหลัง คราส และดาววันนั้นส่งผลกับดวงเกิดของคุณอย่างไร เวลาดีที่สุดคือชั่วโมงของดาวที่เข้ากับเรื่องที่จะทำ',
  },
  terms: {
    en: 'Electional astrology: the Moon’s sign and phase for the purpose, the Moon void of course (after its last aspect before it changes sign), Mercury, Venus and Mars retrograde, eclipses, and the day’s aspects to your natal Sun, Moon and Ascendant. The best time is a suitable planetary hour while the Moon is not void.',
    th: 'ใช้หลักเลือกฤกษ์ของโหราศาสตร์ตะวันตก ดูราศีและข้างขึ้นข้างแรมของดวงจันทร์ให้เข้ากับเรื่องที่จะทำ ช่วงดวงจันทร์ว่าง (หลังดวงจันทร์ทำมุมกับดาวครั้งสุดท้ายก่อนย้ายราศี) ดาวพุธ ดาวศุกร์ และดาวอังคารถอยหลัง สุริยุปราคาและจันทรุปราคา และมุมที่ดาววันนั้นทำกับดวงอาทิตย์ ดวงจันทร์ และลัคนาในดวงเกิดของคุณ เวลาดีที่สุดคือชั่วโมงดาวที่เหมาะ ในช่วงที่ดวงจันทร์ไม่ว่าง',
  },
}

// What Zi Wei Dou Shu weighs when it picks a day, for the Good days page (pages/gooddays/ArtMethods.tsx):
// everyday words first, then the art's own terms under "Details".
import type { GoodDaysMethod } from '../types.ts'

export const ziweiMethod: GoodDaysMethod = {
  plain: {
    en: 'Zi Wei: which part of your birth chart the day falls on, and whether the day brings gain or an obstacle to the part that rules what you plan. Then it finds the two-hour block that helps that part most. Needs a birth time.',
    th: 'จื่อเวย: ดูว่าวันนั้นตกที่เรื่องไหนในดวงเกิดของคุณ และนำโชคลาภหรืออุปสรรคมาที่เรื่องที่จะทำหรือไม่ แล้วหาช่วงสองชั่วโมงที่หนุนเรื่องนั้นที่สุด ต้องมีเวลาเกิด',
  },
  terms: {
    en: 'Zi Wei Dou Shu: the palace the day falls in (流日) and the day stem’s 四化 (four transformations) against the palace that governs the purpose, then the double hour (流時) that lights that palace best. Needs a birth time.',
    th: 'จื่อเวยโต้วซู่: ดูตำหนักที่วันนั้นตกอยู่ (流日) และ 四化 ของก้านวัน เทียบกับตำหนักที่ดูแลเรื่องนั้น แล้วหายาม (流時) ที่ส่องตำหนักนั้นได้ดีที่สุด ต้องมีเวลาเกิด',
  },
}

// What Thai astrology weighs when it picks a day, for the Good days page (pages/gooddays/ArtMethods.tsx):
// everyday words first, then the art's own terms under "Details".
import type { GoodDaysMethod } from '../types.ts'

export const thaiMethod: GoodDaysMethod = {
  plain: {
    en: 'Uses Thai custom: this year’s lucky and unlucky weekdays, lucky and unlucky days of the lunar month, Buddhist holy days, and old rules such as no wedding on a Wednesday. With your birth details it checks which weekdays are good or bad for someone born on your day. The best time is the most fitting block of an hour and a half. For trips, a new car and meeting someone it also says when to leave home, which doesn’t change the rating. Northern and Isan customs count only if you choose that region in Settings.',
    th: 'ใช้ตำราไทย ดูวันดีวันร้ายประจำปีนี้ ค่ำดีค่ำร้าย วันพระ และธรรมเนียมอย่างห้ามแต่งงานวันพุธ ถ้ามีข้อมูลวันเกิด จะดูว่าวันไหนดีหรือร้ายกับคนที่เกิดวันเดียวกับคุณ เวลาดีที่สุดคือช่วงชั่วโมงครึ่งที่เหมาะที่สุด ถ้าเป็นเรื่องเดินทาง ออกรถ หรือไปพบใคร จะบอกเวลาออกจากบ้านด้วย แต่ไม่คิดเป็นคะแนน ส่วนธรรมเนียมเหนือกับอีสานนับเฉพาะคนที่เลือกภาคนั้นในหน้าตั้งค่า',
  },
  terms: {
    en: 'Uses this Thai year’s กาลโยค weekdays (วันธงชัย victory day, วันอธิบดี lordship day, วันอุบาทว์ misfortune day, วันโลกาวินาศ ruin day), the textbook lunar-day rules, your ทักษา weekday roles (your own วันกาลกิณี, misfortune weekday, is ruled out), วันพระ (Buddhist holy days) and other customs, and the Moon’s ฤกษ์ (lunar mansion group). The best time is the most fitting ยามอัฐกาล watch.',
    th: 'ใช้วันกาลโยคของปีนี้ (วันธงชัย วันอธิบดี วันอุบาทว์ วันโลกาวินาศ) หลักดิถีตามตำราพื้นฐาน ทักษาประจำวันเกิดของคุณ (ตัดวันกาลกิณีของคุณออก) วันพระและธรรมเนียมอื่นๆ และฤกษ์ของดวงจันทร์ เวลาดีที่สุดคือยามอัฐกาลที่เหมาะที่สุด',
  },
}

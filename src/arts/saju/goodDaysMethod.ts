// What Korean Saju weighs when it picks a day, for the Good days page (pages/gooddays/ArtMethods.tsx):
// everyday words first, then the art's own terms under "Details".
import type { GoodDaysMethod } from '../types.ts'

export const sajuMethod: GoodDaysMethod = {
  plain: {
    en: 'The Korean almanac: days free of the wandering spirit (the classic moving days), the 12-day cycle of what each day is good for, clashes with your birth day and year, leap-month customs, your three careful years and Korean holidays.',
    th: 'ใช้ปฏิทินเกาหลี ดูวันที่ผีเร่ร่อนไม่อยู่ (วันย้ายบ้านตามธรรมเนียม) รอบสิบสองวันว่าแต่ละวันเหมาะกับอะไร วันที่ขัดกับวันเกิดและปีเกิดของคุณ ธรรมเนียมเดือนแทรก สามปีเคราะห์ของคุณ และวันหยุดเกาหลี',
  },
  terms: {
    en: 'The Korean almanac: 손 없는 날 (days with no wandering spirit, the classic moving days), the 12직 day officers’ good-for and avoid lists, the day’s clash (충) with your day and year branches, leap-month (윤달) customs, your 삼재 (three-disaster) years and Korean holidays.',
    th: 'ใช้ปฏิทินเกาหลี: 손 없는 날 (วันที่ไม่มีวิญญาณเร่ร่อน วันย้ายบ้านตามธรรมเนียม) รายการควรทำและควรเลี่ยงของเจ้าวัน 12직 วันที่ชง (충) กับกิ่งวันและกิ่งปีเกิดของคุณ ธรรมเนียมเดือนอธิกมาส (윤달) ปี 삼재 (ปีเคราะห์สามภัย) ของคุณ และวันหยุดเกาหลี',
  },
}

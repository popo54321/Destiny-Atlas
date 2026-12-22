// What Numerology weighs when it picks a day, for the Good days page (pages/gooddays/ArtMethods.tsx):
// everyday words first, then the art's own terms under "Details".
import type { GoodDaysMethod } from '../types.ts'

export const numerologyMethod: GoodDaysMethod = {
  plain: {
    en: 'Adds up the date and your birth date to give your number for the day, and checks it against what you plan (1 starts, 2 partnerships, 3 launches, 4 contracts and steady work, 5 travel and change, 6 home, marriage and moving, 7 study and healing, 8 money and business, 9 endings). Everyone’s number for the day counts for half. Numerology has no hours.',
    th: 'บวกเลขวันที่กับวันเกิดของคุณเป็นเลขประจำวันของคุณ แล้วเทียบกับเรื่องที่จะทำ (1 เริ่มต้น 2 หุ้นส่วนและคู่ 3 เปิดตัว 4 สัญญาและงานที่ต้องสม่ำเสมอ 5 เดินทางและเปลี่ยนแปลง 6 บ้าน แต่งงาน และย้ายบ้าน 7 เรียนและรักษาตัว 8 เงินและธุรกิจ 9 ปิดเรื่องเก่า) เลขประจำวันของทุกคนนับครึ่งเดียว เลขศาสตร์ไม่แบ่งชั่วโมง',
  },
  terms: {
    en: 'Your Personal Day number against the purpose (1 starts, 2 partnerships, 3 launches, 4 contracts and steady work, 5 travel and change, 6 home, marriage and moving, 7 study and healing, 8 money and business, 9 endings), then the Universal Day, with your Personal Year and Month as background. Numerology has no hour of the day.',
    th: 'ดูเลขวันส่วนตัวของคุณเทียบกับเรื่องที่จะทำ (1 เริ่มต้น 2 หุ้นส่วนและคู่ 3 เปิดตัว 4 สัญญาและงานที่ต้องสม่ำเสมอ 5 เดินทางและเปลี่ยนแปลง 6 บ้าน แต่งงาน และย้ายบ้าน 7 เรียนและรักษาตัว 8 เงินและธุรกิจ 9 ปิดฉากเรื่องเก่า) แล้วดูเลขวันสากล โดยมีเลขปีและเลขเดือนส่วนตัวเป็นพื้นหลัง เลขศาสตร์ไม่แบ่งชั่วโมงของวัน',
  },
}

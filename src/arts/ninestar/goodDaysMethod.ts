// What Nine Star Ki weighs when it picks a day, for the Good days page (pages/gooddays/ArtMethods.tsx):
// everyday words first, then the art's own terms under "Details".
import type { GoodDaysMethod } from '../types.ts'

export const ninestarMethod: GoodDaysMethod = {
  plain: {
    en: 'The Japanese almanac: the six-day cycle of lucky and unlucky days printed on Japanese calendars, and its special lucky days and days to avoid. With your birth details it also checks how the day’s energy meets yours and which directions are lucky for you.',
    th: 'ใช้ปฏิทินญี่ปุ่น ดูรอบหกวันที่พิมพ์ไว้ในปฏิทินญี่ปุ่น วันดีพิเศษ และวันที่ควรเลี่ยง ถ้ามีข้อมูลวันเกิด จะดูว่าวันนั้นเข้ากับคุณไหม และทิศไหนดีกับคุณ',
  },
  terms: {
    en: 'The Japanese almanac: 六曜 (rokuyō; 大安 taian is best, 仏滅 butsumetsu is avoided, 友引 tomobiki suits weddings but never funerals), 天赦日 (heaven’s pardon), 一粒万倍日 (one grain, ten thousand fold), 不成就日 (days of no success), 三隣亡 (bad for building), 甲子の日 and 鬼宿日 (lucky days), the tiger and snake days, 犯土 and 土用 (no digging), the day officers (十二直) for building and moving, and the day’s Nine Star Ki against your main star and lucky directions.',
    th: 'ใช้ปฏิทินญี่ปุ่น: 六曜 (大安 ดีที่สุด 仏滅 ควรเลี่ยง 友引 เหมาะกับงานแต่งแต่ห้ามงานศพ) 天赦日 (วันที่ฟ้าอภัยโทษ) 一粒万倍日 (วันเมล็ดเดียวงอกหมื่นเท่า) 不成就日 (วันทำอะไรไม่สำเร็จ) 三隣亡 (ไม่ดีกับการก่อสร้าง) 甲子の日 และ 鬼宿日 (วันดี) วันเสือและวันงู 犯土 และ 土用 (ช่วงงดขุดดิน) เจ้าวันสิบสองตัว (十二直) สำหรับก่อสร้างและย้ายบ้าน และเก้าดาวประจำวันเทียบกับดาวหลักและทิศมงคลของคุณ',
  },
}

// What Bazi weighs when it picks a day, for the Good days page (pages/gooddays/ArtMethods.tsx):
// everyday words first, then the art's own terms under "Details".
import type { GoodDaysMethod } from '../types.ts'

export const baziMethod: GoodDaysMethod = {
  plain: {
    en: 'Looks each day up in the Chinese almanac: what it says the day is good and bad for, and whether the day and its hours are lucky. With your birth details it also checks whether the day suits you or clashes with you. Days that clash with you, or that the almanac rules out, are marked Needs care.',
    th: 'เปิดปฏิทินจีนดูทีละวัน ว่าวันนั้นเหมาะหรือไม่เหมาะกับอะไร และวันกับยามนั้นดีหรือไม่ ถ้ามีข้อมูลวันเกิด จะดูด้วยว่าวันนั้นเข้ากับคุณหรือขัดกับคุณ วันที่ขัดกับคุณหรือวันที่ปฏิทินห้ามไว้จะขึ้นว่าต้องระวัง',
  },
  terms: {
    en: 'Ranks each day by the Chinese almanac (suitable and unsuitable activities, Yellow and Black Path gods, the 12 Officers, the 28 Mansions) and, with a chart, by your useful elements and clashes with your own pillars. Days that clash your day branch, or that the almanac rules out, are marked Needs care.',
    th: 'จัดอันดับแต่ละวันตามปฏิทินจีน (สิ่งที่ควรทำและควรเลี่ยง เทพทางเหลืองและทางดำ เจ้าวันสิบสองตัว และดาวฤกษ์ 28 กลุ่ม) ถ้ามีดวง จะดูธาตุที่ให้คุณและการชงกับเสาในดวงของคุณด้วย วันที่ชงกิ่งวันของคุณ หรือวันที่ปฏิทินห้ามไว้ จะขึ้นว่าต้องระวัง',
  },
}

// What Bazi weighs when it picks a day, for the Good days page (pages/gooddays/ArtMethods.tsx):
// everyday words first, then the art's own terms under "Details".
import type { GoodDaysMethod } from '../types.ts'

export const baziMethod: GoodDaysMethod = {
  plain: {
    en: 'Looks each day up in the Chinese almanac: what it says the day is good and bad for, and whether the day and its hours are lucky. With your birth details it also checks whether the day suits you or clashes with you. Your birth year counts first: a day that clashes with your animal is never called good, and one of the strongest clashes is marked Needs care, like a day that clashes with your birth day or that the almanac rules out. For a wedding it also asks whether the day’s star is one for marrying.',
    th: 'เปิดปฏิทินจีนดูทีละวัน ว่าวันนั้นเหมาะหรือไม่เหมาะกับอะไร และวันกับยามนั้นดีหรือไม่ ถ้ามีข้อมูลวันเกิด จะดูด้วยว่าวันนั้นเข้ากับคุณหรือขัดกับคุณ ปีเกิดสำคัญที่สุด วันที่ขัดกับปีนักษัตรของคุณจะไม่ขึ้นว่าเป็นวันดี ส่วนวันที่ขัดแรง วันที่ขัดกับวันเกิด และวันที่ปฏิทินห้ามไว้จะขึ้นว่าต้องระวัง ถ้าเป็นงานแต่งจะดูด้วยว่าดาวประจำวันเหมาะกับงานแต่งไหม',
  },
  terms: {
    en: 'Ranks each day by the Chinese almanac (suitable and unsuitable activities, Yellow and Black Path gods, the 12 Officers, the 28 Mansions) and, with a chart, by your useful elements and clashes with your own pillars. A day that clashes your year branch is Mixed at most; one that clashes the whole year pillar (天剋地沖, 天比地沖) or your day branch, or that the almanac rules out, is marked Needs care. Weddings also go by the marriage line of the day’s mansion (玉匣記) and by 往亡 and 歸忌.',
    th: 'จัดอันดับแต่ละวันตามปฏิทินจีน (สิ่งที่ควรทำและควรเลี่ยง เทพทางเหลืองและทางดำ เจ้าวันสิบสองตัว และดาวฤกษ์ 28 กลุ่ม) ถ้ามีดวง จะดูธาตุที่ให้คุณและการชงกับเสาในดวงของคุณด้วย วันที่ชงกิ่งปีของคุณได้ไม่เกินวันกลางๆ วันที่ชงทั้งเสาปี (天剋地沖, 天比地沖) ชงกิ่งวันของคุณ หรือวันที่ปฏิทินห้ามไว้ จะขึ้นว่าต้องระวัง งานแต่งดูดาวฤกษ์ประจำวันตามตำรา 玉匣記 กับวัน 往亡 และ 歸忌 ด้วย',
  },
}

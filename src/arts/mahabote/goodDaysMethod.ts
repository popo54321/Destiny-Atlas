// What Mahabote's tradition weighs when it picks a day, for the Good days page (pages/gooddays/ArtMethods.tsx).
import type { GoodDaysMethod } from '../types.ts'

export const mahaboteMethod: GoodDaysMethod = {
  plain: {
    en: 'Burmese calendars mark some weekdays of each month as good for starting something and some as slow. The old lists name no purposes, so the app uses the same mark for every kind of start: that choice, and the points, are ours. Weddings also have good months. For anything that isn’t a start, such as a doctor’s visit, an exam or a funeral, the Burmese calendar gives no answer here.',
    th: 'ปฏิทินพม่ามีวันดีสำหรับเริ่มเรื่องใหม่กับวันที่ควรค่อยเป็นค่อยไป ดูจากวันในสัปดาห์ของแต่ละเดือน ตำราเก่าไม่ได้แยกว่าใช้กับเรื่องไหน แอปจึงใช้ผลเดียวกันกับทุกเรื่องที่เป็นการเริ่มต้น ตรงนี้กับคะแนนแอปกำหนดเอง งานแต่งมีเดือนดีด้วย ส่วนเรื่องที่ไม่ใช่การเริ่มต้น เช่น หาหมอ สอบ หรืองานศพ ปฏิทินพม่าไม่มีคำตอบ',
  },
  terms: {
    en: 'ရက်ရာဇာ (yatyaza, good weekdays) and ပြဿဒါး (pyathada, slow weekdays) of the Burmese lunar month, only where at least two of three sources agree (Yan Naing Aye, Shway Yoe, achawlaymyar.com). Wednesday is split at noon in Waso, Tazaungmon and Tabaung. The other kinds of day in Burmese calendars have one source each and are left out.',
    th: 'ရက်ရာဇာ (วันดี) และ ပြဿဒါး (วันที่ควรค่อยเป็นค่อยไป) ของแต่ละเดือนตามปฏิทินจันทรคติพม่า ใช้เฉพาะวันที่ตรงกันอย่างน้อยสองในสามแหล่ง (Yan Naing Aye, Shway Yoe และ achawlaymyar.com) เดือนวาโซ ดะซองโม่น และดะบ้อง แบ่งวันพุธตอนเที่ยง ส่วนวันแบบอื่นๆ ในปฏิทินพม่ามีแหล่งเดียว จึงไม่ได้ใช้',
  },
}

// The Thai words of the note for someone who gave only their birth date. The English is in dateOnlyWords.ts.
import type { DateOnlyWords } from './dateOnlyWords.types.ts'

export const TH: DateOnlyWords = {
  restsOn: (date) => `ดูจากวันเกิดอย่างเดียว (${date}) ยังไม่รู้เวลาเกิด ส่วนที่เกิดกับเพศ แอปใช้กรุงเทพฯ และเพศชายไปก่อน ถ้าใส่ให้ครบ บางเรื่องอาจเปลี่ยน`,
  short: (date) => `ดูจากวันเกิดอย่างเดียว: ${date}`,
  thaiDay: 'ตำราไทยเริ่มวันใหม่ตอน 06:00 น. ถ้าเกิดก่อนนั้น นับเป็นวันก่อนหน้า',
  thaiWednesday: 'ถ้าเกิดวันพุธหลัง 18:00 น. นับเป็นพุธกลางคืน สีมงคลจะเป็นอีกชุด',
  add: 'ใส่เวลา ที่เกิด และเพศ',
  uses: 'เวลาเกิดใช้หาลัคนา (ราศีที่ขึ้นตอนเกิด) และช่วงเวลาดีของคุณ ที่เกิดใช้ปรับเวลาให้ตรง ส่วนเพศใช้ในบางศาสตร์ เช่น ดวงจีนรอบ 10 ปี',
  right: 'กรุงเทพฯ และเพศชายถูกแล้ว แต่ไม่รู้เวลาเกิด',
}

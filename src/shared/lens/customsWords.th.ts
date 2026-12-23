// The Thai words of following a people's customs. The English is in customsWords.ts.
import type { CustomsWords } from './customsWords.types.ts'

export const TH: CustomsWords = {
  restOfWorld: (n) => `ดูความเชื่อจากที่อื่นในโลก (${n})`,
  always: (name) => `แสดงความเชื่อของ${name}เสมอ`,
  alwaysNote: 'หน้าต่างๆ จะมีเทศกาล เครื่องราง และลางบอกเหตุของชาตินี้เพิ่มเข้ามา ส่วนคำทำนายเหมือนเดิม',
  title: 'เฉพาะความเชื่อและเทศกาล',
  help: 'เลือกชาติที่อยากเห็นความเชื่อโดยไม่ต้องดูดวงแบบนั้น เทศกาลของชาตินั้นจะขึ้นในหน้าแรก หน้าวันนี้ และปฏิทินด้วย ถ้าอยากให้เตือน เปิดได้ที่หน้าแจ้งเตือน ส่วนคำทำนายเหมือนเดิม',
  sixNote: 'เทศกาล เครื่องราง และลางบอกเหตุ',
  ages: 'อายุสำคัญ',
  ticked: (n) => `เลือกไว้ ${n} ชาติ`,
  takeAllOff: 'เอาออกทั้งหมด',
  takenOff: (n) => `เอาออกแล้ว ${n} ชาติ`,
  bringBack: 'เอากลับมา',
  loading: 'กำลังโหลด…',
  failed: 'โหลดรายชื่อไม่ได้ ลองใหม่ตอนต่อเน็ต',
  moreTags: (n) => `+ อีก ${n}`,
}

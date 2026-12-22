import type { AskAiWords } from './words.types.ts'

const GENDER: Record<string, string> = { male: 'ชาย', female: 'หญิง' }

export const TH: AskAiWords = {
  button: 'ถาม AI',
  buttonWhole: { page: 'ถาม AI ทั้งหน้านี้', all: 'ถาม AI ทั้งหมดนี้' },
  about: (title) => `ถาม AI เรื่อง ${title}`,
  title: 'เอาส่วนนี้ไปถาม AI',
  close: 'ปิด',
  intro: (title) => `คัดลอกเฉพาะส่วน “${title}” แล้ววางในแอป AI ที่ใช้อยู่ เช่น Claude, ChatGPT หรือ Gemini กดส่งได้เลย`,
  addPeople: (many) => (many ? 'ใส่ชื่อและวันเกิดของทั้งสองคน' : 'ใส่ชื่อและวันเกิด'),
  addPeopleNote: 'ข้อมูลอยู่ในเครื่องนี้จนกว่าจะเอาไปวางหรือส่งต่อเอง ถ้าไม่ใส่ชื่อ ในคำทำนายก็อาจยังมีชื่ออยู่',
  question: 'อยากถามอะไร',
  usualQuestion: 'ช่วยอธิบายเรื่องนี้ด้วยคำง่ายๆ และบอกว่าควรทำอะไรบ้าง',
  copy: 'คัดลอก',
  copied: 'คัดลอกแล้ว เอาไปวางในแชต AI ได้เลย',
  copyFailed: 'คัดลอกไม่ได้ ลองเปิด “ดูข้อความที่จะคัดลอก” ข้างล่าง แล้วคัดลอกเอง',
  share: 'ส่งไปแอปอื่น',
  save: 'บันทึกเป็นไฟล์',
  see: 'ดูข้อความที่จะคัดลอก',
  from: 'ข้อความนี้มาจาก Holy Moo แอปดูดวงที่คำนวณผังดวง วัน และเวลาตามวิธีของแต่ละศาสตร์ ให้ใช้ตามนี้ได้เลย ไม่ต้องคำนวณใหม่',
  copiedOn: (day) => `คัดลอกเมื่อ ${day}`,
  within: (places) => `อยู่ในส่วน ${places}`,
  born: (name, date, time, place, gender) => `${name} เกิดวันที่ ${date} (ค.ศ.) ${time === 'ไม่รู้เวลาเกิด' ? time : `เวลา ${time}`}${place ? ` ที่ ${place}` : ''} เพศ${GENDER[gender] ?? gender}`,
  bornDateOnly: (name, date) => `${name} เกิดวันที่ ${date} (ค.ศ.) ไม่ได้บอกเวลาเกิด ที่เกิด และเพศ แอปใช้กรุงเทพฯ และเพศชายไปก่อน`,
  timeUnknown: 'ไม่รู้เวลาเกิด',
  yearsNote: 'ปีที่ขึ้นต้นด้วย 24 หรือ 25 หรือมี พ.ศ. กำกับ เป็นปี พ.ศ. ให้ลบ 543 จะได้ ค.ศ.',
}

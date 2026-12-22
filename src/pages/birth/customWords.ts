// The words around other peoples' birthdays and ages (Customs.tsx, ROADMAP J105), in both languages. What
// each custom says is in src/sections/birth/customs.ts and src/sections/birth/world/.
export interface CustomWords {
  birthdayTitle: string
  birthdayIntro: string
  /** At the top, for somebody who didn't choose Thailand. */
  thaiPart: string
  /** Two answers, because the birth time isn't known. */
  either: string
  more: string
  toCareful: string
  agesRest: string
  cantWait: string
  saturn: string
  toYear: string
  happyTitle: string
  happyNote: string
  happyIntro: string
  turns: (age: number, on: string) => string
  isNow: (age: number) => string
  rankTitle: string
  rank: string
  rankOwn: string
}

const EN: CustomWords = {
  birthdayTitle: 'Your birthday in other traditions',
  birthdayIntro: 'These go with the day or the month and say nothing about your character.',
  thaiPart: 'The Buddha image, the prayer and the chedi are the Thai way. What other peoples keep on your birthday has a card of its own.',
  either: 'It depends on the hour you were born:',
  more: 'More about this',
  toCareful: 'See your three careful years in Korea',
  agesRest: 'Ages to take care in other countries',
  cantWait: 'If something can’t wait, such as a doctor’s visit, don’t wait.',
  saturn: 'Indian astrology goes by Saturn and not by age: seven and a half slower years while it passes your birth Moon. Year ahead has yours.',
  toYear: 'Open Year ahead',
  happyTitle: 'Ages to celebrate',
  happyNote: '60, 77 and more',
  happyIntro: 'The year after your 60th birthday is one to take care in Thailand and a party in Japan, Korea and India. It is the same year, so you can do both.',
  turns: (age, on) => `Your next one in Japan’s list: you turn ${age} on ${on}.`,
  isNow: (age) => `You are ${age} now, an age they celebrate in Japan.`,
  rankTitle: 'The Japanese birthday ranking',
  rank: 'Every year a list goes round that puts all 366 birthdays in order of luck. A Japanese fortune website makes it with its own mix of numerology and the birth month. It is no official calendar, so we don’t repeat it and nobody here comes last.',
  rankOwn: 'Nine Star Ki, the Japanese astrology in this app, goes by your birth year instead:',
}

const TH: CustomWords = {
  birthdayTitle: 'วันเกิดของคุณ ที่อื่นเชื่อว่าอย่างไร',
  birthdayIntro: 'ดูตามวันหรือเดือนที่เกิด ไม่ได้ทำนายนิสัย',
  thaiPart: 'พระประจำวันเกิด บทสวด และพระธาตุเป็นแบบไทย ส่วนความเชื่อของที่อื่นแยกไว้อีกการ์ดหนึ่ง',
  either: 'ขึ้นอยู่กับเวลาที่เกิด',
  more: 'อ่านเพิ่ม',
  toCareful: 'ดูสามปีที่ต้องระวังของคุณแบบเกาหลี',
  agesRest: 'อายุที่ควรดูแลตัวเองของประเทศอื่น',
  cantWait: 'เรื่องที่รอไม่ได้ เช่น ไปหาหมอ ก็ไม่ต้องรอ',
  saturn: 'ดวงอินเดียไม่ได้ดูตามอายุ แต่ดูช่วงที่ดาวเสาร์ผ่านดวงจันทร์ตอนเกิด ยาวเจ็ดปีครึ่ง ให้ค่อยๆ ไป ดูช่วงของคุณได้ในดวง 12 เดือน',
  toYear: 'ดูดวง 12 เดือน',
  happyTitle: 'อายุที่ฉลองกันทั่วโลก',
  happyNote: '60 77 และอีกหลายอายุ',
  happyIntro: 'ปีหลังวันเกิดครบ 60 ไทยถือว่าควรดูแลตัวเอง ส่วนญี่ปุ่น เกาหลี และอินเดียจัดงานฉลอง เป็นปีเดียวกัน จะทำทั้งสองอย่างก็ได้',
  turns: (age, on) => `อายุต่อไปที่ญี่ปุ่นฉลองกันคือ ${age} คุณจะครบวันที่ ${on}`,
  isNow: (age) => `ตอนนี้คุณอายุ ${age} พอดี เป็นอายุที่ญี่ปุ่นฉลองกัน`,
  rankTitle: 'อันดับวันเกิดดวงดีของญี่ปุ่น',
  rank: 'ทุกปีจะมีคนแชร์รายชื่อที่จัดอันดับดวงวันเกิดทั้ง 366 วัน คนทำคือเว็บดูดวงเว็บหนึ่งในญี่ปุ่น ใช้เลขศาสตร์ผสมกับเดือนเกิดตามวิธีของเขาเอง ไม่ใช่ปฏิทินทางการของญี่ปุ่น หน้านี้จึงไม่เอาอันดับมาลง และไม่มีใครได้ที่สุดท้าย',
  rankOwn: 'ส่วนเก้าดาว ดวงญี่ปุ่นที่อยู่ในแอปนี้ ดูจากปีเกิดของคุณ',
}

export const CUSTOM_WORDS = { en: EN, th: TH }

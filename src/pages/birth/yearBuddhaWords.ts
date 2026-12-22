// The words around the Japanese Buddha of the birth year (YearBuddha.tsx), in both languages. What
// each figure stands for is in src/sections/birth/yearBuddha.ts.
export interface YearBuddhaWords {
  title: string
  yours: (animalYear: string, name: string) => string
  boar: string
  visit: string
  early: (animal: string, name: string | null) => string
  about: string
  term: string
}

const EN: YearBuddhaWords = {
  title: 'Your Buddha in Japan',
  yours: (y, name) => `${y}: ${name}`,
  boar: 'In Japan this is the year of the Wild Boar.',
  visit: 'If you visit a temple in Japan, look for this image and say hello. In Shuri, Okinawa, people walk round four temples that between them look after all twelve animals.',
  early: (a, name) => `You were born in January or early February. Japan counts the animal from 1 January, but some people count you with the year before: the ${a}${name ? `, whose Buddha is ${name}` : ', with the same Buddha'}.`,
  about: 'Many Buddhists in Japan and Chinese Buddhists keep this custom. The eight figures are drawn together in an Edo-period picture book of Buddhist images, and no Buddhist scripture gives the list. It goes by the year, so it can sit beside the Thai Buddha image of your weekday.',
  term: '守り本尊 (mamori honzon), “the honoured one who guards you”',
}

const TH: YearBuddhaWords = {
  title: 'พระประจำปีเกิดแบบญี่ปุ่น',
  yours: (y, name) => `${y} คือ${name}`,
  boar: 'ที่ญี่ปุ่นเรียกปีนี้ว่าปีหมูป่า',
  visit: 'ไปวัดที่ญี่ปุ่นครั้งหน้า ลองมองหาท่านแล้วไหว้สักครั้ง ที่ย่านชูริ จังหวัดโอกินาวะ คนเดินไหว้วัด 4 แห่งจนครบทั้ง 12 ปีเกิด',
  early: (a, name) => `คนที่เกิดเดือนมกราคมถึงต้นกุมภาพันธ์ ญี่ปุ่นเปลี่ยนปีเกิดวันที่ 1 มกราคม แต่บางคนนับเป็น${a} ซึ่งเป็นปีก่อนหน้า ${name ? `พระประจำปีนั้นคือ${name}` : 'และเป็นพระองค์เดียวกัน'}`,
  about: 'เป็นธรรมเนียมของชาวพุทธญี่ปุ่นและชาวพุทธเชื้อสายจีน ทั้ง 8 องค์อยู่รวมกันในหนังสือภาพพระสมัยเอโดะ แต่ไม่มีคัมภีร์เล่มไหนบอกไว้ว่าปีไหนคู่กับองค์ไหน แบบนี้ดูจากปีเกิด จึงไหว้คู่กับพระประจำวันเกิดได้',
  term: '守り本尊 (มาโมริฮนซน) แปลว่าพระผู้คุ้มครอง',
}

export const YEAR_BUDDHA_WORDS = { en: EN, th: TH }

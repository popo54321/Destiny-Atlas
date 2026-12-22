// The words of the card that offers a new art (NewArtCard.tsx), in English and Thai.
export interface NewArtWords {
  title: (name: string) => string
  /** The art is off until the person adds it. */
  off: (culture: string) => string
  /** The person chose every art, later ones too, so it is on already. */
  included: (culture: string) => string
  tells: string
  /** With "Combine the arts" on: adding it moves some combined answers. */
  combined: string
  combinedNow: string
  add: string
  notNow: string
  keep: string
  leaveOut: string
  anyTime: string
}

const EN: NewArtWords = {
  title: (name) => `New: ${name}`,
  off: (culture) => `A ${culture} way of reading luck. It’s switched off until you add it, so nothing you see has changed.`,
  included: (culture) => `A ${culture} way of reading luck. You chose Everything, with new arts when they come, so it’s on already.`,
  tells: 'What it tells you',
  combined: 'If you add it, your combined answers will change on some days.',
  combinedNow: 'Your combined answers have changed on some days.',
  add: 'Add it',
  notNow: 'Not now',
  keep: 'Keep it',
  leaveOut: 'Leave it out',
  anyTime: 'You can change this any time under “What to see”, the 👁️ button at the top.',
}

const TH: NewArtWords = {
  title: (name) => `มีศาสตร์ใหม่: ${name}`,
  off: (culture) => `เป็นการดูดวงตามตำรา${culture} ตอนนี้ยังปิดอยู่ ทุกอย่างที่เห็นเลยเหมือนเดิมจนกว่าจะกดเพิ่ม`,
  included: (culture) => `เป็นการดูดวงตามตำรา${culture} เปิดให้แล้ว เพราะเลือกดูทั้งหมดรวมถึงศาสตร์ใหม่ไว้`,
  tells: 'ดูเรื่องอะไรได้บ้าง',
  combined: 'ถ้าเพิ่ม คำตอบรวมของบางวันจะเปลี่ยน',
  combinedNow: 'คำตอบรวมของบางวันเปลี่ยนไปแล้ว',
  add: 'เพิ่มศาสตร์นี้',
  notNow: 'ยังไม่เพิ่ม',
  keep: 'ใช้ต่อ',
  leaveOut: 'เอาออก',
  anyTime: 'เปลี่ยนได้ตลอดที่ “ดูดวงแบบไหน” (ปุ่ม 👁️ ด้านบน)',
}

export const NEW_ART_WORDS = { en: EN, th: TH }

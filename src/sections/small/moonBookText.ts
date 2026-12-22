// What the medieval moon books say about each of the 30 days (ROADMAP J62). From docs/world-2026/arts/
// moonbook/: rules.md for the choice between the books, culture.md for the wording, and sources.md where
// it corrects them (days 15 and 25).
//
// Left out on every day: death, long or short life, illness, crime, poverty, bodies, and every "don't
// marry". Day 5 has nothing kind in any book, so its line tells what the day is for. Never say so on
// the page, never print the 30 lines together, and never show `kind` on a birth card.
import type { Both, Source } from '../content.types.ts'

/** What the books make of starting something on the day. "Quiet" is the app's own word. */
export type DayKind = 'good' | 'quiet' | 'mixed'
export type DreamKind = 'joy' | 'nothing' | 'keep' | 'slow' | 'private' | 'split'
/** The books: O and S Latin, T shorter Latin, F French, W and G English, B short lists. */
export type Book = 'O' | 'S' | 'T' | 'F' | 'W' | 'G' | 'B'

export interface MoonBookDay {
  kind: DayKind
  /** Someone born on it. */
  born: Both
  /** What the day suits. */
  suits: Both
  dream: DreamKind
  /** The books with the birth line. */
  found: readonly Book[]
}

const day = (kind: DayKind, en: string, th: string, suitsEn: string, suitsTh: string, dream: DreamKind, found: string): MoonBookDay => ({ kind, born: { en, th }, suits: { en: suitsEn, th: suitsTh }, dream, found: [...found] as Book[] })

/** Day 1 first. */
export const MOON_BOOK: readonly MoonBookDay[] = [
  day('good', 'Wise and quick, and learns well', 'ฉลาด หัวไว และเรียนรู้ได้ดี', 'Starting anything new, asking a favour', 'เริ่มสิ่งใหม่ และขอความช่วยเหลือ', 'joy', 'OSFWG'),
  day('good', 'Kind, clever and lucky', 'ใจดี ฉลาด และมีโชค', 'Buying and selling, a journey, a wedding', 'ซื้อขาย เดินทาง และแต่งงาน', 'nothing', 'OSW'),
  day('quiet', 'Full of spirit, and hard-working', 'กระตือรือร้นและขยัน', 'Visiting friends, weeding the garden', 'ไปหาเพื่อน และถอนหญ้าในสวน', 'nothing', 'OS'),
  day('good', 'Hard-working, and gets there in the end', 'ขยัน และไปถึงเป้าหมายได้ในที่สุด', 'Starting work, school, making peace between people', 'เริ่มงาน เริ่มเรียน และช่วยให้คนคืนดีกัน', 'split', 'SFWG'),
  day('quiet', 'A day for good advice and good friends', 'วันของคำแนะนำดีๆ และเพื่อนดีๆ', 'Asking someone you trust for advice, seeing friends', 'ขอคำแนะนำจากคนที่ไว้ใจ และเจอเพื่อน', 'private', 'B'),
  day('good', 'Bold, capable and lucky', 'กล้า เก่ง และมีโชค', 'Starting something new, building', 'เริ่มสิ่งใหม่ และก่อสร้าง', 'private', 'OSFWG'),
  day('good', 'Wise and honest, with a good memory', 'ฉลาด ซื่อตรง และความจำดี', 'Asking a favour, getting to know someone you like', 'ขอความช่วยเหลือ และทำความรู้จักคนที่ชอบ', 'slow', 'OSFW'),
  day('good', 'Strong, helpful and attentive to friends', 'เข้มแข็ง ช่วยเหลือคนอื่น และใส่ใจเพื่อน', 'Sowing, travel, a wedding', 'เพาะปลูก เดินทาง และแต่งงาน', 'keep', 'OSF'),
  day('good', 'Well liked, with a clear head', 'เป็นที่รักของคนรอบข้าง และคิดอะไรชัดเจน', 'Starting anything new, making a garden', 'เริ่มสิ่งใหม่ และทำสวน', 'keep', 'OSFWG'),
  day('good', 'Friendly, and likely to see many places', 'เป็นมิตร และน่าจะได้เดินทางไปหลายที่', 'Moving into a new home, school, a wedding', 'ขึ้นบ้านใหม่ เริ่มเรียน และแต่งงาน', 'nothing', 'OSFWGTB'),
  day('good', 'Clever and lively, and does better with the years', 'ฉลาด มีชีวิตชีวา และชีวิตดีขึ้นตามวัย', 'Asking a favour, school, buying and selling', 'ขอความช่วยเหลือ เริ่มเรียน และซื้อขาย', 'keep', 'OSW'),
  day('good', 'Good, wise and easy to love', 'เป็นคนดี ฉลาด และใครอยู่ใกล้ก็รัก', 'A wedding, a journey, sowing', 'แต่งงาน เดินทาง และเพาะปลูก', 'keep', 'OSFW'),
  day('mixed', 'Bold and full of life', 'กล้าและมีชีวิตชีวา', 'Moving into a new home, buying and selling, travel', 'ขึ้นบ้านใหม่ ซื้อขาย และเดินทาง', 'keep', 'OSW'),
  day('good', 'A natural trader, bold and always busy', 'ค้าขายเก่ง กล้า และขยันทำงาน', 'A wedding, school', 'แต่งงาน และเริ่มเรียน', 'joy', 'OFW'),
  day('quiet', 'Kind, welcoming and brave', 'ใจดี ต้อนรับคนอย่างอบอุ่น และกล้าหาญ', 'Giving up a bad habit', 'เลิกนิสัยที่ไม่ดี', 'nothing', 'OSFWG'),
  day('mixed', 'Welcoming and steady, and better with age', 'มีน้ำใจ หนักแน่น และยิ่งอายุมากขึ้นยิ่งดี', 'Buying and selling, a wedding, a sea trip', 'ซื้อขาย แต่งงาน และเดินทางทางเรือ', 'slow', 'OS'),
  day('good', 'Wise, friendly and well spoken', 'ฉลาด เป็นมิตร และพูดจาดี', 'School, sowing, a wedding, travel', 'เริ่มเรียน เพาะปลูก แต่งงาน และเดินทาง', 'keep', 'OSF'),
  day('good', 'Doesn’t give up, and does better later in life', 'ไม่ยอมแพ้ง่ายๆ และชีวิตดีขึ้นเมื่ออายุมากขึ้น', 'A wedding, school', 'แต่งงาน และเริ่มเรียน', 'keep', 'OS'),
  day('good', 'Kind and wise, and keeps getting better', 'ใจดี ฉลาด และดีขึ้นเรื่อยๆ', 'Buying and selling, learning a trade, a sea trip', 'ซื้อขาย ฝึกอาชีพ และเดินทางทางเรือ', 'keep', 'OSFW'),
  day('mixed', 'Clever, and good with the land', 'ฉลาดและเพาะปลูกเก่ง', 'School, wearing new clothes, keeping a promise', 'เริ่มเรียน ใส่เสื้อผ้าใหม่ และทำตามสัญญา', 'nothing', 'OSFW'),
  day('quiet', 'Well read, kind-hearted and hard-working', 'มีความรู้ ใจดี และขยัน', 'Taking it easy, and keeping new plans for another day', 'พักสบายๆ แล้วค่อยเริ่มเรื่องใหม่วันอื่น', 'split', 'OSFW'),
  day('mixed', 'Hard-working, with strong faith', 'ขยันและมีศรัทธา', 'Buying and selling, small jobs, agreements', 'ซื้อขาย ทำงานเล็กๆ และทำข้อตกลง', 'keep', 'TWB'),
  day('good', 'At home with ordinary people, and full of spirit', 'เข้ากับคนทั่วไปได้ดี และกระตือรือร้น', 'Starting anything new, buying and selling, a wedding', 'เริ่มสิ่งใหม่ ซื้อขาย และแต่งงาน', 'split', 'OS'),
  day('good', 'Strong and brave', 'เข้มแข็งและกล้าหาญ', 'Buying and selling, a journey, agreements', 'ซื้อขาย เดินทาง และทำข้อตกลง', 'split', 'OSFWG'),
  day('good', 'Careful in how they live', 'ใช้ชีวิตอย่างรอบคอบ', 'Sowing, buying and selling', 'เพาะปลูก และซื้อขาย', 'keep', 'B'),
  day('quiet', 'Bold and hard-working, with a good mind', 'กล้า ขยัน และหัวดี', 'Taking it easy, and keeping new plans for another day', 'พักสบายๆ แล้วค่อยเริ่มเรื่องใหม่วันอื่น', 'joy', 'OWG'),
  day('good', 'Sensible and honourable, with many friends', 'มีเหตุผล ซื่อตรง และมีเพื่อนมาก', 'Starting anything new, a sea trip, a wedding', 'เริ่มสิ่งใหม่ เดินทางทางเรือ และแต่งงาน', 'joy', 'OSFWGB'),
  day('good', 'Hard-working and loyal', 'ขยันและซื่อสัตย์', 'Starting anything new', 'เริ่มสิ่งใหม่', 'joy', 'OSWG'),
  day('quiet', 'Learned and good, and well thought of', 'มีความรู้ เป็นคนดี และมีคนนับถือ', 'Taking it easy, and keeping new plans for another day', 'พักสบายๆ แล้วค่อยเริ่มเรื่องใหม่วันอื่น', 'joy', 'OSFWG'),
  day('good', 'Gentle, wise and happy', 'อ่อนโยน ฉลาด และมีความสุข', 'School, building, buying and selling', 'เริ่มเรียน ก่อสร้าง และซื้อขาย', 'keep', 'OSFWG'),
]

export const BOOKS: Record<Book, Both> = {
  O: { en: 'a book in Latin and Old English, 11th century', th: 'ตำราภาษาละตินและอังกฤษเก่า ราว 1,000 ปีก่อน' },
  S: { en: 'a book in Latin, about 1100', th: 'ตำราภาษาละติน ราว 900 ปีก่อน' },
  T: { en: 'a shorter book in Latin, 11th century', th: 'ตำราภาษาละตินฉบับสั้น ราว 1,000 ปีก่อน' },
  F: { en: 'a French poem, 14th or 15th century', th: 'บทกลอนภาษาฝรั่งเศส ราว 600 ปีก่อน' },
  W: { en: 'a book in English, 15th century', th: 'ตำราภาษาอังกฤษ ราว 600 ปีก่อน' },
  G: { en: 'John Metham’s book in English, about 1449', th: 'ตำราภาษาอังกฤษของจอห์น เมแทม ราว ค.ศ. 1449' },
  B: { en: 'short lists in Old English or Latin, 11th and 12th centuries', th: 'รายการสั้นๆ ภาษาอังกฤษเก่าหรือละติน ราว 900 ถึง 1,000 ปีก่อน' },
}

export const DREAMS: Record<DreamKind, Both> = {
  joy: { en: 'The old books say it turns to joy.', th: 'ตำราเก่าว่าจะกลายเป็นเรื่องน่ายินดี' },
  nothing: { en: 'The old books say not to read anything into it.', th: 'ตำราเก่าว่าไม่ต้องคิดมาก' },
  keep: { en: 'The old books say it is worth remembering.', th: 'ตำราเก่าว่าฝันนี้น่าจดจำไว้' },
  slow: { en: 'The old books say its meaning takes time to show.', th: 'ตำราเก่าว่าต้องรอสักพักถึงจะรู้ความหมาย' },
  private: { en: 'The old books say to keep it to yourself for now.', th: 'ตำราเก่าว่าให้เก็บไว้กับตัวก่อน' },
  split: { en: 'The old books disagree about dreams on this night.', th: 'ตำราเก่าพูดถึงฝันของคืนนี้ไม่ตรงกัน' },
}

export const PROGNOSTICS: Source = { title: 'Anglo-Saxon Prognostics: a study and edition', by: 'L. S. Chardonnens, Leiden University', url: 'https://scholarlypublications.universiteitleiden.nl/handle/1887/4439' }
export const MOON_BOOK_SOURCES: readonly Source[] = [
  PROGNOSTICS,
  { title: 'On Lucky and Unlucky Days: a parallel edition of MS Garrett 141 and MS Wellcome 411', by: 'J. Romero Barranco, SELIM 22', year: 2017, url: 'https://reunido.uniovi.es/index.php/SELIM/article/view/13304' },
  { title: 'Medieval French lunar almanacs: Trinity College MS O.5.32', by: 'Egan, translation and notes', url: 'https://lunarybooks.omeka.net/items/show/29' },
]
/** The table behind the day of the moon. */
export const MOON_TABLE_SOURCE: Source = { title: 'arXiv 2601.00474, on the sums behind the moon table', by: 'H. Fukś', year: 2026, url: 'https://arxiv.org/abs/2601.00474' }

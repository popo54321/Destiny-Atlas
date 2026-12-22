// The words around a couple's two birth years (BirthYears.tsx), in both languages. The 21 lines
// themselves are in src/arts/thai/birthYears.ts.
export interface BirthYearsWords {
  title: string
  old: string
  details: string
  groups: string
  chinese: { clash: string; harmony: string }
  onlyYears: string
  pick: string
  first: string
  second: string
}

const EN: BirthYearsWords = {
  title: 'Your birth years',
  old: 'This is an old belief. Nobody should put off or call off a wedding over it.',
  details: 'About this',
  groups:
    'Old Thai books sort the birth years into three groups: devas, humans and giants (yaksha). These are names for the years and say nothing about anyone’s character. The practice is called สมพงศ์ปีเกิด. It has no part in the score.',
  chinese: {
    clash: 'Thai and Chinese books read birth years in different ways. A pair that clashes in one may get on well in the other. Neither is a reason to worry.',
    harmony: 'Chinese and Thai books read birth years in different ways. Enjoy both as something to talk about.',
  },
  onlyYears: 'Only know the birth years?',
  pick: 'Pick the animal of each person’s birth year to see what the old Thai books say about the pair. Nothing is saved.',
  first: 'One of you',
  second: 'The other',
}

const TH: BirthYearsWords = {
  title: 'ปีเกิดของทั้งคู่',
  old: 'เป็นความเชื่อเก่า ไม่ต้องเลื่อนหรือยกเลิกงานแต่งเพราะเรื่องนี้',
  details: 'ที่มา',
  groups:
    'ตำราไทยเก่าแบ่งปีเกิดเป็น 3 กลุ่ม คือ เทวดา มนุษย์ และยักษ์ เป็นชื่อกลุ่มปี ไม่ได้บอกว่าใครนิสัยแบบไหน เรียกว่าสมพงศ์ปีเกิด เรื่องนี้ไม่คิดเป็นคะแนน',
  chinese: {
    clash: 'ตำราไทยกับตำราจีนดูปีเกิดคนละแบบ คู่ที่จีนว่าชง ตำราไทยอาจว่าเข้ากันดี ไม่ต้องกังวลทั้งสองแบบ',
    harmony: 'ตำราจีนกับตำราไทยดูปีเกิดคนละแบบ อ่านไว้เป็นเรื่องคุยกันสนุกๆ ได้ทั้งคู่',
  },
  onlyYears: 'รู้แค่ปีเกิดก็ดูได้',
  pick: 'เลือกปีนักษัตรของทั้งสองคน แล้วดูว่าตำราไทยเก่าพูดถึงคู่นี้ว่ายังไง แอปไม่เก็บข้อมูลนี้ไว้',
  first: 'คนแรก',
  second: 'อีกคน',
}

export const BIRTH_YEARS_WORDS: { en: BirthYearsWords; th: BirthYearsWords } = { en: EN, th: TH }

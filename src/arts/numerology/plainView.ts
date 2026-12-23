// Plain words for the numerology cards on the Readings page: what each number
// is about, what the grid and the tables show, so the cards make sense without
// knowing numerology. The numerologists' own names (Life Path, Soul Urge,
// Pinnacle and the rest) stay as small grey notes.
import type { Lang } from '../../i18n/lang.ts'

export type TileKey = 'lifePath' | 'expression' | 'soul' | 'personality' | 'maturity' | 'birthday' | 'attitude' | 'balance'

export interface PlainNumerologyView {
  yLabel: string
  coreTitle: string
  /** [plain title, the numerologists' name] for each tile. */
  tile: Record<TileKey, [string, string]>
  /** Where the number comes from, for the small grey line. */
  from: { date: string; letters: string; vowels: string; consonants: string; maturity: string; day: (d: number) => string; attitude: string; initials: string }
  master: string
  karmic: (n: number) => string
  coreNote: string
  allLetters: string
  gridTitle: [string, string]
  gridNote: string
  lessons: [string, string]
  passion: [string, string]
  subconscious: [string, string]
  subconsciousValue: (n: number) => string
  start: [string, string]
  finish: [string, string]
  instinct: [string, string]
  nameNow: string
  chaptersTitle: [string, string]
  ages: string
  brings: [string, string]
  workOn: [string, string]
  yearsTitle: [string, string]
  yearsNote: (year: string, month: string) => string
  essenceTitle: [string, string]
  essenceNote: string
  body: string
  mind: string
  spirit: string
  yearTheme: [string, string]
  chaldeanTitle: [string, string]
  fromDay: string
  fromDate: string
  fromName: string
  chaldeanNote: string
  numerology: string
  numerologyNeedsTheFull: string
  fullNameAtBirth: string
  nameExample: string
  nameYouUseNow: string
  optional: string
  nicknameOrMarriedName: string
  thaiName: string
  byTheUsualRule: string
  alwaysAVowel: string
  alwaysAConsonant: string
  thisIsTheName: string
  theNameNumbersNeed: string
  thePythagoreanNumbersNeed: string
  thaiNameNumbers: string
  thaiPopularPracticeSeparate: string
  wholeName: string
  lettersAChildShould: (x: string | number) => string
  foundInTheName: string
  noneInTheName: string
  enterAThaiName: string
  theLetterTable: string
  fromSinsaeComS: string
  checkANumber: string
  thisIsThaiPopular: string
  moreOnNamesPage: string
  yourNameInNumbers: string
  vowels: string
  consonants: string
  shadedLettersAreCounted: string
  noLessons: string
  totalLower: string
  chaldeanValues: string
  profileReading: string
  age: string
}

const EN: PlainNumerologyView = {
  yLabel: 'Count the letter Y as',
  coreTitle: 'Your main numbers',
  tile: {
    lifePath: ['Your life’s main road', 'Life Path'],
    expression: ['Your natural talents', 'Expression'],
    soul: ['What your heart wants', 'Soul Urge'],
    personality: ['How others first see you', 'Personality'],
    maturity: ['Who you grow into', 'Maturity'],
    birthday: ['A gift you were born with', 'Birthday'],
    attitude: ['Your first reaction', 'Attitude'],
    balance: ['How you handle stress', 'Balance'],
  },
  from: {
    date: 'from your birth date',
    letters: 'from all the letters',
    vowels: 'from the vowels',
    consonants: 'from the consonants',
    maturity: 'Life Path plus Expression',
    day: (d) => `from the day, ${d}`,
    attitude: 'from the month and day',
    initials: 'from your initials',
  },
  master: 'rare double number',
  karmic: (n) => `a lesson to learn (${n})`,
  coreNote:
    'Each number is worked out by adding digits until one is left, as Hans Decoz teaches. 15/6 means the digits came to 15, and 1 + 5 makes 6: read it as a 6. Gold tiles hold a rare double number (11, 22 or 33, called a master number), kept whole because it asks more of you. A red tag marks a habit to correct, found on the way to the number (13, 14, 16 or 19, called a karmic debt).',
  allLetters: 'all letters',
  gridTitle: ['How often each number turns up in your name', 'inclusion grid'],
  gridNote: 'Each square counts the letters of one number in your name. Red squares are numbers your name lacks: things life asks you to learn. The outlined square is the number your name holds most: your strongest drive.',
  lessons: ['Things to learn', 'Karmic Lessons'],
  passion: ['Your strongest drive', 'Hidden Passion'],
  subconscious: ['How calm you stay in a crisis', 'Subconscious Self'],
  subconsciousValue: (n) => `${n} out of 9 (higher is calmer)`,
  start: ['How you start things', 'Cornerstone, the first letter'],
  finish: ['How you finish things', 'Capstone, the last letter of your first name'],
  instinct: ['Your first instinct', 'first vowel'],
  nameNow: 'The name you use now',
  chaptersTitle: ['Your life in four chapters', 'Pinnacles and Challenges'],
  ages: 'Ages',
  brings: ['What the chapter brings', 'Pinnacle'],
  workOn: ['What to work on', 'Challenge'],
  yearsTitle: ['Your years, one by one', 'Personal Years'],
  yearsNote: (y, m) => `Life runs in nine-year rounds, and each year has its own number and theme. A year starts on 1 January (the most common method). This year is a ${y} year and this month a ${m} month.`,
  essenceTitle: ['What colours each year of your life', 'letter transits and Essence'],
  essenceNote: 'Each letter of your name takes a turn as the theme of some years. Your first name speaks for your body, your middle names for your mind and your family name for your spirit; together they give each year its theme.',
  body: 'Body',
  mind: 'Mind',
  spirit: 'Spirit',
  yearTheme: ['Theme of those years', 'Essence'],
  chaldeanTitle: ['An older way of counting', 'Chaldean, as Cheiro taught it'],
  fromDay: 'From your birth day',
  fromDate: 'from your full birth date',
  fromName: 'from your name',
  chaldeanNote: 'It reads the name you use now. Totals over 52 are reduced by adding their digits.',
  numerology: 'Numerology',
  numerologyNeedsTheFull: 'Numerology needs the full name on your birth certificate: every given name and the family name, spelled as it was then. Names are kept in this browser for each person.',
  fullNameAtBirth: 'Full name at birth',
  nameExample: 'e.g. Somchai David Jaidee',
  nameYouUseNow: 'Name you use now',
  optional: '(optional)',
  nicknameOrMarriedName: 'nickname or married name',
  thaiName: 'Thai name ชื่อภาษาไทย',
  byTheUsualRule: 'by the usual rule',
  alwaysAVowel: 'always a vowel',
  alwaysAConsonant: 'always a consonant',
  thisIsTheName: 'This is the name saved for this person. If it is a nickname, replace it with the full name at birth.',
  theNameNumbersNeed: 'The name numbers need at least one vowel and one consonant. Keep typing the full name at birth.',
  thePythagoreanNumbersNeed: 'The Pythagorean numbers need Latin letters. Enter the romanised spelling here and the Thai script in the Thai name box.',
  thaiNameNumbers: 'Thai name numbers',
  thaiPopularPracticeSeparate: 'Thai popular practice, separate from Western numerology: every Thai letter, vowel and tone mark has a value from 1 to 9.',
  wholeName: 'Whole name',
  lettersAChildShould: (x) => `Letters a ${x} child should not have in their name (กาลกิณี)`,
  foundInTheName: 'Found in the name',
  noneInTheName: 'None in the name.',
  enterAThaiName: 'Enter a Thai name above to see what its letters add up to.',
  theLetterTable: 'The letter table',
  fromSinsaeComS: 'From sinsae.com, s-momclub.com and programcalculator.com, which agree on every sign they list. ไม้ตรี is missing from some tables; 7 is the value common tables give it.',
  checkANumber: 'Check a number',
  thisIsThaiPopular: 'This is Thai popular practice, for fun and reflection.',
  moreOnNamesPage: 'Compare several numbers on the Lucky numbers page.',
  yourNameInNumbers: 'Your name in numbers',
  vowels: 'vowels',
  consonants: 'consonants',
  shadedLettersAreCounted: 'Shaded letters are counted as vowels. Y follows the usual rule: a vowel when it carries the vowel sound (Lynn, Mary), a consonant after a vowel (Murray) or before one at the start (Yolanda).',
  noLessons: 'none',
  totalLower: 'total',
  chaldeanValues: 'Chaldean values',
  profileReading: 'Profile reading',
  age: 'Age',
}

const TH: PlainNumerologyView = {
  yLabel: 'นับตัว Y เป็น',
  coreTitle: 'เลขหลักของคุณ',
  tile: {
    lifePath: ['เส้นทางหลักของชีวิต', 'เลขเส้นทางชีวิต'],
    expression: ['พรสวรรค์ติดตัว', 'เลขแสดงออก'],
    soul: ['สิ่งที่ใจอยากได้', 'เลขหัวใจ'],
    personality: ['คนอื่นเห็นคุณแบบไหนตอนแรก', 'เลขบุคลิกภาพ'],
    maturity: ['โตขึ้นแล้วจะเป็นคนแบบไหน', 'เลขวุฒิภาวะ'],
    birthday: ['ความสามารถที่ติดตัวมาแต่เกิด', 'เลขวันเกิด'],
    attitude: ['ท่าทีแรกเวลาเจอเรื่องต่างๆ', 'เลขทัศนคติ'],
    balance: ['รับมือความเครียดแบบไหน', 'เลขสมดุล'],
  },
  from: {
    date: 'จากวันเดือนปีเกิด',
    letters: 'จากทุกตัวอักษร',
    vowels: 'จากสระ',
    consonants: 'จากพยัญชนะ',
    maturity: 'เส้นทางชีวิต + แสดงออก',
    day: (d) => `จากวันที่ ${d}`,
    attitude: 'จากเดือนและวัน',
    initials: 'จากอักษรตัวแรกของแต่ละชื่อ',
  },
  master: 'เลขคู่หายาก',
  karmic: (n) => `นิสัยที่ควรแก้ (${n})`,
  coreNote:
    'แต่ละเลขได้จากการบวกตัวเลขไปเรื่อยๆ จนเหลือหลักเดียว ตามวิธีของฮันส์ เดโคซ 15/6 แปลว่าบวกได้ 15 แล้ว 1 + 5 เหลือ 6 ให้ดูที่เลข 6 ช่องสีทองคือเลขคู่หายาก (เลขมาสเตอร์ 11 22 หรือ 33) เก็บไว้ทั้งตัวเพราะเป็นเลขพิเศษ ป้ายสีแดงคือนิสัยที่ควรแก้ (เลขหนี้กรรม 13 14 16 หรือ 19)',
  allLetters: 'ทุกตัว',
  gridTitle: ['แต่ละเลขมีอยู่ในชื่อคุณกี่ตัว', 'ตารางนับเลขในชื่อ'],
  gridNote: 'แต่ละช่องนับตัวอักษรของเลขนั้นในชื่อคุณ ช่องสีแดงคือเลขที่ชื่อคุณไม่มี เป็นเรื่องที่ควรฝึก ช่องที่มีกรอบคือเลขที่มีมากที่สุด เป็นเรื่องที่คุณถนัดและชอบที่สุด',
  lessons: ['เรื่องที่ต้องเรียนรู้', 'บทเรียนกรรม'],
  passion: ['สิ่งที่ถนัดและชอบที่สุด', 'เลขเด่นในชื่อ'],
  subconscious: ['ใจนิ่งแค่ไหนเวลาเจอเรื่องฉุกเฉิน', 'เลขจิตใต้สำนึก'],
  subconsciousValue: (n) => `${n} จาก 9 (ยิ่งมากยิ่งใจนิ่ง)`,
  start: ['เวลาเริ่มเรื่องใหม่เป็นแบบไหน', 'อักษรเปิด ตัวแรกของชื่อ'],
  finish: ['เวลาปิดงานเป็นแบบไหน', 'อักษรปิด ตัวท้ายของชื่อตัว'],
  instinct: ['สิ่งแรกที่นึกถึง', 'สระตัวแรก'],
  nameNow: 'ชื่อที่ใช้อยู่ตอนนี้',
  chaptersTitle: ['ชีวิตคุณสี่ช่วง', 'ช่วงรุ่งและบททดสอบ'],
  ages: 'อายุ',
  brings: ['ช่วงนี้เด่นเรื่องอะไร', 'ช่วงรุ่ง'],
  workOn: ['เรื่องที่ต้องฝึก', 'บททดสอบ'],
  yearsTitle: ['ปีของคุณทีละปี', 'เลขปีส่วนตัว'],
  yearsNote: (y, m) => `ชีวิตวนเป็นรอบละเก้าปี แต่ละปีมีเลขและเรื่องเด่นของตัวเอง นับปีจาก 1 มกราคม (แบบที่ใช้กันมากที่สุด) ปีนี้เป็นปีเลข ${y} เดือนนี้เป็นเดือนเลข ${m}`,
  essenceTitle: ['แต่ละปีมีเรื่องอะไรเด่น', 'อักษรจรและเลขแก่นปี'],
  essenceNote: 'ตัวอักษรในชื่อผลัดกันคุมแต่ละช่วงปี ชื่อตัวดูเรื่องร่างกาย ชื่อกลางดูเรื่องความคิด นามสกุลดูเรื่องจิตใจ รวมกันแล้วบอกเรื่องเด่นของแต่ละปี',
  body: 'กาย',
  mind: 'ความคิด',
  spirit: 'จิตใจ',
  yearTheme: ['เรื่องเด่นของช่วงนั้น', 'แก่นปี'],
  chaldeanTitle: ['วิธีนับแบบเก่า', 'แคลเดียน ตามแบบไคโร'],
  fromDay: 'จากวันเกิด',
  fromDate: 'จากวันเดือนปีเกิด',
  fromName: 'จากชื่อ',
  chaldeanNote: 'ดูจากชื่อที่ใช้อยู่ ถ้าผลรวมเกิน 52 ให้บวกเลขแต่ละหลักเข้าด้วยกันอีกครั้ง',
  numerology: 'เลขศาสตร์',
  numerologyNeedsTheFull: 'เลขศาสตร์ต้องใช้ชื่อเต็มตามสูติบัตร ทั้งชื่อตัวทุกชื่อและนามสกุล สะกดแบบตอนนั้น ชื่อจะเก็บไว้ในเบราว์เซอร์นี้แยกตามแต่ละคน',
  fullNameAtBirth: 'ชื่อเต็มตอนเกิด (ตัวอักษรอังกฤษ)',
  nameExample: 'เช่น Somchai David Jaidee',
  nameYouUseNow: 'ชื่อที่ใช้อยู่ตอนนี้',
  optional: '(ไม่ใส่ก็ได้)',
  nicknameOrMarriedName: 'ชื่อเล่น หรือชื่อหลังแต่งงาน',
  thaiName: 'ชื่อภาษาไทย',
  byTheUsualRule: 'ตามหลักทั่วไป',
  alwaysAVowel: 'นับเป็นสระเสมอ',
  alwaysAConsonant: 'นับเป็นพยัญชนะเสมอ',
  thisIsTheName: 'นี่คือชื่อที่บันทึกไว้ของคนนี้ ถ้าเป็นชื่อเล่น ให้เปลี่ยนเป็นชื่อเต็มตอนเกิด',
  theNameNumbersNeed: 'เลขจากชื่อต้องมีทั้งสระและพยัญชนะอย่างน้อยอย่างละตัว พิมพ์ชื่อเต็มตอนเกิดต่อได้เลย',
  thePythagoreanNumbersNeed: 'เลขแบบพีทาโกรัสต้องใช้ตัวอักษรอังกฤษ ใส่ตัวสะกดภาษาอังกฤษที่นี่ และใส่ชื่อภาษาไทยในช่องชื่อภาษาไทย',
  thaiNameNumbers: 'เลขศาสตร์แบบไทย',
  thaiPopularPracticeSeparate: 'ความเชื่อแบบไทย แยกจากเลขศาสตร์ตะวันตก พยัญชนะ สระ และวรรณยุกต์ไทยทุกตัวมีค่า 1 ถึง 9',
  wholeName: 'ทั้งชื่อ',
  lettersAChildShould: (x) => `ตัวอักษรที่คนเกิด${x}ไม่ควรมีในชื่อ (อักษรกาลกิณี)`,
  foundInTheName: 'พบในชื่อ',
  noneInTheName: 'ไม่มีในชื่อ',
  enterAThaiName: 'ใส่ชื่อภาษาไทยด้านบนเพื่อดูว่าตัวอักษรในชื่อรวมได้เท่าไร',
  theLetterTable: 'ตารางค่าตัวอักษร',
  fromSinsaeComS: 'จาก sinsae.com s-momclub.com และ programcalculator.com ซึ่งให้ค่าตรงกันทุกตัวที่มี บางตารางไม่มีไม้ตรี ค่าที่ตารางทั่วไปให้คือ 7',
  checkANumber: 'เช็กเบอร์โทร ทะเบียนรถ บ้านเลขที่ หรือเลขบัญชี',
  thisIsThaiPopular: 'เป็นความเชื่อแบบไทย ไว้ดูประกอบการตัดสินใจ',
  moreOnNamesPage: 'เทียบหลายเบอร์ได้ที่หน้าเบอร์มงคล',
  yourNameInNumbers: 'ชื่อของคุณเป็นตัวเลข',
  vowels: 'สระ',
  consonants: 'พยัญชนะ',
  shadedLettersAreCounted: 'ตัวที่แรเงานับเป็นสระ ตัว Y ใช้หลักทั่วไป นับเป็นสระเมื่อเป็นเสียงสระ (Lynn, Mary) นับเป็นพยัญชนะเมื่ออยู่หลังสระ (Murray) หรือขึ้นต้นหน้าสระ (Yolanda)',
  noLessons: 'ไม่มีเรื่องที่ต้องฝึกเพิ่ม',
  totalLower: 'รวม',
  chaldeanValues: 'ค่าแบบแคลเดียน',
  profileReading: 'คำทำนายดวงกำเนิด',
  age: 'อายุ',
}

export const PLAIN_NU_VIEW: Record<Lang, PlainNumerologyView> = { en: EN, th: TH }

// The 21 places of เลข ๗ ตัว in plain words (ROADMAP J44): what each stands for, and what to do about
// it. The meanings are the sources'; the advice is written for this app. The old lines on early
// death, ruin and servants are left out: มรณะ is read here as things that come to an end.
import type { Both, Source } from '../content.types.ts'

export interface SevenPlace {
  /** The art's own name, for the small note. */
  term: string
  area: Both
  tip: Both
  /** One of the four places that ask for care. */
  care?: boolean
}
const p = (term: string, en: string, th: string, tipEn: string, tipTh: string, care = false): SevenPlace => ({ term, area: { en, th }, tip: { en: tipEn, th: tipTh }, ...(care ? { care } : {}) })

export const PLACES: Record<'day' | 'month' | 'year', readonly SevenPlace[]> = {
  day: [
    p('อัตตะ', 'yourself', 'ตัวเอง', 'Trust your own judgement.', 'เชื่อการตัดสินใจของตัวเองได้'),
    p('หินะ', 'your weak spots', 'จุดอ่อนของตัวเอง', 'Watch the habits you already know do you no good.', 'นิสัยไหนที่อยากแก้ ค่อยๆ ปรับไปทีละนิด', true),
    p('ธะนัง', 'money coming in', 'รายได้', 'Look after the work that pays you.', 'ดูแลงานหลักที่ทำเงินให้ดี'),
    p('ปิตา', 'your father', 'พ่อ', 'Ask your father, or an older man you respect.', 'มีอะไรลองปรึกษาพ่อหรือผู้ใหญ่ที่นับถือ'),
    p('มาตา', 'your mother', 'แม่', 'Ask your mother, or the person who raised you.', 'มีอะไรลองปรึกษาแม่หรือคนที่เลี้ยงมา'),
    p('โภคา', 'home, land and what the family passes on', 'บ้าน ที่ดิน และมรดก', 'Take care of what you already own.', 'ดูแลของที่มีอยู่แล้วให้ดี'),
    p('มัชฌิมา', 'everyday matters', 'เรื่องทั่วไปในแต่ละวัน', 'Nothing special here; steady is fine.', 'เรื่อยๆ ไม่ขึ้นไม่ลง'),
  ],
  month: [
    p('ตนุ', 'yourself', 'ตัวเอง', 'Do it your own way.', 'ทำในแบบของตัวเองได้เลย'),
    p('กฎุมภะ', 'savings and belongings', 'เงินเก็บและข้าวของ', 'Put a little aside first.', 'แบ่งเก็บไว้ก่อนใช้'),
    p('สุหัชชะ', 'friends', 'เพื่อน', 'Let your friends help.', 'ให้เพื่อนช่วยบ้าง'),
    p('พันธุ', 'relatives', 'ญาติพี่น้อง', 'Keep in touch with your relatives.', 'ติดต่อญาติพี่น้องไว้'),
    p('ปุตตะ', 'children and younger family', 'ลูกหลาน', 'Give the younger ones your time.', 'ให้เวลากับเด็กๆ ในครอบครัว'),
    p('อริ', 'rivals and obstacles', 'คู่แข่งและอุปสรรค', 'Expect a hurdle or two, and don’t answer in anger.', 'อาจมีเรื่องติดขัดบ้าง อย่าโต้ตอบตอนโกรธ', true),
    p('ปัตนิ', 'your partner', 'แฟนหรือคู่ชีวิต', 'Decide things together with your partner.', 'เรื่องใหญ่ๆ คุยกับแฟนก่อนตัดสินใจ'),
  ],
  year: [
    p('มรณะ', 'things that come to an end', 'เรื่องที่จบลง', 'Let go of what is over, and keep some money in reserve.', 'อะไรที่จบแล้วก็ปล่อยไป และมีเงินสำรองไว้บ้าง', true),
    p('สุภะ', 'your good name', 'ชื่อเสียง', 'Your good name opens doors.', 'ชื่อเสียงที่ดีช่วยได้มาก'),
    p('กัมมะ', 'work', 'งาน', 'Put your effort into work.', 'ตั้งใจทำงาน'),
    p('ลาภะ', 'luck and profit', 'โชคและกำไร', 'Take up a good offer when it comes.', 'มีข้อเสนอดีๆ มาก็ลองดู'),
    p('พยายะ', 'health', 'สุขภาพ', 'Rest enough, and see a doctor early if something is wrong.', 'พักให้พอ ไม่สบายก็รีบไปหาหมอ', true),
    p('ทาสี', 'people who help you', 'คนที่คอยช่วย', 'Be good to the people who help you.', 'ดีกับคนที่คอยช่วย'),
    p('ทาสา', 'people who help you', 'คนที่คอยช่วย', 'Be good to the people who help you.', 'ดีกับคนที่คอยช่วย'),
  ],
}

export const SEVEN_SOURCES: readonly Source[] = [
  { title: 'เลข 7 ตัว (จากหนังสือ กร๊าฟชีวิตและหมอดูเลข 7 ตัว)', by: 'seehorasat', year: 2009, url: 'http://seehorasat.blogspot.com/2009/06/7.html' },
  { title: 'เลข 7 ตัว ทักษา และกาลโยค', by: 'หมอชิต บางบำหรุ, horawej.com', url: 'https://www.horawej.com/_m/article/content/content.php?aid=538960899' },
]

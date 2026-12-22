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

/** The places of rows 8 and 9 (ROADMAP J79). Their old lines on theft and wickedness are not repeated. */
const q = (term: string, en: string, th: string) => ({ term, area: { en, th } })
export const LATE_PLACES: Record<'eight' | 'nine', readonly { term: string; area: Both }[]> = {
  eight: [
    q('อาตมะ', 'yourself', 'ตัวเอง'),
    q('ทาสา', 'people who depend on you', 'คนที่ต้องดูแล'),
    q('สิทธิโชค', 'luck', 'โชค'),
    q('โภคทรัพย์', 'property', 'บ้าน ที่ดิน ทรัพย์สิน'),
    q('มหาโจร', 'sudden loss: look after your things', 'ของหายกะทันหัน เก็บของมีค่าให้ดี'),
    q('อุบาทว์', 'muddle: go slowly', 'เรื่องวุ่นๆ ค่อยๆ ทำ'),
    q('อุปถัมภ์', 'people who back you', 'คนที่คอยสนับสนุน'),
  ],
  nine: [
    q('อัตตะ', 'yourself', 'ตัวเอง'),
    q('สักกะ', 'friends', 'เพื่อน'),
    q('ญาติ', 'family', 'ญาติพี่น้อง'),
    q('ธนัง', 'money', 'เงิน'),
    q('เคหัง', 'home', 'บ้าน'),
    q('นาวัง', 'moving and travel', 'การย้ายที่และเดินทาง'),
    q('ภริยัง', 'your partner', 'แฟนหรือคู่ชีวิต'),
  ],
}

/**
 * What a total in row 4 says, 3 to 21 (S17 and S6 in docs/world-2026/core/thai.md). A bigger one isn't
 * better. The hard ones speak of courts, accidents and loss in the old lists; here they say one thing.
 */
export interface SumText {
  term: string
  says: Both
  care?: boolean
}
const sum = (term: string, en: string, th: string): SumText => ({ term, says: { en, th } })
const calm = (term: string): SumText => ({ term, says: { en: 'Be patient here.', th: 'ต้องใจเย็น' }, care: true })
export const SUMS: Record<number, SumText> = {
  3: calm('พระอังคารเล็ก'),
  4: sum('พระพุธเล็ก', 'News, papers and talk.', 'ข่าวสาร เอกสาร และการพูดคุย'),
  5: sum('พระพฤหัสบดีเล็ก', 'Study and doing good.', 'การเรียนและทำบุญ'),
  6: sum('กำลังพระอาทิตย์', 'A good name.', 'ชื่อเสียงและเกียรติ'),
  7: calm('พระเสาร์เล็ก'),
  8: calm('กำลังพระอังคาร'),
  9: sum('พระเกตุ', 'Quiet thought and intuition.', 'สมาธิและลางสังหรณ์'),
  10: calm('กำลังพระเสาร์'),
  11: sum('ราชาโชค', 'Good things come easily, and often twice.', 'ได้อะไรมาง่าย และมักได้ซ้ำ'),
  12: calm('กำลังพระราหู'),
  13: sum('มหาอุจจ์', 'A firm place at work.', 'หน้าที่การงานมั่นคง'),
  14: sum('จักรพรรดิ', 'You succeed by your own effort.', 'สำเร็จได้ด้วยแรงของตัวเอง'),
  15: sum('กำลังพระจันทร์', 'Charm, looking after people and travel.', 'เสน่ห์ งานบริการ และการเดินทาง'),
  16: sum('โสฬส', 'Things come without much effort.', 'ได้มาโดยไม่ต้องลงแรงมาก'),
  17: sum('กำลังพระพุธ', 'Buying, selling and talking with people.', 'ค้าขายและเจรจา'),
  18: sum('มหาจักรพรรดิ', 'It takes a hard push, and then you get there.', 'ต้องสู้เหนื่อยหน่อยถึงจะได้'),
  19: sum('กำลังพระพฤหัสบดี', 'Study, fairness and long projects.', 'การเรียน ความยุติธรรม และงานระยะยาว'),
  20: calm('พระเสาร์กำลังสอง'),
  21: sum('กำลังพระศุกร์', 'Money, art and beautiful things.', 'การเงิน ศิลปะ และของสวยงาม'),
}

export const SEVEN_SOURCES: readonly Source[] = [
  { title: 'เลข 7 ตัว (จากหนังสือ กร๊าฟชีวิตและหมอดูเลข 7 ตัว)', by: 'seehorasat', year: 2009, url: 'http://seehorasat.blogspot.com/2009/06/7.html' },
  { title: 'เลข 7 ตัว ทักษา และกาลโยค', by: 'หมอชิต บางบำหรุ, horawej.com', url: 'https://www.horawej.com/_m/article/content/content.php?aid=538960899' },
  { title: 'เลข 7 ตัว 9 ฐาน', by: 'hora.in.th', url: 'https://www.hora.in.th/lek-chet-tua' },
  { title: 'เลข 7 ตัว 9 ฐาน', by: 'ชายเทวดา, 7dara', year: 2010, url: 'http://7dara.blogspot.com/2010/08/7-9.html' },
  { title: 'ความหมายภพทั้งหมด 35 ภพ', by: 'ชายเทวดา, 7dara', year: 2010, url: 'http://7dara.blogspot.com/2010/08/35.html' },
]

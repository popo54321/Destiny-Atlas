// What the ปีชง page says about each kind of clash, what to watch and what people do.
// Written as belief, in everyday words; the old terms are the small notes.
import type { Both } from '../content.types.ts'
import type { ChineseClash, ThaiClash } from './chong.ts'

const b = (en: string, th: string): Both => ({ en, th })

export interface ClashText {
  name: Both
  /** The old word, shown small. */
  term: string
  /** What people take it to mean. */
  means: Both
}

export const THAI_CLASH: Record<ThaiClash, ClashText> = {
  direct: {
    name: b('Full clash', 'ชงโดยตรง'),
    term: 'ชง 100%',
    means: b('Your animal is opposite the year’s animal in the circle of twelve. People expect more change than usual: plans that shift, or work, health and family matters that need sorting out.', 'ปีเกิดอยู่ตรงข้ามกับปีนั้นพอดี เชื่อกันว่าจะเจอเรื่องเปลี่ยนแปลงเยอะกว่าปกติ แผนที่วางไว้อาจขยับ และมีเรื่องงาน สุขภาพ หรือคนใกล้ตัวให้ต้องจัดการ'),
  },
  own: {
    name: b('Your own animal’s year', 'ปีของตัวเอง'),
    term: 'ปีคัก',
    means: b('The year has the same animal as you, which comes round every 12 years. People take it as a year of getting used to new things: more to look after, and money and health worth keeping an eye on.', 'ปีนั้นเป็นนักษัตรเดียวกับปีเกิด วนมาทุก 12 ปี เชื่อกันว่าเป็นปีที่ต้องปรับตัว มีเรื่องให้รับผิดชอบเพิ่ม ควรดูแลเรื่องเงินกับสุขภาพให้ดี'),
  },
  part: {
    name: b('Part clash', 'ชงร่วม'),
    term: 'ปีเฮ้ง ปีผั่ว',
    means: b('Your animal clashes with the year only in part, so it counts as milder than a full clash. People say to watch for tiredness, small friction with others and extra work.', 'ปีเกิดชงกับปีนั้นแค่บางส่วน ถือว่าเบากว่าชงโดยตรง เชื่อกันว่าให้ระวังเรื่องเหนื่อยสะสม กระทบกระทั่งกับคน และงานที่เพิ่มขึ้น'),
  },
}

export const CHINESE_CLASH: Record<ChineseClash, ClashText> = {
  same: { name: b('Same animal as the year', 'นักษัตรเดียวกับปีนั้น'), term: '值太歲', means: b('More to be responsible for, and things to adjust to.', 'มีเรื่องให้รับผิดชอบและต้องปรับตัวมากขึ้น') },
  clash: { name: b('Opposite animal', 'อยู่ตรงข้ามกัน'), term: '沖太歲', means: b('The bigger changes: a job, a home or feelings.', 'เปลี่ยนแปลงเรื่องใหญ่ เช่น งาน บ้าน หรือความรู้สึก') },
  punish: { name: b('Friction', 'ขัดกัน'), term: '刑太歲', means: b('Arguments, and trouble over contracts or rules.', 'มีปากเสียง หรือติดขัดเรื่องสัญญากับกฎระเบียบ') },
  harm: { name: b('Quiet trouble', 'เรื่องกวนใจ'), term: '害太歲', means: b('Misunderstandings, and snags in money dealings that are easy to miss.', 'เข้าใจผิดกัน หรือมีเรื่องเงินที่สะดุดแบบไม่ทันสังเกต') },
  break: { name: b('Plans that come apart', 'แผนสะดุด'), term: '破太歲', means: b('Plans or partnerships that change, and small losses.', 'แผนหรือหุ้นส่วนเปลี่ยน เสียเงินเล็กๆ น้อยๆ') },
}

/** Things worth doing in a clash year anyway, whatever one believes. */
export const CARE: Both[] = [
  b('Read contracts to the end before you sign, and get promises in writing.', 'อ่านสัญญาให้จบก่อนเซ็น ตกลงอะไรกันก็เขียนไว้'),
  b('Keep some money aside, and think twice about large loans or standing guarantor.', 'กันเงินสำรองไว้บ้าง เรื่องกู้ก้อนใหญ่หรือค้ำประกันให้คิดดีๆ ก่อน'),
  b('Have the health check you have been putting off, and rest when you are tired.', 'ไปตรวจสุขภาพที่ผัดมานาน เหนื่อยก็พัก'),
  b('Drive carefully, and leave a day before answering something that makes you angry.', 'ขับรถใจเย็นๆ เรื่องไหนทำให้โมโห รอสักวันค่อยตอบ'),
]

/** วิธีแก้ชง: what people do at the temple. */
export const TEMPLE_STEPS: Both[] = [
  b('Go to a Chinese temple that has Tai Sui, the god who looks after the year. One visit a year is enough.', 'ไปวัดจีนหรือศาลเจ้าที่มีองค์ไท้ส่วยเอี๊ย เทพผู้ดูแลปีนั้น ไปปีละครั้งก็พอ'),
  b('Ask for the temple’s offering set. It often has oranges, a bottle of lamp oil and sheets of offering paper, with a red slip to write on.', 'ขอชุดไหว้แก้ชงจากทางวัด ส่วนใหญ่มีส้ม น้ำมันตะเกียง กระดาษหงิ่งเตี๋ย และเทียบแดงให้เขียนชื่อ'),
  b('Write your name, surname and birth date on the red slip.', 'เขียนชื่อ นามสกุล และวันเดือนปีเกิดลงในเทียบแดง'),
  b('Light incense, pay respect and ask for a smooth year.', 'จุดธูปไหว้ ขอให้ปีนั้นผ่านไปอย่างราบรื่น'),
  b('Some temples have you brush the paper down your body from head to foot, or pass it round you, 12 or 13 times before you leave it there. Follow the staff, as each temple has its own way.', 'บางวัดให้เอากระดาษปัดตัวจากศีรษะถึงเท้า หรือวนรอบตัว 12 หรือ 13 ครั้ง แล้วฝากไว้ที่วัด แต่ละที่ทำไม่เหมือนกัน ให้ทำตามที่เจ้าหน้าที่บอก'),
]

/** Merit, for people who cannot get to a temple or would rather give. */
export const MERIT: Both[] = [
  b('Give blood.', 'บริจาคโลหิต'),
  b('Pay for coffins for people who have nobody.', 'บริจาคโลงศพให้ผู้ล่วงลับที่ไร้ญาติ'),
  b('Help buy a cow or buffalo out of the slaughterhouse.', 'ร่วมไถ่ชีวิตโคกระบือ'),
  b('Keep the five precepts, or sit quietly for a few minutes a day.', 'ถือศีล 5 หรือนั่งสมาธิวันละไม่กี่นาที'),
]

/** The temples people go to for a clash year, by their ids in Places to pray. */
export const CHONG_TEMPLES = ['wat-leng-noei-yi', 'wat-leng-noei-yi-2', 'wat-thipphawari', 'wat-pho-maen-khunaram'] as const

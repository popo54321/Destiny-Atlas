// The words of กราฟชีวิต (ROADMAP J79). The twelve parts are the sources'; the advice is written for
// this app. The old name for the lowest four numbers is never printed, and โรคภัย is read as looking
// after yourself. In the three hard parts a high number means the person handles it well.
import type { Both, Source } from '../content.types.ts'

export interface LifePart {
  /** The art's own name. */
  term: string
  name: Both
  /** What a high, a middle and a low number say. */
  high: Both
  middle: Both
  low: Both
}
const p = (term: string, name: [string, string], high: [string, string], middle: [string, string], low: [string, string]): LifePart => {
  const both = ([en, th]: [string, string]): Both => ({ en, th })
  return { term, name: both(name), high: both(high), middle: both(middle), low: both(low) }
}

export const LIFE_PARTS: readonly LifePart[] = [
  p('วาสนา', ['Chances in life', 'โอกาสในชีวิต'],
    ['Chances come your way. Say yes to the ones you want.', 'มักมีโอกาสดีๆ เข้ามา อันไหนอยากทำก็รับไว้'],
    ['Some chances come, and some you ask for.', 'โอกาสมีมาบ้าง บางอย่างต้องออกปากขอเอง'],
    ['Don’t wait for a chance: ask, apply, turn up.', 'อย่ารอโอกาสอย่างเดียว ลองสมัคร ลองถาม ลองไปดูเอง']),
  p('ทรัพย์', ['Money', 'เงิน'],
    ['Money tends to flow well. Save some while it does.', 'เรื่องเงินมักคล่อง ช่วงที่คล่องแบ่งเก็บไว้ด้วย'],
    ['Money comes and goes evenly. A simple budget is enough.', 'เงินเข้าออกพอดีๆ จดรายจ่ายไว้หน่อยก็พอ'],
    ['Save a fixed amount first, and think twice before lending.', 'แบ่งเก็บก่อนใช้ และคิดให้ดีก่อนให้ใครยืม']),
  p('เพื่อน', ['Friends', 'เพื่อน'],
    ['Friends help you a lot. Tell them what you’re trying to do.', 'เพื่อนช่วยได้มาก อยากทำอะไรลองเล่าให้เพื่อนฟัง'],
    ['You have the friends you need. Keep in touch.', 'มีเพื่อนพอดีๆ อย่าลืมติดต่อกันไว้'],
    ['A few close friends suit you better than a crowd.', 'มีเพื่อนสนิทไม่กี่คนก็พอ เลือกคนที่ไว้ใจได้']),
  p('ญาติ', ['Family', 'ครอบครัว'],
    ['Your family is a strong support. Ask them first.', 'ครอบครัวเป็นที่พึ่งได้ดี มีอะไรปรึกษาที่บ้านก่อน'],
    ['Family is there when it counts. Call home now and then.', 'ครอบครัวช่วยได้เมื่อจำเป็น โทรหาที่บ้านบ้าง'],
    ['You may have to stand on your own feet. Keep things friendly at home.', 'หลายเรื่องต้องพึ่งตัวเอง คุยกับที่บ้านดีๆ ไว้']),
  p('บริวาร', ['Children and team', 'ลูกหลานและลูกน้อง'],
    ['The people you look after do well by you. Trust them with more.', 'คนที่ดูแลอยู่ช่วยงานได้ดี ลองให้เขาทำเองมากขึ้น'],
    ['They follow when you explain. Say clearly what you need.', 'พูดให้ชัดว่าอยากได้อะไร เขาก็ทำตามได้'],
    ['Teach slowly, and check the important work yourself.', 'ค่อยๆ สอน ส่วนงานสำคัญตรวจเองอีกรอบ']),
  p('ศัตรู', ['Rivals', 'คู่แข่ง'],
    ['You handle rivals well. A little competition brings out your best.', 'รับมือคู่แข่งได้ดี มีคนแข่งด้วยยิ่งทำได้ดีขึ้น'],
    ['You can hold your own. Pick what is worth arguing about.', 'รับมือได้ เลือกเถียงเฉพาะเรื่องที่คุ้ม'],
    ['Don’t answer in anger, and keep agreements in writing.', 'อย่าโต้ตอบตอนโกรธ ตกลงอะไรกันให้เขียนไว้']),
  p('คู่ครอง', ['Your partner', 'แฟนหรือคู่ชีวิต'],
    ['Love is a strong part of your life. Give it time.', 'เรื่องความรักเด่น ให้เวลากับแฟนให้พอ'],
    ['Love grows with care. Talk about small things early.', 'ความรักดีขึ้นได้ถ้าดูแลกัน มีเรื่องเล็กๆ ก็คุยกันเลย'],
    ['Take your time in choosing, and listen more than you guess.', 'เรื่องคู่ไม่ต้องรีบ ถามกันตรงๆ ดีกว่าเดา']),
  p('โรคภัย', ['Looking after yourself', 'ดูแลตัวเอง'],
    ['You look after yourself well. Keep the good habits.', 'ดูแลตัวเองได้ดี นิสัยดีๆ ที่มีอยู่ทำต่อไป'],
    ['Good habits come and go. Pick one and keep it.', 'ทำได้บ้างไม่ได้บ้าง เลือกมาอย่างเดียวแล้วทำให้ต่อเนื่อง'],
    ['Put rest in your diary, as you would a meeting.', 'จดเวลาพักลงตารางไว้เลย เหมือนนัดประชุม']),
  p('ความสุข', ['Peace of mind', 'ความสบายใจ'],
    ['You are easily content, and people like being near you.', 'มีความสุขง่าย ใครอยู่ใกล้ก็สบายใจ'],
    ['You have good days and flat ones. Do something you like each week.', 'มีทั้งวันที่สดใสและวันที่เฉยๆ หาเวลาทำเรื่องที่ชอบทุกอาทิตย์'],
    ['You think a lot. Tell someone, and leave work at work.', 'เป็นคนคิดเยอะ มีอะไรเล่าให้คนอื่นฟังบ้าง และอย่าเอางานกลับบ้าน']),
  p('การงาน', ['Work', 'งาน'],
    ['Work is where you shine. Go for the bigger job.', 'เด่นเรื่องงาน งานใหญ่ขึ้นก็กล้ารับได้'],
    ['Steady work brings steady results.', 'ทำไปเรื่อยๆ สม่ำเสมอ ผลก็ออกมาดี'],
    ['Finish one thing before the next, and ask for help early.', 'ทำให้เสร็จทีละอย่าง ติดตรงไหนรีบถาม']),
  p('ลาภยศ', ['Income and good name', 'รายได้และชื่อเสียง'],
    ['People notice what you do. Let your name be on your work.', 'คนมองเห็นผลงาน ทำอะไรดีๆ ให้คนรู้ว่าเป็นงานของเรา'],
    ['Reward comes in step with effort.', 'ทำเท่าไรก็ได้เท่านั้น ไม่ขาดไม่เกิน'],
    ['Reward may come late. Keep a record of what you’ve done.', 'ผลตอบแทนอาจมาช้า เก็บผลงานไว้ให้ครบ']),
  p('วินาศ', ['Where to be careful', 'เรื่องที่ต้องรอบคอบ'],
    ['You are careful, and get out of tight spots well.', 'เป็นคนรอบคอบ เจอเรื่องติดขัดก็แก้ได้ดี'],
    ['Check the details of anything that is hard to undo.', 'เรื่องที่แก้ทีหลังยาก ดูรายละเอียดให้ครบก่อน'],
    ['Read before you sign, keep copies, and have a second plan.', 'อ่านให้ครบก่อนเซ็น เก็บสำเนาไว้ และมีแผนสำรอง']),
]

export const LIFE_SOURCES: readonly Source[] = [
  { title: 'กราฟชีวิต', by: 'LoveHoro', url: 'https://lovehoro.in.th/lifegraph' },
  { title: 'กราฟชีวิต', by: 'hora.in.th', url: 'https://www.hora.in.th/krap-chiwit' },
  { title: 'กราฟชีวิต', by: 'khonkaenlink', url: 'https://horo.khonkaenlink.info/krap_chiwit' },
]

export interface LifeWords {
  title: string
  note: string
  intro: string
  nowTitle: (age: number) => string
  /** The part this year's number points to. */
  leads: (part: string) => string
  strongTitle: string
  weakTitle: string
  graphTitle: string
  graphNote: string
  thisYear: string
  level: Record<'low' | 'middle' | 'high', string>
  allTitle: string
  /** For a part and the one its number points to. */
  linked: (part: string) => string
  howTitle: string
  how: readonly string[]
  dayBefore: string
  noTime: string
  share: string
  pictureOver: string
}

const EN: LifeWords = {
  title: 'Thai life graph',
  note: 'Twelve parts of life, high and low, and the one for this year. No birth time needed.',
  intro: 'This Thai art (กราฟชีวิต) gives each part of your life a number from 1 to 12. A high one tends to go smoothly, and a low one needs more of your care.',
  nowTitle: (age) => `This year of your life (going on ${age})`,
  leads: (part) => `It is tied to: ${part}.`,
  strongTitle: 'Your strongest parts',
  weakTitle: 'Parts that need more care',
  graphTitle: 'Your graph',
  graphNote: '1 to 4 is low, 5 to 8 is in the middle and 9 to 12 is high. For rivals, looking after yourself and where to be careful, a high number means you handle them well.',
  thisYear: 'this year',
  level: { low: 'low', middle: 'middle', high: 'high' },
  allTitle: 'Read all twelve parts',
  linked: (part) => `Tied to: ${part}`,
  howTitle: 'How it is worked out',
  how: [
    'Your weekday, Thai lunar month and animal year each start a row of numbers, and the three rows are added up. The animal year changes in the fifth Thai lunar month, around March or April.',
    'Each year of life stands in one part: the first year in the first, the thirteenth in the first again. The part changes on your birthday. Some websites count full years, so they are one part behind.',
    'Some websites use the Western month, or fill the weekday row to twelve. Their graph will look different.',
  ],
  dayBefore: 'You were born before the Thai day begins, so the day before is counted.',
  noTime: 'With no birth time, the calendar day is used. If you were born before 6 in the morning, it should be the day before.',
  share: 'Share the graph',
  pictureOver: 'Thai · from the birth day, month and year',
}

const TH: LifeWords = {
  title: 'กราฟชีวิต',
  note: 'ดูว่าเรื่องไหนเด่น เรื่องไหนต้องดูแล และปีนี้เป็นปีของเรื่องอะไร ไม่ต้องรู้เวลาเกิด',
  intro: 'ตำราไทยที่ให้เลข 1 ถึง 12 กับชีวิตแต่ละเรื่อง เรื่องที่เลขสูงมักไปได้คล่อง เรื่องที่เลขต่ำต้องดูแลมากหน่อย',
  nowTitle: (age) => `ปีนี้ของคุณ (อายุย่าง ${age} ปี)`,
  leads: (part) => `เรื่องนี้โยงไปถึง: ${part}`,
  strongTitle: 'เรื่องที่เด่น',
  weakTitle: 'เรื่องที่ต้องดูแลมากหน่อย',
  graphTitle: 'กราฟของคุณ',
  graphNote: 'เลข 1 ถึง 4 คือต่ำ 5 ถึง 8 คือกลางๆ และ 9 ถึง 12 คือสูง ส่วนเรื่องคู่แข่ง ดูแลตัวเอง และเรื่องที่ต้องรอบคอบ เลขสูงแปลว่ารับมือได้ดี',
  thisYear: 'ปีนี้',
  level: { low: 'ต่ำ', middle: 'กลางๆ', high: 'สูง' },
  allTitle: 'อ่านครบทั้ง 12 เรื่อง',
  linked: (part) => `โยงไปถึง: ${part}`,
  howTitle: 'คิดเลขอย่างไร',
  how: [
    'ตั้งเลขสามแถวจากวันเกิด เดือนไทย และปีนักษัตร แล้วบวกเข้าด้วยกัน ปีนักษัตรของตำรานี้เปลี่ยนที่เดือน 5 แบบไทย ราวเดือน มี.ค. หรือ เม.ย.',
    'แต่ละปีของชีวิตตรงกับ 1 เรื่อง อายุย่าง 1 ปีคือเรื่องแรก พอย่าง 13 ปีก็วนกลับมาเรื่องแรก เปลี่ยนเรื่องในวันเกิด บางเว็บนับอายุเต็มปี ผลเลยช้ากว่า 1 เรื่อง',
    'บางเว็บใช้เดือนสากล หรือเติมเลขแถววันจนครบ 12 ช่อง กราฟเลยไม่เหมือนกัน',
  ],
  dayBefore: 'เกิดก่อนเวลาเริ่มวันแบบไทย เลยนับเป็นวันก่อนหน้า',
  noTime: 'ยังไม่ได้ใส่เวลาเกิด แอปเลยใช้วันตามปฏิทิน ถ้าเกิดก่อน 06:00 น. ต้องนับเป็นวันก่อนหน้า',
  share: 'แชร์กราฟเป็นรูป',
  pictureOver: 'ตำราไทย ดูจากวัน เดือน ปีเกิด',
}
export const LIFE_WORDS = { en: EN, th: TH }

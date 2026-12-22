// The fixed words of the old European cards (ROADMAP J62), both languages in one file.
import type { DayKind } from '../../sections/small/moonBookText.ts'

interface OldEuropeWords {
  sources: string
  how: string
  book: {
    born: (day: number) => string
    afterSunset: string
    /** The button for the number next door. */
    other: (day: number, later: boolean) => string
    suits: string
    greek: string
    found: string
    metham: string
    count: string
    evening: string
    about: readonly string[]
  }
  today: {
    kind: Record<DayKind, string>
    day: (day: number) => string
    /** The date's number changes at sunset. */
    tonight: (day: number, suits: string) => string
    dream: string
    badDream: string
    labels: string
  }
  baltic: {
    two: string
    fixed: string
    farm: string
    about: readonly string[]
  }
  greek: {
    day: (day: number) => string
    none: string
    next: (date: string, line: string) => string
    praise: string
    about: readonly string[]
  }
  unlucky: {
    yes: string
    no: string
    marked: string
    meaning: string
    argued: string
    plans: string
    all: string
    date: (month: string, days: readonly [number, number]) => string
    about: readonly string[]
  }
}

const EN: OldEuropeWords = {
  sources: 'Where the rules come from',
  how: 'How the day is counted',
  book: {
    born: (d) => `You were born on day ${d} of the old European moon count.`,
    afterSunset: 'In this count a new day begins at sunset, and you were born after it.',
    other: (d, later) => `Born ${later ? 'after' : 'before'} sunset? Read day ${d}`,
    suits: 'What the day suits',
    greek: 'An old Greek poem on the same day',
    found: 'This birth line is found in:',
    metham: 'John Metham copied out one of these books in about 1449. He told his readers not to take it as certain, and to use thought and good sense in everything.',
    count: 'The number comes from an old European table of the Moon, in the form it was given in 1582. A table is not the sky, so a moon app can be a day or two different. The Thai and Chinese calendars start their months at other moments, so their dates are usually a day or two ahead.',
    evening: 'The number changes at sunset. That is the medieval rule for the Moon’s age.',
    about: [
      'These are handwritten books from Europe, about 600 to 1,000 years old. They were copied from one another, so when they agree it shows what was widely copied. The first ones are lost; scholars place them between the 3rd and 9th centuries.',
      'The ideas come from the books and the wording is the app’s. The books often have separate lines for boys and girls, which are joined here. When they disagree, the oldest full book comes first, and sometimes a short list is used.',
      'Old books can be unkind. Lines about death, illness and crime, and other cruel ones, are left out on every day.',
      'The Greek poem is Hesiod’s Works and Days, from about 700 BC. It names only a few days for births.',
    ],
  },
  today: {
    kind: { good: 'A good day to start something', quiet: 'An easy-going day', mixed: 'The old books disagree about today' },
    day: (d) => `Today is day ${d} of the old European moon count.`,
    tonight: (d, suits) => `From sunset it is day ${d}, which suits: ${suits.charAt(0).toLowerCase()}${suits.slice(1)}.`,
    dream: 'Last night’s dream',
    badDream: 'A bad dream doesn’t mean something bad will happen. If one is still bothering you, tell someone you trust.',
    labels: '“A good day”, “an easy-going day” and “taking it easy” are the app’s own words. The books only say whether to begin things.',
  },
  baltic: {
    two: 'The Moon changed at about that time, so there are two lines to read.',
    fixed: 'People there didn’t think a person’s life was fixed at birth.',
    farm: 'The moon and farm work in Lithuania',
    about: [
      'This is folk belief, told by people in Lithuania and Latvia and written down in the 19th and 20th centuries. The records don’t show how much older it is.',
      'The link between a growing moon and staying young was recorded in 22 places in Lithuania, and in Latvia too. The other words come from fewer places. The line for the full moon rests on only a few reports, all from Lithuania.',
      'The phase is worked out from the real Moon. How many nights count as full is the app’s choice, about two; Western astrology in this app counts a few more.',
      'The unkind sayings are left out. “Unhurried” is the app’s gentler word for “slow”.',
    ],
  },
  greek: {
    day: (d) => `Today is day ${d} of the moon, by the old European count.`,
    none: 'The poem names no job for today',
    next: (date, line) => `The next day it has something for is ${date}: ${line.charAt(0).toLowerCase()}${line.slice(1)}.`,
    praise: 'The poem itself says that everyone praises a different day, and that few people really know.',
    about: [
      'The poem is Works and Days, by the Greek poet Hesiod, from about 700 BC. It ends with advice on which days of the month suit which work. The rules are his, and no other old source was found for them.',
      'Greek months began with the new moon. To find the day, the app uses the same moon table as for the medieval moon book. That is the app’s choice, since the poem gives no table. The last day of a month is always called the thirtieth.',
      'Translators differ on a few days. Where they do, the app follows what two of the three below share.',
    ],
  },
  unlucky: {
    yes: 'An old calendar date',
    no: 'Today isn’t one of the 24 dates',
    marked: 'Some calendars in medieval Europe marked today as unlucky for starting new work.',
    meaning: 'The dates were about starting work. They say nothing about people born on them.',
    argued: 'Not everyone agreed. In the 1200s the scholar Bartholomew the Englishman wrote that nothing need be put off.',
    plans: 'Go ahead with your plans, and keep doctor’s visits and medicine as usual.',
    all: 'All 24 dates',
    date: (m, [a, b]) => `${m} ${a} and ${b}`,
    about: [
      'The dates come from handwritten calendars and lists, two dates for each month. The lists give no clear reason for them.',
      'They don’t agree on what to avoid. Some say to begin no work, some name planting vines and the harvest, and some were only about the medical treatments of the time, which are left out here.',
      'December differs most. Most lists have the 12th and 15th, as here; some have the 7th and 22nd.',
      'Old books call them Egyptian days, but they aren’t ancient Egypt’s own list. This is a custom of its own, and says nothing about a Buddhist holy day or festival on the same date.',
    ],
  },
}

const TH: OldEuropeWords = {
  sources: 'กฎเหล่านี้มาจากไหน',
  how: 'นับวันอย่างไร',
  book: {
    born: (d) => `คุณเกิดวันที่ ${d} ของรอบพระจันทร์ ตามวิธีนับของยุโรปสมัยก่อน`,
    afterSunset: 'วิธีนี้ขึ้นวันใหม่ตอนพระอาทิตย์ตก และคุณเกิดหลังจากนั้นแล้ว',
    other: (d, later) => `ถ้าเกิด${later ? 'หลัง' : 'ก่อน'}พระอาทิตย์ตก ดูวันที่ ${d}`,
    suits: 'วันแบบนี้เหมาะกับ',
    greek: 'บทกวีกรีกโบราณพูดถึงวันเดียวกันว่า',
    found: 'คำทำนายวันเกิดนี้อยู่ใน',
    metham: 'จอห์น เมแทม คัดตำราแบบนี้ไว้เล่มหนึ่งเมื่อราว ค.ศ. 1449 เขาบอกคนอ่านว่าอย่าถือเป็นเรื่องแน่นอน และให้คิดใช้เหตุผลกับทุกเรื่อง',
    count: 'ตัวเลขมาจากตารางดวงจันทร์เก่าของยุโรป ฉบับที่ปรับเมื่อ ค.ศ. 1582 นับจากตาราง ไม่ได้ดูจากท้องฟ้า จึงอาจต่างจากแอปดูดวงจันทร์ 1–2 วัน ส่วนปฏิทินไทยและจีนเริ่มเดือนคนละจังหวะ เลยมักนำหน้าอยู่ 1–2 วัน',
    evening: 'ตัวเลขเปลี่ยนตอนพระอาทิตย์ตก ตามวิธีนับอายุดวงจันทร์ในยุโรปยุคกลาง',
    about: [
      'เป็นหนังสือเขียนมือจากยุโรป อายุราว 600 ถึง 1,000 ปี คัดลอกต่อๆ กันมา เล่มที่พูดตรงกันจึงบอกได้แค่ว่าเรื่องนั้นมีคนคัดไว้มาก เล่มแรกๆ หายไปแล้ว นักวิชาการคาดว่าเขียนขึ้นช่วงคริสต์ศตวรรษที่ 3 ถึง 9',
      'เนื้อหามาจากตำรา ส่วนถ้อยคำแอปเรียบเรียงใหม่ ตำรามักแยกคำทำนายของเด็กชายกับเด็กหญิง ที่นี่รวมไว้ด้วยกัน ถ้าตำราพูดไม่ตรงกัน จะยึดเล่มเก่าที่สุดที่มีครบทุกวัน บางวันก็ใช้รายการที่สั้นกว่า',
      'ตำราเก่าบางทีก็พูดแรง เรื่องความตาย ความเจ็บป่วย อาชญากรรม และคำที่ใจร้าย ตัดออกหมดทุกวัน',
      'บทกวีกรีกคือเรื่อง Works and Days ของเฮสิออด แต่งเมื่อราว 2,700 ปีก่อน พูดถึงวันเกิดไว้แค่ไม่กี่วัน',
    ],
  },
  today: {
    kind: { good: 'วันดีสำหรับเริ่มสิ่งใหม่', quiet: 'วันสบายๆ', mixed: 'ตำราเก่าพูดถึงวันนี้ไม่ตรงกัน' },
    day: (d) => `วันนี้เป็นวันที่ ${d} ของรอบพระจันทร์ ตามวิธีนับของยุโรปสมัยก่อน`,
    tonight: (d, suits) => `ตั้งแต่พระอาทิตย์ตกจะเป็นวันที่ ${d} ของรอบพระจันทร์ เหมาะกับเรื่องเหล่านี้ ${suits}`,
    dream: 'ฝันเมื่อคืน',
    badDream: 'ฝันร้ายไม่ได้แปลว่าจะเกิดเรื่องร้าย ถ้ายังไม่สบายใจ เล่าให้คนที่ไว้ใจฟังได้',
    labels: 'คำว่า "วันดี" "วันสบายๆ" และ "พักสบายๆ" เป็นคำของแอป ตำราบอกแค่ว่าควรเริ่มอะไรในวันนั้นหรือไม่',
  },
  baltic: {
    two: 'ดวงจันทร์เปลี่ยนช่วงราวๆ เวลานั้นพอดี เลยมีให้อ่าน 2 แบบ',
    fixed: 'คนที่นั่นไม่ได้มองว่าชีวิตถูกกำหนดตายตัวตั้งแต่เกิด',
    farm: 'ดวงจันทร์กับงานไร่นาในลิทัวเนีย',
    about: [
      'เป็นความเชื่อชาวบ้านที่คนในลิทัวเนียและลัตเวียเล่าต่อกันมา มีคนจดไว้ช่วงคริสต์ศตวรรษที่ 19 ถึง 20 แต่บันทึกไม่ได้บอกว่าเก่ากว่านั้นแค่ไหน',
      'เรื่องที่ว่าเกิดข้างขึ้นแล้วดูอ่อนกว่าวัย มีคนเล่าไว้ 22 แห่งในลิทัวเนีย และมีในลัตเวียด้วย คำอื่นมาจากไม่กี่แห่ง ส่วนคำทำนายของพระจันทร์เต็มดวงมีบันทึกน้อยมาก และมาจากลิทัวเนียทั้งหมด',
      'ข้างขึ้นข้างแรมดูจากดวงจันทร์จริง ส่วนเต็มดวงนับราว 2 คืน ข้อนี้แอปเลือกเอง ดวงตะวันตกในแอปนับมากกว่านี้อีกไม่กี่คืน',
      'คำที่ใจร้ายตัดออกแล้ว ส่วน "ไม่รีบร้อน" เป็นคำที่แอปใช้แทนคำเดิมว่า "ช้า" ให้ฟังนุ่มขึ้น',
    ],
  },
  greek: {
    day: (d) => `วันนี้เป็นวันที่ ${d} ของรอบพระจันทร์ ตามวิธีนับของยุโรปสมัยก่อน`,
    none: 'บทกวีไม่ได้บอกว่าวันนี้เหมาะกับงานอะไร',
    next: (date, line) => `วันถัดไปที่บทกวีพูดถึงคือ ${date} ${line}`,
    praise: 'บทกวีบอกไว้เองว่าใครๆ ก็ชมคนละวัน และมีน้อยคนที่รู้จริง',
    about: [
      'บทกวีชื่อ Works and Days ของเฮสิออด กวีชาวกรีกเมื่อราว 2,700 ปีก่อน ตอนท้ายบอกว่าวันไหนของเดือนเหมาะกับงานอะไร เป็นกฎที่เฮสิออดเขียนไว้ ยังไม่พบตำราเก่าเล่มอื่นที่บอกเหมือนกัน',
      'เดือนของกรีกเริ่มตอนจันทร์ดับ แอปหาวันจากตารางดวงจันทร์เดียวกับตำราดวงจันทร์ยุโรปยุคกลาง ข้อนี้แอปเลือกเอง เพราะบทกวีไม่ได้ให้ตารางไว้ ส่วนวันสุดท้ายของเดือนนับเป็นวันที่ 30 เสมอ',
      'คนแปลเห็นไม่ตรงกันอยู่บ้างบางวัน แอปใช้ตามที่ 2 ใน 3 ฉบับข้างล่างแปลเหมือนกัน',
    ],
  },
  unlucky: {
    yes: 'วันในปฏิทินเก่า',
    no: 'วันนี้ไม่ตรงกับ 24 วันในปฏิทินเก่า',
    marked: 'ปฏิทินบางเล่มของยุโรปยุคกลางถือว่าวันนี้ไม่ค่อยดีสำหรับเริ่มงานใหม่',
    meaning: 'เป็นเรื่องของการเริ่มงาน ไม่ได้พูดถึงคนที่เกิดวันนั้น',
    argued: 'แต่ก็มีคนไม่เห็นด้วย เมื่อราว 800 ปีก่อน นักปราชญ์ชื่อบาร์โทโลมิวชาวอังกฤษเขียนไว้ว่าไม่ต้องเลื่อนอะไรเลย',
    plans: 'ทำตามแผนได้เลย นัดหมอและกินยาตามปกติ',
    all: 'ดูทั้ง 24 วัน',
    date: (m, [a, b]) => `${m} วันที่ ${a} และ ${b}`,
    about: [
      'มาจากปฏิทินและรายการที่เขียนด้วยมือ เดือนละ 2 วัน ไม่ได้บอกเหตุผลไว้ชัดเจน',
      'แต่ละฉบับบอกไม่ตรงกันว่าควรเลี่ยงอะไร บางฉบับว่าอย่าเริ่มงาน บางฉบับพูดถึงการปลูกองุ่นและเก็บเกี่ยว บางฉบับพูดเฉพาะวิธีรักษาโรคในสมัยนั้น ซึ่งแอปไม่ได้นำมาแสดง',
      'เดือนธันวาคมต่างกันมากที่สุด ส่วนใหญ่เป็นวันที่ 12 และ 15 ตามที่ใช้ในแอป บางฉบับเป็นวันที่ 7 และ 22',
      'ตำราเก่าเรียกว่าวันอียิปต์ แต่ไม่ใช่รายการของอียิปต์โบราณ ความเชื่อนี้แยกต่างหาก ไม่เกี่ยวกับวันพระหรือเทศกาลที่ตรงวันกัน',
    ],
  },
}

export const OLD_EUROPE_WORDS = { en: EN, th: TH }

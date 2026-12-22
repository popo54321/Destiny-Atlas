// The words of the three Maya cards (ROADMAP J63), fetched with them. The rules on wording are in
// docs/world-2026/arts/maya/culture.md: say whose account each line is, never "the Maya say", never a
// horoscope or a zodiac, no word of the 2012 stories, and in Thai always ชาวมายา, since มายา alone
// means an illusion.
import { yearIn } from '../../i18n/dates.ts'
import { useWords } from '../../core/text/t.ts'
import { pick, type Lang } from '../../i18n/lang.ts'
import type { SpecialId } from '../../sections/small/mayaDays.ts'
import { SHORT_SIGNS } from '../../sections/small/mayaText.ts'
import type { MayaDay } from '../../sections/small/tzolkin.ts'
import { DAY_SIGNS } from '../../sections/small/tzolkinText.ts'

interface MayaWords {
  /** What the day's name means comes first; the number and name follow in small type. */
  head: (sign: string) => string
  name: (number: number, name: string) => string
  /** Today is the person's own Maya day. */
  todayIsYours: (today: string, next: string) => string
  born: string
  numberTitle: (n: number) => string
  numberNote: string
  notFixed: string
  next: (date: string) => string
  /** The day named is the next one: "9 E, the road". */
  afterDark: (day: string) => string
  noTime: (day: string) => string
  moreTitle: string
  fromFour: string
  fromTedlock: string
  subject: Record<'love' | 'work' | 'money' | 'family', string>
  notAdvice: string
  day: string
  suitsTitle: string
  fromZunil: string
  fromStudies: string
  respectTitle: string
  respect: readonly string[]
  detailsTitle: string
  names: (kiche: string, yucatec: string) => string
  count: string
  bands: string
  leftOut: string
  newer: string
  today: (number: number, name: string) => string
  newRound: (date: string) => string
  newRoundToday: (next: string) => string
  /** The today card. */
  todayHead: (date: string, sign: string) => string
  chooseTitle: string
  chooseLabel: string
  proposal: string
  chooseNote: string
  proposalNote: string
  propose: string
  marry: string
  zunil: (date: string) => string
  aheadTitle: string
  special: Record<SpecialId, string>
  allTitle: string
  kame: string
  /** The year card. */
  yearHead: (sign: string) => string
  yearName: (number: number, name: string, from: string, to: string) => string
  forAll: string
  nextYear: (number: number, name: string, sign: string, from: string, line: string) => string
  quiet: (from: string, to: string) => string
  yearFrom: readonly string[]
  yearDetails: readonly string[]
}

const EN: MayaWords = {
  head: (sign) => `Your day: ${sign}`,
  name: (n, name) => `${n} ${name}`,
  todayIsYours: (today, next) => `Today, ${today}, is your day. This pair of number and name comes round every 260 days. The next one is ${next}.`,
  born: 'What daykeepers in Zunil, Guatemala, say about people born on it',
  numberTitle: (n) => `Your number: ${n}`,
  numberNote: 'A big number isn’t luckier, and a small one isn’t unlucky. The number says how clearly the day’s character shows. It isn’t a lucky number.',
  notFixed: 'Your day shows things you can work on. It doesn’t fix who you are.',
  next: (date) => `Your day comes round again on ${date}.`,
  afterDark: (day) => `You were born after dark. Some Maya communities start the next day at nightfall, and would count your day as ${day}.`,
  noTime: (day) => `If you were born after dark, some communities would count the next day: ${day}.`,
  moreTitle: 'More about your day',
  fromFour: 'Four K’iche’ daykeepers, as summed up by a researcher',
  fromTedlock: 'In Momostenango in the 1970s, a researcher was told',
  subject: { love: 'Love', work: 'Work', money: 'Money', family: 'Family' },
  notAdvice: 'This is an old belief, not money advice.',
  day: 'What people do or ask for on this day',
  suitsTitle: 'What else the day is known for',
  fromZunil: 'Told by daykeepers in Zunil.',
  fromStudies: 'From the two studies of K’iche’ towns listed under “Where this comes from”.',
  respectTitle: 'A living tradition: whose count is this?',
  respect: [
    'It belongs to Maya peoples. The names and readings here come from K’iche’ communities in the highlands of Guatemala, where people use the count today. Other Maya peoples have their own names for the days and tell some of them differently.',
    'Daykeepers (ajq’ijab’) train for a long time to read the days, and use them for ceremonies, planting, and helping people decide. This is only an introduction. They know much more about each day than a page like this can hold.',
    'We aren’t Maya, and no Maya reader has checked this page yet. If you want to know more, start with the daykeepers’ own text, linked below.',
    'A council of Maya authorities in western Guatemala has asked people not to use their calendar in a “subjective, or apocalyptic way”. Other daykeepers have published the meanings of the days so that more people can know them.',
  ],
  detailsTitle: 'Where this comes from',
  names: (k, y) => `Your day’s name is ${k} in K’iche’ and ${y} in Yucatec Maya. Books often call the count Tzolk’in; K’iche’ people call it Cholq’ij.`,
  get count() {
    return `The number goes from 1 to 13 and the name through twenty, so each pair comes back after 260 days. Dates are matched so that 18 January ${yearIn(2025, 'en')} is 8 B’atz’, the day it was celebrated in Guatemala. The day changes at midnight, as two studies of Momostenango record, and the calendar date where you were born is used.`
  },
  bands: 'In Momostenango 1 to 5 are small days, 6 to 8 middle days and 9 to 13 big days. Chichicastenango counted 9 as a middle day. That the number shapes a person’s character comes from one study.',
  leftOut: 'We left out old lines about death, illness and crime, on every day.',
  newer: 'Some modern books and websites use a newer count, made up outside Maya communities. It gives a different day.',
  today: (n, name) => `Today is ${n} ${name}.`,
  newRound: (date) => `The next new round, 8 B’atz’, begins on ${date}.`,
  newRoundToday: (next) => `Today is 8 B’atz’, when a new round of 260 days begins. The one after it begins on ${next}.`,
  todayHead: (date, sign) => `${date}: ${sign}`,
  chooseTitle: 'When people there use a day',
  chooseLabel: 'What is the day for?',
  proposal: 'A marriage proposal, and the wedding',
  chooseNote: 'These are customs from Maya towns in Guatemala. We match days to subjects from what daykeepers and researchers have published. Any other day is fine too.',
  proposalNote: 'In the 1970s, families in Momostenango, Guatemala, often made a formal marriage proposal on a B’atz’ day with a low number. Aj and Aq’ab’al days were used too. The wedding came 40 days later, when the same day name returned with the next number. A ceremonial guide led the visit. These dates only show when the days fall. They don’t say how a marriage will go, and nobody should put off or call off a wedding over them.',
  propose: 'Proposal',
  marry: 'Wedding',
  zunil: (date) => `In Zunil, E days are for a first proposal. The next is ${date}. No wedding day goes with it.`,
  aheadTitle: 'Special days ahead',
  special: {
    round: 'A new round of the 260 days begins (8 B’atz’). New daykeepers are presented to their community.',
    women: 'A day that honours women’s work, kept in many Maya towns (9 B’atz’).',
    children: 'Children’s day, a time to be thankful for small children (1 Ajmaq).',
    quiet: 'Five quiet days before the K’iche’ new year.',
    year: 'New year for the K’iche’ and several other Maya peoples. Others begin a day or 40 days later.',
  },
  allTitle: 'What the twenty names mean',
  kame: 'The word comes from “death”. One study describes it as the time to rest after hard work. It is the name of a day, not a forecast.',
  yearHead: (sign) => `The year of ${sign}`,
  yearName: (n, name, from, to) => `${n} ${name} · ${from} to ${to}`,
  forAll: 'This is about the whole year, for everyone. It isn’t worked out from your birthday.',
  nextYear: (n, name, sign, from, line) => `Next comes the year of ${sign} (${n} ${name}), from ${from}. ${line}`,
  quiet: (from, to) => `The five days before it, ${from} to ${to}, are quiet ones.`,
  yearFrom: [
    'This comes from don Rigoberto Itzep of Momostenango, as told to Paul van den Akker, and from Barbara Tedlock’s study there in the 1970s. The advice is ours.',
    'Don Rigoberto was explaining how K’iche’ rulers once followed each other over four years. He wasn’t making a forecast.',
  ],
  yearDetails: [
    'The year has 365 days and no leap day, so it starts a day earlier about every four years. It takes the number and name of its first day, which can only be Kej, E, No’j or Iq’.',
    'This is the year as the K’iche’ count it. Some other Maya peoples start theirs a day or 40 days later. The new round on 8 B’atz’ is a different day, and people call that a new year too.',
  ],
}

const TH: MayaWords = {
  head: (sign) => `วันของคุณ: ${sign}`,
  name: (n, name) => `วัน ${n} ${name}`,
  todayIsYours: (today, next) => `วันนี้ ${today} ตรงกับวันเกิดของคุณตามปฏิทินของชาวมายา เลขกับชื่อคู่นี้เวียนมาทุก 260 วัน ครั้งต่อไปคือ${next}`,
  born: 'ผู้ดูแลปฏิทินเมืองซูนิล กัวเตมาลา พูดถึงคนที่เกิดวันแบบนี้ว่า',
  numberTitle: (n) => `เลขของวัน: ${n}`,
  numberNote: 'เลขมากไม่ได้แปลว่าโชคดีกว่า เลขน้อยก็ไม่ได้แปลว่าโชคร้าย เลขบอกแค่ว่านิสัยของวันนั้นเห็นชัดแค่ไหน และไม่ใช่เลขนำโชค',
  notFixed: 'วันเกิดบอกเรื่องที่เราฝึกให้ดีขึ้นได้ ไม่ได้กำหนดว่าเราต้องเป็นคนแบบไหน',
  next: (date) => `วันแบบเดียวกันจะเวียนมาอีกครั้ง${date}`,
  afterDark: (day) => `คุณเกิดหลังฟ้ามืด ชาวมายาบางชุมชนเริ่มวันใหม่ตั้งแต่ค่ำ จึงอาจนับเป็น${day}`,
  noTime: (day) => `ถ้าเกิดหลังฟ้ามืด บางชุมชนจะนับเป็นวันถัดไป คือ${day}`,
  moreTitle: 'อ่านเรื่องวันของคุณเพิ่ม',
  fromFour: 'สรุปจากคำบอกเล่าของผู้ดูแลปฏิทินชาวกิเช 4 คน โดยนักวิจัย',
  fromTedlock: 'นักวิจัยที่ไปเรียนในเมืองโมโมสเตนังโกช่วงปี ค.ศ. 1970–1979 บันทึกไว้ว่า',
  subject: { love: 'ความรัก', work: 'การงาน', money: 'การเงิน', family: 'ครอบครัว' },
  notAdvice: 'เป็นความเชื่อเก่า ไม่ใช่คำแนะนำเรื่องการเงิน',
  day: 'วันแบบนี้ผู้คนทำอะไรหรือขออะไร',
  suitsTitle: 'วันแบบนี้ยังเป็นวันของเรื่องอะไรอีก',
  fromZunil: 'เล่าโดยผู้ดูแลปฏิทินเมืองซูนิล',
  fromStudies: 'จากงานวิจัยเรื่องเมืองของชาวกิเช 2 เล่ม ดูชื่อได้ในหัวข้อข้อมูลจากไหน',
  respectTitle: 'ปฏิทินที่ยังมีคนใช้อยู่จริง เป็นของใคร',
  respect: [
    'เป็นของชาวมายา ชื่อวันและความหมายในหน้านี้มาจากชุมชนชาวกิเชบนที่สูงในกัวเตมาลา ซึ่งยังใช้ปฏิทินนี้อยู่ทุกวันนี้ ชาวมายากลุ่มอื่นมีชื่อวันของตัวเอง และบางวันก็เล่าไม่เหมือนกัน',
    'ผู้ดูแลปฏิทินคือคนที่เรียนมานานเพื่ออ่านปฏิทินนี้ให้คนในชุมชน เขาใช้กับพิธีกรรม การเพาะปลูก และช่วยคนตัดสินใจ หน้านี้เป็นแค่การแนะนำเบื้องต้น เขารู้เรื่องของแต่ละวันลึกกว่านี้มาก',
    'คนทำแอปไม่ใช่ชาวมายา และยังไม่มีชาวมายาช่วยตรวจหน้านี้ ถ้าอยากรู้มากกว่านี้ ลองเริ่มจากข้อความที่ผู้ดูแลปฏิทินเขียนเอง มีลิงก์อยู่ข้างล่าง',
    'สภาผู้นำชาวมายาทางตะวันตกของกัวเตมาลาเคยขอให้ผู้คนอย่าใช้ปฏิทินของพวกเขาตามใจตัวเองหรือเอาไปโยงกับวันสิ้นโลก ส่วนผู้ดูแลปฏิทินบางกลุ่มพิมพ์ความหมายของวันออกมาเอง เพื่อให้คนรู้จักมากขึ้น',
  ],
  detailsTitle: 'ข้อมูลจากไหน',
  names: (k, y) => `ชื่อวันของคุณ กิเช: ${k} · มายายูกาตัน: ${y}`,
  get count() {
    return `เลขนับจาก 1 ถึง 13 ส่วนชื่อวันมี 20 ชื่อ เลขกับชื่อคู่เดิมเลยเวียนกลับมาทุก 260 วัน แอปเทียบวันโดยให้วันที่ 18 ม.ค. ${yearIn(2025, 'th')} เป็นวัน 8 บัตซ์ ซึ่งเป็นวันที่กัวเตมาลาจัดพิธีจริง เปลี่ยนวันตอนเที่ยงคืน ตามที่งานวิจัย 2 เล่มบันทึกไว้ที่เมืองโมโมสเตนังโก และใช้วันที่ตามปฏิทินของที่ที่เกิด`
  },
  bands: 'ที่เมืองโมโมสเตนังโก เลข 1 ถึง 5 เป็นวันเล็ก 6 ถึง 8 เป็นวันกลาง และ 9 ถึง 13 เป็นวันใหญ่ ส่วนเมืองชิชิกัสเตนังโกนับเลข 9 เป็นวันกลาง เรื่องที่เลขมีผลกับนิสัยคนมาจากงานวิจัยเล่มเดียว',
  leftOut: 'แอปไม่ได้ใส่คำเก่าๆ เรื่องความตาย ความเจ็บป่วย และอาชญากรรม ไม่ว่าจะเป็นวันไหน',
  newer: 'หนังสือและเว็บสมัยใหม่บางแห่งใช้ปฏิทินที่คิดขึ้นใหม่นอกชุมชนชาวมายา ซึ่งให้วันไม่ตรงกับหน้านี้',
  today: (n, name) => `วันนี้ตรงกับวัน ${n} ${name}`,
  newRound: (date) => `รอบใหม่เริ่มที่วัน 8 บัตซ์ ซึ่งครั้งหน้าคือ${date}`,
  newRoundToday: (next) => `วันนี้เป็นวัน 8 บัตซ์ เริ่มรอบ 260 วันรอบใหม่ รอบถัดไปเริ่ม${next}`,
  todayHead: (date, sign) => `${date}: ${sign}`,
  chooseTitle: 'วันที่คนที่นั่นนิยมใช้',
  chooseLabel: 'จะเลือกวันไปทำอะไร',
  proposal: 'สู่ขอและแต่งงาน',
  chooseNote: 'เป็นธรรมเนียมของเมืองชาวมายาในกัวเตมาลา แอปจับคู่วันกับเรื่องต่างๆ จากที่ผู้ดูแลปฏิทินและนักวิจัยเขียนไว้ จะใช้วันอื่นก็ได้เหมือนกัน',
  proposalNote: 'ช่วงปี ค.ศ. 1970–1979 หลายครอบครัวในเมืองโมโมสเตนังโก ประเทศกัวเตมาลา ไปสู่ขอกันในวันบัตซ์ที่เลขน้อย บางครอบครัวใช้วันอัฆหรือวันอักอาบัล แล้วแต่งงานอีก 40 วันถัดมา ซึ่งเป็นวันชื่อเดิมที่เลขเพิ่มขึ้นหนึ่ง การไปสู่ขอมีผู้นำพิธีไปด้วย วันที่ในหน้านี้บอกแค่ว่าวันเหล่านั้นตรงกับวันไหน ไม่ได้บอกว่าชีวิตคู่จะเป็นอย่างไร และไม่ควรเลื่อนหรือยกเลิกงานแต่งเพราะเรื่องนี้',
  propose: 'สู่ขอ',
  marry: 'แต่งงาน',
  zunil: (date) => `ที่เมืองซูนิล วันเอเป็นวันเริ่มไปสู่ขอ ครั้งต่อไปคือ${date} ส่วนวันแต่งไม่มีกำหนด`,
  aheadTitle: 'วันสำคัญที่กำลังจะมาถึง',
  special: {
    round: 'เริ่มนับ 260 วันรอบใหม่ (วัน 8 บัตซ์) และเป็นวันแนะนำผู้ดูแลปฏิทินคนใหม่ให้ชุมชนรู้จัก',
    women: 'วันให้เกียรติงานของผู้หญิง (วัน 9 บัตซ์) หลายเมืองของชาวมายาจัดกันทุกรอบ',
    children: 'วันของเด็กๆ (วัน 1 อัฆมัก) ผู้คนขอบคุณที่มีลูกหลานตัวเล็กๆ',
    quiet: 'ห้าวันเงียบๆ ก่อนปีใหม่ของชาวกิเช',
    year: 'ปีใหม่ของชาวกิเชและชาวมายาอีกหลายกลุ่ม บางกลุ่มเริ่มช้ากว่านี้หนึ่งวันหรือ 40 วัน',
  },
  allTitle: 'ชื่อวันทั้ง 20 ชื่อแปลว่าอะไร',
  kame: 'ชื่อนี้มาจากคำว่าความตาย งานวิจัยเล่มหนึ่งอธิบายว่าเป็นช่วงพักหลังทำงานหนัก เป็นแค่ชื่อวัน ไม่ใช่คำทำนาย',
  yearHead: (sign) => `ปีของ${sign}`,
  yearName: (n, name, from, to) => `ปี ${n} ${name} · ${from} ถึง ${to}`,
  forAll: 'เรื่องนี้พูดถึงทั้งปีและเหมือนกันสำหรับทุกคน ไม่ได้คิดจากวันเกิด',
  nextYear: (n, name, sign, from, line) => `ปีถัดไปคือปีของ${sign} (${n} ${name}) เริ่ม${from} ${line}`,
  quiet: (from, to) => `5 วันก่อนขึ้นปีใหม่ คือ ${from} ถึง ${to} เป็นช่วงเงียบๆ`,
  yearFrom: [
    'มาจากดอน ริโกแบร์โต อิตเซป เมืองโมโมสเตนังโก ที่เล่าให้พอล ฟาน เดน อักเกอร์ฟัง และงานศึกษาของบาร์บารา เทดล็อก ในเมืองเดียวกันช่วงปี ค.ศ. 1970–1979 ส่วนคำแนะนำเป็นของแอป',
    'ดอน ริโกแบร์โต เล่าเรื่องนี้ตอนอธิบายว่าผู้ปกครองชาวกิเชสมัยก่อนผลัดกันขึ้นมาอย่างไรใน 4 ปี ไม่ได้ทำนายปีไหนไว้',
  ],
  yearDetails: [
    'ปีหนึ่งมี 365 วันและไม่มีวันที่ 29 ก.พ. มาเพิ่ม วันขึ้นปีจึงเร็วขึ้นหนึ่งวันทุก 4 ปีโดยประมาณ ชื่อปีมาจากเลขและชื่อของวันแรก ซึ่งเป็นได้แค่เกฆ เอ โนฆ หรืออิก',
    'นี่คือปีตามที่ชาวกิเชนับ ชาวมายาบางกลุ่มเริ่มช้ากว่านี้หนึ่งวันหรือ 40 วัน ส่วนรอบใหม่ในวัน 8 บัตซ์เป็นคนละวันกัน แต่ก็มีคนเรียกว่าปีใหม่เหมือนกัน',
  ],
}

const MAYA_WORDS = { en: EN, th: TH }
export const useMayaWords = () => useWords(MAYA_WORDS)

/** "B’atz’", "บัตซ์". */
export const signName = (sign: number, lang: Lang): string => (lang === 'th' ? DAY_SIGNS[sign].thai : DAY_SIGNS[sign].kiche)

/** "9 E, the road", "วัน 9 เอ (ถนน)": on their own, E and เอ look like a letter. */
export function dayText({ number, sign }: MayaDay, lang: Lang): string {
  const means = pick(SHORT_SIGNS[sign], lang)
  return lang === 'th' ? `วัน ${number} ${signName(sign, lang)} (${means})` : `${number} ${signName(sign, lang)}, ${means}`
}

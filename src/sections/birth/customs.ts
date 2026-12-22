// Birthday customs, careful ages and happy ages of the first six peoples (ROADMAP J105), beside what the
// two birth pages already had. Everybody else's stand in ./world/. Read docs/world-2026/sections/birthday-ages.md
// before adding one: nobody gets a bad birthday, and a careful year never speaks of illness, death or marriage.
import { Solar } from 'lunar-typescript'
import { addDays, type YMD } from '../../core/time/date.ts'
import { birthdayIn, runningAge } from '../../core/time/age.ts'
import { shortDate } from '../../i18n/dates.ts'
import type { Both, Source } from '../content.types.ts'
import { chineseNewYear, chineseYearOf } from './chong.ts'
import type { BirthCustom, Born } from './customTypes.ts'

const b = (en: string, th: string): Both => ({ en, th })
const s = (title: string, by: string, url: string): Source => ({ title, by, url })

/** A date in both languages. */
const dated = (d: YMD): Both => b(shortDate(d, 'en'), shortDate(d, 'th'))

// ---------- Birthday ----------

/** The month of the Chinese lunar calendar a day falls in, 1 to 12. A leap month counts as the month it repeats. */
export const lunarMonthOf = (d: YMD): number => Math.abs(Solar.fromYmd(d.year, d.month, d.day).getLunar().getMonth())

const FLOWERS: readonly Both[] = [
  b('plum blossom', 'ดอกบ๊วย'),
  b('apricot blossom', 'ดอกแอปริคอต'),
  b('peach blossom', 'ดอกท้อ'),
  b('peony', 'ดอกโบตั๋น'),
  b('pomegranate flower', 'ดอกทับทิม'),
  b('lotus', 'ดอกบัวหลวง'),
  b('hollyhock', 'ดอกฮอลลีฮ็อก'),
  b('osmanthus', 'ดอกหอมหมื่นลี้'),
  b('chrysanthemum', 'ดอกเบญจมาศ'),
  b('cotton rose', 'ดอกพุดตาน'),
  b('camellia', 'ดอกคามีเลีย'),
  b('narcissus', 'ดอกจุ๋ยเซียน'),
]

export const BIRTHDAY_CUSTOMS: readonly BirthCustom[] = [
  {
    id: 'chinese-month-flower',
    origins: ['chinese'],
    name: b('The flower of your month in China', 'ดอกไม้ประจำเดือนเกิดตามปฏิทินจีน'),
    term: b('十二花神, the twelve flower spirits', '十二花神 เทพดอกไม้ 12 เดือน'),
    says: b('In China each month of the lunar calendar has a flower of its own.', 'จีนมีดอกไม้ประจำเดือนครบทั้ง 12 เดือน นับตามปฏิทินจันทรคติ'),
    rows: FLOWERS.map((is, i) => ({ on: b(`Lunar month ${i + 1}`, `เดือน ${i + 1} จีน`), is })),
    find: ({ birth }) => [lunarMonthOf(birth) - 1],
    about: b(
      'In 1796 the poet Qu Bing invited twelve women poets to her house, and each played the spirit of one month’s flower. The flower belongs to the month and was never a reading of the people born in it. There are several lists, and they differ most in months 2, 3, 7 and 12. This is the common one.',
      'ค.ศ. 1796 กวีหญิงชื่อชีว์ปิ่งชวนกวีหญิง 12 คนมาที่บ้าน ให้แต่ละคนรับบทเป็นเทพดอกไม้คนละเดือน ดอกไม้เป็นของเดือน ไม่ได้ใช้ทำนายนิสัยคนเกิดเดือนนั้น มีหลายตำรา ต่างกันมากที่เดือน 2 3 7 และ 12 ที่ใช้ในหน้านี้คือแบบที่พบบ่อย',
    ),
    sources: [s('十二花仙', '维基百科', 'https://zh.wikipedia.org/wiki/十二花仙')],
  },
]

// ---------- Ages to take care ----------

/** The own-animal year (本命年) running or coming next: the birth animal's year and every twelfth after it. */
export function ownAnimalYear(birth: YMD, today: YMD): { now: boolean; year: number; from: YMD; to: YMD } {
  const born = chineseYearOf(birth)
  const running = chineseYearOf(today)
  const year = Math.max(born + 12, running + ((((born - running) % 12) + 12) % 12))
  return { now: year === running, year, from: chineseNewYear(year), to: addDays(chineseNewYear(year + 1), -1) }
}

export const CAREFUL_AGES: readonly BirthCustom[] = [
  {
    id: 'chinese-own-animal',
    origins: ['chinese'],
    name: b('China: the year of your own animal', 'จีน: ปีที่วนมาตรงกับปีนักษัตรของตัวเอง'),
    term: b('本命年 (běnmìngnián), the year of your own birth sign', '本命年 อ่านว่า เปิ่นมิ่งเหนียน แปลว่าปีนักษัตรของตัวเอง'),
    says: b('Every twelve years the animal you were born under comes round again, and Chinese people take that year gently. It is the year you turn 12, 24, 36, 48, 60 and so on.', 'ทุก 12 ปีจะวนมาถึงปีนักษัตรที่เราเกิด คนจีนถือว่าปีนั้นให้ค่อยๆ ไป ตรงกับปีที่อายุครบ 12 24 36 48 60 และบวกไปทีละ 12'),
    own: ({ birth }, today) => {
      const y = ownAnimalYear(birth, today)
      const [from, to] = [dated(y.from), dated(y.to)]
      return y.now ? b(`It is your own animal’s year now, until ${to.en}.`, `ตอนนี้อยู่ในปีนักษัตรของตัวเอง ถึง ${to.th}`) : b(`Yours comes next from ${from.en} to ${to.en}.`, `รอบต่อไปของคุณคือ ${from.th} ถึง ${to.th}`)
    },
    do: b('People wear something red, best of all if somebody else bought it for you.', 'คนจีนจะใส่ของสีแดง ถ้าเป็นของที่คนอื่นซื้อให้ยิ่งดี'),
    about: b(
      'The year runs from one Chinese New Year to the next. The clash-year page lists the same year as the one with your own animal, so there is no need to count it twice. Red belts, underwear and bracelets are the usual choice.',
      'นับจากตรุษจีนถึงตรุษจีนปีถัดไป เป็นปีเดียวกับปีคักในหน้าปีชง ไม่ต้องนับซ้ำสองรอบ ที่นิยมใส่คือเข็มขัด ชุดชั้นใน และกำไลสีแดง',
    ),
    sources: [s('本命年用英语怎么说?', 'China Daily (中国日报网)', 'https://language.chinadaily.com.cn/a/202401/02/WS6593d660a3105f21a507a2d0.html')],
  },
  {
    id: 'korean-nines',
    origins: ['korean'],
    name: b('Korea: ages that end in nine', 'เกาหลี: อายุที่ลงท้ายด้วยเลขเก้า'),
    term: b('아홉수 (ahopsu), the number nine', '아홉수 อ่านว่า อาฮบซู แปลว่าเลขเก้า'),
    says: b('9, 19, 29, 39 and so on: the last step before a new ten. Many Koreans leave moving house and other big changes for another year.', '9 19 29 39 ไปเรื่อยๆ เป็นปีสุดท้ายก่อนขึ้นหลักสิบใหม่ คนเกาหลีหลายคนรอให้พ้นปีนี้ก่อนค่อยย้ายบ้านหรือทำเรื่องใหญ่'),
    do: b('Finish what is half done, and start the next ten with a clear desk.', 'เก็บงานที่ค้างไว้ให้เสร็จ แล้วค่อยเริ่มเลขสิบใหม่แบบตัวเบาๆ'),
    about: b('Nobody knows where the custom came from. Experts the newspaper asked say no old book of astrology has it.', 'ไม่มีใครรู้ว่าความเชื่อนี้มาจากไหน ผู้รู้ที่หนังสือพิมพ์ไปถามบอกว่าไม่มีในตำราดวงเก่า'),
    small: 'careful-years',
    sources: [s('Why Koreans are wary of ages that end in 9', 'Korea JoongAng Daily', 'https://www.koreajoongangdaily.com/korea/99-problems-and-this-number-is-one-why-koreans-are-wary-of-ages-that-end-in-9/12922210')],
  },
]

// ---------- Ages to celebrate ----------

/** The birthday that completes an age. */
export const turns = (birth: YMD, age: number): YMD => birthdayIn(birth, birth.year + age)

/** The first of these ages the person hasn't lived through yet, and whether they are that age today. */
export function nextAge(birth: YMD, today: YMD, ages: readonly number[]): { age: number; now: boolean; on: YMD } | null {
  const full = runningAge(birth, today) - 1
  const age = ages.find((a) => a >= full)
  return age === undefined ? null : { age, now: age === full, on: turns(birth, age) }
}

/** "You are 60 now" or "You turn 60 on 15 Aug 2050", for the next of these ages. */
export const ageLine =
  (ages: readonly number[]) =>
  ({ birth }: Born, today: YMD): Both | null => {
    const n = nextAge(birth, today, ages)
    if (!n) return null
    const on = dated(n.on)
    return n.now ? b(`You are ${n.age} now. Happy year!`, `ตอนนี้คุณอายุ ${n.age} พอดี ยินดีด้วย`) : b(`You turn ${n.age} on ${on.en}.`, `คุณจะอายุครบ ${n.age} วันที่ ${on.th}`)
  }

/** The birthdays Japan celebrates; Korea and India share the first. The page says once when the person's next one is. */
export const LONG_LIFE_AGES = [60, 70, 77, 80, 88, 90, 99, 100] as const

export const HAPPY_AGES: readonly BirthCustom[] = [
  {
    id: 'japan-long-life',
    origins: ['japanese'],
    name: b('Japan: 60, 70, 77, 80, 88 and on to 100', 'ญี่ปุ่น: 60 70 77 80 88 ไปจนถึง 100'),
    term: b('還暦 (kanreki) at 60, 喜寿 (kiju) at 77, 米寿 (beiju) at 88', '還暦 คันเรกิ (60) 喜寿 คิจู (77) 米寿 เบจู (88)'),
    says: b('Families in Japan celebrate a parent’s or grandparent’s long life at each of these birthdays.', 'บ้านคนญี่ปุ่นจัดฉลองอายุยืนให้พ่อแม่ปู่ย่าตายายตอนอายุเท่านี้'),
    rows: [
      { on: b('60', '60'), is: b('The sixty-year calendar has gone all the way round. The old present is a red waistcoat like a baby’s, for starting again.', 'ปฏิทินรอบ 60 ปีวนครบรอบพอดี ของขวัญแบบเดิมคือเสื้อกั๊กสีแดงแบบเด็กทารก เพราะถือว่าได้เริ่มใหม่') },
      { on: b('70', '70'), is: b('Named after an old Chinese poem that says few people reach seventy.', 'ชื่อมาจากกลอนจีนเก่าที่บอกว่าน้อยคนจะอยู่ถึงเจ็ดสิบ') },
      { on: b('77', '77'), is: b('The year of joy: 喜 (joy), written quickly, looks like three sevens.', 'ปีแห่งความยินดี เพราะตัว 喜 (ยินดี) เวลาเขียนหวัดดูเหมือนเลขเจ็ดสามตัว') },
      { on: b('80', '80'), is: b('The umbrella year: the short way to write 傘 (umbrella) looks like 80.', 'ปีร่ม เพราะตัว 傘 (ร่ม) แบบย่อดูเหมือนเลข 80') },
      { on: b('88', '88'), is: b('The rice year: 米 (rice) comes apart into 八十八, which is 88.', 'ปีข้าว เพราะตัว 米 (ข้าว) แยกออกมาได้เป็น 八十八 คือ 88') },
      { on: b('90', '90'), is: b('The short way to write 卒 looks like 90.', 'ตัว 卒 แบบย่อดูเหมือนเลข 90') },
      { on: b('99', '99'), is: b('The white year: take one stroke from 百 (a hundred) and you have 白 (white).', 'ปีขาว เพราะตัว 百 (ร้อย) เอาออกหนึ่งขีดจะเหลือ 白 (ขาว)') },
      { on: b('100', '100'), is: b('A whole century.', 'ครบหนึ่งศตวรรษ') },
    ],
    do: b('Is somebody at home close to 60 or 77? Give them something red, or have everyone round for a meal.', 'ที่บ้านมีใครใกล้ 60 หรือ 77 ไหม หาของสีแดงให้สักชิ้น หรือชวนทุกคนมากินข้าวด้วยกัน'),
    about: b('Most of the names are jokes on how the number is written. People used to count by the old age, one more than the birthday age; many now go by the birthday.', 'ชื่อส่วนใหญ่เป็นการเล่นกับตัวหนังสือที่ใช้เขียนเลขนั้น เมื่อก่อนนับอายุแบบเดิมซึ่งมากกว่าอายุจริงหนึ่งปี ตอนนี้หลายบ้านนับตามวันเกิด'),
    sources: [
      s('Japanese Names for Milestone Ages from 60 to 100', 'nippon.com', 'https://www.nippon.com/en/japan-data/h01872/'),
      s('還暦', 'ウィキペディア', 'https://ja.wikipedia.org/wiki/還暦'),
    ],
  },
  {
    id: 'korea-sixty',
    origins: ['korean'],
    name: b('Korea: a feast at 60', 'เกาหลี: งานเลี้ยงใหญ่ตอนอายุ 60'),
    term: b('환갑 (hwangap), also 회갑 (hoegap)', '환갑 อ่านว่า ฮวันกับ บางคนเรียก 회갑 ฮเวกับ'),
    says: b('The year has the same name as the year you were born in. The children lay a big table, and couple by couple they offer a cup of wine and a bow.', 'ชื่อปีวนกลับมาตรงกับปีเกิด ลูกหลานจัดโต๊ะอาหารใหญ่ แล้วเข้าไปรินเหล้าคำนับให้ทีละคู่'),
    do: b('Ask your parents or grandparents what they would like to eat, and cook it with them.', 'ถามพ่อแม่หรือปู่ย่าตายายว่าอยากกินอะไร แล้วทำกินด้วยกัน'),
    about: b('It is the 60th birthday, 61 by the old Korean count. Grown children once dressed as little ones and played in front of their parents to make them laugh.', 'คือวันเกิดครบ 60 ปี ถ้านับแบบเกาหลีเดิมคืออายุ 61 เมื่อก่อนลูกที่โตแล้วจะแต่งตัวเป็นเด็กมาเล่นให้พ่อแม่หัวเราะ'),
    sources: [s('회갑상 (the 60th birthday table)', '한국민족문화대백과사전', 'https://encykorea.aks.ac.kr/Article/E0065432'), s('환갑', '위키백과', 'https://ko.wikipedia.org/wiki/환갑')],
  },
  {
    id: 'india-sixty',
    origins: ['indian'],
    name: b('India: married again at 60', 'อินเดีย: แต่งงานอีกครั้งตอนอายุ 60'),
    term: b('षष्ट्यब्दपूर्ति (shashtiabdapurti), sixty years completed', 'षष्ट्यब्दपूर्ति อ่านว่า ษัษฏยัพทปูรติ แปลว่าครบหกสิบปี'),
    says: b('In many Hindu families the children dress their parents as bride and groom and hold their wedding a second time.', 'หลายบ้านที่เป็นฮินดู ลูกๆ จะแต่งตัวให้พ่อแม่เป็นเจ้าบ่าวเจ้าสาว แล้วจัดงานแต่งให้อีกรอบ'),
    do: b('Look at your parents’ wedding photos with them and ask how they met.', 'เปิดรูปงานแต่งดูกับพ่อแม่ แล้วถามว่าเจอกันได้ยังไง'),
    about: b('The Hindu calendar gives each year a name from a list of sixty, so at 60 the name of your birth year comes back. A priest leads the ceremony.', 'ปฏิทินฮินดูมีชื่อปี 60 ชื่อวนไปเรื่อยๆ พอครบ 60 ปี ชื่อของปีเกิดจึงกลับมาอีกครั้ง พิธีนี้มีพราหมณ์เป็นคนทำ'),
    sources: [s('The start of a spiritual innings at 60', 'The Tribune (India)', 'https://www.tribuneindia.com/news/the-start-of-a-spiritual-innings-at-60-542584'), s('Shashthipurti', 'Wikipedia', 'https://en.wikipedia.org/wiki/Shashthipurti')],
  },
]

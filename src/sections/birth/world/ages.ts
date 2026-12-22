// Careful ages and ages to celebrate beyond the first six peoples (ROADMAP J105, docs/world-2026/sections/
// birthday-ages.md part 2, with the changes of gaps/charms-signs-dreams.md AG-01 and AG-02: the Kazakh and
// Roman ages are shown without dates, and never as "you are in it").
import { addDays, type YMD } from '../../../core/time/date.ts'
import { birthdayIn, runningAge } from '../../../core/time/age.ts'
import { BRANCHES } from '../../../core/ganzhi/index.ts'
import { shortDate } from '../../../i18n/dates.ts'
import { yearIn } from '../../../i18n/years.ts'
import type { Both, Source } from '../../content.types.ts'
import { animalOfYear, chineseNewYear } from '../chong.ts'
import type { BirthCustom } from '../customTypes.ts'
import { ageLine } from '../customs.ts'
import type { WorldBirth } from '../world.ts'

const b = (en: string, th: string): Both => ({ en, th })
const s = (title: string, by: string, url: string): Source => ({ title, by, url })
const num = (d: YMD) => d.year * 10000 + d.month * 100 + d.day

/** Tết, which can fall away from Chinese New Year because Vietnam's clock is an hour behind. In 1985 it came a month earlier. */
const tet = (year: number): YMD => (year === 1985 ? { year: 1985, month: 1, day: 21 } : chineseNewYear(year))
const vietnameseYearOf = (d: YMD): number => (num(d) < num(tet(d.year)) ? d.year - 1 : d.year)

/** The first of the three years for a birth year: Tiger for Rat, Dragon and Monkey, and so on round. */
const FIRST_OF_THREE = { 0: 2, 1: 11, 2: 8, 3: 5 } as const
/** Tam Tai (三災): the three years running or coming next, by the animal of the birth year alone. */
export function tamTai(birth: YMD, today: YMD): { now: 0 | 1 | 2 | 3; from: number } {
  const own = BRANCHES.indexOf(animalOfYear(vietnameseYearOf(birth)))
  const first = FIRST_OF_THREE[(own % 4) as 0 | 1 | 2 | 3]
  const running = vietnameseYearOf(today)
  const at = (((BRANCHES.indexOf(animalOfYear(running)) - first) % 12) + 12) % 12
  return at < 3 ? { now: (at + 1) as 1 | 2 | 3, from: running - at } : { now: 0, from: running + 12 - at }
}

/** Which of Solon's ten sevens a person is in, 0 to 9, or 10 once all are done. */
export const solonPart = (birth: YMD, today: YMD): number => Math.min(10, Math.floor((runningAge(birth, today) - 1) / 7))

const ages: BirthCustom[] = [
  {
    id: 'tibetan-own-animal',
    origins: ['tibetan'],
    name: b('Tibet: the year of your own animal', 'ทิเบต: ปีที่วนมาตรงกับปีนักษัตรของตัวเอง'),
    term: b('ལོ་སྐག (lo-kak)', 'ལོ་སྐག อ่านว่า โลกัก'),
    says: b('The same idea as China’s, counted by the Tibetan New Year: 13, 25, 37, 49, 61 and 73 by the old way of counting age.', 'คิดแบบเดียวกับจีน แต่เปลี่ยนปีที่ปีใหม่ทิเบต คืออายุ 13 25 37 49 61 และ 73 ตามการนับอายุแบบเดิม'),
    do: b('Hang up prayer flags, make up with somebody you fell out with, and give big plans more time to prepare.', 'แขวนธงมนต์ คืนดีกับคนที่เคยผิดใจกัน และเผื่อเวลาเตรียมงานใหญ่ให้มากขึ้น'),
    about: b('The old count makes you 1 at birth and a year older at every New Year. Tibetan astrologers look at more than this one year, so for them it is only a part of the picture.', 'การนับแบบเดิมถือว่าเกิดมาก็อายุ 1 แล้วเพิ่มทุกปีใหม่ โหรทิเบตดูอย่างอื่นประกอบด้วย ปีนี้จึงเป็นแค่ส่วนหนึ่ง'),
    sources: [
      s('Tibetan Astrology, The Tibet Journal 37:2, pages 68 to 70 (PDF)', 'Michael Erlewine, Library of Tibetan Works and Archives', 'https://dhomay.org/wp-content/uploads/2017/07/Tibet-Journal-2012-No.2.pdf'),
      s('The Year of the Wood Snake', 'Raven Cypress Wood', 'https://ravencypresswood.com/2025/01/25/the-twelve-animals-of-tibetan-astrology-the-snake-3/'),
    ],
  },
  {
    id: 'mushel',
    origins: ['kazakh', 'kyrgyz'],
    name: b('Kazakhstan and Kyrgyzstan: every twelfth year from 13', 'คาซัคสถานและคีร์กีซสถาน: ทุก 12 ปี เริ่มที่ 13'),
    term: b('мүшел жас (mushel zhas) in Kazakh, мүчөл (müchöl) in Kyrgyz', 'мүшел жас ในภาษาคาซัค мүчөл ในภาษาคีร์กีซ'),
    says: b('13, 25, 37, 49, 61 and on by twelves: the same numbers as the Thai list. The first is 13 because the months before birth are counted too.', '13 25 37 49 61 แล้วบวกไปทีละ 12 เลขเดียวกับของไทย รอบแรกเป็น 13 เพราะนับเดือนที่อยู่ในท้องแม่ด้วย'),
    do: b('Give away a piece of clothing you love, and leave long, hard trips for another year.', 'ยกเสื้อผ้าตัวโปรดให้คนอื่นสักตัว ส่วนทริปไกลที่เหนื่อยมากเก็บไว้ปีอื่น'),
    about: b('There are no dates here because families don’t agree when the year begins: on the birthday, at the spring New Year on 22 March, or at the New Year after the birthday.', 'หน้านี้ไม่บอกวันที่ เพราะแต่ละบ้านเริ่มนับไม่ตรงกัน บางบ้านเริ่มวันเกิด บางบ้านเริ่มปีใหม่ฤดูใบไม้ผลิวันที่ 22 มี.ค. บางบ้านเริ่มปีใหม่หลังวันเกิด'),
    sources: [
      s('Мүшел жас (the Kazakh years of care)', 'Informburo.kz', 'https://informburo.kz/kaz/elaynasy/qazaq-xalqy-museldi-nege-qaterli-zas-sanaidy'),
      s('Mushel zhas', 'e-history.kz', 'https://e-history.kz/en/news/show/8501'),
      s('Мүчөл', 'Кыргызча Википедия', 'https://ky.wikipedia.org/wiki/Мүчөл'),
    ],
  },
  {
    id: 'tam-tai',
    origins: ['vietnamese'],
    name: b('Vietnam: three years in a row', 'เวียดนาม: สามปีติดกัน'),
    term: b('Tam Tai (三災), “three troubles”', 'Tam Tai (三災) อ่านว่า ตามไต แปลว่าสามเรื่องกวนใจ'),
    says: b('By the animal of your birth year, three years in every twelve are for taking slowly.', 'ดูจากปีนักษัตรที่เกิด ทุก 12 ปีจะมี 3 ปีติดกันที่ให้ค่อยๆ ไป'),
    own: ({ birth }, today) => {
      const t = tamTai(birth, today)
      const [en, th] = (['en', 'th'] as const).map((l) => [yearIn(t.from, l), yearIn(t.from + 2, l)])
      return t.now ? b(`This is year ${t.now} of your three, ${en[0]} to ${en[1]}.`, `ตอนนี้เป็นปีที่ ${t.now} ในสามปีของคุณ คือปี ${th[0]} ถึง ${th[1]}`) : b(`Your next three are ${en[0]} to ${en[1]}.`, `สามปีรอบต่อไปของคุณคือปี ${th[0]} ถึง ${th[1]}`)
    },
    do: b('Start small in the first year, keep going in the second, and take your time finishing in the third.', 'ปีแรกเริ่มจากเรื่องเล็กๆ ปีที่สองทำต่อไปเรื่อยๆ ปีที่สามค่อยๆ เก็บงานให้จบ'),
    about: b('It comes to a quarter of all people at once. Each year begins at Tết, the Vietnamese New Year. Korea has the same three years under the name 삼재 (samjae), and begins them in early February.', 'ปีหนึ่งๆ จะมีคนอยู่ในช่วงนี้ราวหนึ่งในสี่ แต่ละปีเริ่มที่ปีใหม่เวียดนาม (เต๊ต) เกาหลีก็มีสามปีชุดเดียวกัน เรียกว่า 삼재 (ซัมแจ) แต่เริ่มปีตอนต้นเดือนกุมภาพันธ์'),
    small: 'careful-years',
    sources: [
      s('Tam tai là gì?', 'HoaTieu.vn', 'https://hoatieu.vn/tai-lieu/tam-tai-la-gi-204763'),
      s('삼재', '한국민족문화대백과사전', 'https://encykorea.aks.ac.kr/Article/E0026787'),
    ],
  },
  {
    id: 'roman-sevens',
    origins: ['ancient-roman', 'ancient-greek'],
    name: b('Rome and Greece: every seventh year', 'โรมันและกรีก: ทุกปีที่เจ็ด'),
    term: b('annus climactericus, the “step of the ladder” year', 'annus climactericus แปลว่าปีที่เป็นขั้นบันได'),
    says: b('21, 42, 63 and 84 had the most attention, and the 63rd year most of all: seven times nine.', 'ปีที่ 21 42 63 และ 84 คนให้ความสำคัญที่สุด โดยเฉพาะปีที่ 63 เพราะเป็นเจ็ดคูณเก้า'),
    do: b('Write to somebody you love. In AD 1 the emperor Augustus wrote to his grandson Gaius, glad to have come through his 63rd year.', 'เขียนถึงคนที่คุณรัก ค.ศ. 1 จักรพรรดิออกัสตัสเขียนจดหมายไปหาหลานชื่อไกอุส ดีใจที่ผ่านปีที่ 63 มาได้'),
    about: b('The 63rd year runs from the 62nd birthday to the 63rd, like going on 63 in Thailand. Other writers chose 49 (seven sevens) or 81 (nine nines).', 'ปีที่ 63 คือช่วงตั้งแต่วันเกิดครบ 62 ถึงครบ 63 เหมือนอายุย่าง 63 ของไทย นักเขียนบางคนเลือก 49 (เจ็ดคูณเจ็ด) หรือ 81 (เก้าคูณเก้า) แทน'),
    sources: [
      s('Attic Nights 15.7 (2nd century AD)', 'Aulus Gellius', 'https://archive.org/details/atticnightsofaul0003unse'),
      s('De Die Natale (AD 238)', 'Censorinus', 'https://elfinspell.com/ClassicalTexts/Maude/Censorinus/DeDieNatale-Part1.html'),
    ],
  },
  {
    id: 'solon-sevens',
    origins: ['ancient-greek'],
    name: b('Athens: what each seven years is for', 'เอเธนส์: เจ็ดปีแต่ละช่วงมีไว้ทำอะไร'),
    says: b('Around 600 BC the poet and lawgiver Solon divided life into ten parts of seven years.', 'ราว 600 ปีก่อนคริสต์ศักราช โซลอน กวีและคนออกกฎหมายของเอเธนส์ แบ่งชีวิตเป็นสิบช่วง ช่วงละเจ็ดปี'),
    rows: [
      { on: b('Age 0 to 6', 'อายุ 0–6'), is: b('growing', 'เติบโต') },
      { on: b('Age 7 to 13', 'อายุ 7–13'), is: b('the first signs of growing up', 'เริ่มเห็นแววว่าโต') },
      { on: b('Age 14 to 20', 'อายุ 14–20'), is: b('turning into yourself', 'ค่อยๆ เป็นตัวของตัวเอง') },
      { on: b('Age 21 to 27', 'อายุ 21–27'), is: b('your strongest years', 'ช่วงที่แรงดีที่สุด') },
      { on: b('Age 28 to 34', 'อายุ 28–34'), is: b('thinking about a home and family, if you want one', 'คิดเรื่องบ้านและครอบครัว ถ้าอยากมี') },
      { on: b('Age 35 to 41', 'อายุ 35–41'), is: b('a clear mind that has lost its taste for foolish things', 'มองอะไรชัดขึ้น ไม่อยากทำเรื่องไม่เข้าท่าแล้ว') },
      { on: b('Age 42 to 48', 'อายุ 42–48'), is: b('your best years for thinking and speaking', 'ช่วงที่คิดและพูดได้ดีที่สุด') },
      { on: b('Age 49 to 55', 'อายุ 49–55'), is: b('still your best years for thinking and speaking', 'ยังเป็นช่วงที่คิดและพูดได้ดีที่สุด') },
      { on: b('Age 56 to 62', 'อายุ 56–62'), is: b('gentler, and still able', 'ใจเย็นลง และยังทำได้อีกมาก') },
      { on: b('Age 63 to 69', 'อายุ 63–69'), is: b('a full life, by Solon’s measure', 'เป็นชีวิตที่เต็มแล้วในสายตาโซลอน') },
    ],
    find: ({ birth }, today) => {
      const part = solonPart(birth, today)
      return part < 10 ? [part] : []
    },
    own: ({ birth }, today) => (solonPart(birth, today) < 10 ? null : b('You have finished all ten of Solon’s sevens. Every year from here is a bonus.', 'คุณผ่านครบสิบช่วงของโซลอนแล้ว ทุกปีจากนี้คือกำไร')),
    about: b('The lines are shortened from his poem. He wrote about men, but they do for anyone. These are not years to be careful in; they stand here because they answer the same question of what an age is for.', 'ข้อความย่อมาจากกลอนของเขา เขาเขียนถึงผู้ชายแต่ใช้ได้กับทุกคน ไม่ใช่ปีที่ต้องระวัง ใส่ไว้ตรงนี้เพราะบอกเหมือนกันว่าแต่ละวัยเหมาะกับอะไร'),
    sources: [
      s('Solon’s ten ages, in a new translation', 'Sententiae Antiquae', 'https://sententiaeantiquae.com/2022/09/16/solon-family-physician/'),
      s('Solon of Athens', 'California State University, Northridge', 'https://www.csun.edu/~hcfll004/solon.html'),
    ],
  },
]

/** 77 years, 7 months and 7 days from a birth date: the years first, then the months, then the days. */
export function longAge(birth: YMD, n: 77 | 88 | 99): YMD {
  const k = n / 11
  const y = birthdayIn(birth, birth.year + n)
  const m = y.month - 1 + k
  const at = { year: y.year + Math.floor(m / 12), month: (m % 12) + 1 }
  // A day the month doesn't have (31 June) stands at its last day.
  const last = new Date(Date.UTC(at.year, at.month, 0)).getUTCDate()
  return addDays({ ...at, day: Math.min(y.day, last) }, k)
}

const happy: BirthCustom[] = [
  {
    id: 'newar-janko',
    origins: ['newar'],
    name: b('Nepal: a chariot ride at 77', 'เนปาล: นั่งรถแห่ตอนอายุ 77'),
    term: b('janko or janku; the first is called bhimaratha', 'จังโก ครั้งแรกเรียกว่าภีมรถะ'),
    says: b('When a grandparent is 77 years, 7 months and 7 days old, Newar families in the Kathmandu valley pull them round the town in a decorated chariot.', 'พอปู่ย่าตายายอายุ 77 ปี 7 เดือน 7 วัน ชาวเนวาร์ในหุบเขากาฐมาณฑุจะให้ท่านนั่งรถประดับดอกไม้ แล้วลูกหลานช่วยกันลากไปรอบเมือง'),
    own: ({ birth }, today) => {
      const n = ([77, 88, 99] as const).find((x) => num(longAge(birth, x)) >= num(today))
      if (!n) return null
      const d = longAge(birth, n)
      const k = n / 11
      return b(`You will be ${n} years, ${k} months and ${k} days old around ${shortDate(d, 'en')}.`, `คุณจะอายุ ${n} ปี ${k} เดือน ${k} วัน ราว ${shortDate(d, 'th')}`)
    },
    do: b('Do you have a grandparent who is about 77? Ask them how they would like to celebrate.', 'ที่บ้านมีผู้ใหญ่อายุราว 77 ไหม ลองถามท่านดูว่าอยากฉลองแบบไหน'),
    about: b('From that day the elder is honoured almost as a god. More follow at about 82, at 88 years, 8 months and 8 days, and at 99. Families go by the lunar calendar, so the day here is only close.', 'ตั้งแต่วันนั้นลูกหลานจะเคารพท่านราวกับเป็นเทพ มีอีกครั้งตอนราว 82 ตอน 88 ปี 8 เดือน 8 วัน และตอน 99 แต่ละบ้านนับตามปฏิทินจันทรคติ วันที่ในหน้านี้จึงเป็นแค่วันใกล้เคียง'),
    sources: [
      s('Celebrating 77 Years, 7 Months, and 7 Days', 'Rubin Museum of Himalayan Art', 'https://rubinmuseum.org/celebrating-77-years-7-months-and-7-days/'),
      s('Long live tradition', 'Nepali Times', 'https://nepalitimes.com/news/long-live-tradition'),
    ],
  },
  {
    id: 'danish-cinnamon',
    origins: ['danish'],
    name: b('Denmark: cinnamon at 25', 'เดนมาร์ก: โดนโรยอบเชยตอนอายุ 25'),
    says: b('Friends cover you from head to toe in cinnamon in the street if you turn 25 single, and in pepper at 30.', 'ใครอายุครบ 25 แล้วยังโสด เพื่อนๆ จะพาออกไปโรยผงอบเชยใส่ทั้งตัวกลางถนน พออายุ 30 จะเปลี่ยนเป็นพริกไทย'),
    own: ageLine([25, 30]),
    about: b('It is a joke among friends. Danes also bring the cake to work or school themselves on their birthday, to share the good mood.', 'เป็นการแกล้งกันสนุกๆ ในหมู่เพื่อน อีกอย่างคือคนเดนมาร์กจะเอาเค้กไปเลี้ยงเพื่อนที่ทำงานหรือที่โรงเรียนเองในวันเกิด'),
    sources: [s('Danish traditions', 'VisitDenmark', 'https://www.visitdenmark.com/denmark/things-do/danish-culture/danish-traditions')],
  },
]

export default { ages, happy } satisfies Partial<WorldBirth>

// Colours that are nobody's own luck (ROADMAP J107): the colours of a festival, and lists that give each day
// of the week a colour. They stand under their own heading on the wallpaper page (Po, 22 December 2026) and
// need no birth date. Research and reasons: docs/world-2026/sections/numbers-colours.md, part 2.
//
// - Never call one of these lucky for the reader, and never say a week list is for the day you were born.
// - The Persian list is the colours alone, without the poem it comes from (Po). Don't add its verses.
// - Don't say that the Khmer or the Thai list was borrowed from the other.
import { sw, type Swatch } from '../../lucky/lucky.ts'
import { addDays, isoOf, type YMD } from '../../core/time/index.ts'
import type { Both, Source } from '../../sections/content.types.ts'
import { festivalDates } from '../../sections/festivals/dates.ts'
import type { OriginId } from '../../systems/regions.ts'

interface SetBase {
  id: string
  origins: OriginId[]
  names: Both
  /** Whose it is, and whether people live by it or it is a story. */
  note: Both
  sources: Source[]
}
export interface FestivalSet extends SetBase {
  kind: 'festival'
  colours: Swatch[]
  /** The month it is kept in: the nearest one ahead stands first. */
  month: number
}
export interface WeekSet extends SetBase {
  kind: 'week'
  /** One colour a day, 0 Sunday to 6 Saturday. */
  week: Swatch[]
  /** Only offered from two weeks before this festival until it ends. */
  only?: 'navaratri'
}
export type ColourSet = FestivalSet | WeekSet

const b = (en: string, th: string): Both => ({ en, th })

const RED = sw('#c8312b', 'red', 'แดง')
const WHITE = sw('#f4f1ea', 'white', 'ขาว')
const YELLOW = sw('#e8c547', 'yellow', 'เหลือง')
const GOLD = sw('#e0a52b', 'gold', 'ทอง')
const ORANGE = sw('#e0822b', 'orange', 'ส้ม')
const GREEN = sw('#2f8a4f', 'green', 'เขียว')
const BLUE = sw('#2f5fa0', 'blue', 'น้ำเงิน')
const PURPLE = sw('#6b3fa0', 'purple', 'ม่วง')
const BLACK = sw('#1d1d22', 'black', 'ดำ')

const NEW_YEAR_LATIN: Source = { title: 'Welcome the New Year with these joyful traditions from Latin America', by: 'Global Voices', year: 2022, url: 'https://globalvoices.org/2022/12/29/welcome-the-new-year-with-these-joyful-traditions-from-latin-america/' }

export const SETS: readonly ColourSet[] = [
  {
    id: 'new-year-yellow',
    kind: 'festival',
    month: 12,
    origins: ['mexican', 'ecuadorian', 'peruvian', 'chilean'],
    names: b('New Year in Latin America: yellow', 'ปีใหม่แบบลาตินอเมริกา สีเหลือง'),
    note: b('In Colombia, Ecuador, Venezuela, Chile, Mexico and Peru, people put on something yellow for New Year’s Eve, for the sun, a new start and money.', 'คนโคลอมเบีย เอกวาดอร์ เวเนซุเอลา ชิลี เม็กซิโก และเปรู ใส่อะไรสีเหลืองสักชิ้นคืนส่งท้ายปี สื่อถึงดวงอาทิตย์ การเริ่มใหม่ และเงินทอง'),
    colours: [YELLOW, GOLD],
    sources: [NEW_YEAR_LATIN],
  },
  {
    id: 'new-year-white',
    kind: 'festival',
    month: 12,
    origins: ['brazilian'],
    names: b('New Year in Brazil: white', 'ปีใหม่แบบบราซิล สีขาว'),
    note: b(
      'Brazilians wear white on New Year’s Eve. It spread in the 1970s from the followers of Candomblé, who were on Copacabana beach with offerings for Iemanjá, a sea goddess first honoured by the Yoruba of Nigeria. The pale blue is our addition, for the sea.',
      'คนบราซิลใส่สีขาวคืนส่งท้ายปี เริ่มนิยมในช่วง ค.ศ. 1970 จากผู้นับถือกันดงแบล ที่มาไหว้เยมันจา เทพีแห่งทะเลของชาวโยรูบาในไนจีเรีย บนหาดโกปากาบานา ส่วนสีฟ้าอ่อนแอปเติมให้เอง แทนสีทะเล',
    ),
    colours: [WHITE, sw('#bcd9ea', 'pale blue', 'ฟ้าอ่อน')],
    sources: [{ title: 'A origem dos rituais de Réveillon do Brasil', by: 'Correio Braziliense', year: 2024, url: 'https://www.correiobraziliense.com.br/mundo/2024/12/7023509-a-origem-dos-rituais-de-reveillon-do-brasil.html' }],
  },
  {
    id: 'new-year-red',
    kind: 'festival',
    month: 12,
    origins: ['spanish'],
    names: b('New Year in Spain: red', 'ปีใหม่แบบสเปน สีแดง'),
    note: b('In Spain people wear something red on New Year’s Eve, for love in the year ahead.', 'คนสเปนใส่อะไรสีแดงสักชิ้นคืนส่งท้ายปี ขอให้ปีหน้าสมหวังเรื่องความรัก'),
    colours: [RED],
    sources: [NEW_YEAR_LATIN],
  },
  {
    id: 'chinese-new-year',
    kind: 'festival',
    month: 1,
    origins: ['chinese'],
    names: b('Chinese New Year: red and gold', 'ตรุษจีน สีแดงและทอง'),
    note: b('Red stands for life and happiness, and gold for wealth. Homes hang red and gold banners by the door.', 'สีแดงแทนความมีชีวิตชีวาและความสุข สีทองแทนความมั่งคั่ง หลายบ้านจึงติดป้ายคำอวยพรสีแดงทองไว้ที่ประตู'),
    colours: [RED, GOLD],
    sources: [{ title: 'Chinese New Year', by: 'Education Bureau, Hong Kong', url: 'https://www.edb.gov.hk/attachment/en/curriculum-development/kla/eng-edu/Chi_Fest/ChineseNewYear/TimeToThinkA.html' }],
  },
  {
    id: 'march-thread',
    kind: 'festival',
    month: 3,
    origins: ['bulgarian', 'romanian', 'north-macedonian'],
    names: b('The March thread: red and white', 'ด้ายรับฤดูใบไม้ผลิ สีแดงและขาว'),
    note: b('On 1 March people in Bulgaria, Romania, Moldova and North Macedonia give each other a red and white thread, and wear it until spring shows.', 'วันที่ 1 มีนาคม คนบัลแกเรีย โรมาเนีย มอลโดวา และมาซิโดเนียเหนือให้ด้ายแดงขาวแก่กัน แล้วใส่ไว้จนเห็นสัญญาณของฤดูใบไม้ผลิ'),
    colours: [RED, WHITE],
    sources: [{ title: 'Cultural practices associated to the 1st of March', by: 'UNESCO', year: 2017, url: 'https://ich.unesco.org/en/RL/cultural-practices-associated-to-the-1st-of-march-01287' }],
  },
  {
    id: 'diwali',
    kind: 'festival',
    month: 10,
    origins: ['indian'],
    names: b('Diwali: marigold orange and yellow', 'ดิวาลี สีส้มและเหลืองของดาวเรือง'),
    note: b('For Diwali, India’s festival of lights, homes hang garlands of orange and yellow marigolds in the doorway.', 'ช่วงดิวาลี เทศกาลแห่งแสงสว่างของอินเดีย แต่ละบ้านแขวนพวงดาวเรืองสีส้มและเหลืองไว้ที่ประตู'),
    colours: [ORANGE, YELLOW],
    sources: [{ title: 'How the soulful marigold became an icon, from Mexico to India', by: 'National Geographic', year: 2022, url: 'https://www.nationalgeographic.com/history/article/how-the-marigold-became-a-global-icon-from-mexico-to-india' }],
  },
  {
    id: 'navaratri-days',
    kind: 'week',
    only: 'navaratri',
    origins: ['indian'],
    names: b('Navaratri: the colour of the day', 'นวราตรี สีประจำแต่ละวัน'),
    note: b(
      'In Mumbai, women dress in one colour together on each day of Navaratri. A newspaper there started it. The list follows the weekdays for the first seven days. Days eight and nine change every year, so check that year’s list for them.',
      'ช่วงนวราตรี ผู้หญิงในมุมไบใส่สีเดียวกันในแต่ละวัน หนังสือพิมพ์ที่นั่นเป็นผู้เริ่ม 7 วันแรกสีตรงกับวันในสัปดาห์ ส่วนวันที่ 8 และ 9 เปลี่ยนทุกปี ให้ดูรายการของปีนั้น',
    ),
    week: [ORANGE, WHITE, RED, sw('#2f5fa0', 'royal blue', 'น้ำเงินสด'), YELLOW, GREEN, sw('#8b8d94', 'grey', 'เทา')],
    sources: [
      { title: 'Navratri nine colors, 2027', by: 'Drik Panchang', url: 'https://www.drikpanchang.com/navratri/colors/navratri-nine-colors.html?year=2027' },
      { title: 'Ladies, a marketing gimmick controls your clothes during Navratri!', by: 'The Quint', url: 'https://www.thequint.com/voices/blogs/ladies-a-marketing-gimmick-controls-your-clothes-during-navratri-maharashtra-times' },
    ],
  },
  {
    id: 'khmer-week',
    kind: 'week',
    origins: ['khmer'],
    names: b('Cambodia: the colour of the day', 'สีประจำวันแบบกัมพูชา'),
    note: b('In Cambodia, traditional cloth is worn in the colour of the day. For Saturday some lists give dark brown instead.', 'คนกัมพูชานุ่งผ้าพื้นเมืองตามสีประจำวัน ส่วนวันเสาร์ บางตำราใช้สีน้ำตาลเข้ม'),
    week: [RED, sw('#e0962b', 'dark yellow', 'เหลืองเข้ม'), PURPLE, sw('#a9c46c', 'light green', 'เขียวอ่อน'), GREEN, BLUE, sw('#4e2a59', 'dark purple, like a ripe java plum', 'ม่วงลูกหว้า')],
    sources: [
      { title: 'ពណ៌សំលៀកបំពាក់ខ្មែរទៅតាមថ្ងៃ', by: 'Phin Sreynet', url: 'https://phinsreynetkohkong.blogspot.com/p/blog-page.html' },
      { title: 'The seven colours of the traditional sampot', by: 'Phoenix Voyages', url: 'https://phoenixvoyages.com/?p=1136' },
    ],
  },
  {
    id: 'heralds-week',
    kind: 'week',
    origins: ['english'],
    names: b('England: the planets’ colours', 'สีดาวประจำวันแบบอังกฤษ'),
    note: b('Around 1600 a few English makers of coats of arms named their colours after the planets. We matched each planet to its own day of the week.', 'ราว ค.ศ. 1600 นักออกแบบตราประจำตระกูลอังกฤษบางคนเรียกสีบนตราตามชื่อดาว แอปจับคู่ดาวแต่ละดวงกับวันของดาวนั้นให้'),
    week: [GOLD, sw('#b8bcc4', 'silver', 'เงิน'), RED, PURPLE, BLUE, GREEN, BLACK],
    sources: [{ title: 'A Glossary of Terms Used in Heraldry: Tincture', by: 'James Parker', url: 'https://drawshield.net/reference/parker/t/tincture.html' }],
  },
  {
    id: 'persian-week',
    kind: 'week',
    origins: ['iranian'],
    names: b('Persia: seven days, seven colours', 'เจ็ดวันเจ็ดสีแบบเปอร์เซีย'),
    note: b('An old Persian list, from about 1197, that gives each day a planet and a colour. It comes from a tale and says nothing about what to wear.', 'รายการสีเก่าแก่ของเปอร์เซีย ราว ค.ศ. 1197 ให้แต่ละวันมีดาวและสีประจำ มาจากเรื่องเล่า และไม่ได้บอกว่าต้องใส่สีอะไร'),
    week: [YELLOW, sw('#8fb59a', 'silvery green', 'เขียวเงิน'), RED, sw('#35a7a5', 'turquoise', 'ฟ้าเทอร์ควอยซ์'), sw('#c9a27e', 'sandalwood brown', 'น้ำตาลไม้จันทน์'), WHITE, BLACK],
    sources: [
      { title: 'The Haft Paikar (The Seven Beauties)', by: 'C. E. Wilson (translator)', year: 1924, url: 'https://archive.org/details/in.ernet.dli.2015.500281' },
      { title: 'Haft Peykar', by: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Haft_Peykar' },
    ],
  },
]

/** How long before its festival a list that belongs to one is offered. */
const EARLY = 14

/** The sets to offer on a day: the reader's own peoples first, then the festivals by which comes next. */
export function setsOn(day: YMD, shown: readonly OriginId[]): ColourSet[] {
  const iso = isoOf(day)
  const open = SETS.filter((s) => s.kind !== 'week' || !s.only || festivalDates(s.only, day.year).some((d) => isoOf(addDays(d.start, -EARLY)) <= iso && iso <= isoOf(d.end ?? d.start)))
  const away = (s: ColourSet) => (s.origins.some((o) => shown.includes(o)) ? 0 : 100) + (s.kind === 'festival' ? (s.month - day.month + 12) % 12 : 0)
  return open.sort((x, y) => away(x) - away(y))
}

/** Which of ทักษา's planets (1 the Sun to 8 Rahu) each shade here would belong to in the Thai list. White and silver belong to none. */
const THAI_FAMILY: Readonly<Record<string, number>> = {
  '#c8312b': 1, '#e8c547': 2, '#e0a52b': 2, '#e0962b': 2, '#2f8a4f': 4, '#a9c46c': 4, '#8fb59a': 4, '#e0822b': 5, '#c9a27e': 5,
  '#2f5fa0': 6, '#bcd9ea': 6, '#35a7a5': 6, '#6b3fa0': 7, '#4e2a59': 7, '#1d1d22': 7, '#8b8d94': 8,
}
/** Whether a set's colours have one of the colour a Thai reader is told to skip (its planet's number). */
export const clashes = (colours: readonly Swatch[], avoid: number): boolean => colours.some((c) => THAI_FAMILY[c.hex] === avoid)

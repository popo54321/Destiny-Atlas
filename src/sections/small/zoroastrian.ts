// The thirty named days of the Zoroastrian month (ROADMAP J108, docs/world-2026/gaps/persia-turkic.md
// part 1). Po's decision: the name of the day, what it stands for and what two old guides say it suits.
// No birth reading, no good or bad days, no colours, no weddings, and nobody is called anyone's guardian:
// days 1, 8, 15 and 23 bear the name of God. The five or six days at the year's end get no more than that.
import type { YMD } from '../../core/time/date.ts'
import type { Both, Source } from '../content.types.ts'

export type ZoroCalendar = 'fasli' | 'shahanshahi' | 'qadimi'
export const ZORO_CALENDARS: readonly ZoroCalendar[] = ['fasli', 'shahanshahi', 'qadimi']

const num = (y: number, m: number, d: number) => Date.UTC(y, m - 1, d) / 86_400_000
/** A New Year of each calendar with no leap day (Avesta.org's calendar page). */
const NEW_YEAR = { shahanshahi: num(2021, 8, 16), qadimi: num(2021, 7, 17) }

/** Day 1 to 30 of month 1 to 12, or month 0 for the days that close the year (1 to 5, or 6 before a Fasli leap year's end). */
export function zoroDay({ year, month, day }: YMD, calendar: ZoroCalendar): { month: number; day: number } {
  const at = num(year, month, day)
  const since = calendar === 'fasli' ? at - (at < num(year, 3, 21) ? num(year - 1, 3, 21) : num(year, 3, 21)) : (((at - NEW_YEAR[calendar]) % 365) + 365) % 365
  return since >= 360 ? { month: 0, day: since - 359 } : { month: Math.floor(since / 30) + 1, day: (since % 30) + 1 }
}

export interface ZoroDay {
  name: Both
  stands: Both
  suits: Both
}
const d = (name: string, th: string, stands: [string, string], suits: [string, string]): ZoroDay => ({ name: { en: name, th }, stands: { en: stands[0], th: stands[1] }, suits: { en: suits[0], th: suits[1] } })
const CREATOR: [string, string] = ['God, the Creator', 'พระผู้สร้าง']

export const ZORO_DAYS: readonly ZoroDay[] = [
  d('Ohrmazd', 'ออร์มาซด์', CREATOR, ['Going into a new home for the first time', 'เข้าบ้านใหม่ครั้งแรก']),
  d('Vohuman', 'โวฮูมาน', ['A good mind', 'ใจที่ดี'], ['Meetings, asking advice, wearing new clothes', 'ประชุม ขอคำแนะนำ และใส่เสื้อผ้าใหม่']),
  d('Ardwahisht', 'อาร์ดวาฮิชต์', ['The best truth, and fire', 'ความจริงสูงสุด และไฟ'], ['Making peace', 'คืนดีกัน']),
  d('Shahrewar', 'ชาห์เรวาร์', ['Good rule, and metals', 'การปกครองที่ดี และโลหะ'], ['Forgiving, and helping people in need', 'ให้อภัย และช่วยคนที่ลำบาก']),
  d('Spandarmad', 'สปันดาร์มัด', ['Devotion, and the earth', 'ความศรัทธา และแผ่นดิน'], ['Working the land', 'ทำไร่ทำสวน']),
  d('Hordad', 'ฮอร์ดาด', ['Wholeness, and water', 'ความครบถ้วน และน้ำ'], ['Cleaning up and clearing water channels', 'ทำความสะอาด และลอกทางน้ำ']),
  d('Amurdad', 'อามูร์ดาด', ['Life without end, and plants', 'ชีวิตที่ไม่สิ้นสุด และพืช'], ['Planting trees, resting, taking stock of what you have', 'ปลูกต้นไม้ พักผ่อน และดูว่าตัวเองมีอะไรอยู่บ้าง']),
  d('Day-pa-Adar', 'เดย์ปาอาดาร์', CREATOR, ['Learning, giving, washing your hair', 'เรียนรู้ แบ่งปัน และสระผม']),
  d('Adar', 'อาดาร์', ['Fire', 'ไฟ'], ['Going for a walk, and giving', 'ออกไปเดินเล่น และแบ่งปัน']),
  d('Aban', 'อาบัน', ['The waters', 'สายน้ำ'], ['Planting. On work with water the guides disagree', 'ปลูกพืช ส่วนงานเกี่ยวกับน้ำ ตำราพูดไม่ตรงกัน']),
  d('Khwarshed', 'ควาร์เชด', ['The sun', 'ดวงอาทิตย์'], ['Any good deed, and taking children to school', 'ทำความดีทุกอย่าง และพาลูกไปโรงเรียน']),
  d('Mah', 'มาห์', ['The moon', 'ดวงจันทร์'], ['Talking with friends', 'คุยกับเพื่อน']),
  d('Tir', 'ตีร์', ['The star that brings rain', 'ดาวที่นำฝนมา'], ['Learning, above all reading and writing', 'เรียนหนังสือ โดยเฉพาะการอ่านเขียน']),
  d('Gosh', 'โกช', ['Animals and all living things', 'สัตว์และสิ่งมีชีวิตทั้งหมด'], ['Looking after animals, and a day without meat', 'ดูแลสัตว์ และงดกินเนื้อ 1 วัน']),
  d('Day-pa-Mihr', 'เดย์ปามีห์ร', CREATOR, ['Sharing things out fairly, washing your hair', 'แบ่งของอย่างยุติธรรม และสระผม']),
  d('Mihr', 'มีห์ร', ['Promises', 'คำมั่นสัญญา'], ['Forgiving, and having friends round', 'ให้อภัย และชวนเพื่อนมาบ้าน']),
  d('Srosh', 'สโรช', ['Listening', 'การรับฟัง'], ['Keeping away from anything you know is wrong', 'เลี่ยงเรื่องที่รู้ว่าไม่ถูกต้อง']),
  d('Rashnu', 'รัชนู', ['Truth', 'ความจริง'], ['Telling the truth, and doing what you enjoy', 'พูดความจริง และทำสิ่งที่ชอบ']),
  d('Frawardin', 'ฟราวาร์ดิน', ['The souls of good people', 'ดวงวิญญาณของคนดี'], ['Remembering your ancestors, and making friends', 'ระลึกถึงบรรพบุรุษ และหาเพื่อนใหม่']),
  d('Warharan', 'วาราห์ราน', ['Victory', 'ชัยชนะ'], ['Laying foundations, and contests', 'ลงเสาเข็มวางฐานบ้าน และแข่งขัน']),
  d('Ram', 'ราม', ['Peace and joy', 'ความสงบและความสุข'], ['Getting your things and your best clothes ready', 'เตรียมข้าวของและเสื้อผ้าชุดสวย']),
  d('Wad', 'วาด', ['Wind', 'ลม'], ['Resting and putting grief away. Start nothing new', 'พักผ่อน วางความเศร้าลง และยังไม่เริ่มเรื่องใหม่']),
  d('Day-pa-Den', 'เดย์ปาเดน', CREATOR, ['Anything you like, and teaching or encouraging others', 'ทำอะไรก็ได้ที่ชอบ และสอนหรือให้กำลังใจคนอื่น']),
  d('Den', 'เดน', ['Religion and conscience', 'ศาสนาและมโนธรรม'], ['Putting your home in order', 'จัดบ้านให้เรียบร้อย']),
  d('Ard', 'อาร์ด', ['Blessings', 'พร'], ['Buying what you need, and helping people in need', 'ซื้อของที่จำเป็น และช่วยคนที่ลำบาก']),
  d('Ashtad', 'อัชตาด', ['Justice', 'ความยุติธรรม'], ['Rewarding good work, and staying out of quarrels', 'ให้รางวัลคนที่ทำดี และไม่ทะเลาะกับใคร']),
  d('Asman', 'อัสมาน', ['The sky', 'ท้องฟ้า'], ['Setting out on a long journey', 'ออกเดินทางไกล']),
  d('Zam', 'ซาม', ['The earth', 'พื้นดิน'], ['Gardening', 'ทำสวน']),
  d('Mahraspand', 'มาห์ราสปันด์', ['The holy word', 'ถ้อยคำศักดิ์สิทธิ์'], ['Learning, and mending clothes', 'เรียนรู้ และซ่อมเสื้อผ้า']),
  d('Anagran', 'อานากราน', ['Endless light', 'แสงที่ไม่สิ้นสุด'], ['Resting, paying what you owe, making up with someone', 'พักผ่อน ใช้หนี้ และคืนดีกับคนที่ผิดใจกัน']),
]

export const ZORO_SOURCES: readonly Source[] = [
  { title: 'The Zoroastrian religious calendar, with the meaning of the thirty names', by: 'Avesta.org', url: 'https://avesta.org/zcal.html' },
  { title: 'Zoroastrian calendar, lesson plan for grades 6 to 8', by: 'Federation of Zoroastrian Associations of North America (FEZANA)', year: 2023, url: 'https://fezana.org/wp-content/uploads/FEZANA-Calendar-Grades-6-8.pdf' },
  { title: 'Counsels of Adarbad Mahraspandan, sayings 119 to 148', by: 'translated by R. C. Zaehner', year: 1956, url: 'https://www.avesta.org/mp/adarbad1.htm' },
  { title: 'The Treatise of the Thirty Days, in History of the Parsis, volume 1', by: 'D. F. Karaka', year: 1884, url: 'https://archive.org/details/HistoryOfTheParsisVolI' },
]

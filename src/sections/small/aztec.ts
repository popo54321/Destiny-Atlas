// The Aztec day count, tonalpohualli (ROADMAP J109, docs/world-2026/arts/aztec/rules.md): whether the old
// books call a birth day lucky, and which later day families waited for to bathe and name the child. All from
// Book 4 of the Florentine Codex, written by Nahua authors. Kept apart from the Maya count: the two fall on the
// same days, but the meanings are another people's. Never a couple's match (not Nahua), and nothing on death,
// illness, theft, sorcery, slavery or how women behave: the book has them, and they are left out on purpose.
import { addDays, type YMD } from '../../core/time/date.ts'
import type { Both, Source } from '../content.types.ts'
import { mayaDay } from './tzolkin.ts'

export interface AztecSign {
  /** The Nahuatl name, in English letters and in Thai. */
  name: Both
  /** What it means. Null for Miquiztli, which has a note of its own instead. */
  means: Both | null
}
const s = (en: string, th: string, means: [string, string] | null): AztecSign => ({ name: { en, th }, means: means && { en: means[0], th: means[1] } })
export const AZTEC_SIGNS: readonly AztecSign[] = [
  s('Cipactli', 'ซิปักตลี', ['crocodile', 'จระเข้']),
  s('Ehecatl', 'เอเอคัตล์', ['wind', 'ลม']),
  s('Calli', 'กัลลี', ['house', 'บ้าน']),
  s('Cuetzpalin', 'เกวตซ์ปาลิน', ['lizard', 'กิ้งก่า']),
  s('Coatl', 'โกอัตล์', ['snake', 'งู']),
  s('Miquiztli', 'มิกิซตลี', null),
  s('Mazatl', 'มาซัตล์', ['deer', 'กวาง']),
  s('Tochtli', 'โตชตลี', ['rabbit', 'กระต่าย']),
  s('Atl', 'อัตล์', ['water', 'น้ำ']),
  s('Itzcuintli', 'อิตซ์กวินตลี', ['dog', 'สุนัข']),
  s('Ozomatli', 'โอโซมัตลี', ['monkey', 'ลิง']),
  s('Malinalli', 'มาลินัลลี', ['grass', 'หญ้า']),
  s('Acatl', 'อากัตล์', ['reed', 'ต้นกก']),
  s('Ocelotl', 'โอเซโลตล์', ['jaguar', 'เสือจากัวร์']),
  s('Cuauhtli', 'กวาอุตลี', ['eagle', 'นกอินทรี']),
  s('Cozcacuauhtli', 'โกซกากวาอุตลี', ['vulture', 'นกแร้ง']),
  s('Ollin', 'โอลลิน', ['movement', 'การเคลื่อนไหว']),
  s('Tecpatl', 'เตกปัตล์', ['flint', 'หินเหล็กไฟ']),
  s('Quiahuitl', 'เกียวิตล์', ['rain', 'ฝน']),
  s('Xochitl', 'โชชิตล์', ['flower', 'ดอกไม้']),
]
/** The place of Miquiztli in the list. */
export const MIQUIZTLI = 5

/** Lucky, better to wait, either way, the two versions of the book disagree, or the book is silent. */
export type AztecLuck = 'good' | 'wait' | 'mixed' | 'disputed' | 'silent'

interface Group {
  /** Where its first day stands in AZTEC_SIGNS. */
  sign: number
  /** Days 1 to 13: Good, Poor, Mixed, ? disputed, - nothing said. */
  days: string
  says: Both
}
const g = (sign: number, days: string, en: string, th: string): Group => ({ sign, days, says: { en, th } })
/** The twenty groups of thirteen days, in order. */
export const AZTEC_GROUPS: readonly Group[] = [
  g(0, 'GGGGGGGGGGGGG', 'All thirteen days of this group are lucky. People born in it were expected to be respected and do well, as long as they took good advice and didn’t grow careless.', 'ทั้ง 13 วันของกลุ่มนี้เป็นวันดี คนที่เกิดในกลุ่มนี้จะมีคนนับถือและไปได้ดี ถ้าฟังคำสอนและไม่ปล่อยตัว'),
  g(13, 'PPPMPPMPPPPPP', 'The book expects a hard road for this group and says how to put it right: get up early, work with care, think ahead, and don’t answer harm with harm.', 'ตำราว่ากลุ่มนี้ต้องเหนื่อยหน่อย และบอกวิธีแก้ไว้ด้วย คือตื่นเช้า ทำงานอย่างใส่ใจ คิดเผื่อวันข้างหน้า และไม่แก้แค้นใคร'),
  g(6, 'GPMGGPGPPPPPG', 'People born in this group were expected to have plenty and to share it. Like the deer it is named after, they may startle easily.', 'คนที่เกิดในกลุ่มนี้จะมีกินมีใช้และแบ่งให้คนอื่นด้วย แต่อาจตกใจง่ายเหมือนกวางที่เป็นชื่อกลุ่ม'),
  g(19, 'MMMMMMMMMMMMM', 'Cheerful people, with a gift for song, stories and fine handiwork. The gift stays with those who look after it and don’t grow proud.', 'เป็นคนร่าเริง เก่งเรื่องเพลง เรื่องเล่า และงานฝีมือ พรสวรรค์นี้จะอยู่กับคนที่หมั่นฝึกและไม่ถือตัว'),
  g(12, 'PPPPPPGGPGGGG', 'This group belongs to Quetzalcoatl, god of the wind, and the book warns that things may blow away. An older account from another town calls the whole group lucky.', 'กลุ่มนี้เป็นของเทพเกตซัลโกอัตล์ เทพแห่งลม ตำราเตือนว่าอะไรๆ อาจปลิวหายไปกับลม แต่ตำราที่เก่ากว่าจากอีกเมืองว่ากลุ่มนี้ดีทั้งกลุ่ม'),
  g(5, 'MPGPPPGPPGGGG', 'This group belongs to Tezcatlipoca, the highest god. Those born in it were dear to him, and nobody was allowed to wish them harm. Their luck lasts if they stay humble.', 'กลุ่มนี้เป็นของเทพเตซกัตลีโปกา เทพสูงสุด คนที่เกิดในกลุ่มนี้เป็นที่รักของเทพองค์นี้ และห้ามใครคิดร้าย โชคจะอยู่ด้วยนานถ้าไม่ถือตัว'),
  g(18, 'P-GMPPGPPGGGG', 'The early days of this group were ones to be careful with. From the tenth day on, the book promises respect, skill and a way with words.', 'วันต้นๆ ของกลุ่มนี้ต้องระวังหน่อย ตั้งแต่วันที่ 10 ไป ตำราว่าจะเป็นคนมีฝีมือ พูดเก่ง และมีคนนับถือ'),
  g(11, 'PGGPPPGPPGGGG', 'The book says that good times come and go in this group. Families chose the naming day with care.', 'ตำราว่ากลุ่มนี้มีช่วงดีสลับกับช่วงไม่ดี พ่อแม่จึงเลือกวันตั้งชื่ออย่างพิถีพิถัน'),
  g(4, 'GPGPPPG?PGMMG', 'People born in this group were expected to be well off and well known, if they weren’t lazy. Merchants waited for its first day to set out on a long journey.', 'คนที่เกิดในกลุ่มนี้จะมีฐานะและมีชื่อเสียง ถ้าไม่ขี้เกียจ พ่อค้ารอวันแรกของกลุ่มนี้เพื่อออกเดินทางไกล'),
  g(17, 'GGGGGGGGGGGGG', 'All thirteen days are lucky. People born in this group were expected to be brave, capable and well provided for, and to give good advice.', 'ทั้ง 13 วันเป็นวันดี คนที่เกิดในกลุ่มนี้จะกล้า เก่ง มีกินมีใช้ และให้คำแนะนำที่ดีกับคนอื่น'),
  g(10, 'GPGPPPG?PGGGG', 'Everybody’s friend. The book expects a cheerful person who could be a singer, a dancer or a painter, or good at another trade.', 'เป็นเพื่อนกับทุกคน ตำราว่าจะเป็นคนร่าเริง อาจเป็นนักร้อง นักเต้น หรือช่างวาด หรือเก่งอาชีพอื่น'),
  g(3, 'GMGPPPGMPGGGG', 'Strong and quick, like a lizard that falls from a height and runs straight off. An older account from another town thinks less of this group.', 'แข็งแรงและคล่องตัว เหมือนกิ้งก่าที่ตกจากที่สูงแล้ววิ่งต่อได้เลย ส่วนตำราที่เก่ากว่าจากอีกเมืองไม่ค่อยชมกลุ่มนี้'),
  g(16, 'M-GPPPG?PGGGG', 'It can go either way. It goes well for people who were brought up with care and who keep working at it.', 'เป็นได้ทั้งสองทาง คนที่ได้รับการสอนมาดีและตั้งใจทำจะไปได้ดี'),
  g(9, 'G-GGPPG?PGGGG', 'This group belongs to the god of fire. People born in it were expected to do well and to hold feasts for others. Rulers feasted on its fourth day.', 'กลุ่มนี้เป็นของเทพแห่งไฟ คนที่เกิดในกลุ่มนี้จะมีฐานะดีและชอบจัดเลี้ยงคนอื่น เจ้าเมืองจัดงานเลี้ยงในวันที่ 4 ของกลุ่ม'),
  g(2, 'P-GPPPG?PGGGG', 'The book is hard on this group, so families moved the naming to its third or seventh day, and those days are good.', 'ตำราไม่ค่อยชมกลุ่มนี้ พ่อแม่จึงเลื่อนไปตั้งชื่อในวันที่ 3 หรือวันที่ 7 ของกลุ่ม ซึ่งเป็นวันดี'),
  g(15, 'G-GPPPG?PGGGG', 'The sign of old people. Those born in this group were expected to live long, do well and be happy.', 'เป็นกลุ่มของผู้สูงวัย คนที่เกิดในกลุ่มนี้จะอายุยืน มีฐานะ และมีความสุข'),
  g(8, 'P-GPPPG?PGGGG', 'This group belongs to the goddess of water. The book’s saying for it: “In this world one day is good, and another is bad.” Someone who begins with little can end content.', 'กลุ่มนี้เป็นของเทพีแห่งน้ำ ตำรามีคำพูดว่า “ในโลกนี้ วันหนึ่งดี อีกวันไม่ดี” คนที่เริ่มต้นจากน้อยก็สบายใจได้ในตอนท้าย'),
  g(1, 'P-GPPPG?PGGGG', 'This group belongs to Quetzalcoatl, god of the wind. The book finds its first day unsettled and its later days better.', 'กลุ่มนี้เป็นของเทพเกตซัลโกอัตล์ เทพแห่งลม ตำราว่าวันแรกไม่ค่อยนิ่ง แล้วหลังจากนั้นมีวันที่ดีกว่า'),
  g(14, 'P-GPPPG?PGGGG', 'The book expects someone brave, who is afraid of nothing and says so. Its two versions differ on whether the first day is lucky.', 'ตำราว่าจะเป็นคนกล้า ไม่กลัวอะไร และพูดออกมาตรงๆ ส่วนวันแรกของกลุ่มดีหรือไม่ ตำรา 2 ฉบับพูดไม่ตรงกัน'),
  g(7, 'G-GPPPG?PGGGG', 'Hard workers who plan ahead, save, and have plenty. They share it fairly with their children.', 'เป็นคนขยัน คิดเผื่อวันข้างหน้า รู้จักเก็บ และมีกินมีใช้ แล้วยังแบ่งให้ลูกๆ อย่างยุติธรรม'),
]
const LUCK: Record<string, AztecLuck> = { G: 'good', P: 'wait', M: 'mixed', '?': 'disputed', '-': 'silent' }

export interface AztecDay {
  number: number
  sign: number
}
/** The day by Alfonso Caso's match (1 Coatl = 13 August 1521, old calendar), which falls on the same days as the Maya count kept in Guatemala. */
export const aztecDay = (date: YMD): AztecDay => mayaDay(date)

export interface AztecReading {
  day: AztecDay
  group: Group
  luck: AztecLuck
  /** The day families waited for, on any day that isn't good. Null where the group has none left. */
  better: { day: AztecDay; date: YMD; wait: number } | null
}
/** The places the book moves a naming to. */
const BETTER = [3, 7, 10, 13]

export function aztecReading(date: YMD): AztecReading {
  const day = aztecDay(date)
  const first = (day.sign - day.number + 1 + 20) % 20
  const group = AZTEC_GROUPS.find((x) => x.sign === first)!
  const luck = LUCK[group.days[day.number - 1]]
  const to = luck === 'good' ? undefined : BETTER.find((n) => n > day.number && group.days[n - 1] === 'G')
  const wait = to ? to - day.number : 0
  return { day, group, luck, better: to ? { day: { number: to, sign: (day.sign + wait) % 20 }, date: addDays(date, wait), wait } : null }
}

export const AZTEC_SOURCES: readonly Source[] = [
  { title: 'Florentine Codex, Book 4: The Art of Divination, in Nahuatl and Spanish with English', by: 'Antonio Valeriano, Alonso Vegerano, Martín Jacobita, Pedro de San Buenaventura and other Nahua authors, with Bernardino de Sahagún', year: 1577, url: 'https://florentinecodex.getty.edu/book/4/folio/1r' },
  { title: 'El xiuhpohualli y el tonalpohualli de los Memoriales de Tepepulco: the older account, of about 1560', by: 'Alfredo López Austin', year: 1979, url: 'https://cemaa.webhostusp.sti.usp.br/wp-content/uploads/2024/02/El-xiuhpohualli-y-el-tonalpohualli-de-los-Memoriales-de-Tepepulco.pdf' },
  { title: 'Why your day sign differs', by: 'Tonalama', url: 'https://tonalama.app/en/why-your-day-sign-differs/' },
]

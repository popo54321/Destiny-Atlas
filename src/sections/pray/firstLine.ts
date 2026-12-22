// The first line of why people go to a place, for its card in the list (ROADMAP J47); the rest is on
// the place's own page. English ends at the first full stop, with the next sentence added when the first
// is only a few words. Thai has no full stop: the line ends at a space where a new thought starts, and
// where the rule stops too early the end is written down in THAI_END.
import type { Both } from '../content.types.ts'
import type { Place } from './types.ts'

/** A Thai line is at least this long. */
const THAI_LEAST = 32
/** An English first sentence shorter than this takes the next one with it, up to ENGLISH_MOST in all. */
const ENGLISH_LEAST = 50
const ENGLISH_MOST = 150

/** A phrase that starts like this goes on from the one before. */
const GOES_ON = /^(และ|หรือ|กับ|ทั้ง|แต่|ที่|ซึ่ง|เพราะ|โดย|จน|ถึง|เพื่อ|ก็|จึง|เลย|แล้ว|พร้อม|รวม|เช่น|ส่วน|\(|\d)/
/** A phrase that ends like this is not finished. */
const NOT_DONE = /(พ\.ศ\.|ค\.ศ\.|ราว|เมื่อ|ชื่อ|คือ|เช่น|และ|หรือ|ทั้ง|กว่า|ให้|ได้แก่)$/

/** Where the first Thai line ends, for the places where the rule gets it wrong. */
export const THAI_END: Record<string, string> = {
  'wat-saman-rattanaram': 'ไม่ต้องกังวลเรื่องเงิน',
  'chao-pho-suea': 'และขอเรื่องคดีความ',
  'wat-phra-kaew': 'และก่อนเริ่มงานใหม่',
  'wat-sothon': 'ที่ที่คนนิยมมาขอลูกมาก',
  'mae-nak-phra-khanong': 'และขอโชคลาภ',
  'wat-chana-songkhram': 'และการชิงงานกับคู่แข่ง',
  'wat-arun': 'ก้าวหน้าทั้งการงานและการเรียน',
  'wat-rai-khing': 'ฝนก็ตกลงมาทันที',
  'wat-phumin': '"กระซิบรักบันลือโลก"',
  'phra-that-si-song-rak': 'คนจึงนิยมมาขอเรื่องความรักและชีวิตคู่',
  'king-taksin-wat-hong': 'และขอเลื่อนตำแหน่ง',
  'wat-phra-that-doi-suthep': 'จึงสร้างวัดตรงนั้น',
  'phra-phuttha-chinnarat': 'คนทั่วประเทศมากราบเพื่อเสริมสิริมงคลให้ชีวิตราบรื่น',
  'empire-tower-trimurti-shrine': '“ของจริง”',
  'lakshmi-shrine-gaysorn-village': 'รวมถึงเรื่องเงินและการงาน',
  'wat-vishnu': 'และให้ท่านคุ้มครอง',
  'wat-kanikaphon': 'และชอบทำบุญ',
  'wat-bot': 'และให้ชีวิตราบรื่นร่มเย็น',
  'wat-nang-takhian': 'วัดเก่าแก่อายุกว่า 400 ปี',
  'wat-huai-yai': 'คนมาสะเดาะเคราะห์กันที่นี่',
  'wat-nong-chap-tao': 'สุขภาพแข็งแรง',
  'abandoned-ganesha-park': 'ได้โชคหลักแสน',
  'wat-tao-pun': 'และสวดคาถาเงินล้าน',
  'wat-noen-sutthawat': 'เปิดดวงการงานการเงิน',
  'wat-nong-kai-thuean': 'ปลดหนี้กันมาหลายรายแล้ว',
  'wat-chet-yot': 'ซึ่งนิยมมาไหว้พระทำบุญเสริมสิริมงคล',
  'phra-that-la-nong': 'เหลือเพียงซากอยู่กลางน้ำ',
  'wat-phra-that-choeng-chum': 'รอดพ้นจากอันตรายทั้งปวง',
  'srimant-ganapati-shrine-rawai-beach': 'และโชคดี',
  'nakhon-si-thammarat-city-pillar-shrine': 'เพื่อความเป็นสิริมงคล',
  'temple-of-literature-hanoi': 'ตั้งอยู่บนหลังเต่าหิน',
  'yonghe-lama-temple': 'คนหนุ่มสาวจีนก็แห่กันมาขอพร',
  gatbawi: 'ท่านจะประทานให้',
  'one-pillar-pagoda': 'ดูเหมือนดอกบัวที่โผล่ขึ้นจากน้ำ',
  'sri-senpaga-vinayagar-temple': 'และความสำเร็จในชีวิต',
  'kyaiktiyo-golden-rock': 'จะร่ำรวยและมีคนนับถือ',
  'siddhivinayak-mumbai': 'และหวังให้คนอื่นได้มีลูก',
  'shirdi-sai-baba': 'คนเชื่อว่าช่วยให้หายป่วยและคุ้มครอง',
  'mahabodhi-bodh-gaya': 'และทำบุญ',
}

function english(text: string): string {
  // “Mt. Phousi” and “St. Mary” are not the end of a sentence.
  const all = text.split(/(?<=[.!?][”’)]?)(?<!\b(?:St|Mt|Dr|Mr|Mrs)\.)\s+(?=[A-Z“‘(\d])/)
  return all.length > 1 && all[0].length < ENGLISH_LEAST && all[0].length + all[1].length < ENGLISH_MOST ? `${all[0]} ${all[1]}` : all[0]
}

function thai(text: string): string {
  const parts = text.split(' ')
  let line = parts[0]
  for (let i = 1; i < parts.length && (line.length < THAI_LEAST || GOES_ON.test(parts[i]) || NOT_DONE.test(line)); i++) line += ` ${parts[i]}`
  return line
}

/** Why people go to a place, in one line, in both languages. */
export function firstLine({ id, why }: Pick<Place, 'id' | 'why'>): Both {
  const end = THAI_END[id]
  const at = end ? why.th.indexOf(end) : -1
  return { en: english(why.en), th: at < 0 ? thai(why.th) : why.th.slice(0, at + end.length) }
}

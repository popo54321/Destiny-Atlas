// What the Dreams page offers when no dream matches: subjects the three books say nothing
// about, each with the closest dreams we do have, and the few subjects that get a kind word
// and a phone number instead of a reading.
import { normalise, plain } from '../../core/text/search.ts'

/** Words for a subject that is not in the books (or not in the pages we opened), and the closest dreams. */
const NEAR: { words: string; ids: string[] }[] = [
  { words: 'cockroach cockroaches roach beetle ladybug แมลงสาบ แมลงเต่าทอง ด้วง', ids: ['flies-mosquitoes', 'ants', 'centipede'] },
  { words: 'goat goats sheep lamb deer donkey giraffe zebra แพะ แกะ กวาง ยีราฟ ม้าลาย', ids: ['cow-buffalo', 'horse', 'pig'] },
  { words: 'wolf wolves fox หมาป่า หมาจิ้งจอก จิ้งจอก', ids: ['dog', 'tiger', 'lion'] },
  { words: 'squirrel hamster hedgehog bat rhino hippo camel กระรอก แฮมสเตอร์ เม่น ค้างคาว แรด ฮิปโป อูฐ', ids: ['rat', 'rabbit', 'monkey'] },
  { words: 'octopus dolphin squid shrimp prawn lobster jellyfish seahorse shell clam seal ปลาหมึก หมึก โลมา กุ้ง หอย แมงกะพรุน แมวน้ำ พะยูน วาฬ', ids: ['fish', 'shark', 'crab'] },
  { words: 'snail หอยทาก', ids: ['worms', 'leech'] },
  { words: 'grasshopper cricket dragonfly firefly ตั๊กแตน จิ้งหรีด แมลงปอ หิ่งห้อย', ids: ['butterfly', 'bees', 'flies-mosquitoes'] },
  { words: 'chair table sofa furniture bed pillow window door kitchen fridge tv television computer laptop camera photo photograph โต๊ะ เก้าอี้ เตียง หมอน ที่นอน หน้าต่าง ประตู ครัว ห้องครัว ตู้เย็น โทรทัศน์ ทีวี คอมพิวเตอร์ คอม โน้ตบุ๊ก กล้อง รูปถ่าย', ids: ['house', 'moving-house', 'mirror'] },
  { words: 'clock นาฬิกา', ids: ['being-late'] },
  { words: 'umbrella ร่ม', ids: ['rain', 'storm'] },
  { words: 'vegetable vegetables bread cake milk coffee meat tea sugar chocolate noodles sweets candy ผัก ขนมปัง ขนม เค้ก นม กาแฟ เนื้อ ก๋วยเตี๋ยว ช็อกโกแลต', ids: ['rice', 'fruit', 'eggs'] },
  { words: 'eye eyes blind ear nose hand hands finger foot leg legs skin face tattoo back stomach ตาบอด ดวงตา หู จมูก มือ นิ้ว เท้า ขา แขน ใบหน้า รอยสัก ไฝ', ids: ['illness', 'blood', 'nails'] },
  { words: 'desert island cave field farm garden sand ทะเลทราย เกาะ ถ้ำ ทุ่งนา ไร่ สวน ทราย', ids: ['mountain', 'tree', 'travelling'] },
  { words: 'shopping shop market mall store ซื้อของ ช้อปปิ้ง ตลาด ห้าง', ids: ['gold', 'clothes', 'shoes'] },
  { words: 'football sport sports gym race ฟุตบอล กีฬา แข่ง ฟิตเนส', ids: ['being-chased', 'fight'] },
  { words: 'debt loan bank poor หนี้ เป็นหนี้ ธนาคาร กู้เงิน ยืมเงิน', ids: ['gold', 'lost-wallet', 'thief'] },
  { words: 'magic curse spell เวทมนตร์ ไสยศาสตร์ คุณไสย มนต์ดำ', ids: ['ghost', 'giant', 'angels-gods'] },
  { words: 'crush stranger neighbour neighbor uncle aunt คนแปลกหน้า คนที่ชอบ คนแอบชอบ แอบชอบ เพื่อนบ้าน ลุง ป้า', ids: ['friend', 'parents', 'kiss'] },
]

/** Those of the words that are Thai, for the search to know: แมลงสาบ is then never read as แมลง. */
export const NEAR_THAI = NEAR.flatMap((n) => n.words.split(' ')).filter((w) => /[\u0e00-\u0e7f]/.test(w))

/** Being raped or abused, wanting to die or harm oneself, losing a baby: no fortune is told from these. */
const CARE_EN = ['rape', 'raped', 'raping', 'molested', 'molest', 'suicide', 'suicidal', 'miscarriage', 'miscarried', 'stillborn', 'sexually assaulted', 'sexual assault', 'sexual abuse', 'killing myself', 'kill myself', 'killed myself', 'hanging myself', 'hang myself', 'hanged myself', 'hurting myself', 'hurt myself', 'cut my wrists', 'self harm', 'want to die', 'wanted to die', 'wanting to die', 'end my life', 'ending my life', 'taking my own life', 'took my own life']
const CARE_TH = ['ข่มขืน', 'ลวนลาม', 'อนาจาร', 'ฆ่าตัวตาย', 'ผูกคอ', 'กระโดดตึก', 'ทำร้ายตัวเอง', 'แท้ง', 'อยากตาย', 'ไม่อยากมีชีวิต', 'จบชีวิต', 'กรีดข้อมือ', 'กรีดแขน', 'ล่วงละเมิด']

/** Words that in a diary may be about real life: someone hits or hurts the writer. In the search box they still get a reading. */
const DIARY_EN = ['abused', 'abuse', 'abusive', 'beats me', 'beat me up', 'hits me', 'hurts me', 'no reason to live', 'dont want to live', 'do not want to live']
const DIARY_TH = ['ทุบตี', 'โดนตี', 'ถูกตี', 'ทำร้ายฉัน', 'ทำร้ายเรา', 'โดนทำร้าย', 'ถูกทำร้าย', 'ไม่อยากอยู่แล้ว']

const spaced = (query: string) => ` ${normalise(query).replace(/[^a-z0-9\u0e00-\u0e7f]+/g, ' ').trim()} `

export function careWords(query: string): boolean {
  const q = spaced(query)
  return CARE_EN.some((w) => q.includes(` ${w} `)) || CARE_TH.some((w) => q.includes(w))
}

/** The same for what someone writes in the diary, where a few more words may be about real life. */
export function careInDiary(text: string): boolean {
  const q = spaced(text)
  return careWords(text) || DIARY_EN.some((w) => q.includes(` ${w} `)) || DIARY_TH.some((w) => q.includes(w))
}

/** The ids of the closest dreams to a subject we do not have, or none. The longest word wins: หมาป่า, not ป่า. */
export function nearTopics(query: string): string[] {
  const q = spaced(query)
  const typed = new Set(q.trim().split(' ').map(plain))
  let best: { len: number; ids: string[] } = { len: 0, ids: [] }
  for (const { words, ids } of NEAR)
    for (const w of words.split(' ')) {
      // A two-letter Thai word must stand alone after ฝันเห็น and the like.
      const hit = /^[a-z]/.test(w) ? typed.has(plain(w)) : w.length > 2 ? q.includes(w) : new RegExp(`( |เห็น|ว่า|ถึง|กิน|ซื้อ|เจอ)${w} `).test(q)
      if (hit && w.length > best.len) best = { len: w.length, ids }
    }
  return best.ids
}

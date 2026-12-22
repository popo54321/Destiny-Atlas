// 守り本尊 (mamori honzon), the Buddha or bodhisattva who looks after a birth year by the custom of
// Japanese Buddhists (ROADMAP J91). Eight figures for twelve animals. No sutra has the list; it is in an
// Edo picture book of Buddhist images. The words say what each stands for by the sources below.
//
// No source says when the year changes. Japan counts the animal from 1 January (New Year cards, 厄年 in
// ages.ts), so this does too, and names the year before for a birth ahead of 立春.
import type { Branch } from '../../core/ganzhi/index.ts'
import type { YMD } from '../../core/time/date.ts'
import type { Both, Source } from '../content.types.ts'
import { animalOfYear, startOfSpring } from './chong.ts'

export interface YearBuddha {
  name: Both
  local: string
  /** What the figure stands for, as a sentence of its own. */
  means: Both
}

const b = (en: string, th: string): Both => ({ en, th })

const KANNON: YearBuddha = {
  name: b('Thousand-armed Kannon', 'พระโพธิสัตว์กวนอิมพันมือ'),
  local: '千手観音',
  means: b('Kannon stands for compassion, with many hands so that everyone can be reached.', 'ตัวแทนของความเมตตา มีหลายมือเพื่อช่วยได้ทุกคน'),
}
const KOKUZO: YearBuddha = {
  name: b('Kokūzō, the bodhisattva of boundless space', 'พระอากาศครรภโพธิสัตว์ (โคคูโซ)'),
  local: '虚空蔵菩薩',
  means: b('Kokūzō stands for wisdom, as wide as the sky.', 'ตัวแทนของปัญญาที่กว้างเหมือนท้องฟ้า'),
}
const MONJU: YearBuddha = {
  name: b('Monju, the bodhisattva of wisdom', 'พระมัญชุศรีโพธิสัตว์ (มนจู)'),
  local: '文殊菩薩',
  means: b('Monju stands for wisdom and learning. Students in Japan pray to him before exams.', 'ตัวแทนของปัญญาและการเรียน คนญี่ปุ่นไหว้ขอพรก่อนสอบ'),
}
const FUGEN: YearBuddha = {
  name: b('Fugen, the bodhisattva of a settled heart', 'พระสมันตภัทรโพธิสัตว์ (ฟูเก็น)'),
  local: '普賢菩薩',
  means: b('Fugen stands for compassion and a calm heart.', 'ตัวแทนของความเมตตาและใจที่สงบ'),
}
const SEISHI: YearBuddha = {
  name: b('Seishi, the bodhisattva of great strength', 'พระมหาสถามปราปต์โพธิสัตว์ (เซชิ)'),
  local: '勢至菩薩',
  means: b('Seishi stands for the strength that wisdom gives. The name means “great strength arrives”.', 'ตัวแทนของพลังที่มาจากปัญญา ชื่อแปลว่าผู้มาถึงด้วยพลังอันยิ่งใหญ่'),
}
const DAINICHI: YearBuddha = {
  name: b('Dainichi, the Great Sun Buddha', 'พระไวโรจนพุทธะ (ไดนิจิ)'),
  local: '大日如来',
  means: b('The name means “great sun”. In Shingon Buddhism every other Buddha is a part of Dainichi.', 'ชื่อแปลว่าดวงอาทิตย์อันยิ่งใหญ่ พุทธนิกายชินงนถือว่าพระพุทธเจ้าองค์อื่นล้วนเป็นส่วนหนึ่งของท่าน'),
}
const FUDO: YearBuddha = {
  name: b('Fudō, the Immovable', 'พระอจละ (ฟุโดเมียวโอ)'),
  local: '不動明王',
  means: b('Fudō stands for staying firm. The sword he holds cuts through a wavering heart.', 'ตัวแทนของใจที่มั่นคง ดาบในมือท่านใช้ตัดความลังเล'),
}
const AMIDA: YearBuddha = {
  name: b('Amida, the Buddha of endless light', 'พระอมิตาภพุทธะ (อามิดะ)'),
  local: '阿弥陀如来',
  means: b('The name means “light without end”, a light that shines on everyone.', 'ชื่อแปลว่าแสงสว่างไม่มีที่สิ้นสุด แสงของท่านส่องถึงทุกคน'),
}

export const YEAR_BUDDHAS: Record<Branch, YearBuddha> = {
  子: KANNON,
  丑: KOKUZO,
  寅: KOKUZO,
  卯: MONJU,
  辰: FUGEN,
  巳: FUGEN,
  午: SEISHI,
  未: DAINICHI,
  申: DAINICHI,
  酉: FUDO,
  戌: AMIDA,
  亥: AMIDA,
}

/** The animals of a birth date as Japan counts them: the calendar year's, and the year before's when born ahead of 立春. */
export function japaneseAnimals(birth: YMD): { own: Branch; before: Branch | null } {
  const s = startOfSpring(birth.year, 9)
  const early = birth.month * 100 + birth.day < s.month * 100 + s.day
  return { own: animalOfYear(birth.year), before: early ? animalOfYear(birth.year - 1) : null }
}

const s = (title: string, by: string, url: string): Source => ({ title, by, url })
export const YEAR_BUDDHA_SOURCES: Source[] = [
  s('子年生まれの守り本尊「千手観音」', 'さんたつ', 'https://san-tatsu.jp/articles/258349/'),
  s('ユタと首里十二支寺 (the twelve-animal temples of Shuri)', '浜崎盛康・安次嶺勲, 琉球大学', 'https://u-ryukyu.repo.nii.ac.jp/record/2005145/files/No24p001.pdf'),
  s('十三仏', 'ウィキペディア', 'https://ja.wikipedia.org/wiki/十三仏'),
  s('Eight Protectors of the Twelve Zodiac', 'Wikipedia', 'https://en.wikipedia.org/wiki/Eight_Protectors_of_The_Twelve_Zodiac'),
  s('Akashagarbha', 'Wikipedia', 'https://en.wikipedia.org/wiki/Akashagarbha'),
  s('Amitābha', 'Wikipedia', 'https://en.wikipedia.org/wiki/Amitābha'),
  s('Mahasthamaprapta', 'Wikipedia', 'https://en.wikipedia.org/wiki/Mahasthamaprapta'),
]

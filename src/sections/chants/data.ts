// Every chant (ROADMAP J35), the ones we only link to, and which chant goes with which place in
// Places to pray. No text is stored twice: Your birthday and Places to pray read theirs from here,
// or this reads it from them.
import type { Both } from '../content.types.ts'
import type { PlaceKind } from '../pray/types.ts'
import { EVERYDAY_CHANTS } from './everyday.ts'
import { GOD_CHANTS } from './gods.ts'
import { PROTECT_CHANTS } from './protect.ts'
import type { Chant, LinkedChant } from './types.ts'

const b = (en: string, th: string): Both => ({ en, th })

export const CHANTS: readonly Chant[] = [...EVERYDAY_CHANTS, ...PROTECT_CHANTS, ...GOD_CHANTS]
export const chantById = (id: string): Chant | undefined => CHANTS.find((c) => c.id === id)

const MODERN = b('Written in our own time, so the words stay with the people who wrote them. The page has the text.', 'เป็นบทที่แต่งขึ้นในยุคนี้ เลยไม่ได้คัดลอกมาไว้ กดอ่านบทสวดได้ที่หน้าต้นทาง')

/** Chants we point to but don't copy. */
export const LINKED_CHANTS: readonly LinkedChant[] = [
  { id: 'ai-khai', names: b('Ai Khai of Wat Chedi', 'ไอ้ไข่ วัดเจดีย์'), why: MODERN, source: { title: 'คาถาบูชาไอ้ไข่ พร้อมวิธีบนบาน แก้บน ลาของไหว้', by: 'Wongnai', url: 'https://www.wongnai.com/news/pray-for-ai-kai' }, places: ['ai-khai-wat-chedi'] },
  { id: 'luang-pu-thuat', names: b('Luang Pu Thuat', 'หลวงปู่ทวด'), why: MODERN, source: { title: 'คาถาบูชาหลวงปู่ทวด', by: 'ไทยรัฐออนไลน์', url: 'https://www.thairath.co.th/horoscope/belief/2834494' }, places: ['wat-huay-mongkol'] },
  { id: 'naga', names: b('Pu Si Suttho, king of the Naga', 'พญานาค ปู่ศรีสุทโธ'), why: MODERN, source: { title: 'คาถาบูชาพญานาค ปู่ศรีสุทโธ', by: 'PPTV HD 36', url: 'https://www.pptvhd36.com/news/ไลฟ์สไตล์/279295' }, places: ['kham-chanot', 'kham-chanod-wang-nam-khiao'] },
]

/** Chants for any Buddhist temple in Thailand, when the place has none of its own. */
const TEMPLE = ['namo', 'itipiso']

/** The chants to say at a place: its own, or the everyday ones at a Thai Buddhist temple. */
export function chantsForPlace(place: { id: string; kind: PlaceKind; country: string }): { chants: Chant[]; linked: LinkedChant[] } {
  const chants = CHANTS.filter((c) => c.places.includes(place.id))
  const linked = LINKED_CHANTS.filter((c) => c.places.includes(place.id))
  if (!chants.length && !linked.length && place.kind === 'buddhist-temple' && place.country === 'thailand') return { chants: TEMPLE.map((id) => chantById(id)!), linked }
  return { chants, linked }
}

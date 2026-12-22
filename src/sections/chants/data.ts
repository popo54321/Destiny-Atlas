// Every chant (ROADMAP J35), the ones we only link to, and which chant goes with which place in
// Places to pray. No text is stored twice: Your birthday and Places to pray read theirs from here,
// or this reads it from them.
import type { Both } from '../content.types.ts'
import type { PlaceKind } from '../pray/types.ts'
import { EVERYDAY_CHANTS } from './everyday.ts'
import { GOD_CHANTS } from './gods.ts'
import { OTHER_CHANTS } from './others.ts'
import { PROTECT_CHANTS } from './protect.ts'
import type { Chant, LinkedChant } from './types.ts'

const b = (en: string, th: string): Both => ({ en, th })

export const CHANTS: readonly Chant[] = [...EVERYDAY_CHANTS, ...PROTECT_CHANTS, ...GOD_CHANTS]
export const chantById = (id: string): Chant | undefined => [...CHANTS, ...OTHER_CHANTS].find((c) => c.id === id)

const NO_OLD_SOURCE = b('We couldn’t find an old book with this prayer or who wrote it, so we only link to it.', 'ยังไม่พบตำราเก่าที่มีบทนี้หรือชื่อผู้แต่ง เลยใส่ลิงก์ไว้ให้แทน')

/** Chants we point to but don't copy. */
export const LINKED_CHANTS: readonly LinkedChant[] = [
  { id: 'ai-khai', names: b('Ai Khai of Wat Chedi', 'ไอ้ไข่ วัดเจดีย์'), why: NO_OLD_SOURCE, source: { title: 'คาถาบูชาไอ้ไข่ พร้อมวิธีบนบาน แก้บน ลาของไหว้', by: 'Wongnai', url: 'https://www.wongnai.com/news/pray-for-ai-kai' }, places: ['ai-khai-wat-chedi'] },
  { id: 'luang-pu-thuat', names: b('Luang Pu Thuat', 'หลวงปู่ทวด'), why: NO_OLD_SOURCE, source: { title: 'คาถาบูชาหลวงปู่ทวด', by: 'ไทยรัฐออนไลน์', url: 'https://www.thairath.co.th/horoscope/belief/2834494' }, places: ['wat-huay-mongkol'] },
  { id: 'naga', names: b('Pu Si Suttho, king of the Naga', 'พญานาค ปู่ศรีสุทโธ'), why: NO_OLD_SOURCE, source: { title: 'คาถาบูชาพญานาค ปู่ศรีสุทโธ', by: 'PPTV HD 36', url: 'https://www.pptvhd36.com/news/ไลฟ์สไตล์/279295' }, places: ['kham-chanot', 'kham-chanod-wang-nam-khiao'] },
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

// Whose tradition each place belongs to (ROADMAP J22), wherever it stands: Bangkok's Hindu shrines
// are Indian as well as Thai, and Leng Noei Yi is Chinese as well as Thai. Everything in Thailand is
// also Thai, since Thai people pray there in the Thai way, apart from the Shinto shrine. Buddhist
// temples outside Thailand follow their country. Places that fit none of the app's six traditions
// (the pagodas of Myanmar, Laos and Cambodia, Vietnam's own goddess, a church) have no tradition and
// show under "All".
import type { CultureId } from '../../arts/ids.ts'
import type { Country, Place, PlaceKind } from './types.ts'

const OF_KIND: Partial<Record<PlaceKind, CultureId>> = { 'hindu-shrine': 'indian', 'chinese-shrine': 'chinese', 'shinto-shrine': 'japanese' }
const OF_COUNTRY: Partial<Record<Country, CultureId>> = { thailand: 'thai', china: 'chinese', 'hong-kong': 'chinese', macau: 'chinese', taiwan: 'chinese', japan: 'japanese', korea: 'korean', india: 'indian' }

/** Buddhist temples that hold another tradition's god, or that the Chinese community keeps. */
const ALSO: Record<string, CultureId> = {
  'wat-saman-rattanaram': 'indian', // the pink Ganesha
  'wat-phai-ngoen-chotanaram': 'indian', // Lakshmi
  'wat-pa-daet': 'indian', // a bronze Ganesha
  'wat-phanan-choeng': 'chinese', // Sam Po Kong
  'wat-kalayanamit': 'chinese', // Sam Po Kong
  'wat-sala-chao': 'chinese', // Sian Pae Rong Si
  'buddha-tooth-relic-temple': 'chinese', // in Singapore's Chinatown
}

/** The traditions of a place, in reading order. */
export function traditionsOfPlace(p: Pick<Place, 'id' | 'kind' | 'country'>): CultureId[] {
  const kind = OF_KIND[p.kind]
  const land = p.country === 'thailand' && p.kind === 'shinto-shrine' ? undefined : OF_COUNTRY[p.country]
  return [...new Set([land, kind, ALSO[p.id]].filter((c): c is CultureId => !!c))]
}

export const PRAY_TRADITIONS = ['thai', 'indian', 'chinese', 'japanese', 'korean'] as const satisfies readonly CultureId[]
export type PrayTradition = (typeof PRAY_TRADITIONS)[number]

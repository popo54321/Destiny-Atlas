// Whose tradition each place belongs to (ROADMAP J22), wherever it stands: Bangkok's Hindu shrines
// are Indian as well as Thai, and Leng Noei Yi is Chinese as well as Thai. Everything in Thailand is
// also Thai, since Thai people pray there in the Thai way, apart from the Shinto shrine. Buddhist
// temples outside Thailand follow their country. Since J102 every place has a people: the pagodas of
// Myanmar, Laos and Cambodia and Vietnam's own goddess are in the "rest of the world" fold for a reader
// whose choice doesn't show them. A place of the rest of the world (./world/) says whose it is itself.
import { originsIn, type OriginId } from '../../systems/regions.ts'
import { PLACES } from './data.ts'
import type { Country, Place, PlaceKind } from './types.ts'

const OF_KIND: Partial<Record<PlaceKind, OriginId>> = { 'hindu-shrine': 'indian', 'chinese-shrine': 'chinese', 'shinto-shrine': 'japanese' }
const OF_COUNTRY: Partial<Record<Country, OriginId>> = { thailand: 'thai', china: 'chinese', 'hong-kong': 'chinese', macau: 'chinese', taiwan: 'chinese', japan: 'japanese', korea: 'korean', india: 'indian', myanmar: 'burmese', laos: 'lao', cambodia: 'khmer', vietnam: 'vietnamese', nepal: 'nepali', 'sri-lanka': 'sri-lankan', bhutan: 'bhutanese' }

/** Buddhist temples that hold another tradition's god, or that the Chinese community keeps. */
const ALSO: Record<string, OriginId> = {
  'wat-saman-rattanaram': 'indian', // the pink Ganesha
  'wat-phai-ngoen-chotanaram': 'indian', // Lakshmi
  'wat-pa-daet': 'indian', // a bronze Ganesha
  'wat-phanan-choeng': 'chinese', // Sam Po Kong
  'wat-kalayanamit': 'chinese', // Sam Po Kong
  'wat-sala-chao': 'chinese', // Sian Pae Rong Si
  'buddha-tooth-relic-temple': 'chinese', // in Singapore's Chinatown
  'byodo-in-bell': 'japanese', // in Hawaii, a copy of the temple in Uji
  'pura-besakih': 'balinese',
  'pura-goa-gajah': 'balinese',
  'kyaiktiyo-golden-rock': 'mon', // in Mon State
}

/** The traditions of a place, in reading order. */
export function traditionsOfPlace(p: Pick<Place, 'id' | 'kind' | 'country' | 'origins'>): OriginId[] {
  if (p.origins) return p.origins
  const kind = OF_KIND[p.kind]
  const land = p.country === 'thailand' && p.kind === 'shinto-shrine' ? undefined : OF_COUNTRY[p.country]
  return [...new Set([land, kind, ALSO[p.id]].filter((c): c is OriginId => !!c))]
}

/** Whose places there are, in the table's order. */
export const PRAY_ORIGINS = originsIn(PLACES.flatMap(traditionsOfPlace))

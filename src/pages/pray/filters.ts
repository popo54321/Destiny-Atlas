// The Places to pray page's filters, the countries to offer, and the map link.
import { inFilter, type CultureFilter } from '../../shared/lens/lens.ts'
import { traditionsOfPlace } from '../../sections/pray/traditions.ts'
import { deitiesOf, type DeityId } from '../../sections/pray/deities.ts'
import { COUNTRIES } from '../../sections/pray/countries.ts'
import { PRAY_WISHES, type Country, type Place, type PrayWish } from '../../sections/pray/types.ts'
import { shownWith, type OriginId } from '../../systems/regions.ts'

/**
 * The places that match the filters (null means any). With a wish chosen, the
 * places where it is the main reason come first; otherwise the list keeps its order.
 */
export function filterPlaces(list: readonly Place[], country: Country | null, wish: PrayWish | null, tradition: CultureFilter<OriginId> = null, deity: DeityId | null = null): Place[] {
  const found = list.filter((p) => (!deity || deitiesOf(p.id).includes(deity)) && (!country || p.country === country) && (!wish || p.askFor.includes(wish)) && inFilter(tradition, shownWith({ origins: traditionsOfPlace(p) })))
  if (!wish) return found
  const rank = (p: Place) => Math.min(p.askFor.indexOf(wish), 2)
  return found.map((p, i) => ({ p, i })).sort((a, b) => rank(a.p) - rank(b.p) || a.i - b.i).map((x) => x.p)
}

/** How many places there are for each wish, within a country, a tradition and a god if chosen. */
export function wishCounts(list: readonly Place[], country: Country | null, tradition: CultureFilter<OriginId> = null, deity: DeityId | null = null): Record<PrayWish, number> {
  const out = Object.fromEntries(PRAY_WISHES.map((w) => [w, 0])) as Record<PrayWish, number>
  for (const p of filterPlaces(list, country, null, tradition, deity)) for (const w of p.askFor) out[w]++
  return out
}

/**
 * A map search for the place, which opens in the phone's map app: its position if
 * checked, else its name with its street address, else its name and region.
 */
export const mapLink = (p: Place): string =>
  `https://www.google.com/maps/search/?api=1&query=${p.at ? `${p.at.lat},${p.at.lng}` : encodeURIComponent(`${p.names.en}, ${p.address ?? p.region.en}`)}`

/** The countries that have at least one place, in the order of COUNTRIES, for the country filter. */
export function placeCountries(list: readonly Place[]): Country[] {
  return COUNTRIES.filter((c) => list.some((p) => p.country === c))
}

// The temples and shrines: Thailand first (thailand.ts, then the places added from
// Po's research: Bangkok and the centre, the east, then the north, Isan and the
// south), then South-East and East Asia (asia.ts, asiaMore.ts, asiaNew.ts) and India, Nepal,
// Sri Lanka and Bhutan (southAsia.ts), then Japanese and Chinese shrines further away (overseas.ts). The places of other
// peoples are in ./world/. Hours, fees, the way there and what not to do for the
// places people ask about most are in more.ts. Each needs its
// sources (sources.ts). Add an entry only when the facts are checked, and write
// what people ask for as belief.
import type { Place } from './types.ts'
import { THAI_PLACES } from './thailand.ts'
import { THAI_CENTRAL_PLACES } from './thailandCentral.ts'
import { THAI_EAST_PLACES } from './thailandEast.ts'
import { THAI_REGION_PLACES } from './thailandRegions.ts'
import { BIRTH_YEAR_PLACES } from './birthYear.ts'
import { ASIA_PLACES } from './asia.ts'
import { ASIA_MORE_PLACES } from './asiaMore.ts'
import { ASIA_NEW_PLACES } from './asiaNew.ts'
import { SOUTH_ASIA_PLACES } from './southAsia.ts'
import { OVERSEAS_PLACES } from './overseas.ts'
import { fuller } from './more.ts'

export const PLACES: readonly Place[] = [...THAI_PLACES, ...THAI_CENTRAL_PLACES, ...THAI_EAST_PLACES, ...THAI_REGION_PLACES, ...BIRTH_YEAR_PLACES, ...ASIA_PLACES, ...ASIA_MORE_PLACES, ...ASIA_NEW_PLACES, ...SOUTH_ASIA_PLACES, ...OVERSEAS_PLACES].map(fuller)

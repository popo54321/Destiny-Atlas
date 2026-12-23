import { slips } from '../../core/text/search.ts'
import type { Place as CorePlace } from '../../core/time/index.ts'
import type { Lang } from '../../i18n/lang.ts'
import { ALSO_CALLED, THAI_TOWNS } from './thaiTowns.ts'

/** A place in the birth-place list: core's Place with its country. */
export interface Place extends CorePlace {
  country: string
}

/** Small built-in list so the page works offline and without a lookup. */
export const BUILT_IN_PLACES: Place[] = [
  { name: 'Bangkok', country: 'Thailand', latitude: 13.75, longitude: 100.5, timeZone: 'Asia/Bangkok' },
  { name: 'Chiang Mai', country: 'Thailand', latitude: 18.79, longitude: 98.98, timeZone: 'Asia/Bangkok' },
  { name: 'Phuket', country: 'Thailand', latitude: 7.88, longitude: 98.39, timeZone: 'Asia/Bangkok' },
  { name: 'Khon Kaen', country: 'Thailand', latitude: 16.43, longitude: 102.83, timeZone: 'Asia/Bangkok' },
  { name: 'Hat Yai', country: 'Thailand', latitude: 7.01, longitude: 100.47, timeZone: 'Asia/Bangkok' },
  { name: 'Beijing', country: 'China', latitude: 39.9, longitude: 116.4, timeZone: 'Asia/Shanghai' },
  { name: 'Shanghai', country: 'China', latitude: 31.23, longitude: 121.47, timeZone: 'Asia/Shanghai' },
  { name: 'Guangzhou', country: 'China', latitude: 23.13, longitude: 113.26, timeZone: 'Asia/Shanghai' },
  { name: 'Shantou', country: 'China', latitude: 23.35, longitude: 116.68, timeZone: 'Asia/Shanghai' },
  { name: 'Hong Kong', country: 'Hong Kong', latitude: 22.32, longitude: 114.17, timeZone: 'Asia/Hong_Kong' },
  { name: 'Taipei', country: 'Taiwan', latitude: 25.03, longitude: 121.57, timeZone: 'Asia/Taipei' },
  { name: 'Singapore', country: 'Singapore', latitude: 1.35, longitude: 103.82, timeZone: 'Asia/Singapore' },
  { name: 'Kuala Lumpur', country: 'Malaysia', latitude: 3.14, longitude: 101.69, timeZone: 'Asia/Kuala_Lumpur' },
  { name: 'Ho Chi Minh City', country: 'Vietnam', latitude: 10.82, longitude: 106.63, timeZone: 'Asia/Ho_Chi_Minh' },
  { name: 'Vientiane', country: 'Laos', latitude: 17.97, longitude: 102.63, timeZone: 'Asia/Vientiane' },
  { name: 'Tokyo', country: 'Japan', latitude: 35.68, longitude: 139.69, timeZone: 'Asia/Tokyo' },
  { name: 'Seoul', country: 'South Korea', latitude: 37.57, longitude: 126.98, timeZone: 'Asia/Seoul' },
  { name: 'London', country: 'United Kingdom', latitude: 51.51, longitude: -0.13, timeZone: 'Europe/London' },
  { name: 'New York', country: 'United States', latitude: 40.71, longitude: -74.01, timeZone: 'America/New_York' },
  { name: 'San Francisco', country: 'United States', latitude: 37.77, longitude: -122.42, timeZone: 'America/Los_Angeles' },
  { name: 'Sydney', country: 'Australia', latitude: -33.87, longitude: 151.21, timeZone: 'Australia/Sydney' },
]

/** The Thai names of the towns above and of those in Thailand. */
const TH: Readonly<Record<string, string>> = {
  Beijing: 'ปักกิ่ง',
  Shanghai: 'เซี่ยงไฮ้',
  Guangzhou: 'กว่างโจว',
  Shantou: 'ซัวเถา',
  'Hong Kong': 'ฮ่องกง',
  Taipei: 'ไทเป',
  Singapore: 'สิงคโปร์',
  'Kuala Lumpur': 'กัวลาลัมเปอร์',
  'Ho Chi Minh City': 'โฮจิมินห์',
  Vientiane: 'เวียงจันทน์',
  Tokyo: 'โตเกียว',
  Seoul: 'โซล',
  London: 'ลอนดอน',
  'New York': 'นิวยอร์ก',
  'San Francisco': 'ซานฟรานซิสโก',
  Sydney: 'ซิดนีย์',
  ...Object.fromEntries(THAI_TOWNS.map(([en, th]) => [en, th])),
}

/** A town's name in Thai when the app knows it, else as written. */
export const townName = (name: string, lang: Lang): string => (lang === 'th' ? (TH[name] ?? name) : name)
/** A place's name in the language shown. */
export const placeNameIn = (p: CorePlace, lang: Lang): string => (lang === 'th' && p.th ? p.th : townName(p.name, lang))

/** The same with its country in English, where two towns may share a name. */
export const placeLabel = (p: Place, lang: Lang): string => (lang === 'en' && p.country ? `${p.name}, ${p.country}` : placeNameIn(p, lang))

/** A town with what may be typed for it, in plain letters. */
interface Known {
  place: Place
  names: string[]
}
/** Without accents, spaces, dots, silenced letters (บุรีรัมย์, บุรีรัมณ์) and the two spellings of "ai" (ใหม่, ไหม่), which people mix up. */
const loose = (s: string) =>
  s
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f\s.'’-]|[ก-ฮ][ิุ]?์/g, '')
    .replace(/ใ/g, 'ไ')

let known: Known[] | null = null
/** Every town known without internet: the lists above, Thailand's and the world's. The last loads when the town box is first used. */
export async function knownTowns(): Promise<Known[]> {
  if (known) return known
  // No internet and not kept yet: the towns of the app's own code still answer.
  const more = await import('./worldTowns.ts').catch(() => null)
  const thailand = THAI_TOWNS.map(([name, , latitude, longitude]): Place => ({ name, country: 'Thailand', latitude, longitude, timeZone: 'Asia/Bangkok' }))
  const world = (more?.WORLD_TOWNS ?? []).flatMap(([country, timeZone, towns]) => towns.map(([name, th, latitude, longitude]): Place => ({ name, country, latitude, longitude, timeZone, ...(th ? { th } : {}) })))
  const listed = new Set(BUILT_IN_PLACES.map((p) => p.name))
  const all = [...BUILT_IN_PLACES, ...thailand.filter((p) => !listed.has(p.name)), ...world].map((place) => ({ place, names: [loose(place.name), loose(placeNameIn(place, 'th'))] }))
  if (more) known = all
  return all
}

/** The known towns for what was typed: the name itself, how it begins, then a part of it. */
function matching(towns: readonly Known[], typed: string): Place[] {
  if (!typed) return []
  const called = ALSO_CALLED[typed]
  const rank = (names: string[]) => (names.includes(typed) ? 0 : names.some((n) => n.startsWith(typed)) ? 1 : 2)
  return towns
    .filter((t) => t.place.name === called || t.names.some((n) => n.includes(typed)))
    .sort((a, b) => rank(a.names) - rank(b.names))
    .map((t) => t.place)
}

/** The known towns closest to a misspelt name; none when nothing is near. */
function closest(towns: readonly Known[], typed: string): Place[] {
  const room = typed.length >= 8 ? 2 : typed.length >= 5 ? 1 : 0
  if (!room) return []
  const far = towns.map((t) => Math.min(...t.names.map((n) => slips(n, typed))))
  const best = Math.min(...far)
  return best <= room ? towns.filter((_, i) => far[i] === best).map((t) => t.place) : []
}

const SERVICE = 'https://geocoding-api.open-meteo.com/v1'
/** How long the service may take before the known towns answer. */
const PATIENCE = 8000
interface Found {
  id: number
  name: string
  country?: string
  admin1?: string
  latitude: number
  longitude: number
  timezone?: string
}

/**
 * Asks the service. It gets the letters typed (or a town's number) and a language, and nothing else:
 * no birth date, time or name, no saved place, no cookie, and not which page asks. Null when it
 * can't be reached.
 */
async function ask<T>(path: 'search' | 'get', query: Record<string, string>, signal?: AbortSignal): Promise<T | null> {
  let timer: ReturnType<typeof setTimeout> | undefined
  try {
    const late = new Promise<null>((done) => (timer = setTimeout(done, PATIENCE, null)))
    const answer = fetch(`${SERVICE}/${path}?${new URLSearchParams({ ...query, format: 'json' })}`, { signal, credentials: 'omit', referrerPolicy: 'no-referrer' }).then((res) => (res.ok ? (res.json() as Promise<T>) : null))
    return await Promise.race([answer, late])
  } catch (e) {
    if ((e as Error).name === 'AbortError') throw e
    return null
  } finally {
    clearTimeout(timer)
  }
}

/** "Hat Yai, Songkhla", or the town alone when its region has the same name. */
function nameOf(r: Found): string {
  const region = r.admin1?.replace(/^จังหวัด/, '')
  return region && region !== r.name ? `${r.name}, ${region}` : r.name
}

const same = (a: Place, b: Place) => placeNameIn(b, 'th').split(',')[0] === placeNameIn(a, 'th') && Math.abs(a.latitude - b.latitude) < 0.2

export interface PlacesFound {
  places: Place[]
  /** The search service could not be reached, so only the towns the app knows were looked through. */
  offline: boolean
}

/**
 * Look a place up with the free Open-Meteo geocoding service (no key, returns the time zone), in
 * English or Thai by the letters typed: it finds Thai letters only when asked in Thai. `name` is
 * kept in English and `th` beside it for a reader of Thai. The towns the app knows fill in what the
 * service misses, and answer alone when it can't be reached.
 */
export async function searchPlaces(query: string, signal?: AbortSignal, lang: Lang = 'en'): Promise<PlacesFound> {
  // The service knows a town without the word for province, district or subdistrict, and without ฯ.
  const q = query.trim().replace(/^(จังหวัด|จ\.|อำเภอ|อ\.|ตำบล|ต\.)\s*|ฯ/g, '')
  if (q.length < 2) return { places: [], offline: false }
  const typed: Lang = /[\u0e00-\u0e7f]/.test(q) ? 'th' : 'en'
  const other = typed === 'th' ? 'en' : 'th'
  const [towns, answer] = await Promise.all([knownTowns(), ask<{ results?: Found[] }>('search', { count: '8', language: typed, name: q }, signal)])
  const plain = loose(q)
  const mine = matching(towns, plain)
  const remote = await Promise.all(
    (answer?.results ?? [])
      .filter((r) => r.timezone)
      .map(async (r): Promise<Place> => {
        const again = typed === 'th' || lang === 'th' ? await ask<Found>('get', { id: String(r.id), language: other }, signal) : null
        const [en, th] = typed === 'th' ? [again ?? r, r] : [r, again]
        const name = nameOf(en)
        return { name, country: en.country ?? '', latitude: r.latitude, longitude: r.longitude, timeZone: r.timezone!, ...(th && !TH[name] ? { th: nameOf(th) } : {}) }
      }),
  )
  const offline = answer === null
  if (!remote.length) return { places: mine.length ? mine.slice(0, 20) : closest(towns, plain), offline }
  // Thai letters, or a name people use for a town: the known ones the service left out come first.
  const extra = typed === 'th' || ALSO_CALLED[plain] ? mine.filter((p) => !remote.some((r) => same(p, r))).slice(0, 8) : []
  return { places: [...extra, ...remote], offline }
}

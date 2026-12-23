// The birth place search, with the town service's own answers saved on 23 December 2026 (names and
// positions only). Nothing here goes to the network.
import { afterEach, expect, it, vi } from 'vitest'
import { BUILT_IN_PLACES, placeLabel, placeNameIn, searchPlaces } from './places.ts'
import { THAI_TOWNS } from './thaiTowns.ts'
import { WORLD_TOWNS } from './worldTowns.ts'

const BKK = 'Asia/Bangkok'
const town = (id: number, name: string, admin1: string, country: string, latitude: number, longitude: number, timezone: string) => ({ id, name, admin1, country, latitude, longitude, timezone })
/** search: language and what was typed. get: language and id. A search that isn't here found nothing. */
const REPLIES: Record<string, unknown> = {
  'th เชียงใหม่': [town(1153671, 'เชียงใหม่', 'จังหวัดเชียงใหม่', 'ไทย', 18.79038, 98.98468, BKK)],
  'en 1153671': town(1153671, 'Chiang Mai', 'Chiang Mai', 'Thailand', 18.79038, 98.98468, BKK),
  'th กรุงเทพ': [town(1609350, 'กรุงเทพมหานคร', 'กรุงเทพฯ', 'ไทย', 13.75398, 100.50144, BKK)],
  'en 1609350': town(1609350, 'Bangkok', 'Bangkok', 'Thailand', 13.75398, 100.50144, BKK),
  'th หาดใหญ่': [town(1610780, 'หาดใหญ่', 'จังหวัดสงขลา', 'ไทย', 7.00836, 100.47668, BKK)],
  'en 1610780': town(1610780, 'Hat Yai', 'Songkhla', 'Thailand', 7.00836, 100.47668, BKK),
  'th ลอนดอน': [town(2643743, 'ลอนดอน', 'ประเทศอังกฤษ', 'สหราชอาณาจักร', 51.50853, -0.12574, 'Europe/London')],
  'en 2643743': town(2643743, 'London', 'England', 'United Kingdom', 51.50853, -0.12574, 'Europe/London'),
  'en London': [town(2643743, 'London', 'England', 'United Kingdom', 51.50853, -0.12574, 'Europe/London'), town(6058560, 'London', 'Ontario', 'Canada', 42.98339, -81.23304, 'America/Toronto')],
  'th 2643743': town(2643743, 'ลอนดอน', 'ประเทศอังกฤษ', 'สหราชอาณาจักร', 51.50853, -0.12574, 'Europe/London'),
}
let online = true
const asked = vi.fn<(address: string, init?: RequestInit) => void>()
vi.stubGlobal('fetch', async (address: string, init?: RequestInit) => {
  asked(address, init)
  if (!online) throw new TypeError('Failed to fetch')
  const u = new URL(address)
  const [path, q] = [u.pathname, u.searchParams]
  const reply = REPLIES[`${q.get('language')} ${q.get('name') ?? q.get('id')}`]
  return { ok: path.endsWith('/search') || !!reply, json: async () => (path.endsWith('/search') ? { results: reply } : reply) }
})
afterEach(() => {
  online = true
  asked.mockClear()
})
const find = async (q: string, lang: 'en' | 'th' = 'th') => (await searchPlaces(q, undefined, lang)).places
const names = async (q: string, lang: 'en' | 'th' = 'th') => (await find(q, lang)).map((p) => placeLabel(p, lang))

it('finds a town typed in Thai, whichever language the app is in', async () => {
  for (const lang of ['th', 'en'] as const) expect((await find('เชียงใหม่', lang))[0]).toEqual({ name: 'Chiang Mai', country: 'Thailand', latitude: 18.79038, longitude: 98.98468, timeZone: BKK })
  expect(await names('เชียงใหม่')).toEqual(['เชียงใหม่'])
  expect(await names('เชียงใหม่', 'en')).toEqual(['Chiang Mai, Thailand'])
  expect(await names('จังหวัดเชียงใหม่')).toEqual(['เชียงใหม่'])
  expect(await names('จ. เชียงใหม่')).toEqual(['เชียงใหม่'])
  for (const q of ['กรุงเทพ', 'กรุงเทพฯ']) expect(await names(q)).toEqual(['กรุงเทพฯ'])
})

it('keeps the English name, and the Thai one beside it', async () => {
  const [london] = await find('ลอนดอน')
  expect(london).toMatchObject({ name: 'London, England', th: 'ลอนดอน, ประเทศอังกฤษ', timeZone: 'Europe/London' })
  expect(placeNameIn(london, 'en')).toBe('London, England')
  // The app knows both towns itself, and lists each once.
  expect(await names('หาดใหญ่')).toEqual(['หาดใหญ่, สงขลา'])
})

it('typed in English it asks as before, and in Thai also for the Thai names', async () => {
  expect(await names('London', 'en')).toEqual(['London, England, United Kingdom', 'London, Ontario, Canada'])
  expect(asked).toHaveBeenCalledTimes(1)
  expect(await names('London')).toEqual(['ลอนดอน, ประเทศอังกฤษ', 'London, Ontario'])
})

it('finds every province in Thai and English with no internet', async () => {
  online = false
  expect(THAI_TOWNS.length).toBeGreaterThanOrEqual(77)
  for (const [en, th] of THAI_TOWNS) {
    expect(await names(th), th).toContain(th)
    expect((await find(en, 'en'))[0], en).toMatchObject({ name: en, country: 'Thailand', timeZone: BKK })
  }
})

it('knows short names, half a name and common misspellings', async () => {
  for (const q of ['โคราช', 'Korat']) expect((await names(q))[0], q).toBe('นครราชสีมา')
  expect(await names('กทม.')).toEqual(['กรุงเทพฯ'])
  expect(await names('อยุธยา')).toEqual(['พระนครศรีอยุธยา'])
  expect(await names('อุดร')).toEqual(['อุดรธานี'])
  expect(await names('เลย')).toEqual(['เลย'])
  for (const [typed, meant] of [['เชียงไหม่', 'เชียงใหม่'], ['สุราษธานี', 'สุราษฎร์ธานี'], ['บุรีรัมณ์', 'บุรีรัมย์'], ['อุบลราชธาณี', 'อุบลราชธานี'], ['Chiangmai', 'เชียงใหม่'], ['Chaing Mai', 'เชียงใหม่']]) expect(await names(typed), typed).toEqual([meant])
})

it('finds nothing for what is no town', async () => {
  for (const q of ['ไม่มีเมืองนี้หรอก', 'zzzzzz', 'ร์', 'x']) expect(await names(q), q).toEqual([])
})

it('has a Thai name for every built-in town', () => {
  expect(new Set(WORLD_TOWNS.flatMap(([country, , ts]) => ts.map((x) => `${country} ${x[0]}`))).size).toBeGreaterThan(600)
  for (const p of BUILT_IN_PLACES) expect(placeNameIn(p, 'th'), p.name).toMatch(/^[ก-๙ฯ]+$/)
})

it('finds the world’s big towns with no internet, and says it could not ask', async () => {
  online = false
  const cases = [['Osaka', 'Asia/Tokyo'], ['โอซาก้า', 'Asia/Tokyo'], ['Sao Paulo', 'America/Sao_Paulo'], ['Saigon', 'Asia/Ho_Chi_Minh'], ['ปีนัง', 'Asia/Kuala_Lumpur'], ['Nairobi', 'Africa/Nairobi'], ['Melborne', 'Australia/Melbourne']]
  for (const [q, zone] of cases) {
    const { places, offline } = await searchPlaces(q)
    expect(offline).toBe(true)
    expect(places[0], q).toMatchObject({ timeZone: zone })
  }
  online = true
  expect((await searchPlaces('London')).offline).toBe(false)
})

it('every town of the world list can be read', () => {
  for (const [country, zone, towns] of WORLD_TOWNS) {
    expect(() => new Intl.DateTimeFormat('en', { timeZone: zone }), `${country} ${zone}`).not.toThrow()
    for (const [en, th, lat, lon] of towns) {
      expect(en && Math.abs(lat) <= 90 && Math.abs(lon) <= 180, en).toBe(true)
      expect(th, en).toMatch(/^[ก-๙ .-]*$/)
    }
  }
})

it('sends the service the letters typed and a language, and nothing about the person', async () => {
  // Everything the app keeps about people, on the phone while they search.
  vi.stubGlobal('localStorage', { getItem: () => JSON.stringify({ people: [{ form: { name: 'Somsri', date: '1994-04-15', time: '09:31', place: BUILT_IN_PLACES[2] } }] }) })
  await find('  จ.เชียงใหม่ ')
  await find('London')
  expect(asked.mock.calls.length).toBeGreaterThan(3)
  for (const [address, init] of asked.mock.calls) {
    const u = new URL(address)
    const sent = Object.fromEntries(u.searchParams)
    if (u.pathname === '/v1/search') expect(sent).toEqual({ count: '8', format: 'json', language: expect.stringMatching(/^(en|th)$/), name: expect.stringMatching(/^(เชียงใหม่|London)$/) })
    else {
      expect(u.pathname).toBe('/v1/get')
      expect(sent).toEqual({ format: 'json', language: expect.stringMatching(/^(en|th)$/), id: expect.stringMatching(/^\d+$/) })
    }
    expect(u.origin).toBe('https://geocoding-api.open-meteo.com')
    expect(init).toEqual({ signal: undefined, credentials: 'omit', referrerPolicy: 'no-referrer' })
  }
  vi.unstubAllGlobals()
})

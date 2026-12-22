import { describe, expect, it } from 'vitest'
import { DEITY_IDS, PLACE_DEITIES, deitiesOf, type DeityId } from '../../sections/pray/deities.ts'
import { PLACES } from '../../sections/pray/data.ts'
import { MORE } from '../../sections/pray/more.ts'
import { thanksOf } from '../../sections/pray/thanks.ts'
import type { Both } from '../../sections/content.types.ts'
import type { Place } from '../../sections/pray/types.ts'
import { mapLink } from './filters.ts'
import { placeIndex, searchPlaces } from './search.ts'

const ids = (q: string) => searchPlaces(PLACES, q).found.map((p) => p.id)
const all = (q: string, fits: (p: Place) => boolean) => {
  const { found, near } = searchPlaces(PLACES, q)
  expect(near, q).toBeUndefined()
  expect(found.length, q).toBeGreaterThan(0)
  expect(found.filter((p) => !fits(p)).map((p) => p.id), q).toEqual([])
  expect(found.length, q).toBe(PLACES.filter(fits).length)
}

describe('the search of Places to pray', () => {
  it('reads a whole sentence about what to ask for, in both languages', () => {
    for (const q of ['ขอเรื่องความรัก', 'อยากมีแฟน', 'where can I pray to find a girlfriend?']) all(q, (p) => p.askFor.includes('love'))
    for (const q of ['where to ask for a job', 'อยากได้งานใหม่ ไปไหว้ที่ไหนดี', 'หางาน']) all(q, (p) => p.askFor.includes('work'))
    all('อยากมีลูก', (p) => p.askFor.includes('children'))
    all('ขอให้สอบติด', (p) => p.askFor.includes('study'))
    all('ขอวีซ่า', (p) => p.askFor.includes('visa'))
    all('for good luck', (p) => p.askFor.includes('luck'))
    // The place where it is the main reason comes first.
    expect(ids('ขอเรื่องความรัก')[0]).toBe('trimurti-shrine')
  })

  it('finds a god by any of its names', () => {
    const god: [string, DeityId][] = [['พระพิฆเนศ', 'ganesha'], ['พิฆเณศ', 'ganesha'], ['ganpati', 'ganesha'], ['เจ้าแม่กวนอิม', 'guanyin'], ['Kuan Yin', 'guanyin'], ['ท้าวเวสสุวรรณ', 'wessuwan'], ['พระพรหม', 'brahma'], ['พระราหู', 'rahu'], ['พระแม่ลักษมี', 'lakshmi'], ['พญานาค', 'naga']]
    for (const [q, id] of god) all(q, (p) => deitiesOf(p.id).includes(id))
  })

  it('says it found nothing for a country with no place, not that some come close', () => {
    for (const q of ['philippines', 'manila', 'ฟิลิปปินส์']) expect(searchPlaces(PLACES, q), q).toEqual({ found: [] })
  })
  it('puts a god, a wish and a place together', () => {
    all('ganesha in india', (p) => p.country === 'india' && deitiesOf(p.id).includes('ganesha'))
    expect(ids('Ganesha Pune')).toEqual(['dagdusheth-ganpati-pune'])
    expect(ids('กวนอิม ฮ่องกง')).toEqual(['wong-tai-sin-temple', 'repulse-bay-kwun-yam'])
    all('ขอคู่ที่ไต้หวัน', (p) => p.country === 'taiwan' && p.askFor.includes('love'))
    // Nothing fits both: says so and shows the ones that fit one of them.
    const { found, near } = searchPlaces(PLACES, 'พระราหู ญี่ปุ่น')
    expect(near).toBe(true)
    expect(found.length).toBeGreaterThan(0)
  })

  it('finds a place by its name, and by what people call it', () => {
    const named: [string, string][] = [['วัดพระแก้ว', 'wat-phra-kaew'], ['wat pho', 'wat-pho'], ['Erawan Shrine', 'erawan-shrine'], ['เอราวัณ', 'erawan-shrine'], ['ไอ้ไข่', 'ai-khai-wat-chedi'], ['ย่าโม', 'thao-suranaree-monument'], ['วัดแขก', 'wat-khaek-silom'], ['คำชะโนด', 'kham-chanot'], ['พุทธคยา', 'mahabodhi-bodh-gaya'], ['Golden Temple', 'golden-temple-amritsar'], ['ร.5', 'equestrian-statue-of-king-rama-v'], ['伏見稲荷大社', 'fushimi-inari-taisha']]
    for (const [q, id] of named) expect(ids(q), q).toEqual([id])
    for (const p of PLACES) {
      expect(ids(p.names.en), p.names.en).toContain(p.id)
      expect(ids(p.names.th), p.names.th).toContain(p.id)
    }
    expect(ids('สังเวชนียสถาน').length).toBe(4)
  })

  it('shows everything for a query that has not chosen yet, nothing for nonsense, and guesses a slip', () => {
    for (const q of ['', '  ', 'temples', 'where should I pray?', 'วัด', 'ขอพรที่ไหนดี']) expect(ids(q).length, q).toBe(PLACES.length)
    expect(ids('asdfgh')).toEqual([])
    expect(searchPlaces(PLACES, 'ganehsa').meant).toEqual(['ganesha'])
  })

  it('works where the browser cannot cut Thai into words', () => {
    const index = placeIndex(PLACES, { segment: null })
    for (const q of ['ขอเรื่องความรัก', 'อยากมีลูก ไปไหว้ที่ไหนดี', 'พาแม่ไปไหว้พระขอให้หายป่วย']) expect(searchPlaces(PLACES, q, index).found.map((p) => p.id), q).toEqual(ids(q))
  })
})

describe('the fuller entries', () => {
  it('points only at places that exist, and gives every god at least one place', () => {
    const known = new Set(PLACES.map((p) => p.id))
    expect([...Object.keys(MORE), ...Object.keys(PLACE_DEITIES)].filter((id) => !known.has(id))).toEqual([])
    for (const id of DEITY_IDS) expect(PLACES.some((p) => deitiesOf(p.id).includes(id)), id).toBe(true)
  })

  it('says the hours, the way there and what not to do for the places people ask about most', () => {
    for (const id of ['erawan-shrine', 'trimurti-shrine', 'huai-khwang-ganesha', 'wat-khaek-silom', 'wat-phra-kaew', 'wat-pho', 'longshan-temple-taipei', 'siddhivinayak-mumbai']) {
      const p = PLACES.find((x) => x.id === id)!
      for (const k of ['hours', 'fee', 'getThere'] as const) expect(p[k]?.th, `${id} ${k}`).toBeTruthy()
      expect(p.dont?.length, id).toBeGreaterThan(0)
    }
  })

  it('does not say the same rule twice', () => {
    const khaek = PLACES.find((p) => p.id === 'wat-khaek-silom')!
    const all = [...khaek.offerings, ...khaek.etiquette, ...khaek.dont!].map((x) => x.en).join(' ')
    expect(all.match(/meat/gi)?.length).toBe(1)
    expect(all.match(/photo/gi)?.length).toBe(1)
  })

  it('tells every place’s visitors what to do when the wish comes true', () => {
    for (const p of PLACES) {
      const { lines } = thanksOf(p)
      expect(lines.length, p.id).toBeGreaterThan(0)
    }
    const kitano = thanksOf(PLACES.find((p) => p.id === 'kitano-tenmangu')!)
    expect(kitano.common).toBe(true)
    // แก้บน is a Thai custom, and only for someone who made a vow.
    for (const p of PLACES) if (p.country !== 'thailand' && thanksOf(p).common) expect(thanksOf(p).lines.map((x) => x.th).join(' '), p.id).not.toContain('แก้บน')
  })

  it('gives every place its own sources and a map link that opens outside the app', () => {
    for (const p of PLACES) {
      const keys = [...p.sources, ...thanksOf(p).sources].map((s) => s.title + (s.by ?? ''))
      expect(new Set(keys).size, p.id).toBe(keys.length)
      expect(mapLink(p)).toMatch(/^https:\/\/www\.google\.com\/maps\/search\/\?api=1&query=\S+$/)
    }
  })

  it('writes the new texts in Thai letters, with Thai full in every line', () => {
    const lines = (p: Place): (Both | undefined)[] => [p.hours, p.fee, p.getThere, p.visitNote, p.why, p.deity, ...(p.dont ?? []), ...(p.thanks ?? []), ...p.howToPray, ...p.offerings, ...p.etiquette]
    // Names people always write in English letters: the train lines and a bus number, and a station exit.
    const names = /\b(?:BTS|MRT|MTR|JR|SkyTrain|288D|B)\b/g
    const bad: string[] = []
    for (const p of PLACES)
      for (const x of lines(p)) {
        if (!x) continue
        if (!/[\u0e00-\u0e7f]/.test(x.th) || /[A-Za-z]/.test(x.th.replace(names, ''))) bad.push(`${p.id}: ${x.th}`)
      }
    expect(bad).toEqual([])
  })
})

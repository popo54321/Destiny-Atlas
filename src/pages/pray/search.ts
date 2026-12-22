// The search of Places to pray (ROADMAP J43): a word or a whole sentence, in English or Thai,
// such as "where to ask for a job in Bangkok" or ขอเรื่องความรัก.
//
// The words are read by the shared search (core/text/search.ts). What it looks through is not
// the places themselves but what people say about them: what they ask for, the god, the country,
// the area, the kind of place and the place's own name. A place is found when it fits every
// kind of thing named ("Ganesha" and "Pune"). A place called by its name always comes first.
import { search, searchIndex, type SearchIndex, type SearchOptions } from '../../core/text/search.ts'
import { DEITIES, DEITY_IDS, deitiesOf } from '../../sections/pray/deities.ts'
import { COUNTRIES, PRAY_WISHES, type Country, type Place, type PlaceKind, type PrayWish } from '../../sections/pray/types.ts'

/** How people say what they want to ask for. */
const WISH_WORDS: Record<PrayWish, string> = {
  love: 'love, relationship, partner, soulmate, boyfriend, girlfriend, husband, wife, marriage, marry, married, wedding, single, dating, crush, heartbroken, breakup, ex, ความรัก, รัก, คู่, คู่ครอง, เนื้อคู่, หาคู่, ขอคู่, แฟน, สามี, ภรรยา, แต่งงาน, คนรัก, คนโสด, โสด, อกหัก, คืนดี, คนคุย',
  work: 'work, job, career, promotion, interview, boss, office, employment, unemployed, new job, การงาน, งาน, หางาน, สมัครงาน, ได้งาน, งานใหม่, สัมภาษณ์งาน, เลื่อนตำแหน่ง, เลื่อนขั้น, ตำแหน่ง, หน้าที่การงาน, อาชีพ, เปลี่ยนงาน, ตกงาน',
  money: 'money, business, wealth, rich, trade, sales, shop, debt, finance, income, salary, การเงิน, เงิน, เงินทอง, ค้าขาย, ขายของ, ขายดี, ธุรกิจ, กิจการ, เปิดร้าน, ร้านค้า, รวย, ร่ำรวย, หนี้, ปลดหนี้, หมดหนี้, ทรัพย์',
  luck: 'lottery, luck, fortune, gamble, jackpot, โชคลาภ, โชคดี, โชค, ลาภ, หวย, เลขเด็ด, ลอตเตอรี่, ถูกหวย, เสี่ยงโชค, สลาก',
  study: 'study, exam, school, university, college, test, learning, grades, scholarship, student, การเรียน, เรียน, เรียนต่อ, สอบ, สอบติด, สอบผ่าน, เข้ามหาวิทยาลัย, มหาวิทยาลัย, สอบเข้า, ทุนการศึกษา, สอบราชการ, สอบบรรจุ',
  health: 'health, healthy, sick, illness, disease, cancer, surgery, recover, hospital, heal, สุขภาพ, ป่วย, หายป่วย, โรค, รักษาโรค, แข็งแรง, เจ็บป่วย, ผ่าตัด, โรงพยาบาล, อายุยืน, มะเร็ง',
  children: 'baby, child, pregnant, pregnancy, fertility, conceive, birth, kid, ขอลูก, มีลูก, ลูก, บุตร, มีบุตร, ตั้งครรภ์, ท้อง, คลอด, คลอดลูก',
  safety: 'travel, trip, journey, flight, safe, safety, drive, accident, เดินทาง, เดินทางปลอดภัย, ปลอดภัย, แคล้วคลาด, อุบัติเหตุ, ขับรถ, รถใหม่, ออกรถใหม่',
  protection: 'protection, protect, curse, bad year, black magic, evil, zodiac clash, แก้ชง, ปีชง, สะเดาะเคราะห์, เคราะห์, ปัดเป่า, คุณไสย, ของไม่ดี, ซวย, ดวงตก, เสริมดวง, คุ้มครอง, สิ่งไม่ดี',
  court: 'court, lawsuit, legal, dispute, rival, enemy, case, คดี, คดีความ, ขึ้นศาล, ฟ้องร้อง, ข้อพิพาท, คู่แข่ง, ศัตรู',
  house: 'house, land, property, condo, real estate, sell house, buy house, บ้าน, ที่ดิน, ขายบ้าน, ขายที่ดิน, ซื้อบ้าน, คอนโด, บ้านใหม่',
  visa: 'visa, abroad, overseas, immigration, work abroad, study abroad, วีซ่า, ต่างประเทศ, เมืองนอก, ไปเมืองนอก, เรียนต่อต่างประเทศ, ทำงานต่างประเทศ',
  charm: 'charm, charisma, popular, liked, attractive, เสน่ห์, เมตตา, เมตตามหานิยม, คนเอ็นดู, มหาเสน่ห์, ผู้ใหญ่เมตตา',
}

const COUNTRY_WORDS: Record<Country, string> = {
  thailand: 'thailand, thai, ไทย, ประเทศไทย, เมืองไทย',
  myanmar: 'myanmar, burma, burmese, เมียนมา, พม่า, ประเทศพม่า',
  laos: 'laos, lao, ลาว, ประเทศลาว',
  cambodia: 'cambodia, khmer, กัมพูชา, เขมร',
  vietnam: 'vietnam, vietnamese, เวียดนาม',
  malaysia: 'malaysia, มาเลเซีย, มาเล',
  singapore: 'singapore, สิงคโปร์',
  indonesia: 'indonesia, bali, อินโดนีเซีย, บาหลี',
  philippines: 'philippines, manila, ฟิลิปปินส์, มะนิลา',
  china: 'china, จีน, เมืองจีน, ประเทศจีน',
  'hong-kong': 'hong kong, hongkong, ฮ่องกง',
  macau: 'macau, macao, มาเก๊า',
  taiwan: 'taiwan, ไต้หวัน',
  japan: 'japan, japanese, ญี่ปุ่น',
  korea: 'korea, korean, เกาหลี, เกาหลีใต้',
  india: 'india, indian, อินเดีย, ประเทศอินเดีย',
  nepal: 'nepal, เนปาล',
  'sri-lanka': 'sri lanka, ceylon, ศรีลังกา',
  bhutan: 'bhutan, ภูฏาน',
}

const KIND_WORDS: Partial<Record<PlaceKind, string>> = {
  'hindu-shrine': 'hindu, ฮินดู, เทพฮินดู, เทพอินเดีย, เทวาลัย',
  'chinese-shrine': 'chinese, taoist, ศาลเจ้าจีน, วัดจีน, เทพเจ้าจีน, เทพจีน',
  'shinto-shrine': 'shinto, jinja, ชินโต, ศาลเจ้าญี่ปุ่น, ศาลเจ้าชินโต',
  'sikh-temple': 'sikh, gurdwara, ซิกข์, คุรุทวารา',
}

/** What people call a place besides its names. */
const PLACE_WORDS: Record<string, string> = {
  'erawan-shrine': 'erawan, เอราวัณ, พรหมเอราวัณ, ราชประสงค์',
  'trimurti-shrine': 'เซ็นทรัลเวิลด์, central world, centralworld',
  'ganesha-shrine-centralworld': 'เซ็นทรัลเวิลด์, central world, centralworld',
  'wat-khaek-silom': 'วัดแขก, wat khaek, แขกสีลม',
  'wat-leng-noei-yi': 'เล่งเน่ยยี่, มังกรกมลาวาส, wat mangkon, leng noei yi',
  'wat-phra-kaew': 'emerald buddha, grand palace, พระแก้วมรกต, วัดพระแก้ว, พระบรมมหาราชวัง',
  'wat-pho': 'วัดโพธิ์, reclining buddha',
  'wat-arun': 'วัดอรุณ, temple of dawn, วัดแจ้ง',
  'wat-saket': 'ภูเขาทอง, golden mount, วัดสระเกศ',
  'ai-khai-wat-chedi': 'ไอ้ไข่, วัดเจดีย์, ai khai',
  'kham-chanot': 'คำชะโนด, kham chanod',
  'wat-sothon': 'หลวงพ่อโสธร, วัดโสธร, วัดหลวงพ่อโสธร',
  'mae-nak-phra-khanong': 'แม่นาค, แม่นากพระโขนง, แม่นาก, mae nak, วัดมหาบุศย์',
  'wat-phra-that-doi-suthep': 'ดอยสุเทพ, doi suthep',
  'wat-phra-that-doi-kham': 'ดอยคำ, หลวงพ่อทันใจ, doi kham',
  'thao-suranaree-monument': 'ย่าโม, ya mo, ท้าวสุรนารี',
  'equestrian-statue-of-king-rama-v': 'รัชกาลที่ 5, ร.5, ร5, rama v, rama 5, เสด็จพ่อ ร.5, พระพุทธเจ้าหลวง',
  'krom-luang-chumphon': 'เสด็จเตี่ย, กรมหลวงชุมพร',
  'phra-phuttha-chinnarat': 'หลวงพ่อพระพุทธชินราช, พระพุทธชินราช, พุทธชินราช',
  'lakshmi-shrine-gaysorn-village': 'เกษร, gaysorn',
  'fushimi-inari-taisha': 'ฟูชิมิอินาริ, red gates, เสาแดง, ศาลเจ้าเสาแดง',
  'senso-ji': 'อาซากุสะ, asakusa, วัดอาซากุสะ',
  'che-kung-temple': 'วัดกังหัน, กังหันลม, แชกงหมิว, windmill',
  'wong-tai-sin-temple': 'หวังต้าเซียน, หว่องไทซิน',
  'shwedagon-pagoda': 'ชเวดากอง',
  'kyaiktiyo-golden-rock': 'golden rock, พระธาตุอินทร์แขวน, อินทร์แขวน',
  'golden-temple-amritsar': 'golden temple, สุวรรณวิหาร, วิหารทอง',
  'chilkur-balaji': 'visa balaji, visa god',
  'kashi-vishwanath': 'varanasi, benares, พาราณสี',
  'mahabodhi-bodh-gaya': 'พุทธคยา, bodhgaya, bodh gaya, สังเวชนียสถาน, สังเวชนียสถาน 4 ตำบล, ตรัสรู้',
  'lumbini-maya-devi': 'lumbini, ลุมพินี, ลุมพินีวัน, สังเวชนียสถาน, สังเวชนียสถาน 4 ตำบล, ประสูติ',
  sarnath: 'สารนาถ, สังเวชนียสถาน, สังเวชนียสถาน 4 ตำบล, ปฐมเทศนา',
  kushinagar: 'กุสินารา, สังเวชนียสถาน, สังเวชนียสถาน 4 ตำบล, ปรินิพพาน',
  'temple-of-the-tooth-kandy': 'พระเขี้ยวแก้ว, tooth relic, tooth',
  'buddha-tooth-relic-temple': 'พระเขี้ยวแก้ว, tooth relic',
}

/** Thai words of asking for a place, so that the cut never mistakes them for part of something else. */
const ASKING_TH =
  'ขอ ขอให้ ขอพร ขอพรเรื่อง ขอเรื่อง อยาก อยากได้ อยากมี อยากให้ อยากขอ อยากไป ไหว้ ไหว้พระ ไหว้ขอพร ไหว้ที่ไหน ไหว้ไหน มู ไปมู ที่ไหน ที่ไหนดี ไหน ไหนดี วัด วัดไหน ศาล ศาลไหน ศาลเจ้า เทพ เทพเจ้า องค์ไหน สักการะ บูชา บน แก้บน แถว ใกล้ ใกล้ๆ ประเทศ จังหวัด อำเภอ เขต เมือง ถนน ช่วยเรื่อง ดัง ศักดิ์สิทธิ์ หน่อย แนะนำ ต้อง ควร ที่ขอพร สถานที่ เที่ยว ขอความช่วยเหลือ ให้ดี เรื่อง คน พระ เจ้าแม่ เจ้าพ่อ พระแม่'.split(' ')

/** English words of asking for a place, which say nothing about which one. */
const ASKING_EN = /\b(?:pray(?:s|ed|ing|er|ers)?|ask(?:s|ed|ing)?|wish(?:es|ed|ing)?|wants?|needs?|finds?|finding|help(?:s|ing)?|bless(?:ing|ings|ed)?|places?|spots?|visit(?:s|ing)?|best|famous|holy|sacred|near|nearby|temples?|shrines?|pagodas?|wat|which|recommend(?:ed)?|worship)\b/gi

/** Two-word things that lose their meaning apart, or once a word above is dropped. The shared search also drops "luck" as filler. */
const AS_ONE: [RegExp, string][] = [
  [/\bgolden (?:temple)\b/gi, 'goldentemple'],
  [/\b(?:good |bad )?luck(?:y)?\b/gi, ' lottery '],
  [/ร\.\s?5|รัชกาลที่\s?5/g, 'รัชกาลที่ห้า'],
]

const tidy = (text: string) => AS_ONE.reduce((out, [from, to]) => out.replace(from, to), text).replace(ASKING_EN, ' ')

const list = (text: string) => text.split(', ')

/** The areas a region names: "Silom, Bang Rak, Bangkok" is three. */
function areas(p: Place): string[] {
  const en = p.region.en.replace(/\(([^)]*)\)/g, ', $1').split(',').map((x) => x.trim().replace(/^(?:near|mueang) /i, '')).filter((x) => /^[A-Z]/.test(x))
  const th = p.region.th
    .replace(/[()]/g, ' ')
    .split(/\s+/)
    .map((x) => x.replace(/^(?:อ\.|จ\.|ต\.|อำเภอ|จังหวัด|ถนน|เขต|เมือง|รัฐ|ย่าน|ใกล้)/, '').replace(/ฯ$/, ''))
    .filter((x) => x.length > 2)
  return [...en, ...th].flatMap((x) => (x === 'กรุงเทพ' ? ['กรุงเทพ', 'กทม', 'กรุงเทพมหานคร'] : [x]))
}

/** A Thai name without the word for temple or shrine: เอราวัณ, อรุณ. Left whole when what is left is an everyday word. */
const EVERYDAY = new Set(['โบสถ์', 'แขก', 'ฉลอง', 'อุปคุต', 'วิษณุ', 'ลามะ', 'อรุณ'])
const bareTh = (name: string) => name.replace(/^(?:วัด|ศาลเจ้า|ศาล|เทวาลัย)(?!พระ|เจ้า)/, '')

/** Everything a place is called. */
function namesOf(p: Place): string[] {
  const th = p.names.th.split(/[()]/).map((x) => x.trim()).filter(Boolean)
  const bare = th.map(bareTh).filter((x) => x.length >= 5 && !EVERYDAY.has(x))
  const en = [p.names.en, ...p.names.en.split(/[()]/), p.names.en.split(',')[0]].map(tidy)
  return [...th, ...bare, ...en, ...(p.names.local?.map((n) => n.text) ?? []), ...(p.search ?? []).map(tidy), ...(Object.hasOwn(PLACE_WORDS, p.id) ? list(PLACE_WORDS[p.id]).map(tidy) : [])].map((x) => x.trim()).filter((x) => x.length > 1)
}

export type Facet = 'place' | 'deity' | 'wish' | 'country' | 'area' | 'kind'

export interface PlaceIndex {
  index: SearchIndex
  /** Which facets each place has, such as "deity:ganesha". */
  of: Map<string, Set<string>>
}

export function placeIndex(places: readonly Place[], options: SearchOptions = {}): PlaceIndex {
  const of = new Map(places.map((p) => [p.id, new Set([`place:${p.id}`, `country:${p.country}`, `kind:${p.kind}`, ...p.askFor.map((w) => `wish:${w}`), ...deitiesOf(p.id).map((d) => `deity:${d}`)])]))
  const lower = (words: readonly string[]) => words.map((x) => x.toLowerCase())
  const countryWords = new Set(Object.values(COUNTRY_WORDS).flatMap((x) => lower(list(x))))
  const areaWords = new Set<string>()
  for (const p of places)
    for (const a of areas(p)) {
      // "Hong Kong" and "Singapore" are countries here, not areas as well.
      if (countryWords.has(a.toLowerCase())) continue
      areaWords.add(a)
      of.get(p.id)!.add(`area:${a.toLowerCase()}`)
    }
  // A name that is only a god, a wish or an area (Wat Vishnu without "Wat", วัดวีซ่า) belongs to that instead.
  const taken = new Set([...countryWords, ...lower([...areaWords]), ...DEITY_IDS.flatMap((id) => lower(DEITIES[id].words)), ...[...Object.values(WISH_WORDS), ...Object.values(KIND_WORDS)].flatMap((x) => lower(list(x)))])
  const entries = [
    ...places.map((p) => ({ id: `place:${p.id}`, words: namesOf(p).filter((x) => !taken.has(x.toLowerCase())) })),
    ...DEITY_IDS.map((id) => ({ id: `deity:${id}`, words: DEITIES[id].words.map(tidy) })),
    ...PRAY_WISHES.map((id) => ({ id: `wish:${id}`, words: list(WISH_WORDS[id]) })),
    ...COUNTRIES.map((id) => ({ id: `country:${id}`, words: list(COUNTRY_WORDS[id]) })),
    ...(Object.keys(KIND_WORDS) as PlaceKind[]).map((id) => ({ id: `kind:${id}`, words: list(KIND_WORDS[id]!) })),
    ...[...areaWords].map((a) => ({ id: `area:${a.toLowerCase()}`, words: [a] })),
  ]
  return { index: searchIndex(entries, { ...options, known: [...ASKING_TH, ...(options.known ?? [])] }), of }
}

export interface PlacesFound {
  found: Place[]
  /** The words we think were meant, if the spelling was off. */
  meant?: string[]
  /** No place fits everything asked, so these fit most of it. */
  near?: true
}

const kindOf = (facet: string) => facet.slice(0, facet.indexOf(':')) as Facet

/** One index a list: the app's own places and the world's are searched apart. */
const made = new WeakMap<readonly Place[], PlaceIndex>()

/** The places a query is about, best first. An empty query: all of them. */
export function searchPlaces(places: readonly Place[], query: string, given?: PlaceIndex): PlacesFound {
  if (!query.trim()) return { found: [...places] }
  if (!given && !made.has(places)) made.set(places, placeIndex(places))
  const { index, of } = given ?? made.get(places)!
  const asked = tidy(query)
  // "temples", ขอพรที่ไหนดี: nothing chosen yet, so everything.
  if (!asked.trim() || onlyAsking(asked)) return { found: [...places] }
  const { ids, meant, empty } = search(index, asked)
  if (empty) return { found: [...places] }
  if (!ids.length) return { found: [] }

  const has = (p: Place, facet: string) => of.get(p.id)!.has(facet)
  const named = ids.filter((x) => kindOf(x) === 'place').flatMap((x) => places.filter((p) => has(p, x)))
  const groups = new Map<Facet, string[]>()
  for (const x of ids) if (kindOf(x) !== 'place') groups.set(kindOf(x), [...(groups.get(kindOf(x)) ?? []), x])
  const wishes = (groups.get('wish') ?? []).map((x) => x.slice('wish:'.length) as PrayWish)
  // Within the same fit: a place where the wish is the main reason comes first, then the list's order.
  const rank = (p: Place) => (wishes.length ? Math.min(...wishes.map((w) => (p.askFor.indexOf(w) + 1 || 9))) : 0)
  const scored = places
    .map((p, i) => {
      const hit = [...groups.values()].map((g) => g.filter((x) => has(p, x)).length)
      return { p, i, groups: hit.filter(Boolean).length, hits: hit.reduce((a, b) => a + b, 0) }
    })
    .filter((x) => x.groups > 0)
    .sort((a, b) => b.groups - a.groups || b.hits - a.hits || rank(a.p) - rank(b.p) || a.i - b.i)

  if (named.length) {
    // A name with an area or a wish is still that place; a name with a god also shows the god's other places.
    const more = groups.has('deity') ? scored.filter((x) => x.groups === groups.size).map((x) => x.p) : []
    return { found: [...new Set([...named, ...more])], meant }
  }
  const all = scored.filter((x) => x.groups === groups.size)
  if (all.length) return { found: all.map((x) => x.p), meant }
  // A country the app knows but has no place in, such as the Philippines since J67.
  if (!scored.length) return { found: [] }
  const most = scored[0].groups
  return { found: scored.filter((x) => x.groups === most).map((x) => x.p), meant, near: true }
}

/** Whether a Thai query is only "where shall I go to pray". */
function onlyAsking(query: string): boolean {
  let rest = query.replace(/\s+/g, '')
  const words = [...ASKING_TH, 'ดี', 'ได้', 'บ้าง', 'ไป', 'ครับ', 'ค่ะ', 'คะ', 'ที่'].sort((a, b) => b.length - a.length)
  while (rest) {
    const word = words.find((w) => rest.startsWith(w))
    if (!word) return false
    rest = rest.slice(word.length)
  }
  return true
}

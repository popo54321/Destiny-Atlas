// The search the list pages share (Dreams, Signs; ROADMAP J31): type a word or a whole
// sentence, in English or Thai, and get the entries it is about, best match first.
//
// How it reads a query:
// 1. English is cut into words, brought to a plain form ("teeth" and "tooth" are one word)
//    and matched as whole words, so "ants" never finds "elephant".
// 2. Thai (and Chinese, Japanese) has no spaces, so it is cut with the entries' own words plus a
//    list of everyday words, the longest first: ผีเสื้อ is a butterfly and never a ghost.
//    Where the browser has Intl.Segmenter, a short word that sits inside text we do not know
//    must also stand on that segmenter's word edges. Without it the cut alone decides.
// 3. Filler ("I dreamt that", ฝันว่า, หมายถึงอะไร) is dropped.
// 4. The longest phrase wins and uses up its words: "house on fire" is a fire, not a house.
// 5. If nothing matches: part of a phrase, then the start of a word (someone is still typing),
//    then a close spelling, which the page shows as "Did you mean".

/** One entry to search: its id and everything it answers to, in any language. A phrase may be several words. */
export interface SearchEntry {
  id: string
  words: readonly string[]
}

export interface SearchResult {
  /** The entries found, best first. */
  ids: string[]
  /** Set when nothing matched as typed and the ids come from a close spelling: the words we think were meant. */
  meant?: string[]
  /** The ids are a guess from an unfinished or misspelt word. */
  guess?: true
  /** The query is only "I dreamt that", ฝันว่า and the like so far: nothing to search for yet. */
  empty?: true
}

export interface SearchOptions {
  /** Cuts Thai into words. Tests pass null to try the fallback; left out, the browser's own is used. */
  segment?: ((text: string) => string[]) | null
  /** More Thai words to know when cutting, so that a shorter word is not seen inside them. */
  known?: readonly string[]
}

interface Phrase {
  /** The words of the phrase, in plain form. */
  parts: string[]
  /** As written, to rank an exact spelling higher. */
  raw: string[]
  text: string
  size: number
  entry: number
}

export interface SearchIndex {
  entries: readonly SearchEntry[]
  phrases: Phrase[]
  /** Every plain word an entry uses. */
  words: Set<string>
  /** The words Thai text is cut with: the entries' own and the everyday ones. */
  thai: Set<string>
  longest: number
  segment: ((text: string) => string[]) | null
}

/** English words that say nothing about what the dream or the sign was. */
const FILLER = new Set(
  (
    'a an the i im ive id me my mine myself we us our ours you your yours he him his she her hers it its they them their this that these those there here ' +
    'is am are was were be been being do does did done doing have has had having will would can could should may might must cant couldnt dont didnt wont ' +
    'and or but so if then than as at by for from in into of off on onto out over to up down with without about around through while when where who whom which what why how ' +
    'dream dreamt dreamed dreaming dreams dreamd had see saw seen seeing sees look looked looking watch watched get got getting gets go went goes going gone come came coming ' +
    'last night tonight again always keep kept keeps very really just some any many lot lots of one two three big small huge little large something someone somebody somewhere else ' +
    'mean means meaning meant sign signs omen interpretation interpret symbol symbolize good bad luck lucky unlucky please tell says say said think feel feels felt like ' +
    'thing things people person man woman guy girl boy red white green blue yellow old new too also not no yes suddenly happen happens happened first time'
  ).split(' '),
)

/** Filler in a query that still counts inside an entry's phrase: "old boyfriend" must not answer to every boyfriend. */
const COUNTS = new Set('no old new first have having has had big small red white green blue yellow'.split(' '))

/** Verbs that mean something else with their little word, joined into one. */
const TOGETHER: [RegExp, string][] = [
  [/\b(?:break|breaks|breaking|broke|broken)[ -]?up\b/g, 'breakup'],
  [/\b(?:break|breaks|breaking|broke|broken)[ -]?in(?:to)?\b/g, 'breakin'],
  [/\b(?:run|running|ran|runs)[ -]?over\b/g, 'runover'],
  [/\blate (?=(?:grand)?(?:mother|father|mum|mom|dad|ma|pa|parents|husband|wife|uncle|aunt|brother|sister|friend|son|daughter)\b)/g, 'deceased '],
  [/\b(?:throw|throws|throwing|threw|thrown)[ -]?up\b/g, 'throwup'],
  [/\b(?:cant|cannot|couldnt|could not|can not|unable to) (move|breathe)\b/g, 'cant$1'],
]

/** Words whose plain form is not their beginning. */
const IRREGULAR: Record<string, string> = {
  teeth: 'tooth', mice: 'mouse', feet: 'foot', geese: 'goose', men: 'man', women: 'woman', children: 'child', wolves: 'wolf', knives: 'knife', wives: 'wife',
  fell: 'fall', fallen: 'fall', flew: 'fly', flown: 'fly', ran: 'run', lost: 'lose', broke: 'break', broken: 'break', stole: 'steal', stolen: 'steal',
  died: 'die', dying: 'die', dies: 'die', bit: 'bite', bitten: 'bite', shot: 'shoot', ate: 'eat', eaten: 'eat', drank: 'drink', drove: 'drive', driven: 'drive',
  fought: 'fight', caught: 'catch', threw: 'throw', thrown: 'throw', stung: 'sting', won: 'win', hid: 'hide', hidden: 'hide', swam: 'swim', froze: 'freeze',
  slept: 'sleep', wore: 'wear', worn: 'wear', gave: 'give', given: 'give', left: 'leave', wept: 'weep', burnt: 'burn', spilt: 'spill', shaved: 'shave',
  mum: 'mother', mom: 'mother', mommy: 'mother', mummy: 'mother', mama: 'mother', mam: 'mother', dad: 'father', daddy: 'father', papa: 'father',
  gran: 'grandmother', granny: 'grandmother', grandma: 'grandmother', nan: 'grandmother', nana: 'grandmother', grandpa: 'grandfather', grandad: 'grandfather', granddad: 'grandfather',
  bf: 'boyfriend', gf: 'girlfriend', hubby: 'husband', burglar: 'thief', bunny: 'rabbit', color: 'colour', paralyzed: 'paralysed', cellphone: 'phone', smartphone: 'phone', iphone: 'phone',
}

/** Thai words that say nothing about what the dream or the sign was, and the words for "I" that are also a rat (หนู) or hair (ผม). */
const THAI_FILLER = (
  'ฝัน ฝันว่า ฝันเห็น ฝันถึง ฝันเจอ ฝันได้ ความฝัน ทำนายฝัน เมื่อคืน เมื่อคืนนี้ คืนนี้ เมื่อวาน เห็น เจอ ว่า ถึง เรื่อง ได้ โดน ถูก มี เป็น อยู่ ไป มา แล้ว กับ และ หรือ ที่ ของ ใน จะ ให้ ตัว คน กำลัง ' +
  'หมายถึง หมายถึงอะไร หมายความว่า หมายความว่าอะไร หมายความว่าอย่างไร หมายความว่าไง ความหมาย แปลว่า แปลว่าอะไร คือ อะไร คืออะไร อย่างไร ยังไง ดีไหม ดีมั้ย ดี ไหม มั้ย ร้าย ไม่ดี ' +
  'ครับ คับ ค่ะ คะ นะ นะคะ จ้า จ้ะ เลย มาก เยอะ เยอะมาก บ่อย ซ้ำ ตัวใหญ่ ตัวเล็ก ตัวโต ใหญ่ เล็ก หลายตัว ฝูง ทั้ง บน ลง ขึ้น เข้า ออก จาก ตอน ช่วง วันนี้ ' +
  'ผมฝัน ผมฝันว่า ผมฝันเห็น ผมฝันถึง ผมเห็น ผมเจอ ผมโดน ผมถูก ผมได้ ผมกับ ผมไป ผมมี ผมเป็น ผมกำลัง ผมวิ่ง ผมขับ ผมก็ ของผม ของหนู แฟนผม แฟนหนู พวกผม ผมเอง หนูเอง ' +
  'หนูฝัน หนูฝันว่า หนูฝันเห็น หนูฝันถึง หนูเห็น หนูเจอ หนูโดน หนูถูก หนูได้ หนูกับ หนูไป หนูมี หนูเป็น หนูกำลัง หนูก็ ฉัน ดิฉัน เรา กู ชั้น เขา เค้า มัน เธอ พวกเรา ตัวเอง มีคน ใครก็ไม่รู้ ใคร'
).split(' ')

/** Everyday Thai words that hold a shorter word an entry may use (หมา in หมาย, ทะเล in ทะเลาะ): listed so the shorter one is not seen in them. */
const THAI_GUARD = (
  'กระเป๋า กระดาษ กระโดด กระดูก กระทะ กระถาง กระสอบ กระรอก หมากฝรั่ง หมาก หมากรุก หมาย หมายเลข จดหมาย หมาป่า ผีเสื้อ ปลาย ปลาสเตอร์ ปลาดาว ทะเลาะ ทะเลทราย ทะเลสาบ เสื่อ เสื้อ แมวน้ำ ม้านั่ง ม้าลาย ' +
  'ไข่มุก ไข้ ตาล ยาม ผ้า ป่าช้า น้ำตาล น้ำมัน น้ำหอม น้ำปลา น้ำหนัก น้ำแข็ง ดาวน์ ดาวเทียม ทองแดง มดลูก ลูกค้า ลูกบอล ลูกอม ลูกโป่ง ลูกน้อง ลูกเต๋า เด็ดขาด ดอกเบี้ย ปูน ปูเสื่อ พ่อค้า แม่ค้า แม่น้ำ แม่บ้าน แม่ครัว ' +
  'พ่อครัว พ่อบ้าน ตาข่าย ตาชั่ง ไฟฟ้า ไฟฉาย ไฟแช็ก ไฟแดง รถเข็น สายไฟ สายตา สายน้ำ บ้านเมือง เพื่อนบ้าน เงินเดือน วัดผล วัดตัว วัดไข้ พระเอก พระเครื่อง ลมหายใจ ลมหนาว ส้มตำ ห้องนอน ห้องครัว นกหวีด งูสวัด หินปูน ฟันธง ' +
  'ชุดนักเรียน ชุดว่ายน้ำ ต่อไป ต่อคิว ต่อรอง เล่น เกม สีดำ สีขาว สีแดง สีเขียว สีทอง สีเงิน สีเหลือง ดำ ขาว แดง เขียว วันพระ พรุ่งนี้ หลังจาก กลางคืน ตอนกลางคืน ตอนเช้า พูด เดิน นั่ง นอน ยืน กิน ดื่ม ซื้อ ขาย หาย แตก หัก พัง ใหม่ เก่า คุย ยิ้ม หัวเราะ หลาย อันตราย ' +
  'พยายาม ต้อง ตาม พา เรียก ชวน ช่วย รัก แฟน สามี ภรรยา เมีย ผัว ข้างบ้าน ในบ้าน ที่บ้าน เข้ามา ออกมา ตกใจ ร้อง ตกลง ตกแต่ง'
).split(' ')

const THAI = /[\u0e00-\u0e7f]/
/** Runs of letters: English words, Thai text, and Chinese, Japanese or Korean text, each on its own. */
const RUNS = /[a-z0-9]+|[\u0e00-\u0e7f]+|[\u3040-\u30ff\u3400-\u9fff\uac00-\ud7af]+/g

/** Lower case, one way to write each letter, apostrophes gone ("can't" is "cant"). */
export function normalise(text: string): string {
  const clean = text
    .normalize('NFC')
    .toLowerCase()
    .replace(/\u0e4d\u0e32/g, '\u0e33')
    .replace(/เเ/g, 'แ')
    .replace(/[’'`]/g, '')
    .replace(/([\u0e00-\u0e7f])\1{2,}/g, '$1')
    .replace(/ๆ/g, ' ')
  return TOGETHER.reduce((out, [from, to]) => out.replace(from, to), clean)
}

/** The plain form of an English word: "chasing", "chased" and "chases" are all "chas". */
export function plain(word: string): string {
  if (Object.hasOwn(IRREGULAR, word)) return IRREGULAR[word]
  let w = word
  if (w.length > 4 && w.endsWith('ies')) w = `${w.slice(0, -3)}y`
  else if (w.length > 4 && /(ss|sh|ch|x|z)es$/.test(w)) w = w.slice(0, -2)
  else if (w.length > 3 && w.endsWith('s') && !/(ss|us|is)$/.test(w)) w = w.slice(0, -1)
  if (Object.hasOwn(IRREGULAR, w)) return IRREGULAR[w]
  const cutOff = w.length > 5 && w.endsWith('ing') ? w.slice(0, -3) : w.length > 4 && w.endsWith('ed') && !w.endsWith('eed') ? w.slice(0, -2) : null
  if (cutOff && /[aeiouy]/.test(cutOff)) w = /([bdgkmnprt])\1$/.test(cutOff) ? cutOff.slice(0, -1) : cutOff
  // A silent e goes too, so that "chase" meets "chas(ing)".
  return w.length > 3 && w.endsWith('e') && !w.endsWith('ee') ? w.slice(0, -1) : w
}

/** Where a Thai word may start or end: never just before a vowel or tone mark that hangs on the letter before it, nor after a leading vowel. */
const HANGS = 'ะ \u0e31 า ำ \u0e34 \u0e35 \u0e36 \u0e37 \u0e38 \u0e39 \u0e3a ๅ \u0e47 \u0e48 \u0e49 \u0e4a \u0e4b \u0e4c \u0e4d \u0e4e'.split(' ')
const LEADS = ['เ', 'แ', 'โ', 'ใ', 'ไ']
const fits = (text: string, at: number) => at === 0 || at >= text.length || (!HANGS.includes(text[at]) && !LEADS.includes(text[at - 1]))

/** The browser's own word cutter for Thai, or null where it has none. */
function browserSegment(): ((text: string) => string[]) | null {
  try {
    const cutter = new Intl.Segmenter('th', { granularity: 'word' })
    return (text) => [...cutter.segment(text)].map((x) => x.segment)
  } catch {
    return null
  }
}

/**
 * Cuts text without spaces into known words, leaving as little unknown as it can and, between
 * equal cuts, using the fewest words. Unknown stretches are dropped.
 */
function cut(text: string, index: SearchIndex): string[] {
  const n = text.length
  // The best cut of the text from each place on: letters left unknown, words used, and the word taken there.
  const best: { unknown: number; words: number; len: number; known: boolean }[] = Array.from({ length: n + 1 }, () => ({ unknown: 0, words: 0, len: 0, known: true }))
  for (let i = n - 1; i >= 0; i--) {
    let choice = { unknown: best[i + 1].unknown + 1, words: best[i + 1].words, len: 1, known: false }
    if (fits(text, i))
      for (let len = Math.min(index.longest, n - i); len >= 1; len--) {
        if (!fits(text, i + len) || !index.thai.has(text.slice(i, i + len))) continue
        const rest = best[i + len]
        const words = rest.words + 1
        if (rest.unknown < choice.unknown || (rest.unknown === choice.unknown && (!choice.known || words < choice.words))) choice = { unknown: rest.unknown, words, len, known: true }
      }
    best[i] = choice
  }
  const pieces: { word: string; at: number; known: boolean }[] = []
  for (let i = 0; i < n; i += best[i].len) pieces.push({ word: text.slice(i, i + best[i].len), at: i, known: best[i].known })
  const words = (list: typeof pieces) => list.map((p) => p.word)
  if (!THAI.test(text) || !index.segment || pieces.every((p) => p.known)) return words(pieces.filter((p) => p.known))
  // A short word with unknown letters beside it may only be part of a longer word: ask the segmenter.
  const edges = new Set([0])
  let at = 0
  for (const s of index.segment(text)) edges.add((at += s.length))
  const knownAt = (i: number) => pieces[i]?.known ?? true
  return words(pieces.filter((p, i) => p.known && (p.word.length > 4 || (knownAt(i - 1) && knownAt(i + 1)) || (edges.has(p.at) && edges.has(p.at + p.word.length)))))
}

const THAI_FILLER_SET = new Set(THAI_FILLER)
const isLatin = (word: string) => /^[a-z0-9]/.test(word)

/** How much a matched word counts: an English word 4, a Thai word by its length. */
const weight = (word: string) => (isLatin(word) ? 4 : Math.min(word.length, 12))

/** Everything to search in, made ready once. */
export function searchIndex(entries: readonly SearchEntry[], options: SearchOptions = {}): SearchIndex {
  // An entry's own ฝันว่า... goes too, or ฝันว่าแม่ would cut ฝันว่าแม่ตาย (my mother died) in the wrong place.
  const runsOf = (text: string) => (normalise(text).match(RUNS) ?? []).map((r) => r.replace(/^ฝัน(ว่า|เห็น|ถึง)(?=.)/, ''))
  const own = entries.flatMap((e) => e.words.flatMap(runsOf)).filter((w) => !isLatin(w))
  const thai = new Set([...own, ...THAI_FILLER, ...THAI_GUARD, ...(options.known ?? [])])
  const index: SearchIndex = {
    entries,
    phrases: [],
    words: new Set(),
    thai,
    longest: Math.max(...[...thai].map((w) => w.length)),
    segment: options.segment === undefined ? browserSegment() : options.segment,
  }
  entries.forEach((e, entry) => {
    const seen = new Set<string>()
    for (const text of e.words) {
      const runs = runsOf(text)
      const useful = runs.filter((r) => !FILLER.has(r) || COUNTS.has(r))
      const raw = useful.length ? useful : runs
      const parts = [...new Set(raw.map(plain))]
      const key = [...parts].sort().join(' ')
      if (!parts.length || seen.has(key)) continue
      seen.add(key)
      for (const p of parts) index.words.add(p)
      index.phrases.push({ parts, raw, text: text.trim(), size: parts.reduce((sum, p) => sum + weight(p), 0), entry })
    }
  })
  return index
}

/** The words of a query, filler out. If there is nothing but filler, the filler is kept. */
function wordsOf(query: string, index: SearchIndex): { parts: string[]; all: string[] } {
  const runs = (normalise(query).match(RUNS) ?? []).flatMap((run) => (isLatin(run) ? [run] : cut(run, index)))
  const useful = runs.filter((r) => !FILLER.has(r) && !THAI_FILLER_SET.has(r))
  // A filler word can still be a whole entry.
  const raw = useful.length ? useful : runs.filter((r) => index.words.has(plain(r)))
  return { parts: raw.map(plain), all: runs.filter((r) => raw.includes(r) || COUNTS.has(r)) }
}

const idsOf = (index: SearchIndex, phrases: Phrase[]) => [...new Set(phrases.map((p) => index.entries[p.entry].id))]

/** The entries whose phrases are all in the query, longest phrase first; a phrase uses up its words. */
function whole(index: SearchIndex, raw: string[]): string[] {
  const parts = raw.map(plain)
  const exact = (p: Phrase) => p.raw.every((x) => raw.includes(x))
  const rank = (p: Phrase) => p.size * 10 + (exact(p) ? 3 : 0)
  const firstAt = (p: Phrase) => Math.min(...p.parts.map((x) => parts.indexOf(x)))
  const hits = index.phrases.filter((p) => p.parts.every((x) => parts.includes(x))).sort((a, b) => rank(b) - rank(a) || firstAt(a) - firstAt(b) || a.entry - b.entry)
  const used = new Map<string, number>()
  const found: Phrase[] = []
  for (const p of hits) {
    // Words a longer phrase has used up no longer point anywhere else.
    // Nor does a word in another form, once the word as typed has an entry ("flying" is not "flies").
    if (p.parts.every((x) => (used.get(x) ?? 0) >= p.size + (exact(p) ? 0.5 : 0))) continue
    found.push(p)
    for (const x of p.parts) used.set(x, Math.max(used.get(x) ?? 0, p.size - (exact(p) ? 0 : 0.1)))
  }
  return idsOf(index, found)
}

/** The entries with a phrase that holds every word typed ("grandmother" in "dead grandmother"), shortest phrase first. */
function inside(index: SearchIndex, parts: string[]): string[] {
  if (!parts.length) return []
  return idsOf(index, index.phrases.filter((p) => parts.every((x) => p.parts.includes(x))).sort((a, b) => a.size - b.size || a.entry - b.entry))
}

/** The entries with a word that starts with the last word typed, for someone still typing. */
function starting(index: SearchIndex, query: string): string[] {
  const run = normalise(query).match(RUNS)?.at(-1) ?? ''
  const last = THAI.test(run) ? stripThai(run) : run
  if (!last || FILLER.has(last) || THAI_FILLER_SET.has(last)) return []
  return idsOf(index, index.phrases.filter((p) => p.raw.some((x) => x.startsWith(last))).sort((a, b) => a.text.length - b.text.length || a.entry - b.entry))
}

/** How many single-letter slips (a letter missing, added, wrong, or two swapped) lie between two words. */
export function slips(a: string, b: string): number {
  const d = Array.from({ length: a.length + 1 }, (_, i) => Array.from({ length: b.length + 1 }, (_, j) => (i ? (j ? 0 : i) : j)))
  for (let i = 1; i <= a.length; i++)
    for (let j = 1; j <= b.length; j++) {
      d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1))
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) d[i][j] = Math.min(d[i][j], d[i - 2][j - 2] + 1)
    }
  return d[a.length][b.length]
}

/** The closest known word to a misspelt one, or null. Short words get less room, or "goat" would become "gold". */
function closest(index: SearchIndex, word: string): string | null {
  const room = word.length >= 8 ? 2 : word.length >= 5 ? 1 : 0
  const letters = (x: string) => [...x].sort().join('')
  let best: { word: string; off: number } | null = null
  for (const p of index.phrases)
    for (const raw of p.raw) {
      if (isLatin(raw) !== isLatin(word) || raw[0] !== word[0] || Math.abs(raw.length - word.length) > 2) continue
      const off = slips(word, raw)
      // Four letters: only a missing letter or two swapped ones ("snke", "tooht").
      const ok = room ? off <= room : word.length === 4 && off === 1 && (raw.length === 5 || letters(raw) === letters(word))
      if (ok && off > 0 && (!best || off < best.off)) best = { word: raw, off }
    }
  return best?.word ?? null
}

/** Takes ฝันว่า, ฝันเห็น and the like off the front, and "what does it mean" off the end. */
const stripThai = (text: string) => text.replace(/^(เมื่อคืน)?(ผม|หนู|ฉัน|เรา)?ฝัน(ว่า|เห็น|ถึง)?(ได้|โดน|ถูก|เจอ)?/, '').replace(/(หมายถึง|หมายความว่า|แปลว่า|คือ)(อะไร|อย่างไร|ยังไง)?$/, '')

/** Whether the query holds nothing but filler. */
const onlyFiller = (query: string, index: SearchIndex) =>
  (normalise(query).match(RUNS) ?? []).every((r) => (isLatin(r) ? FILLER.has(r) : cut(r, index).join('') === r && cut(r, index).every((x) => THAI_FILLER_SET.has(x))))

/** Finds the entries a query is about. An empty query finds nothing: the page shows the whole list itself. */
export function search(index: SearchIndex, query: string): SearchResult {
  const { parts, all } = wordsOf(query, index)
  for (const ids of [whole(index, all), inside(index, parts)]) if (ids.length) return { ids }
  if (!all.length && onlyFiller(query, index)) return { ids: [], empty: true }
  const begun = starting(index, query)
  if (begun.length) return { ids: begun, guess: true }
  // Nothing as typed: try each word's closest spelling. Thai is taken whole, as an unknown word cannot be cut.
  const tried = (normalise(query).match(RUNS) ?? []).filter((r) => !FILLER.has(r)).map((r) => (THAI.test(r) ? stripThai(r) : r))
  const meant = tried.map((r) => closest(index, r)).filter((x): x is string => !!x)
  const ids = meant.length ? whole(index, meant) : []
  return ids.length ? { ids, meant: [...new Set(meant)], guess: true } : { ids: [] }
}

// Compatibility in Western astrology: synastry, the planets of one chart against the other.
import { houseOf } from '../../astro/ephemeris.ts'
import { findAspects, moonSigns, SIGN_ELEMENT, type Aspect, type WesternChart } from './western.ts'
import { tr, pick, type Lang } from '../../i18n/lang.ts'
import { westernMatchNames } from './matchNames.ts'
import { comparedFor } from '../../match/names.ts'
import { MATCH_WORDS } from '../../match/words.ts'
import { MATCH_PLAIN } from '../../match/plainView.ts'
import type { MatchTopic } from '../../core/agree/types.ts'
import { finish, good, hard, note, on, say, type ArtMatch, type MatchPerson, type MatchPoint, bondOf } from '../../match/types.ts'
import type { Purpose, Topic } from '../../match/kinds.ts'

type Key = Aspect['a']
const PERSONAL = ['Sun', 'Moon', 'Mercury', 'Venus', 'Mars', 'Jupiter', 'Saturn', 'Uranus', 'Neptune', 'Pluto']

/** How much a contact between two points matters, for each purpose. Order of the pair does not matter. */
const PAIR: Record<Purpose, Record<string, number>> = {
  love: {
    'Moon-Sun': 10, 'Mars-Venus': 10, 'Moon-Venus': 7, 'Moon-Moon': 6, 'Sun-Venus': 6, 'Sun-Sun': 5, 'Venus-Venus': 5,
    'Ascendant-Sun': 6, 'Ascendant-Moon': 6, 'Ascendant-Venus': 6, 'Mercury-Mercury': 4, 'Mars-Mars': 4, 'Mars-Moon': 4, 'Mars-Sun': 4,
    'Jupiter-Sun': 5, 'Jupiter-Moon': 5, 'Jupiter-Venus': 5, 'Saturn-Sun': 6, 'Moon-Saturn': 6, 'Saturn-Venus': 6, 'Mercury-Moon': 3,
    'Pluto-Venus': 3, 'Neptune-Venus': 3, 'Uranus-Venus': 3, 'Moon-Pluto': 3,
  },
  business: {
    'Mercury-Mercury': 8, 'Sun-Sun': 6, 'Moon-Sun': 6, 'Mercury-Sun': 5, 'Mercury-Moon': 4, 'Jupiter-Sun': 7, 'Jupiter-Mercury': 6,
    'Jupiter-Midheaven': 7, 'Midheaven-Sun': 6, 'Saturn-Sun': 6, 'Mercury-Saturn': 6, 'Midheaven-Saturn': 5, 'Mars-Mars': 5,
    'Mars-Sun': 4, 'Jupiter-Venus': 4, 'Jupiter-Moon': 4, 'Mars-Saturn': 4, 'Mars-Mercury': 4,
  },
  coworker: {
    'Mercury-Mercury': 8, 'Sun-Sun': 5, 'Moon-Sun': 6, 'Mercury-Sun': 5, 'Mercury-Moon': 5, 'Jupiter-Sun': 6, 'Jupiter-Mercury': 6,
    'Jupiter-Midheaven': 6, 'Midheaven-Sun': 6, 'Saturn-Sun': 6, 'Mercury-Saturn': 6, 'Midheaven-Saturn': 5, 'Mars-Mars': 4,
    'Mars-Sun': 4, 'Mars-Saturn': 4, 'Mars-Mercury': 4, 'Moon-Moon': 3,
  },
  friend: {
    'Moon-Sun': 8, 'Mercury-Mercury': 7, 'Sun-Sun': 6, 'Moon-Moon': 6, 'Sun-Venus': 6, 'Jupiter-Sun': 6, 'Moon-Venus': 5,
    'Jupiter-Moon': 5, 'Ascendant-Sun': 5, 'Ascendant-Moon': 5, 'Mercury-Moon': 4, 'Mercury-Sun': 4, 'Venus-Venus': 4,
    'Jupiter-Venus': 4, 'Saturn-Sun': 4, 'Moon-Saturn': 4, 'Mars-Mars': 3,
  },
  parent: {
    'Moon-Sun': 8, 'Moon-Moon': 8, 'Saturn-Sun': 7, 'Moon-Saturn': 7, 'Jupiter-Sun': 6, 'Jupiter-Moon': 6, 'Sun-Sun': 5,
    'Ascendant-Moon': 5, 'Ascendant-Sun': 5, 'Mercury-Mercury': 4, 'Mars-Sun': 4, 'Mars-Moon': 4, 'Moon-Venus': 4,
  },
  siblings: {
    'Mercury-Mercury': 8, 'Moon-Sun': 7, 'Sun-Sun': 6, 'Moon-Moon': 6, 'Mercury-Moon': 5, 'Mercury-Sun': 5, 'Mars-Mars': 5,
    'Mars-Sun': 4, 'Jupiter-Sun': 4, 'Venus-Venus': 4, 'Moon-Saturn': 4, 'Saturn-Sun': 4,
  },
}
/** Bonds where Saturn meeting the other's planets is duty and backing rather than a weight. */
const SATURN_HELPS = new Set<Purpose>(['business', 'coworker', 'parent'])
/**
 * How far helpful contacts are scaled down, and straining ones up, so that two strangers land near 50.
 * Two charts always share more helpful contacts than hard ones (elements, meetings and trines all help),
 * so without this 78 of 100 random couples scored "good" and only 4 "hard". Measured over 400 random
 * pairs per bond (J38): the middle pair now scores about 50, with 1 in 4 or 5 good and as many hard.
 */
const GOOD_SHARE: Record<Purpose, number> = { love: 0.49, business: 0.55, coworker: 0.59, friend: 0.58, parent: 0.61, siblings: 0.64 }
const HARD_SHARE = 1.25
const level = (p: MatchPoint, purpose: Purpose): MatchPoint => ({ ...p, weight: Math.round(p.weight * (p.weight > 0 ? GOOD_SHARE[purpose] : HARD_SHARE)) || 0 })

/** The house (1 to 12) one person's Sun falls in on the other's chart, when that chart has houses. */
const sunHouse = (of: WesternChart, on: WesternChart): number | null => (on.cusps ? houseOf(of.planets.find((p) => p.key === 'Sun')!.lon, on.cusps) : null)

const pairKey = (x: Key, y: Key) => [x, y].sort().join('-')
const HEAVY = new Set<Key>(['Saturn', 'Pluto'])


/** The value of one contact: harmony helps, tension costs, a meeting depends on who meets. */
function contactValue(x: Aspect, w: number, purpose: Purpose): number {
  const tight = 1 - Math.min(x.orb, 10) / 20
  const keys = [x.a, x.b]
  const vm = keys.includes('Venus') && keys.includes('Mars')
  let v: number
  if (x.nature === 'harmony') v = w
  else if (x.nature === 'tension') v = purpose === 'love' && vm ? w * 0.3 : -w * 0.8
  else if (keys.some((k) => HEAVY.has(k))) v = SATURN_HELPS.has(purpose) && keys.includes('Saturn') ? w * 0.3 : -w * 0.3
  else if (keys.every((k) => k === 'Mars')) v = -w * 0.3
  else v = w * 0.8
  return v * tight
}

/** What a straining contact is about, from the planets that meet. */
function contactTopic(x: Aspect): Topic {
  const k = [x.a, x.b]
  if (k.includes('Mercury')) return 'talk'
  if (k.includes('Saturn') || k.includes('Pluto')) return 'pressure'
  if (k.includes('Mars')) return 'temper'
  if (k.includes('Moon') || k.includes('Venus')) return 'feelings'
  return 'pace'
}

/**
 * What a contact is about, by the bodies in it: Mercury talking, Venus and Mars passion, the Moon
 * family and passion, the Sun family, Jupiter and the Midheaven money, Saturn family (commitment).
 */
const BODY_ABOUT: Partial<Record<string, MatchTopic[]>> = { Mercury: ['talking'], Venus: ['passion'], Mars: ['passion'], Moon: ['family', 'passion'], Sun: ['family'], Jupiter: ['money'], Midheaven: ['money'], Saturn: ['family'] }
const contactAbout = (x: Aspect): MatchTopic[] => [...new Set([x.a, x.b].flatMap((k) => BODY_ABOUT[k] ?? []))]

function items(c: WesternChart) {
  const out = c.planets.filter((p) => PERSONAL.includes(p.key) && (c.timeKnown || p.key !== 'Moon')).map((p) => ({ key: p.key as Key, lon: p.lon, speed: 0 }))
  if (c.asc) out.push({ key: 'Ascendant', lon: c.asc.lon, speed: 0 })
  if (c.mc) out.push({ key: 'Midheaven', lon: c.mc.lon, speed: 0 })
  return out
}

const COMPLEMENT: Record<string, string> = { Fire: 'Air', Air: 'Fire', Earth: 'Water', Water: 'Earth' }

export function westernMatch(a: MatchPerson, b: MatchPerson, purpose: Purpose, lang: Lang = 'en'): ArtMatch | null {
  if (!a.western || !b.western) return null
  const w = pick(MATCH_WORDS, lang)
  const pw = pick(MATCH_PLAIN, lang)
  const contacts = findAspects(items(a.western), items(b.western))
    .filter((x) => x.name !== 'Quincunx')
    .map((x) => ({ x, w: PAIR[purpose][pairKey(x.a, x.b)] ?? 0 }))
    .filter((c) => c.w > 0)
    .map((c) => ({ ...c, v: contactValue(c.x, c.w, purpose) }))
    .sort((p, q) => Math.abs(q.v) - Math.abs(p.v))
  const points: MatchPoint[] = []
  for (const { x, v } of contacts.slice(0, 8)) {
    const orb = x.orb.toFixed(1)
    const t = w.contact(a.name, w.point(x.a), w.aspectVerb[x.name], b.name, w.point(x.b), w.aspectName(x.name), orb)
    const r = Math.round(v * 1.2)
    const plain = pw.contact(a.name, pw.point[x.a], pw.verb[x.name], b.name, pw.point[x.b])
    points.push(say(on(v >= 0 ? good(t, r) : hard(t, -r, contactTopic(x)), ...contactAbout(x)), plain, pw.contactTerm(w.point(x.a), w.aspectName(x.name), w.point(x.b), orb)))
  }
  const rest = contacts.slice(8).reduce((s, c) => s + c.v, 0)
  if (contacts.length > 8)
    points.push(say({ tone: rest >= 0 ? 'good' : 'hard', text: w.lighter(contacts.length - 8, rest >= 0), weight: Math.round(rest * 0.6) }, pw.lighter(contacts.length - 8, rest >= 0), pw.lighterTerm))
  for (const body of ['Sun', 'Moon'] as const) {
    // A Moon that may be in either of two signs has no element to compare.
    if (body === 'Moon' && (moonSigns(a.western).length > 1 || moonSigns(b.western).length > 1)) continue
    const ea = SIGN_ELEMENT[a.western.planets.find((p) => p.key === body)!.sign]
    const eb = SIGN_ELEMENT[b.western.planets.find((p) => p.key === body)!.sign]
    // Sun and Moon elements: temperament, so how the two talk.
    if (ea === eb) points.push(say(on(good(w.sameElement(body, ea), 4), 'talking'), pw.sameElement[body], pw.elementTerm(body, ea)))
    else if (COMPLEMENT[ea] === eb) points.push(say(on(good(w.complement(body, ea, eb), 3), 'talking'), pw.complement[body], pw.elementTerm(body, ea, eb)))
  }
  // House overlay, for a couple: which part of the other's life each one's Sun falls in. Background, so it does not score.
  if (purpose === 'love') for (const [me, other] of [[a, b], [b, a]] as const) {
    const h = sunHouse(me.western!, other.western!)
    if (h) points.push(say(note(w.sunHouse(me.name, other.name, h)), pw.sunHouse(me.name, other.name, h), pw.sunHouseTerm(other.name, h)))
  }
  if (!contacts.length) points.push(say(note(w.fewContacts), w.fewContacts))
  if (!a.timeKnown || !b.timeKnown) points.push(say(note(w.noTimes), pw.noTimes))
  return finish({ art: 'western', name: tr(westernMatchNames.name, lang), native: '☉ ☽', method: tr(comparedFor(westernMatchNames, bondOf(purpose)).method, lang), points: points.map((p) => level(p, purpose)), purpose }, w)
}

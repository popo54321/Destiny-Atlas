// Hindu muhurta: the five limbs of the panchang (tithi, nakshatra, weekday, yoga, karana) judged
// for the activity by the classical rules (Muhurta Chintamani and the common panchang practice),
// Tara Bala and Chandra Bala for the person, the season bars on weddings and house-warming
// (Kharmas, Chaturmas, Adhika masa, Venus or Jupiter combust), Panchaka, and the best window of
// the day in good choghadiya (or Abhijit), clear of Rahu Kalam, Yamaganda, Gulika and Vishti (Bhadra). Muhurta reads the limbs at the moment of
// the act, so the hours are cut where a new star, lunar day, yoga or Moon sign begins.
import { ABHIJIT_USE, CHOG_USE, MOON8_USE, MUHURTA_WEAK_USE, RAHU_KALAM_USE } from '../../calendar/gooddays/hourUse.ts'
import { TARAS, bestMidday, chandraBala, moonReaches, panchangMonth, taraOf, type Limb, type PanchangDay } from './panchang.ts'
import { fmtTime, siderealLon, sunMoon } from './vedic.ts'
import { sunDay } from '../../calendar/gooddays/sun.ts'
import { Tally, type ArtDay, type DayCtx, type Place, type SlotRating, type TimeSlot } from '../../calendar/gooddays/types.ts'
import { forPurpose, ruleId } from '../../calendar/purposes.ts'
import { gdWords } from '../../calendar/gooddays/wordSet.ts'
import { appendText, withTerm } from '../../calendar/gooddays/term.ts'
import type { ChogNote, NakClass, VedicBar, VedicGdWords, WeakLimb } from './goodDaysWords.ts'
import { WAKING, addDays } from '../../core/time/index.ts'
import { specialFor, specialRuns } from './specialDays.ts'
import { SPECIAL_DAYS } from './specialDaysWords.ts'

/** Days worked out in one go: a whole month at once would hold up a slow phone (usePairDays.ts). */
const CHUNK = 4
const cache = new Map<string, PanchangDay[]>()
function panchangDay(d: { year: number; month: number; day: number }, place: Place): PanchangDay {
  const first = d.day - ((d.day - 1) % CHUNK)
  const k = `${place.latitude},${place.longitude},${place.timeZone},${d.year}-${d.month}-${first}`
  let days = cache.get(k)
  if (!days) {
    days = panchangMonth(d.year, d.month, place, first, first + CHUNK - 1)
    cache.set(k, days)
  }
  return days[d.day - first]
}

/** Keeps the days of a month worked out elsewhere (all of them, in order), so they aren't worked out again here. */
export function keepDays(days: PanchangDay[], place: Place) {
  for (let i = 0; i < days.length; i += CHUNK) {
    const { year, month } = days[i].date
    cache.set(`${place.latitude},${place.longitude},${place.timeZone},${year}-${month}-${i + 1}`, days.slice(i, i + CHUNK))
  }
}

// Nakshatra classes (0 = Ashwini … 26 = Revati), as Muhurta Chintamani groups them.
const FIXED = [3, 11, 20, 25] // Dhruva: Rohini, the three Uttaras
const MOVABLE = [6, 14, 21, 22, 23] // Chara: Punarvasu, Swati, Shravana, Dhanishtha, Shatabhisha
const FIERCE = [1, 9, 10, 19, 24] // Ugra: Bharani, Magha, the three Purvas
const MIXED = [2, 15] // Mishra: Krittika, Vishakha
const SWIFT = [0, 7, 12] // Kshipra: Ashwini, Pushya, Hasta
const SOFT = [4, 13, 16, 26] // Mridu: Mrigashira, Chitra, Anuradha, Revati
const SHARP = [5, 8, 17, 18] // Tikshna: Ardra, Ashlesha, Jyeshtha, Mula
const CLASS = (n: number): NakClass =>
  FIXED.includes(n) ? 'fixed' : MOVABLE.includes(n) ? 'movable' : FIERCE.includes(n) ? 'fierce' : MIXED.includes(n) ? 'mixed' : SWIFT.includes(n) ? 'swift' : SOFT.includes(n) ? 'soft' : 'sharp'

/** Nakshatras suited to each activity. */
const NAK: Record<string, number[]> = {
  any: [...FIXED, ...SWIFT, ...SOFT, ...MOVABLE],
  wedding: [3, 4, 9, 11, 12, 14, 16, 18, 20, 25, 26], // the eleven Vivaha nakshatras
  engagement: [3, 4, 9, 11, 12, 14, 16, 18, 20, 25, 26],
  business: [...SWIFT, ...FIXED, ...SOFT],
  contract: [...SWIFT, ...FIXED, ...SOFT],
  money: [...SWIFT, ...FIXED, ...SOFT],
  move: [3, 4, 11, 13, 16, 20, 25, 26], // Griha pravesh: fixed and soft
  property: [...FIXED, ...SOFT, ...SWIFT],
  renovation: [...FIXED, ...SOFT, 7, 12, 14, 22, 23], // Vastu: foundation
  travel: [0, 4, 6, 7, 12, 16, 21, 22, 26], // Yatra
  job: [...FIXED, ...SWIFT, ...SOFT],
  interview: [...SWIFT, ...SOFT, ...MOVABLE],
  launch: [...SWIFT, ...MOVABLE, ...SOFT],
  study: [0, 4, 6, 7, 12, 13, 14, 21, 22, 23, 26], // Vidyarambha
  medical: [...SWIFT, ...SOFT, ...MOVABLE],
  bed: [...FIXED, ...SOFT],
  haircut: [0, 4, 6, 7, 12, 13, 14, 17, 21, 22, 23, 26], // Kshaura
  prayer: [7, 21, 26, 3, 16],
  planting: [...FIXED, ...SOFT, ...SWIFT, 18],
  pets: [...SWIFT, ...SOFT, ...MOVABLE],
  lawsuit: [...FIXED, ...SWIFT],
  funeral: [],
  // Samskaras and purchases with nakshatra lists of their own; the rest use their base purpose's list.
  naming: [0, 3, 4, 6, 7, 11, 12, 13, 14, 16, 20, 21, 22, 23, 25, 26], // Namakarana
  solidfood: [0, 3, 4, 6, 7, 11, 12, 13, 14, 16, 20, 21, 22, 23, 25, 26], // Annaprashana
  car: [0, 3, 4, 6, 7, 11, 12, 13, 14, 16, 20, 21, 22, 23, 25, 26], // Vahana: fixed, swift, soft and movable
  gold: [0, 3, 6, 7, 11, 12, 13, 14, 16, 20, 22, 25, 26], // Abhushana (jewellery)
  collectibles: [0, 3, 6, 7, 11, 12, 13, 14, 16, 20, 22, 25, 26], // read like jewellery: something bought to keep
}
const STARTS = new Set(['any', 'wedding', 'engagement', 'business', 'contract', 'money', 'move', 'property', 'renovation', 'travel', 'job', 'interview', 'launch', 'study', 'bed', 'planting', 'pets'])
const SAMSKARA = new Set(['wedding', 'engagement', 'move']) // weddings and house-warming carry the season bars
const RIKTA = [4, 9, 14, 19, 24, 29]
const GOOD_TITHI = [2, 3, 5, 7, 10, 11, 12, 13, 15, 17, 18, 20, 22]

const isVishti = (k: number) => k > 0 && k < 57 && k % 7 === 0
/** Start and end of each limb (the first began before sunrise). */
function spans(limbs: Limb[], sunrise: number, nextSunrise: number) {
  return limbs.map((l, i) => ({ index: l.index, from: i === 0 ? sunrise - 12 * 3_600_000 : limbs[i - 1].ends!, to: l.ends ?? nextSunrise + 12 * 3_600_000 }))
}
const at = (s: ReturnType<typeof spans>, t: number) => (s.find((x) => t >= x.from && t < x.to) ?? s[s.length - 1]).index

type Range = [number, number]
/** A stretch must stay open this long to earn a day anything (docs/world-2026/core/vedic.md 5.1). */
const OPEN_MIN = 60 * 60_000
/** What is left of a range once the closed stretches are taken out. */
function minus([from, to]: Range, closed: Range[]): Range[] {
  const out: Range[] = []
  let at = from
  for (const [a, b] of [...closed].sort((x, y) => x[0] - y[0])) {
    if (a > at) out.push([at, Math.min(a, to)])
    at = Math.max(at, b)
    if (at >= to) break
  }
  if (at < to) out.push([at, to])
  return out.filter(([a, b]) => b > a)
}
const clip = (r: Range[], [from, to]: Range): Range[] => r.map(([a, b]): Range => [Math.max(a, from), Math.min(b, to)]).filter(([a, b]) => b > a)
const long = (r: Range[]) => r.filter(([a, b]) => b - a >= OPEN_MIN)
const mid = ([a, b]: Range) => (a + b) / 2
const byLength = (r: Range[]) => [...r].sort((x, y) => y[1] - y[0] - (x[1] - x[0]) || x[0] - y[0])

export const vedicDay = (ctx: DayCtx): ArtDay => judge(ctx).day

/**
 * The day read at the hour that would be used (J93). For a start, the stretches from sunrise to the next
 * sunrise in which the Moon's star, the lunar day, the yoga and the half-day all allow the matter are "open".
 * The star, lunar day, yoga and personal points come from the time picked inside the longest open stretch,
 * so a star that has gone by then earns nothing. Everything is cut at the exact moments, not in steps.
 * `window` is the best time in milliseconds.
 */
export function judge(ctx: DayCtx): { day: ArtDay; window: Range | null } {
  const pid = ruleId(ctx.purpose)
  const words = gdWords(ctx.lang, ctx.plain)
  const w = words.vedic
  const t = new Tally()
  const d = panchangDay(ctx.date, ctx.place)
  const prevDay = panchangDay(addDays(ctx.date, -1), ctx.place)
  const tz = ctx.place.timeZone
  const start = STARTS.has(pid)
  const H = 3_600_000
  const wd = ctx.weekday
  const pv = ctx.person?.vedic
  const list = forPurpose(NAK, ctx.purpose)
  const localMid = sunDay(ctx.date, ctx.place).midnight
  const midnight = localMid + 24 * H
  const ts = spans(d.tithis, d.sunrise, d.nextSunrise)
  const ns = spans(d.nakshatras, d.sunrise, d.nextSunrise)
  const ys = spans(d.yogas, d.sunrise, d.nextSunrise)
  const ks = spans(d.karanas, d.sunrise, d.nextSunrise)

  // The open stretches: first for anyone, then with the person's own closed ones taken out.
  const faults = start ? limbFaults(d, prevDay, list, pid === 'wedding', pv) : []
  const whole: Range = [d.sunrise, d.nextSunrise]
  const bhadra = ks.filter((k) => isVishti(k.index)).map((k): Range => [k.from, k.to])
  const offList = start ? [] : ns.filter((n) => !list.includes(n.index)).map((n): Range => [n.from, n.to])
  const open = long(minus(whole, [...bhadra, ...offList, ...faults.filter((f) => f.limb).map((f) => f.at)]))
  const mine = long(minus(whole, [...minus(whole, open), ...faults.filter((f) => 'bar' in f && (f.bar === 'moon8' || f.bar === 'naidhana')).map((f) => f.at)]))

  // Best window: a good slot (choghadiya or Abhijit, clear of Rahu Kalam, Yamaganda, Gulika, Dur Muhurta and Vishti)
  // inside an open stretch.
  const slots = muhurtaSlots(ctx, d, prevDay, localMid, ks, w, faults)
  const free: Range[] = []
  for (const sl of slots) {
    if (sl.rating !== 'good') continue
    const a = localMid + sl.from * 60_000
    const b = localMid + sl.to * 60_000
    const last = free[free.length - 1]
    if (last && last[1] === a) last[1] = b
    else free.push([a, b])
  }
  const waking: Range = [Math.max(d.sunrise, localMid + WAKING.from * 60_000), localMid + WAKING.to * 60_000]
  // By day first, then the evening until 21:00; a day is seldom planned for later than that.
  const byDay: Range = ctx.daytimeOnly ? [waking[0], Math.min(waking[1], d.sunset)] : [d.sunrise, d.sunset]
  const evening: Range = [byDay[0], waking[1]]
  const midday = bestMidday(d)
  const find = (from: Range[], usable: Range) => {
    for (const stretch of byLength(clip(from, usable))) {
      const got = bestIn(clip(free, stretch), midday)
      if (got) return got
    }
    return null
  }
  // The almanac's special times (specialDays.ts): the rare ones that help come first, the ones that harm come last.
  // Sarvartha Siddhi is too common to move the best time: it counts only where that time falls inside it.
  const special = specialRuns(d).map((run) => ({ run, says: specialFor(run, wd, ctx.purpose.id, pid, start) }))
  const times = (says: 1 | -1): Range[] => special.filter((x) => x.says === says && x.run.kind !== 'sarvartha').map(({ run }): Range => [run.from, run.to])
  const from0 = start ? mine : [whole]
  const picked = [...times(1).map((run) => long(clip(from0, run))), ...(times(-1).length ? [long(from0.flatMap((r) => minus(r, times(-1))))] : [])]
  let got = picked.reduce<ReturnType<typeof find>>((had, ranges) => had ?? find(ranges, byDay), null) ?? find(mine, byDay) ?? (start ? find(mine, evening) : (find([whole], byDay) ?? (ctx.daytimeOnly ? find([whole], evening) : null)))
  const late = got || !start || !mine.length ? null : find(mine, [d.sunrise, midnight])
  if (late && !ctx.daytimeOnly) got = late
  const longest = byLength(mine)[0] ?? byLength(open)[0]
  /** The moment the day is read at. */
  const when = got ? mid(got.at) : late ? mid(late.at) : longest ? mid(longest) : d.sunrise
  const nak = at(ns, when)
  const yoga = at(ys, when)
  const rite = pid === 'prayer' || pid === 'funeral' // a rite keeps the lunar day of the sunrise
  const tithi = rite ? d.tithis[0].index : at(ts, when)
  const ch = d.moonSignChange
  const moonSign = ch && when >= ch.at ? ch.sign : d.moonSign

  // Tithi.
  const tn = w.tithi(tithi <= 15, tithi)
  if (tithi === 30) {
    if (rite) t.good(1, w.amavasyaRite)
    else t.bad(4, w.amavasya)
  } else if (RIKTA.includes(tithi)) {
    if (start && pid !== 'wedding') t.bad(3, w.rikta(tn))
  } else if (GOOD_TITHI.includes(tithi) && start) t.good(2, w.goodTithi(tn))
  if (start && SAMSKARA.has(pid) && tithi > 20 && tithi < 30) t.bad(1, w.lateWaning(tn))
  if (pid === 'prayer' && d.special.includes('Ekadashi')) t.good(3, w.ekadashi)
  if (pid === 'prayer' && d.special.includes('Purnima')) t.good(2, w.purnima)
  if (start && d.special.includes('Sankranti')) t.bad(2, w.sankranti)

  // Nakshatra, with the time it begins or ends when that falls in the day.
  const nn = w.nak(nak, CLASS(nak))
  if (list.includes(nak)) t.good(3, w.nakSuits(nn))
  else if (start && (FIERCE.includes(nak) || SHARP.includes(nak)) && pid !== 'lawsuit') t.bad(2, w.nakAvoid(nn))
  else if (pid !== 'funeral') t.good(0, w.nakPlain(nn))
  const star = ns.findIndex((n) => when >= n.from && when < n.to)
  if (star > 0) t.reasons.push(w.nakSince(fmtTime(ns[star].from, tz)))
  if (star >= 0 && star < ns.length - 1) t.reasons.push(w.nakMoves(ns[star + 1].index, fmtTime(ns[star].to, tz)))

  // A special time moves the day one step, three points: the distance from Good to Excellent, and never more than one grade.
  const isIn = special.filter(({ run }) => when >= run.from && when < run.to)
  const said = isIn.find((x) => x.says === -1) ?? isIn.find((x) => x.says === 1)
  if (said) {
    const sw = SPECIAL_DAYS[ctx.lang ?? 'en']
    const { kind, also } = said.run
    const text = said.says === 1 ? sw.helps(kind) : sw.harms(kind, pid === 'medical')
    const terms = [kind, ...also].map((k) => sw.term[k])
    const line = ctx.plain ? withTerm(text, ...terms) : `${terms.join(', ')}: ${text}`
    if (said.says === 1) t.good(3, line)
    else t.bad(3, line)
  }

  // Weekday (vara).
  if (start && [1, 3, 4, 5].includes(wd)) t.good(1, w.beneficDay(wd))
  if (start && (wd === 2 || wd === 6)) t.bad(1, w.harshDay(wd))
  if (ctx.purpose.id === 'loan' && wd === 2) t.bad(2, w.loanTuesday)
  if (ctx.purpose.id === 'repay' && wd === 2) t.good(2, w.repayTuesday)
  if (pid === 'haircut' && (wd === 2 || wd === 6)) t.block(w.noHaircut(wd))

  // Yoga.
  if (yoga === 16 || yoga === 26) {
    if (start) t.block(w.mahapata(yoga))
  } else if (BAD_YOGA.includes(yoga) && start) t.bad(1.5, w.badYoga(yoga))
  else if ([15, 20, 22, 23, 24].includes(yoga)) t.good(1, w.goodYoga(yoga))

  // Karana: Vishti (Bhadra). It costs nothing when there is an open stretch clear of it.
  const [from, to]: Range = ctx.daytimeOnly ? waking : [d.sunrise, d.sunset]
  const vishti = ks.filter((k) => isVishti(k.index) && k.to > from && k.from < to)
  for (const v of vishti) {
    const share = (Math.min(v.to, to) - Math.max(v.from, from)) / (to - from)
    const text = w.vishti(fmtTime(Math.max(v.from, localMid), tz), v.to < midnight ? fmtTime(v.to, tz) : null)
    if (start && !open.length) t.bad(share > 0.6 ? 3 : 1, text)
    else t.warnings.push(text)
  }

  // Personal: Tara Bala and Chandra Bala.
  if (pv) {
    const tara = taraOf(pv.nak, nak)
    const cb = chandraBala(pv.moonSign, moonSign)
    const T = TARAS[tara]
    if (T.good === true) t.good(1.5, w.taraGood(tara, pv.nak))
    else if (T.good === false) {
      if (tara === 6 && start) t.block(w.taraBad(tara))
      else t.bad(2, w.taraBad(tara))
    } else t.warnings.push(w.taraNeutral(tara))
    if (cb.house !== 8 && start && ch && ch.at < midnight) {
      if (ch.at > when && houseFrom(pv.moonSign, ch.sign) === 8) t.warnings.push(w.moon8From(fmtTime(ch.at, tz)))
      if (ch.at <= when && houseFrom(pv.moonSign, d.moonSign) === 8) t.warnings.push(w.moon8Until(fmtTime(ch.at, tz)))
    }
    if (cb.house === 8) {
      if (start) t.block(w.chandrashtamaBlock)
      else t.bad(2, w.chandrashtama)
    } else if (cb.good) t.good(1, w.cbGood(cb.house))
    else if (cb.good === false) t.bad(1, w.cbBad(cb.house, cb.label))
  }

  // Panchaka: the Moon in Aquarius or Pisces (from the second half of Dhanishtha to Revati).
  if (moonSign === 10 || moonSign === 11) {
    if (pid === 'funeral') t.bad(3, w.panchakaFuneral)
    if (pid === 'bed' || pid === 'renovation') t.bad(2, w.panchakaBed(pid === 'bed'))
    if (pid === 'travel') t.warnings.push(w.panchakaSouth)
  }

  // A start with no good time open to it is fair at most, however well the day began.
  if (start && !t.blocked && !(got && !late)) {
    const night = got ? null : (late?.at ?? null)
    const after = mine.length && mine.every((r) => r[0] >= midnight) ? byLength(mine)[0] : null
    // A wedding or a move with no hour the rules allow is a day to avoid; for other matters it is an ordinary day.
    if (!open.length) t.hold(w.noOpen, SAMSKARA.has(pid) ? 2 : 0)
    else if (got) t.warnings.push(w.nightOnly(fmtTime(got.at[0], tz), false))
    else if (night) t.hold(w.nightOnly(fmtTime(night[0], tz), false))
    else if (after) t.hold(w.nightOnly(fmtTime(after[0], tz), true))
    else t.hold(w.noHour)
  }

  // Seasons in which weddings and house-warming wait (widely kept in North India): fair at most, the reason first.
  if (SAMSKARA.has(pid)) {
    const m = d.amanta.month
    const lunar = d.tithis[0].index
    if (d.amanta.adhika) t.hold(w.adhika(m))
    const noon = (d.sunrise + d.sunset) / 2
    const sun = sunMoon(noon).sun
    const dist = (g: 'Venus' | 'Jupiter') => Math.abs(((siderealLon(g, noon) - sun + 540) % 360) - 180)
    if (dist('Jupiter') < 11) t.hold(w.guruAsta)
    if (dist('Venus') < 10) t.hold(w.shukraAsta)
    if (d.sunSign === 8 || d.sunSign === 11) t.hold(w.kharmas(d.sunSign === 8))
    if ((m === 3 && lunar >= 11) || m === 4 || m === 5 || m === 6 || (m === 7 && lunar < 11)) t.hold(w.chaturmas(m))
    else if (pid === 'wedding' && [3, 4, 5].includes(d.sunSign)) t.hold(w.sunWaits)
  }

  const window = got?.at ?? null
  const best = got ? w.best({ from: fmtTime(got.at[0], tz), to: got.at[1] >= midnight ? '24:00' : fmtTime(got.at[1], tz), abhijit: got.abhijit, rahuFrom: fmtTime(d.rahuKalam[0], tz), rahuTo: fmtTime(d.rahuKalam[1], tz), bhadra: vishti.length > 0 }) : undefined
  t.reasons.unshift(w.panchang({ sunrise: fmtTime(d.sunrise, tz), tithi: w.tithi(d.tithis[0].index <= 15, d.tithis[0].index), nak: d.nakshatras[0].index, yoga: d.yogas[0].index, karana: d.karanas[0].index }))
  return { day: t.done('vedic', [6, 3, -1.5], { best, slots, slotsNote: w.slotsNote }), window }
}

/** The best of some free ranges: up to three hours from its start, or Abhijit when it falls later in it. */
function bestIn(free: Range[], abhijit: Range | null): { at: Range; abhijit: 'is' | 'takes' | null } | null {
  let best: ReturnType<typeof bestIn> = null
  let score = -Infinity
  for (const [a, b] of free) {
    if (b - a < 24 * 60_000) continue
    const has = !!abhijit && abhijit[0] >= a - 60_000 && abhijit[1] <= b + 60_000
    const s = (b - a) / 3_600_000 / 4 + (has ? 2 : 0)
    if (s <= score) continue
    score = s
    const end = Math.min(b, a + 3 * 3_600_000)
    const win: Range = has && abhijit[0] > end ? [abhijit[0], abhijit[1]] : [a, end]
    best = { at: win, abhijit: has ? (win[0] === abhijit[0] ? 'is' : 'takes') : null }
  }
  return best
}

const houseFrom = (natalSign: number, sign: number) => ((sign - natalSign + 12) % 12) + 1

/**
 * A stretch that spoils a start: `bar` rules it out, `weak` keeps it at fair. `limb` marks those that close the
 * hour for everyone: the star, the lunar day and the yoga, not Dur Muhurta or the person's own.
 */
type Fault = { bar: VedicBar } | { weak: WeakLimb }
type LimbFault = { at: Range; limb: boolean } & Fault

/** Lunar days and yogas a wedding does without, read off the published 2027 list (docs/world-2026/core/vedic.md 5.1). */
const WEDDING_TITHI = [8, 15, 29]
const BAD_YOGA = [0, 5, 8, 9, 12, 14, 18]
/** Quarters of a star a wedding does without: the first of Magha and of Mula, the last of Revati (dekhopanchang.com, Vivah Muhurta). */
const WEDDING_QUARTER: Record<number, 0 | 3> = { 9: 0, 18: 0, 26: 3 }
/** Dur Muhurta, the fifteenths of the daylight to leave alone, Sunday to Saturday. Tuesday's night one is left out. */
const DUR = [[14], [9, 12], [4], [8], [6, 12], [4, 9], [3]]
export const durMuhurta = (d: PanchangDay): Range[] => {
  const part = (d.sunset - d.sunrise) / 15
  return DUR[d.weekday].map((n) => [d.sunrise + (n - 1) * part, d.sunrise + n * part])
}

/** Those stretches from yesterday's sunrise to tomorrow's. `list` is the activity's own stars. */
function limbFaults(d: PanchangDay, prev: PanchangDay, list: number[], wedding: boolean, person?: { nak: number; moonSign: number }): LimbFault[] {
  const out: LimbFault[] = durMuhurta(d).map((at) => ({ at, limb: false, bar: 'dur' }))
  const each = (pick: (x: PanchangDay) => { index: number; ends: number | null }[], limb: boolean, fault: (i: number) => Fault | null) => {
    for (const [day, next] of [[prev, d.sunrise], [d, d.nextSunrise]] as const) {
      let from = day.sunrise
      for (const l of pick(day)) {
        const to = Math.min(l.ends ?? next, next)
        const f = fault(l.index)
        if (f && to > from) out.push({ at: [from, to], limb, ...f })
        from = to
      }
    }
  }
  each((x) => x.tithis, true, (i) => (i === 30 ? { bar: 'newmoon' } : wedding ? (WEDDING_TITHI.includes(i) ? { weak: 'tithi' } : null) : RIKTA.includes(i) ? { weak: 'rikta' } : null))
  each((x) => x.yogas, true, (i) => (i === 16 || i === 26 ? { bar: 'mahapata' } : wedding && BAD_YOGA.includes(i) ? { weak: 'yoga' } : null))
  each((x) => x.nakshatras, true, (i) => (list.includes(i) ? null : { weak: FIERCE.includes(i) || SHARP.includes(i) ? 'star' : 'offlist' }))
  if (wedding) {
    for (const [day, next] of [[prev, d.sunrise], [d, d.nextSunrise]] as const)
      for (const { index } of day.nakshatras) {
        const q = WEDDING_QUARTER[index]
        if (q === undefined) continue
        const turn = moonReaches((index * 40 + (q ? 30 : 10)) / 3, day.sunrise, next)
        const at: Range = q ? [turn, next] : [day.sunrise, turn]
        if (at[1] > at[0]) out.push({ at, limb: true, weak: 'quarter' })
      }
  }
  if (person) {
    each((x) => x.nakshatras, false, (i) => (taraOf(person.nak, i) === 6 ? { bar: 'naidhana' } : null))
    each(
      (x) => (x.moonSignChange ? [{ index: x.moonSign, ends: x.moonSignChange.at }, { index: x.moonSignChange.sign, ends: null }] : [{ index: x.moonSign, ends: null }]),
      false,
      (i) => (houseFrom(person.moonSign, i) === 8 ? { bar: 'moon8' } : null),
    )
  }
  return out
}

/** The seven choghadiya in their running order, each with its planet and plain meaning. */
const CHOG = [
  { name: 'Udveg', en: 'anxiety', lord: 'Sun' },
  { name: 'Chal', en: 'moving', lord: 'Venus' },
  { name: 'Labh', en: 'gain', lord: 'Mercury' },
  { name: 'Amrit', en: 'nectar', lord: 'Moon' },
  { name: 'Kaal', en: 'loss', lord: 'Saturn' },
  { name: 'Shubh', en: 'auspicious', lord: 'Jupiter' },
  { name: 'Rog', en: 'illness', lord: 'Mars' },
] as const
// The day sequence runs Udveg, Chal, Labh, Amrit, Kaal, Shubh, Rog and starts with the weekday
// lord's choghadiya; the night sequence runs Udveg, Shubh, Amrit, Chal, Rog, Kaal, Labh and starts
// with the choghadiya of the lord of the fifth weekday on.
const DAY_SEQ = [0, 1, 2, 3, 4, 5, 6]
const NIGHT_SEQ = [0, 5, 3, 1, 6, 4, 2]
const DAY_START = [0, 3, 6, 2, 5, 1, 4] // Sunday … Saturday, index into CHOG

function chogRating(c: number, pid: string): { rating: SlotRating; note: ChogNote } {
  const n = CHOG[c].name
  if (n === 'Amrit') return { rating: 'good', note: 'amrit' }
  if (n === 'Shubh') return { rating: 'good', note: 'shubh' }
  if (n === 'Labh') return { rating: 'good', note: 'labh' }
  if (n === 'Chal') return pid === 'travel' ? { rating: 'good', note: 'chalGood' } : { rating: 'fair', note: 'chal' }
  if (n === 'Udveg') return ['job', 'interview', 'lawsuit'].includes(pid) ? { rating: 'fair', note: 'udvegGov' } : { rating: 'poor', note: 'udveg' }
  if (n === 'Kaal') return { rating: 'poor', note: 'kaal' }
  return { rating: 'poor', note: 'rog' }
}

type Span = { from: number; to: number; c: number; night: boolean; vara: number }
/** The eight choghadiya between two moments, the sequence starting at `first`. */
function eight(a: number, b: number, first: number, seq: number[], night: boolean, vara: number): Span[] {
  const len = (b - a) / 8
  const k = seq.indexOf(first)
  return Array.from({ length: 8 }, (_, i) => ({ from: a + i * len, to: a + (i + 1) * len, c: seq[(k + i) % 7], night, vara }))
}

/**
 * The civil day (local midnight to midnight) as choghadiya: the end of the previous Hindu day's night
 * until sunrise, the eight day choghadiya, then the night ones until midnight. Rahu Kalam, Yamaganda,
 * Gulika and Vishti karana override to poor; Abhijit muhurta (not on Wednesday) to good. A limb that
 * spoils a start overrides both: to poor, or no better than fair (limbFaults).
 */
function muhurtaSlots(ctx: DayCtx, d: PanchangDay, prev: PanchangDay, mid: number, ks: ReturnType<typeof spans>, w: VedicGdWords, faults: LimbFault[]): TimeSlot[] {
  const pid = ruleId(ctx.purpose)
  const wd = ctx.weekday
  const pw = (wd + 6) % 7
  const chog: Span[] = [
    ...eight(prev.sunset, d.sunrise, DAY_START[(pw + 4) % 7], NIGHT_SEQ, true, pw),
    ...eight(d.sunrise, d.sunset, DAY_START[wd], DAY_SEQ, false, wd),
    ...eight(d.sunset, d.nextSunrise, DAY_START[(wd + 4) % 7], NIGHT_SEQ, true, wd),
  ]
  const pks = spans(prev.karanas, prev.sunrise, d.sunrise)
  // A karana running over sunrise shows in both lists, its true start in yesterday's and its true end in today's.
  const pv = pks.filter((k) => isVishti(k.index))
  const vishti = [...pv.filter((k) => k.to <= d.sunrise), ...ks.filter((k) => isVishti(k.index))].map((k) => {
    const y = pv.find((p) => p.index === k.index && p.to > d.sunrise)
    return [y ? Math.max(y.from, k.from) : k.from, k.to] as [number, number]
  })
  const bar = (k: VedicBar, at: [number, number][]) => ({ k, ...w.bar[k], at })
  const bars = [bar('rahu', [d.rahuKalam]), bar('yama', [d.yamaganda]), bar('gulika', [d.gulika]), bar('vishti', vishti), ...faults.flatMap((f) => ('bar' in f ? [bar(f.bar, [f.at])] : []))]
  const weak = faults.flatMap((f) => ('weak' in f ? [f] : []))
  const abhijit = wd !== 3 ? d.abhijit : null
  const toMin = (t: number) => Math.min(1440, Math.max(0, Math.floor((t - mid) / 60_000)))
  const cuts = new Set<number>([0, 1440])
  for (const c of chog) cuts.add(toMin(c.from)).add(toMin(c.to))
  for (const b of bars) for (const [a, z] of b.at) cuts.add(toMin(a)).add(toMin(z))
  for (const f of weak) cuts.add(toMin(f.at[0])).add(toMin(f.at[1]))
  if (abhijit) cuts.add(toMin(abhijit[0])).add(toMin(abhijit[1]))
  const pts = [...cuts].sort((a, b) => a - b)
  const inside = (m: number, [a, z]: [number, number]) => toMin(a) <= m && m < toMin(z)
  const out: TimeSlot[] = []
  for (let i = 0; i + 1 < pts.length; i++) {
    const from = pts[i]
    const to = pts[i + 1]
    const c = chog.find((x) => from >= toMin(x.from) && from < toMin(x.to)) ?? chog[chog.length - 1]
    const cName = w.chog(CHOG[c.c].name, CHOG[c.c].en)
    const whose = w.whose(c.vara !== wd ? c.vara : null, c.night)
    const hit = bars.filter((b) => b.at.some((r) => inside(from, r)))
    let slot: TimeSlot
    if (hit.length) slot = { from, to, rating: 'poor', label: w.barJoin(hit.map((b) => b.name)), note: hit[0].note, use: hit[0].k === 'moon8' || hit[0].k === 'naidhana' ? MOON8_USE : RAHU_KALAM_USE }
    else if (abhijit && inside(from, abhijit)) slot = { from, to, rating: 'good', label: w.abhijit, note: w.abhijitNote, use: ABHIJIT_USE }
    else {
      const r = chogRating(c.c, pid)
      slot = { from, to, label: appendText(cName, whose), rating: r.rating, note: w.chogNote[r.note], use: CHOG_USE[CHOG[c.c].name] }
    }
    const spoilt = weak.find((f) => inside(from, f.at))
    if (spoilt && slot.rating === 'good') slot = { ...slot, rating: 'fair', note: w.weakLimb[spoilt.weak], use: MUHURTA_WEAK_USE }
    const last = out[out.length - 1]
    if (last && last.label === slot.label && last.rating === slot.rating && last.note === slot.note && last.to === from) last.to = to
    else out.push(slot)
  }
  return out
}


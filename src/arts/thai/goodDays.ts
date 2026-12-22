// Thai ฤกษ์ (day choosing): the year's กาลโยค weekdays, the lunar-day (ดิถี) rules of the
// standard textbook, the person's ทักษา weekday roles (วันกาลกิณี above all), วันพระ customs,
// and the best ยามอัฐกาล watch with the Moon's ฤกษ์ group at that time. The day's ฤกษ์ is judged at the
// time the day gives, so the two never disagree (ROADMAP J80).
import { HARSH_REUK_USE, KALAKINI_USE, RAHU_NIGHT_USE, THAI_WATCH_USE } from '../../calendar/gooddays/hourUse.ts'
import { S, type DayPlanet } from './thai.ts'
import { dayPlanetOf, DITHI_POINTS, isRahuNight, kalaClash, rahuNight, taksaFeel, yamAttakan, THAI_CLOCK_SHIFT } from './thaiDays.ts'
import { Tally, hm, type ArtDay, type DayCtx, type SlotRating, type TimeSlot } from '../../calendar/gooddays/types.ts'
import { forPurpose, ruleId } from '../../calendar/purposes.ts'
import { gdWords } from '../../calendar/gooddays/wordSet.ts'
import type { MoonWhen } from './goodDaysWords.ts'
import { weekdayNote } from './weekdayNote.ts'
import type { GoodDaysWords } from '../../calendar/gooddays/words.types.ts'
import { getThaiRegion } from '../../shared/thaiRegion/thaiRegion.ts'
import { countIsan } from './isanDays.ts'
import { countNorth, cremationNote } from './northernDays.ts'
import { setOutNote } from './setOutNote.ts'
import { WAKING } from '../../core/time/index.ts'

type Place = S.TaksaPlace
type Reuk = S.ReukGroup

/** For each purpose: the ทักษา places that serve it and the ฤกษ์ group that suits it. */
const FIT: Record<string, { places: Place[]; reuk: Reuk[]; auspicious?: boolean }> = {
  any: { places: ['ศรี', 'เดช', 'มนตรี'], reuk: ['mahatthano', 'racha', 'thewi'] },
  wedding: { places: ['ศรี', 'บริวาร', 'มนตรี'], reuk: ['thewi', 'mahatthano'] },
  engagement: { places: ['ศรี', 'บริวาร', 'มนตรี'], reuk: ['thewi', 'mahatthano'] },
  business: { places: ['ศรี', 'เดช', 'อุตสาหะ'], reuk: ['mahatthano', 'racha'] },
  contract: { places: ['ศรี', 'มนตรี', 'เดช'], reuk: ['mahatthano', 'racha'] },
  money: { places: ['ศรี', 'มูละ'], reuk: ['mahatthano'] },
  move: { places: ['มูละ', 'ศรี', 'บริวาร'], reuk: ['phumipalo', 'mahatthano'] },
  property: { places: ['มูละ', 'ศรี'], reuk: ['phumipalo', 'mahatthano'] },
  renovation: { places: ['มูละ', 'อุตสาหะ'], reuk: ['phumipalo'] },
  travel: { places: ['ศรี', 'อายุ', 'มนตรี'], reuk: ['thesatri'] },
  job: { places: ['เดช', 'มนตรี', 'อุตสาหะ'], reuk: ['racha'] },
  interview: { places: ['มนตรี', 'เดช', 'ศรี'], reuk: ['racha', 'thewi'] },
  launch: { places: ['ศรี', 'เดช'], reuk: ['mahatthano', 'thesatri'] },
  study: { places: ['มนตรี', 'อุตสาหะ'], reuk: ['samano', 'racha'] },
  medical: { places: ['อายุ', 'มนตรี'], reuk: ['samano', 'phumipalo'] },
  bed: { places: ['บริวาร', 'มูละ'], reuk: ['phumipalo', 'thewi'] },
  haircut: { places: ['ศรี', 'อายุ'], reuk: ['thewi'] },
  prayer: { places: ['มนตรี', 'อายุ'], reuk: ['samano'] },
  planting: { places: ['มูละ', 'ศรี'], reuk: ['phumipalo'] },
  pets: { places: ['บริวาร', 'ศรี'], reuk: ['phumipalo'] },
  lawsuit: { places: ['เดช', 'มนตรี'], reuk: ['racha'] },
  funeral: { places: ['มนตรี', 'อายุ'], reuk: ['samano'], auspicious: false },
  // Modern purposes with places of their own: fun with friends (ศรี, บริวาร) in เทวีฤกษ์, the day of
  // effort (อุตสาหะ) and might (เดช) for a challenge, and a first date read as an engagement is.
  gaming: { places: ['ศรี', 'บริวาร'], reuk: ['thewi'] },
  challenge: { places: ['อุตสาหะ', 'เดช'], reuk: ['racha'] },
  firstdate: { places: ['ศรี', 'บริวาร', 'มนตรี'], reuk: ['thewi', 'mahatthano'] },
}
const BAD_REUK: Reuk[] = ['thalittho', 'choro', 'phetchakhat']
/**
 * What the three harsh groups are used for, so they count for these matters and not against them:
 * ทลิทโท for asking (a hand in marriage, a loan, a job, money owed, a complaint), โจโร for a short
 * contest, เพชฌฆาต for rulings and for consecrating amulets. Sources: komchadluek.net/amulet/518448,
 * atime.live/chillon/templeandmutelu/2565. A new car: ทลิทโท is the ฤกษ์ for buying on instalments
 * (ซื้อของเงินผ่อน; พลูหลวง, การให้ฤกษ์ฉบับง่าย, p. 6), and its own line says it is for that. The same
 * pages give ทลิทโท to repairing a house (การซ่อมบ้าน) and โจโร to going abroad (ไปต่างแดน).
 */
const HARSH_FOR: Record<string, Reuk[]> = {
  proposal: ['thalittho'],
  engagement: ['thalittho'],
  collect: ['thalittho'],
  loan: ['thalittho'],
  car: ['thalittho'],
  renovation: ['thalittho'],
  emigrate: ['choro'],
  interview: ['thalittho'],
  lawsuit: ['thalittho', 'phetchakhat'],
  court: ['phetchakhat'],
  consecrate: ['phetchakhat'],
  competition: ['choro'],
  ranked: ['choro'],
}
/** ดิถีอัคนิโรธ undertakings and the purposes they touch. Only the purposes named here are warned: the list is about particular undertakings, so a flight is not warned off by "travel by water". */
const AKKHANIROTH: Record<string, { en: string; purposes: string[] }> = {
  ซื้อสัตว์เลี้ยงใหญ่: { en: 'buying large animals', purposes: ['pets', 'livestock'] },
  เข้าป่า: { en: 'going into the forest', purposes: ['travel', 'hiking'] },
  เดินทางทางน้ำ: { en: 'travel by water', purposes: ['travel', 'boat'] },
  ขึ้นเขา: { en: 'climbing mountains', purposes: ['travel', 'hiking'] },
  แบ่งเขตที่ดิน: { en: 'dividing land', purposes: ['property', 'sellproperty'] },
  'ปลูกบ้าน ขึ้นบ้านใหม่': { en: 'building a house or moving into a new one', purposes: ['move', 'renovation', 'property', 'housewarming', 'moveoffice', 'groundbreaking', 'firstpillar', 'beam'] },
  พิธีใหญ่: { en: 'a big ceremony', purposes: ['wedding', 'business', 'launch', 'banquet', 'ordination', 'comingofage'] },
  'ออกรถ ซื้อพาหนะ': { en: 'buying a car or vehicle', purposes: ['car'] },
  ขุดหลุมลงเสา: { en: 'digging holes and setting posts', purposes: ['renovation', 'groundbreaking', 'firstpillar', 'well', 'spirithouse'] },
  เรือ: { en: 'boats', purposes: ['travel', 'boat'] },
  เพาะปลูก: { en: 'planting', purposes: ['planting'] },
  เรื่องคู่ครอง: { en: 'matters of marriage', purposes: ['wedding', 'engagement', 'proposal', 'marriagereg', 'bridalbed', 'soninlaw'] },
  บวช: { en: 'ordination', purposes: ['ordination'] },
  บวงสรวง: { en: 'offerings to spirits', purposes: ['prayer', 'spirithouse', 'vowthanks', 'groundbreaking'] },
}

/** The ฤกษ์ group in force at a minute of Thai time (UTC+7). */
function reukAt(spans: S.NakshatraSpan[], thaiMinute: number): Reuk | undefined {
  const m = thaiMinute - THAI_CLOCK_SHIFT
  return (spans.find((s) => m >= s.from && m < s.to) ?? spans[spans.length - 1])?.reuk
}
/** The Moon's groups through waking hours, in Thai time; `null` as a part's hours is the whole of them. */
function moonParts(spans: S.NakshatraSpan[]): { reuk: Reuk; from: number; to: number }[] {
  const out: { reuk: Reuk; from: number; to: number }[] = []
  for (const s of spans) {
    const from = Math.max(Math.round(s.from) + THAI_CLOCK_SHIFT, WAKING.from)
    const to = Math.min(Math.round(s.to) + THAI_CLOCK_SHIFT, WAKING.to)
    if (from < to) out.push({ reuk: s.reuk, from, to })
  }
  return out
}
/** When a part of the day is, for the words; null for the whole of the waking day. */
const whenOf = (p: { from: number; to: number }): MoonWhen =>
  p.from <= WAKING.from ? (p.to >= WAKING.to ? null : { to: hm(p.to) }) : { from: hm(p.from), ...(p.to < WAKING.to ? { to: hm(p.to) } : {}) }
const toMin = (t: string) => Number(t.slice(0, 2)) * 60 + Number(t.slice(3, 5))

export function thaiDay(ctx: DayCtx): ArtDay {
  const d = ctx.date
  const own = forPurpose(FIT, ctx.purpose)
  const fit = { ...own, reuk: [...own.reuk, ...(HARSH_FOR[ctx.purpose.id] ?? [])] }
  const auspicious = fit.auspicious !== false
  const words = gdWords(ctx.lang, ctx.plain)
  const w = words.thai
  const t = new Tally()
  const rules = S.thaiDayRules(d)
  const lunar = S.toThaiLunar(d)
  const planet = dayPlanetOf(d)
  const wd = ctx.weekday
  const pid = ruleId(ctx.purpose)

  // กาลโยค: the year's weekdays of victory, lordship, misfortune and ruin.
  // When a good one and a bad one share a weekday (every Monday of จ.ศ. 1388), the bad one is taken first.
  const both = kalaClash(rules.kala)
  if (both) {
    const names = rules.kala.map((k) => S.KALA_TH[k])
    if (auspicious) t.block(w.kalaBoth(names))
    else t.bad(1, w.kalaBoth(names))
  }
  for (const k of both ? [] : rules.kala) {
    if (k === 'thongchai') t.good(3, w.thongchai)
    if (k === 'athibodi') t.good(['job', 'interview', 'lawsuit'].includes(pid) ? 3 : 2, w.athibodi)
    if (k === 'ubat') {
      if (auspicious) t.block(w.ubatBlock)
      else t.bad(1, w.ubat)
    }
    if (k === 'lokawinat') {
      if (auspicious) t.block(w.lokaBlock)
      else t.bad(1, w.loka)
    }
  }
  // Lunar-day (ดิถี) rules of the standard textbook.
  if (rules.good.length) t.good(rules.good.reduce((n, g) => n + DITHI_POINTS[g], 0), w.goodDithi(rules.good.map((g) => S.GOOD_DITHI[g].th)))
  if (rules.bans.length) {
    if (auspicious) t.block(w.banBlock(rules.bans.map((b) => b.th)))
    else t.bad(1, w.ban(rules.bans.map((b) => b.th)))
  }
  if (rules.bad.length) t.bad(Math.min(rules.bad.length, 2) * 0.5, w.badDithi(rules.bad))
  // ดิถีอัคนิโรธ: one undertaking to avoid on each ค่ำ.
  const akk = AKKHANIROTH[rules.akkhaniroth]
  if (akk && akk.purposes.includes(ctx.purpose.id)) t.bad(2, w.akkhaniroth(rules.akkhaniroth, akk.en))

  // The person's ทักษา: the weekday's role for them.
  if (ctx.person?.thaiPlanet) {
    const { place, feel } = taksaFeel(ctx.person.thaiPlanet, planet)
    if (place === 'กาลกิณี') {
      if (auspicious) t.block(w.kalakiniBlock(wd))
      else t.bad(2, w.kalakini(wd))
    } else if (fit.places.includes(place)) t.good(fit.places[0] === place ? 3 : 2, w.placeServes(wd, place))
    else if (feel === 'good') t.good(1, w.placeGood(wd, place))
  }

  // Wednesday night is Rahu's day in ทักษา: the unlucky time of those born on a Friday, the lucky one of Wednesday-daytime births.
  if (ctx.person?.thaiPlanet && wd === 3) {
    const { place, feel } = rahuNight(ctx.person.thaiPlanet)
    if (place === 'กาลกิณี') t.bad(0, w.rahuNightBad)
    else if (feel === 'good') t.good(0, w.rahuNightGood(place))
  }

  // Customs. Sources: Silpa Wattanatham (silpa-mag.com/?p=82913) on "ห้ามแต่งงานวันพุธ, ห้ามเผาศพวันศุกร์,
  // ห้ามขึ้นบ้านใหม่วันเสาร์, ห้ามตัดผมวันพุธ, สมรส 7, เผาผี 15".
  if (lunar.holyDay) {
    if (pid === 'prayer') t.good(3, w.holyPrayer)
    else if (['wedding', 'engagement', 'move', 'haircut', 'funeral'].includes(pid)) t.bad(2, w.holyAvoid)
  }
  if ((pid === 'wedding' || pid === 'engagement') && wd === 3) t.bad(3, w.noWedWednesday)
  if (pid === 'wedding' && lunar.day === 7) t.bad(wd === 5 ? 3 : 1, w.samrot7(wd === 5))
  if ((pid === 'wedding' || pid === 'engagement') && rules.riangmon) t.good(2, w.riangmon)
  if (pid === 'move' && wd === 6) t.bad(3, w.noMoveSaturday)
  if (pid === 'haircut' && wd === 3) t.block(w.noHaircutWednesday)
  if (pid === 'funeral' && wd === 5) t.block(w.noCremationFriday)
  if (pid === 'funeral' && lunar.day === 15) t.bad(2, w.phaophi15)

  // A region's own days, only for people who chose it (ROADMAP J66 and J57).
  const region = getThaiRegion()
  const victory = !both && rules.kala.includes('thongchai')
  const regional = region === 'isan' ? countIsan(ctx, t, victory) : region === 'chiangmai' ? countNorth(ctx, t, rules, victory) : null
  const cremation = region === 'isan' ? null : cremationNote(ctx)

  // The time first (ยามอัฐกาล): a planet good for the person, inside a good ฤกษ์. Always in waking hours,
  // whatever the page searches: nobody collects a car at 22:30, and every page then gives one time.
  const spans = S.moonNakshatras(d)
  const moon = moonParts(spans)
  /** Every watch by waking hours that the person can use. */
  const usable: Usable[] = []
  for (const y of yamAttakan(d)) {
    const from = toMin(y.from)
    const to = from + 90
    if (from < WAKING.from || to > WAKING.to) continue
    const r = reukAt(spans, from + 45)
    const ws = watchScore(ctx, fit, y.planet as DayPlanet, r, w, isRahuNight(wd, y.night))
    if (ws.kalakini) continue
    // Where the Moon changes to a worse group inside the watch, only the part it was judged by.
    const holds = (m: { reuk: Reuk }) => m.reuk === r || (!!r && !fit.reuk.includes(r) && (ws.harsh || !BAD_REUK.includes(m.reuk)))
    const lost = moon.filter((m) => m.from < to && m.to > from && !holds(m))
    const mid = from + 45
    usable.push({ y, r, ...ws, from: Math.max(from, ...lost.filter((m) => m.to <= mid).map((m) => m.to)), to: Math.min(to, ...lost.filter((m) => m.from > mid).map((m) => m.from)) })
  }
  const top = usable.filter((u) => u.s > 1).sort((a, b) => b.s - a.s || a.from - b.from)[0]
  // A day that may be used always gets a time (ROADMAP J69): with no watch above the rest, the longest
  // stretch of the best ones, saying that they are all alike.
  const run = top ? null : longestBest(usable)

  // The Moon's ฤกษ์ at that time. A harsh stretch at another time of the day is told and takes nothing.
  const r = top ? top.r : run ? run.r : reukAt(spans, 9 * 60)
  if (r) {
    const when = whenOf(moon.find((m) => m.reuk === r) ?? WAKING)
    if (fit.reuk.includes(r)) t.good(2, ctx.purpose.id === 'car' && r === 'thalittho' ? w.reukInstalments(when) : w.reukSuits(r, when))
    else if (BAD_REUK.includes(r)) t.bad(1, w.reukHarsh(r, when))
    else t.good(0.5, w.reukPlain(r, when))
    for (const m of moon) if (m.reuk !== r && m.to - m.from >= 30 && BAD_REUK.includes(m.reuk) && !fit.reuk.includes(m.reuk)) t.bad(0, w.reukHarsh(m.reuk, whenOf(m)))
  }

  const best = top && w.best({ from: hm(top.from), to: hm(top.to), night: top.y.night, index: top.y.index, planet: top.y.planet as DayPlanet, why: top.why })
  const day = t.done('thai', [6, 3, -1.5], { best, slots: watchSlots(ctx, fit, spans, words), slotsNote: w.slotsNote })
  if (run && day.grade !== 'Avoid') day.anyTime = w.anyTime({ from: hm(run.from), to: hm(run.to), harsh: run.harsh })
  const notes = [regional, cremation, weekdayNote(ctx, day.grade, rules.kala), setOutNote(ctx, day)].filter((x) => x !== null)
  return notes.length ? { ...day, notes } : day
}

type Usable = { y: ReturnType<typeof yamAttakan>[number]; r: Reuk | undefined; from: number; to: number; s: number; why: string[]; harsh: boolean }

/** The longest run of watches side by side that share the day's top score, a harsh ฤกษ์ only when there is no other; the earliest of two alike. */
function longestBest(usable: Usable[]): Usable | undefined {
  const mild = usable.filter((u) => !u.harsh)
  const from = mild.length ? mild : usable
  const top = Math.max(...from.map((x) => x.s))
  const runs: Usable[] = []
  for (const x of from.filter((y) => y.s === top)) {
    const last = runs[runs.length - 1]
    if (last && last.to === x.from) last.to = x.to
    else runs.push({ ...x })
  }
  return runs.sort((a, b) => b.to - b.from - (a.to - a.from) || a.from - b.from)[0]
}

/** One watch's score, as the best-watch search counts it. */
function watchScore(ctx: DayCtx, fit: { places: Place[]; reuk: Reuk[] }, planet: DayPlanet, rr: Reuk | undefined, w: GoodDaysWords['thai'], rahu: boolean) {
  let s = 0
  const why: string[] = []
  let kalakini = false
  let rahuBad = false
  if (ctx.person?.thaiPlanet && rahu) {
    const { place, feel } = rahuNight(ctx.person.thaiPlanet)
    if (place === 'กาลกิณี') kalakini = rahuBad = true
    else if (feel === 'good') {
      s += 1
      why.push(w.rahuTime(place))
    }
  }
  if (ctx.person?.thaiPlanet) {
    const { place, feel } = taksaFeel(ctx.person.thaiPlanet, planet)
    if (place === 'กาลกิณี') kalakini = true
    else if (fit.places.includes(place)) {
      s += 2
      why.push(w.yourPlanet(place))
    } else if (feel === 'good') {
      s += 1
      why.push(w.yourPlanet(place))
    }
  }
  let harsh = false
  if (rr && fit.reuk.includes(rr)) {
    s += 2
    why.push(w.reukName(rr))
  } else if (rr && BAD_REUK.includes(rr)) {
    s -= 2
    harsh = true
  } else if (rr) s += 0.5
  return { s, why, kalakini, rahuBad, harsh }
}

/**
 * The civil day as ยามอัฐกาล watches: 00:00–06:00 is the last four night watches of the previous
 * Thai day (the Thai day runs from 06:00), then today's eight day watches and first four night watches.
 * Rated with the same score as the best watch: good from 1.5 (the best watch needs more than 1),
 * poor for the person's กาลกิณี planet or a net score of 0 or less (a harsh ฤกษ์ not outweighed).
 */
function watchSlots(ctx: DayCtx, fit: { places: Place[]; reuk: Reuk[] }, spans: S.NakshatraSpan[], words: GoodDaysWords): TimeSlot[] {
  const tw = words.thai
  const d = ctx.date
  const prev = new Date(Date.UTC(d.year, d.month - 1, d.day - 1))
  const prevDate = { year: prev.getUTCFullYear(), month: prev.getUTCMonth() + 1, day: prev.getUTCDate() }
  const prevDay = prev.getUTCDay()
  const watches = [...yamAttakan(prevDate).filter((y) => y.night && y.index >= 5).map((y) => ({ y, prev: true })), ...yamAttakan(d).filter((y) => !y.night || y.index <= 4).map((y) => ({ y, prev: false }))]
  return watches.map(({ y, prev }) => {
    const from = toMin(y.from)
    const to = from + 90
    const planet = y.planet as DayPlanet
    const rr = reukAt(spans, from + 45)
    const w = watchScore(ctx, fit, planet, rr, tw, isRahuNight(prev ? prevDay : ctx.weekday, y.night))
    const rating: SlotRating = w.kalakini || w.s <= 0 ? 'poor' : w.s >= 1.5 ? 'good' : 'fair'
    const bits: string[] = []
    if (w.kalakini) bits.push(w.rahuBad ? tw.rahuTimeBad : tw.kalakiniPlanet)
    bits.push(...w.why)
    if (w.harsh && rr) bits.push(tw.harsh(rr))
    else if (rr && !fit.reuk.includes(rr)) bits.push(tw.reukName(rr))
    const label = tw.watchLabel({ night: y.night, index: y.index, planet, prevWeekday: prev ? prevDay : null })
    return { from, to, rating, label, note: words.comma(bits), use: w.rahuBad ? RAHU_NIGHT_USE : w.kalakini ? KALAKINI_USE : rating === 'poor' ? HARSH_REUK_USE : THAI_WATCH_USE[planet] }
  })
}

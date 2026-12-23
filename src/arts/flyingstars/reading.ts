import type { Reading, ReadingSection } from '../../reading/types.ts'
import { pick, type Lang } from '../../i18n/lang.ts'
import { yearIn } from '../../i18n/dates.ts'
import { solarYearMonth } from '../../core/luoshu/index.ts'
import {
  BAD_MANSIONS,
  FLIGHT,
  GOOD_MANSIONS,
  isPastFormation,
  natalChart,
  monthOverlay,
  timely,
  periodAt,
  periodStart,
  ROWS,
  yearOverlay,
  type KuaProfile,
  type NatalChart,
  type Overlay,
  type Palace,
  type Star,
} from './flyingstars.ts'
import { chartYears, frontBy, homeAdvice, homeChart, houseFit, layoutMood, mainFormations, readSectors, touchyMoney, visitNote, yearNoBuilding, type Home, type Sector } from './home.ts'
import { KUA_TEXT, MANSION_TEXT, FORMATION_TEXT, PALACE_EN, STAR_FS } from './texts.ts'
import { outsideFacts, outsideWish, restingLuck } from './place.ts'
import { PLACE_WORDS } from './placeWords.ts'
import { placedRooms, roomFacts, twoFronts } from './rooms.ts'
import { ROOM_WORDS } from './roomWords.ts'
import type { VisitSummary } from './words.types.ts'
import { FLYINGSTARS_WORDS, deg, type FlyingStarsWords, type GoodFor } from './words.ts'
import { BRANCHES } from '../../core/ganzhi/index.ts'

const starName = (s: Star) => `${s} ${STAR_FS[s].zh.slice(0, 2)}`
const uniq = <T,>(xs: T[]) => [...new Set(xs)]
/** What a part of the home is good for: a rule, worded by the word set. */
function goodFor(s: Sector): GoodFor {
  const work = timely(s.facingState)
  const rest = timely(s.mountainState)
  return work && rest ? 'both' : work ? 'work' : rest ? 'rest' : 'everyday'
}

function kuaSections(k: KuaProfile, lang: Lang = 'en'): ReadingSection[] {
  const w = pick(FLYINGSTARS_WORDS, lang)
  const d = k.dirs
  const core: ReadingSection = {
    id: 'kua',
    title: w.kuaCore.title,
    native: '命卦 · 八宅',
    tone: 'favourable',
    paragraphs: [w.kuaCore.p1({ kua: k.kua, solarYear: k.solarYear }), ...(k.raw === 5 ? [w.kuaCore.tie] : []), w.kuaCore.group(k.group)],
    bullets: [...GOOD_MANSIONS, ...BAD_MANSIONS].map((m) => w.kuaCore.bullet(m, d[m])),
    plainTitle: w.kuaCore.plainTitle,
    plain: [w.kuaCore.plain1(k.kua, d.shengQi), w.kuaCore.plain2(d), ...(k.raw === 5 ? [w.kuaCore.plainTie] : [])],
  }
  const use: ReadingSection = {
    id: 'kua-use',
    title: w.kuaUse.title,
    native: '坐向 · 床頭 · 門',
    paragraphs: w.kuaUse.paragraphs(d),
    plainTitle: w.kuaUse.plainTitle,
    plain: w.kuaUse.plain(d),
  }
  return [core, use]
}

function sectorLine(s: Sector, w: FlyingStarsWords): string {
  return w.sectorLine({
    palace: s.palace,
    base: s.base,
    mountain: s.mountain,
    facing: s.facing,
    mountainState: s.mountainState,
    facingState: s.facingState,
    mountainText: timely(s.mountainState) ? w.starFs[s.mountain].timely : w.starFs[s.mountain].untimely,
    facingText: timely(s.facingState) ? w.starFs[s.facing].timely : w.starFs[s.facing].untimely,
    pair: s.pair,
    bothNote: timely(s.mountainState) && timely(s.facingState) && s.mountain !== s.facing,
    suits: s.suits,
    cures: s.cures,
  })
}

function overlayLines(c: NatalChart, o: Overlay, now: Star, w: FlyingStarsWords, lang: Lang): string[] {
  return FLIGHT.filter((p) => p !== 'C').map((p) => {
    const v = o.board[p]
    return w.overlayLine(p, starName(v), visitNote(c, p, v, now, o.afflictions, o.solarMonth ? 'month' : 'year', lang))
  })
}

function afflictionLine(o: Overlay, what: 'year' | 'month', w: FlyingStarsWords): string {
  const a = o.afflictions
  return w.affliction({ what, branch: a.branch, branchIndex: BRANCHES.indexOf(a.branch), centre: starName(o.center), five: a.five, two: a.two, taiSui: a.taiSui, breaker: a.breaker, sanSha: a.sanSha })
}

export function chartSummary(c: NatalChart, lang: Lang = 'en'): string {
  return pick(FLYINGSTARS_WORDS, lang).chartSummary(c)
}

function sectorsPlain(sectors: Sector[], w: FlyingStarsWords): string[] {
  const ranked = sectors.filter((s) => s.palace !== 'C').sort((a, b) => b.score - a.score)
  const [b1, b2] = ranked
  const x = ranked[ranked.length - 1]
  const heavy = x.mountain === 5 || x.facing === 5 || x.mountain === 2 || x.facing === 2
  return w.sectorsPlain({ b1: b1.palace, b2: b2.palace, use: goodFor(b1), weakest: x.palace, weak: x.tone === 'challenging', heavy })
}

/** Where a year's or month's star sits, unless it is in the middle. */
const outerAt = (o: Overlay, s: Star) => FLIGHT.find((p) => p !== 'C' && o.board[p] === s)
const liftOf = (o: Overlay, now: Star) => FLIGHT.filter((p) => p !== 'C' && now !== 2 && now !== 5 && o.board[p] === now)

/** The visitors the plain lines about 5, 2 and the ruling star leave out, so all nine are said. */
function visitSummary(o: Overlay, now: Star): VisitSummary {
  const uses = { 1: 'one', 4: 'four', 6: 'six', 8: 'eight', 9: 'nine' } as const
  const good = ([1, 4, 6, 8, 9] as const).filter((s) => s !== now).flatMap((s) => {
    const p = outerAt(o, s)
    return p ? [{ p, use: uses[s] }] : []
  })
  return { good, quarrel: now === 3 ? undefined : outerAt(o, 3), loss: now === 7 ? undefined : outerAt(o, 7) }
}

function yearPlain(o: Overlay, now: Star, year: number, w: FlyingStarsWords): string[] {
  const a = o.afflictions
  return w.yearPlain({ year, five: a.five, two: a.two, avoid: yearNoBuilding(a), taiSui: a.taiSui.palace, sanSha: a.sanSha.palace, lift: liftOf(o, now), visits: visitSummary(o, now) })
}

function monthPlain(mo: Overlay, yo: Overlay, now: Star, start: number, w: FlyingStarsWords): string[] {
  const touchy = [yo.afflictions.five, yo.afflictions.two]
  const overlap = uniq([mo.afflictions.five, mo.afflictions.two]).filter((p) => touchy.includes(p))
  return w.monthPlain({ start, five: mo.afflictions.five, two: mo.afflictions.two, overlap, lift: liftOf(mo, now), visits: visitSummary(mo, now) })
}

function homeSections(h: Home, k: KuaProfile, today: Date, lang: Lang = 'en'): ReadingSection[] {
  const w = pick(FLYINGSTARS_WORDS, lang)
  const c = homeChart(h)
  const running = periodAt(today)
  const sectors = readSectors(c, running, lang)
  const id = `home-${h.id}`
  const out: ReadingSection[] = []
  const years = chartYears(c, running, h.year ?? today.getFullYear())
  const start = years.from
  const pastOf = (f: (typeof c.formations)[number]) => (isPastFormation(f, c.period, running) ? { period: c.period, from: years.from, to: years.to } : null)
  const now = solarYearMonth(today.getTime())
  const yo = yearOverlay(now.year)
  const advice = homeAdvice(sectors, k, yo.afflictions, running)
  const pw = PLACE_WORDS[lang]
  const three = [w.now.sleep(advice), w.now.work(advice), w.now.leave(advice, now.year)]
  out.push({ id: `${id}-now`, title: w.now.title(h.name), native: `${running}運`, paragraphs: [...three, w.now.note], plainTitle: w.now.title(h.name), plain: three })
  const resting = restingLuck(c, running, now.year).map((r) => pw.resting(r))
  if (resting.length) out.push({ id: `${id}-resting`, title: pw.restingTitle(h.name), native: '入囚', paragraphs: resting, plainTitle: pw.restingTitle(h.name), plain: resting })
  const rw = ROOM_WORDS[lang]
  const fronts = twoFronts(h, k, today)
  if (fronts) out.push({ id: `${id}-condo`, title: rw.condoReading(h.name), native: '坐向', paragraphs: [rw.frontsWhy(fronts), ...rw.condoPlain(fronts)], plainTitle: rw.condoReading(h.name), plain: rw.condoPlain(fronts) })
  const rooms = roomFacts(h, k, today)
  if (rooms.length)
    out.push({
      id: `${id}-rooms`,
      title: rw.readingTitle(h.name),
      native: '門 · 主 · 灶',
      paragraphs: [rw.readingIntro],
      bullets: rooms.map((f) => `${rw.roomAt(f.kind, f.at)}: ${[rw.says(f), ...rw.todo(f, false), rw.year(f) ?? '', f.metal ? rw.metal : ''].filter(Boolean).join(' ')}`),
      plainTitle: rw.readingTitle(h.name),
      plain: rw.plain(rooms),
    })
  const outside = outsideFacts(c, h.outside, running)
  if (outside.length) {
    const until = periodStart(running, now.year) + 19
    const lines = outside.map((f) => `${pw.sideHas(f)}${lang === 'th' ? '' : '.'} ${pw.says(f, until).join(' ')}`)
    // The plain card names the sides that say something, three at most; the full list has them all.
    const telling = lines.filter((_, i) => outside[i].home !== 'none' || outside[i].area)
    out.push({ id: `${id}-outside`, title: pw.outsideReading(h.name), native: '形勢', paragraphs: [pw.outsideWish(outsideWish(c, running)), pw.outsideNote], bullets: lines, plainTitle: pw.outsideReading(h.name), plain: telling.length ? telling.slice(0, 3) : [pw.outsideFine] })
  }
  const overview: string[] = [w.natal.facing({ name: h.name, c, start }), w.natal.method(c), ...(c.voidLine ? [w.natal.voidLine(c)] : []), w.natal.forms(c.formations)]
  const mood = layoutMood(c, running)
  const natalTone: ReadingSection['tone'] = mood === 'challenging' || mood === 'favourable' ? mood : 'mixed'
  out.push({
    id,
    title: w.natal.title(h.name),
    native: `${c.sitting.zh}山${c.facing.zh}向 · ${c.period}運`,
    paragraphs: [...overview, ...c.formations.map((f) => w.natal.formLine(f, pastOf(f)))],
    tone: natalTone,
    plainTitle: w.natal.plainTitle(h.name),
    plain: [w.natal.plain({ name: h.name, facing: c.facing.palace, voidLine: !!c.voidLine, mood }), ...mainFormations(c, running).map((f) => (pastOf(f) ? w.pastFormation(f, years.from, years.to) : w.plainFormation[f]))],
  })

  out.push({
    id: `${id}-sectors`,
    title: w.rooms.title(h.name),
    native: '九宮',
    paragraphs: [w.rooms.intro],
    bullets: sectors.map((s) => sectorLine(s, w)),
    plainTitle: w.rooms.plainTitle(h.name),
    plain: sectorsPlain(sectors, w),
  })

  const outer = sectors.filter((s) => s.palace !== 'C')
  const best = [...outer].sort((a, b) => b.score - a.score)
  const money = outer.filter((s) => s.facingState === 'prosperous').map((s) => s.palace)
  const people = outer.filter((s) => s.mountainState === 'prosperous').map((s) => s.palace)
  const fit = houseFit(k, c)
  const isMine = (p: Palace) => GOOD_MANSIONS.some((m) => k.dirs[m] === p)
  const mine = (s: Sector) => isMine(s.palace)
  const desk = outer.filter((s) => (s.facingState === 'prosperous' || s.facingState === 'growing') && mine(s)).map((s) => s.palace)
  // One sentence for a part that is both good for money and touchy, never "busy" and "quiet" both.
  const touchy = outer.filter((s) => touchyMoney(s) && (money.includes(s.palace) || desk.includes(s.palace))).map((s) => s.palace)
  const quiet = outer.filter((s) => (s.mountain === 5 || s.facing === 5) && !touchy.includes(s.palace)).map((s) => s.palace)
  const busy = money.filter((p) => !touchy.includes(p))
  out.push({
    id: `${id}-layout`,
    title: w.layout.title(h.name),
    native: '佈局',
    paragraphs: [
      w.layout.money(running, money),
      w.layout.people(running, people, advice.sleep),
      ...(touchy.length ? [w.layout.touchy(touchy)] : []),
      ...(quiet.length || !touchy.length ? [w.layout.quiet(quiet)] : []),
      w.layout.overall(best.slice(0, 3).map((s) => s.palace), best.slice(-2).map((s) => s.palace)),
      w.layout.house({ sitting: c.sitting.palace, houseGroup: fit.houseGroup, houseGua: fit.houseGua, group: k.group, fits: fit.fits, back: fit.sittingMansion, front: fit.facingMansion }),
      w.layout.both({ sleep: advice.sleep, work: advice.work, sleepMine: isMine(advice.sleep), workMine: isMine(advice.work) }),
    ],
    plainTitle: w.layout.plainTitle(h.name),
    plain: w.layout.plain({ money: busy, people, advice, quiet, touchy, fits: fit.fits }),
  })

  const mo = monthOverlay(now.year, now.month)
  const ny = yearOverlay(now.year + 1)
  out.push({
    id: `${id}-year`,
    title: w.year.title(h.name, now.year),
    native: `${yearIn(now.year, lang)} 流年`,
    tone: 'mixed',
    paragraphs: [afflictionLine(yo, 'year', w), w.year.intro],
    bullets: overlayLines(c, yo, running, w, lang),
    plainTitle: w.year.plainTitle(h.name),
    plain: yearPlain(yo, running, now.year, w),
  })
  out.push({
    id: `${id}-month`,
    title: w.month.title(h.name, now.month - 1),
    native: w.month.native(mo.afflictions.branch),
    paragraphs: [afflictionLine(mo, 'month', w), w.month.intro],
    bullets: overlayLines(c, mo, running, w, lang),
    plainTitle: w.month.plainTitle(h.name),
    plain: monthPlain(mo, yo, running, now.month - 1, w),
  })
  const n = ny.afflictions
  const nextAvoid = yearNoBuilding(n).filter((p) => p !== n.two)
  out.push({
    id: `${id}-next`,
    title: w.next.title(h.name, now.year + 1),
    native: `${yearIn(now.year + 1, lang)} 流年`,
    paragraphs: [
      afflictionLine(ny, 'year', w),
      w.next.p({ five: n.five, two: n.two, m5: c.mountainStars[n.five], f5: c.facingStars[n.five], m2: c.mountainStars[n.two], f2: c.facingStars[n.two], avoid: nextAvoid }),
    ],
    plainTitle: w.next.plainTitle(h.name),
    plain: w.next.plain({ year: now.year + 1, five: n.five, two: n.two, avoid: nextAvoid }),
  })
  return out
}

export interface FlyingStarsReadingInput {
  kua: KuaProfile
  homes: Home[]
  today?: Date
}

export function flyingStarsReading({ kua, homes, today = new Date() }: FlyingStarsReadingInput, lang: Lang = 'en'): Reading {
  const w = pick(FLYINGSTARS_WORDS, lang)
  const sections: ReadingSection[] = []
  sections.push(...kuaSections(kua, lang))
  if (!homes.length) {
    sections.push({ id: 'home-none', title: w.none.title, native: '玄空飛星', paragraphs: [w.none.p], plainTitle: w.none.plainTitle, plain: [w.none.plain] })
  }
  for (const h of homes) sections.push(...homeSections(h, kua, today, lang))
  const now = solarYearMonth(today.getTime())
  const yo = yearOverlay(now.year)
  sections.push({
    id: 'notes',
    title: w.notes.title,
    native: '說明',
    paragraphs: w.notes.paragraphs(starName(yo.center)),
    plainTitle: w.notes.plainTitle,
    plain: w.plainNotes,
  })
  const head = [w.headKua({ kua: kua.kua, group: kua.group, best: kua.dirs.shengQi }), ...homes.map((h) => w.headHome({ name: h.name, c: homeChart(h) }))]
  const firstHome = homes[0]
  const bestSpot = firstHome ? readSectors(homeChart(firstHome), periodAt(today)).filter((s) => s.palace !== 'C').sort((a, b) => b.score - a.score)[0] : undefined
  const plainHeadline = w.plainHeadline({ kua: kua.kua, best: kua.dirs.shengQi, home: firstHome && bestSpot ? { name: firstHome.name, spot: bestSpot.palace } : undefined })
  return { system: 'flyingstars', headline: w.headJoin(head), plainHeadline, sections }
}

const grid = (b: Record<Palace, Star>) => ROWS.map((r) => r.map((p) => b[p]).join(' ')).join(' / ')

export function flyingStarsText({ kua, homes, today = new Date() }: FlyingStarsReadingInput, name?: string): string {
  const lines = [`Feng shui Flying Stars (玄空飛星) and Eight Mansions (八宅)${name ? ` for ${name}` : ''}`]
  lines.push(`Ming Gua 命卦: ${kua.kua} ${KUA_TEXT[kua.kua].trigram}, ${kua.group} group (solar year ${kua.solarYear}, ${kua.gender})`)
  lines.push(`Good: ${GOOD_MANSIONS.map((m) => `${MANSION_TEXT[m].zh} ${PALACE_EN[kua.dirs[m]]}`).join(', ')}`)
  lines.push(`Bad: ${BAD_MANSIONS.map((m) => `${MANSION_TEXT[m].zh} ${PALACE_EN[kua.dirs[m]]}`).join(', ')}`)
  const now = solarYearMonth(today.getTime())
  const yo = yearOverlay(now.year)
  const mo = monthOverlay(now.year, now.month)
  const running = periodAt(today)
  if (homes.length) lines.push(`Period running now: ${running}; star strength (當旺, 生氣, 退氣) is judged by it, the chart by the building's own period`)
  for (const h of homes) {
    const c = homeChart(h)
    lines.push('')
    lines.push(`Home "${h.name}": facing ${deg(c.facingDeg)}, ${chartSummary(c)}`)
    if (h.kind === 'condo') lines.push(`A condo or flat: the facing is ${frontBy(h) === 'door' ? `the home's own door, as the balcony stays shut (the balcony or largest window faces ${deg(h.facing)})` : 'the balcony or largest window'}${h.entrance === undefined ? '' : `; the building's main entrance faces ${deg(h.entrance)}, which gives ${chartSummary(natalChart(h.period, h.entrance))}`}`)
    if (h.rooms) lines.push(`Rooms: ${placedRooms(h.rooms).map((r) => `${r.kind === 'shelf' ? 'prayer shelf' : r.kind} ${PALACE_EN[r.at]}`).join(', ')}`)
    if (h.kind === 'condo' && h.door !== undefined && frontBy(h) === 'balcony') lines.push(`The home's own door faces ${deg(h.door)}, which gives ${chartSummary(natalChart(h.period, h.door))}`)
    if (h.rent || h.studio) lines.push([h.rent ? 'Rented: suggest nothing that needs drilling, painting, or moving a door or stove' : '', h.studio ? 'One room for everything (a studio)' : ''].filter(Boolean).join('. '))
    for (const [p, b] of Object.entries(h.beds ?? {})) if (h.rooms?.[p as Palace]?.includes('bedroom')) lines.push(`Bed in the ${PALACE_EN[p as Palace]} shared with ${b.name}, Ming Gua ${b.kua}`)
    if (h.outside) lines.push(`Outside: ${Object.entries(h.outside).map(([p, k]) => `${PALACE_EN[p as Palace]} ${k === 'high' ? 'tall building or hill' : k === 'water' ? 'water or wide road' : 'open'}`).join(', ')}`)
    for (const r of restingLuck(c, running, now.year)) lines.push(`${r.kind === 'money' ? 'Facing' : 'Mountain'} star ${running} sits in the centre (入囚) until ${r.until}`)
    if (c.voidLine) lines.push(`On a void line (${c.voidLine === 'major' ? '大空亡' : '小空亡'})`)
    lines.push(`Formations: ${c.formations.map((f) => `${FORMATION_TEXT[f].zh} ${FORMATION_TEXT[f].en}${isPastFormation(f, c.period, running) ? ` (of Period ${c.period}, over)` : ''}`).join(', ') || 'none'}`)
    lines.push('Grid rows (south at top: SE S SW / E C W / NE N NW):')
    lines.push(`  Base 運星: ${grid(c.base)}`)
    lines.push(`  Mountain 山星: ${grid(c.mountainStars)}`)
    lines.push(`  Facing 向星: ${grid(c.facingStars)}`)
    lines.push(`  Year ${now.year} 年星: ${grid(yo.board)}`)
    lines.push(`  Month ${mo.afflictions.branch} 月星: ${grid(mo.board)}`)
  }
  lines.push('')
  lines.push(`Year from 4 Feb ${now.year}: 太歲 ${yo.afflictions.taiSui.zh}, 歲破 ${yo.afflictions.breaker.zh}, 三煞 ${PALACE_EN[yo.afflictions.sanSha.palace]}, 五黃 ${PALACE_EN[yo.afflictions.five]}, 二黑 ${PALACE_EN[yo.afflictions.two]}`)
  lines.push(`Month ${mo.afflictions.branch}: centre ${starName(mo.center)}, 五黃 ${PALACE_EN[mo.afflictions.five]}, 二黑 ${PALACE_EN[mo.afflictions.two]}, 月破 ${mo.afflictions.breaker.zh}, 三煞 ${PALACE_EN[mo.afflictions.sanSha.palace]}`)
  return lines.join('\n')
}

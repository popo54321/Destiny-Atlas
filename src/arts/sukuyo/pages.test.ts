// What Sukuyō says on the pages: Compatibility, Good days, the reading and Export (ROADMAP J92).
import { describe, expect, it } from 'vitest'
import '../everyArt.ts'
import { ARTS, FIRST_NINE } from '../registry.ts'
import { ART_ANSWERS } from '../answers.ts'
import { computeChart } from '../../chart/engine/chart.ts'
import { purposeById } from '../../calendar/purposes.ts'
import { gdPerson } from '../../calendar/gooddays/person.ts'
import { findDays } from '../../calendar/gooddays/finder.ts'
import { dayAgree, run, scoreOf } from '../../calendar/gooddays/agree.ts'
import { textOf, termOf } from '../../calendar/gooddays/term.ts'
import type { ArtDay, DayCtx } from '../../calendar/gooddays/types.ts'
import { BANGKOK, isoOf } from '../../core/time/index.ts'
import { fromDayNumber } from '../../core/lunisolar/index.ts'
import { compare, matchText } from '../../match/match.ts'
import type { Purpose } from '../../match/kinds.ts'
import { NAK } from '../vedic/goodDaysWords.th.ts'
import { NAKSHATRAS } from '../vedic/vedic.ts'
import { sukuyoReading, sukuyoText } from './reading.ts'
import { DAY_LINES, STATIONS, birthStation, placeOf, stationOf, stationOn, type Place } from './sukuyo.ts'
import { stationUses } from './goodDays.ts'
import { SUKUYO_WORDS } from './words.ts'

const LANGS = ['en', 'th'] as const
const person = (year: number, month: number, day: number, name = 'Ann', timeZone = 'Asia/Bangkok') =>
  gdPerson(computeChart({ date: { year, month, day }, time: null, timeZone, gender: 'female', useTrueSolarTime: false, ziHourRule: 'next-day' }), name)
const ANN = person(1994, 4, 15) // 参
const BOB = person(1988, 8, 20, 'Bob', 'Asia/Tokyo') // 尾
/** A birth date whose station is the one asked for. */
const born = (kanji: string, name: string) => {
  for (let n = 8000; ; n++) {
    const d = fromDayNumber(n)
    if (STATIONS[birthStation(d).i] === kanji) return person(d.year, d.month, d.day, name)
  }
}
const day = (iso: string, id: string, more: Partial<DayCtx> = {}): DayCtx => {
  const [year, month, d] = iso.split('-').map(Number)
  return { date: { year, month, day: d }, iso, weekday: 0, purpose: purposeById(id)!, person: ANN, place: BANGKOK, daytimeOnly: true, lang: 'en', plain: true, ...more }
}
const read = (iso: string, id: string, more?: Partial<DayCtx>) => ARTS.sukuyo.goodDays!(day(iso, id, more))!
/** The first day from 1 January 2027 that is this place for Ann. */
const dayOf = (p: Place, ok: (iso: string) => boolean = () => true) => {
  const me = stationOf(ANN.chart).i
  for (let n = 20_819; ; n++) {
    const d = fromDayNumber(n)
    if (placeOf(me, stationOn(d).i) === p && ok(isoOf(d))) return isoOf(d)
  }
}
/** Never on any page (docs/world-2026: no judging, no illness or death readings, the kinds' Chinese names untranslated). */
const NEVER = /\b(ill|illness|sick|die|death|dead|cruel|thie(f|ves|ving)|poison|evil|curse|servants?|worst|doom|divorce|break up|separat)\w*/i
const NEVER_TH = /ป่วย|ตาย|โหดร้าย|ขโมย|พิษ|ชั่ว(?!โมง)|สาป|หย่า|เลิกรา|แย่ที่สุด/

const allWords = (x: unknown): string[] =>
  typeof x === 'string' ? [x] : typeof x === 'function' ? allWords((x as (...a: unknown[]) => unknown)('A', 'B', 'C', 'D')) : x && typeof x === 'object' ? Object.values(x).flatMap(allWords) : []

describe('the words', () => {
  it('say nothing harsh, in either language', () => {
    for (const s of allWords({ ...SUKUYO_WORDS.en, list: '' })) expect(s).not.toMatch(NEVER)
    for (const s of allWords({ ...SUKUYO_WORDS.th, list: '' })) expect(s).not.toMatch(NEVER_TH)
  })
  it('match each station with the Indian star it is, as the Indian pages name it', () => {
    for (let i = 0; i < 27; i++) {
      expect(SUKUYO_WORDS.en.stations[i].indian).toBe(NAKSHATRAS[(i + 13) % 27])
      expect(SUKUYO_WORDS.th.stations[i].indian).toBe(NAK[(i + 13) % 27])
      for (const l of LANGS) expect(!!SUKUYO_WORDS[l].stations[i].watch).toBe(!!SUKUYO_WORDS.en.stations[i].watch)
    }
  })
  it('name every matter the sutra’s lists speak of', () => {
    for (const k of Object.keys(DAY_LINES)) for (const l of LANGS) expect(SUKUYO_WORDS[l].purpose[k], k).toBeTruthy()
  })
})

describe('the reading', () => {
  it.each(LANGS)('says first that it counts differently from the Indian stars, and is plain everywhere (%s)', (lang) => {
    for (let i = 0; i < 27; i++) {
      const r = sukuyoReading({ i, lunar: stationOn({ year: 1994, month: 4, day: 15 }).lunar, other: i === 3 ? 4 : null }, new Date('2026-12-22T03:00:00Z'), lang)
      expect(r.sections[0].id).toBe('count')
      expect(r.sections[0].plain!.join(' ')).toMatch(lang === 'en' ? /India looks at the sky.*Japan looks at the old calendar/ : /อินเดีย.*ญี่ปุ่น/)
      for (const s of r.sections) expect(s.plain!.join(' ')).not.toMatch(/[\u3400-\u9fff\u3040-\u30ff]/)
      expect(r.plainHeadline).not.toMatch(/[\u3400-\u9fff]/)
      expect(r.sections.some((s) => s.id === 'other')).toBe(i === 3)
    }
  })
  it('gives the card its facts, and the copied text its station', () => {
    expect(sukuyoText(stationOf(ANN.chart), 'Ann')).toContain('San 参宿, matching Ardra')
    expect(Object.keys(ART_ANSWERS.sukuyo!)).toEqual(['together', 'flags'])
  })
})

describe('two people', () => {
  const pair = (a: typeof ANN, b: typeof ANN, purpose: Purpose = 'love', lang: 'en' | 'th' = 'en') => ARTS.sukuyo.match!.read(a, b, purpose, { today: new Date(), lang })!
  it('names a kind of tie, with both directions and one thing to do', () => {
    const m = pair(ANN, BOB)
    expect(m.tie).toBe('Good team')
    expect(m.points[0].term).toBe('危成 · 参 → 尾 危, 尾 → 参 成')
    const said = m.points.map((p) => p.plain).join(' ')
    expect(said).toContain('One thing to do: Split the jobs by who is good at what.')
    expect(said).toContain('Seen from Bob, the old text calls this good company.')
    expect(said).toContain('far apart')
    expect(said).toContain('no reason to call off a wedding')
  })
  it('ranks the ties as the research does, and the lowest is still no worse than mixed', () => {
    const with参 = (k: string) => pair(born('参', 'A'), born(k, 'B'))
    const score = Object.fromEntries((['井', '参', '亢', '柳', '星', '觜'] as const).map((k) => [with参(k).points[0].term!.split(' ')[0], with参(k)]))
    expect(score['栄親'].score).toBeGreaterThan(score['命'].score)
    expect(score['安壊'].tone).toBe('mixed')
    for (const m of Object.values(score)) expect(m.score).toBeGreaterThanOrEqual(45)
  })
  it.each(LANGS)('keeps the harsh characters in the small terms, for every pair and bond (%s)', (lang) => {
    const a = born('角', 'A')
    for (const k of STATIONS)
      for (const p of ['love', 'business', 'parent'] as const) {
        const m = pair(a, born(k, 'B'), p, lang)
        for (const x of m.points) {
          expect(x.plain).not.toMatch(/[壊危衰]/)
          expect(x.plain).not.toMatch(lang === 'en' ? NEVER : NEVER_TH)
        }
      }
  })
  it('gives no score in the text for an AI chat, and stays out of the average', () => {
    const m = compare(ANN, BOB, 'love', new Date('2026-12-22T03:00:00Z'), 'en', null, ['ninestar', 'sukuyo'])
    expect(m.score).toBe(m.arts.find((x) => x.art === 'ninestar')!.score)
    expect(matchText(m, ANN, BOB)).toContain('Different people, good team (mixed, a kind of tie, no score)')
    // Japan has one voice, whichever of its arts are chosen.
    expect(m.together.overall.total).toBeLessThanOrEqual(1)
  })
})

describe('days', () => {
  it('goes by the person’s own nine places', () => {
    expect(read('2026-12-22', 'any').grade).toBe('Excellent')
    expect(read(dayOf('命'), 'travel').grade).toBe('Avoid')
    expect(read(dayOf('安'), 'travel').reasons.join()).toContain('good for travel')
    expect(read(dayOf('壊'), 'move').grade).toBe('Avoid')
    expect(read(dayOf('危'), 'wedding').reasons.join()).toContain('wedding plans')
    expect(read(dayOf('危'), 'travel').warnings.join()).toContain('Leave trips')
    expect(read(dayOf('成'), 'study').grade).not.toBe('Fair')
    expect(read(dayOf('業'), 'any').score).toBeGreaterThanOrEqual(0)
  })
  it('without a birth date, goes by the day’s station alone', () => {
    let n = 20_819
    while (STATIONS[stationOn(fromDayNumber(n)).i] !== '房') n++
    const iso = isoOf(fromDayNumber(n))
    const d = read(iso, 'wedding', { person: null })
    expect(d.grade).toBe('Good')
    expect(d.reasons.map(textOf)).toEqual(['The old text calls today’s station good for weddings.'])
    expect(d.reasons.map(termOf)).toEqual(['Bō 房宿'])
    expect(stationUses(stationOn(fromDayNumber(n)).i).good).toContain('wedding')
  })
  it('has no view where the text has no rule, and then counts for nothing beside other arts', () => {
    const d = read('2026-12-22', 'surgery')
    expect(d.noView).toBe(true)
    expect(d.slotsNote).toContain('gives no rule')
    expect(d.reasons).toEqual([])
    expect(scoreOf(d, ANN).score).toBeNull()
    const ctx = day('2026-12-22', 'surgery')
    const both = dayAgree(ctx, [run('ninestar', ctx, ctx.purpose)!, d])
    expect(both.head.score).toBe(dayAgree(ctx, [run('ninestar', ctx, ctx.purpose)!, run('thai', ctx, ctx.purpose)!].slice(0, 1).concat([{ ...d }])).head.score)
  })
  it('stands with Nine Star Ki as one tradition', () => {
    const ctx = day('2026-12-24', 'any')
    const arts = (['thai', 'ninestar', 'sukuyo'] as const).map((a) => run(a, ctx, ctx.purpose)).filter((x): x is ArtDay => !!x)
    expect(dayAgree(ctx, arts).head.traditions.map((t) => t.tradition).filter((t) => t === 'japanese').length).toBeLessThanOrEqual(1)
    expect(ARTS.sukuyo.tradition).toBe(ARTS.ninestar.tradition)
  })
  it('notes the spells and never counts them', () => {
    const inside = read('2026-12-30', 'any')
    expect(inside.notes![0].kind).toBe('ryohan')
    expect(inside.notes![0].more).toContain('29 Dec 2026 to 7 Jan 2027')
    expect(read('2026-12-22', 'any').notes).toBeUndefined()
  })
  it('gives a fair spread over a year for each matter', () => {
    for (const id of ['any', 'wedding', 'move', 'travel', 'job', 'study', 'money']) {
      const days = findDays(['sukuyo'], { purpose: purposeById(id)!, from: { year: 2027, month: 1, day: 1 }, days: 365, person: ANN, place: BANGKOK })
      const good = days.filter((d) => d.grade === 'Good' || d.grade === 'Excellent').length
      expect(good, id).toBeGreaterThan(30)
      expect(good, id).toBeLessThan(260)
      expect(days.filter((d) => d.grade === 'Avoid').length, id).toBeGreaterThan(20)
    }
  })
})

it('is not one of the first nine, so nobody has it until they add it', () => {
  expect((FIRST_NINE as readonly string[]).includes('sukuyo')).toBe(false)
})

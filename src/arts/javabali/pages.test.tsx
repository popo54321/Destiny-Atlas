// What Java and Bali say on the pages: the reading, opening days, the person's own count, couples and Export (ROADMAP J61).
import { ART_ARTICLES } from '../articles.ts'
import { describe, expect, it } from 'vitest'
import '../everyArt.ts'
import { ARTS, FIRST_NINE } from '../registry.ts'
import { ART_ANSWERS } from '../answers.ts'
import { computeChart } from '../../chart/engine/chart.ts'
import { PURPOSES, purposeById } from '../../calendar/purposes.ts'
import { gdPerson } from '../../calendar/gooddays/person.ts'
import { dayAgree, run } from '../../calendar/gooddays/agree.ts'
import { dayWord, type ArtDay, type DayCtx } from '../../calendar/gooddays/types.ts'
import { tradMonth } from '../../calendar/month/dates.ts'
import { cycleDay, pairOf } from '../../core/javabali/cycle.ts'
import { BANGKOK, addDays, isoOf, type YMD } from '../../core/time/index.ts'
import { mapText } from '../../i18n/thatDay.ts'
import { compare, matchText } from '../../match/match.ts'
import { matchCard } from '../../pages/match/shareCard.ts'
import type { Purpose } from '../../match/kinds.ts'
import { Context } from '../../systems/context.ts'
import { systemText } from '../../systems/systems.ts'
import { daysOf } from './birth.ts'
import { coupleResult, isSlow, keyOf, nextToAct, openingOn, stepOn } from './javabali.ts'
import { islandReading, rowsOf } from './reading.ts'
import { JAVABALI_WORDS } from './words.ts'

const LANGS = ['en', 'th'] as const
const NOW = new Date('2026-12-22T03:00:00Z')
const d = (iso: string): YMD => {
  const [year, month, day] = iso.split('-').map(Number)
  return { year, month, day }
}
const person = (iso: string, hour: number | null = 12, name = 'Ann') =>
  gdPerson(computeChart({ date: d(iso), time: hour === null ? null : { hour, minute: 0 }, timeZone: 'Asia/Bangkok', latitude: 13.75, longitude: 100.5, gender: 'female', useTrueSolarTime: false, ziHourRule: 'next-day' }), name)
/** Thursday Pon in Bali, already Friday Wage in Java. */
const EVE = person('1990-05-10', 19)
/** 35 people, one for each pair, born at midday, so the same day on both islands. */
const PAIRS = Array.from({ length: 35 }, (_, k) => person(isoOf(addDays(d('2022-10-23'), k))))
const ctxOf = (iso: string, purpose = 'any', over: Partial<DayCtx> = {}): DayCtx => ({ date: d(iso), iso, weekday: new Date(`${iso}T00:00:00Z`).getUTCDay(), purpose: purposeById(purpose)!, person: EVE, place: BANGKOK, daytimeOnly: true, ...over })
const read = (iso: string, purpose?: string, over?: Partial<DayCtx>): ArtDay => ARTS.javabali.goodDays!(ctxOf(iso, purpose, over))!
const ROUND = Array.from({ length: 210 }, (_, k) => addDays(d('2026-12-22'), k))
const strings = (x: unknown): string[] => {
  const out: string[] = []
  mapText(x, (s) => (out.push(s), s))
  return out
}

// Never on a page: the sign names, the names of the Balinese days, and words the culture reader took out.
const SIGNS = /\b(Sungsang Kala|Kala |Gajah|Patrem|Uluku|Lawean|Kelapa|Kukus|Kiriman|Lembu|Pedati|Yuyu|Asu\b|Jong Sarat|Dpat|Tangis|Lumbung|Kartika|Tiwa|Sangka|Salah Ukur|Bade\b|Kumba|Naga\b|Banyak Angrem|Bubu|Prahu|Maglut|Udang|Bgoong|Sungenge|Puwuh|Peglangan|Titi Buwuk|Uncal)/
const NEVER = /\b(star sign|zodiac|lucky colour of|mystic|horoscope|Muslims?|Islam\w*|prophet|Allah|stubborn|stingy|lazy|jealous wife)\b/i
const NEVER_TH = /หัวแข็ง|ขี้อวด|ขี้เหนียว|ขี้เกียจ|ขี้อิจฉา|มุสลิม|อิสลาม|โปน(?!า)|เลกี|เวตอน/

describe('the reading', () => {
  it('gives an evening birth both days, and each island its own list', () => {
    const days = daysOf(EVE.chart)!
    const [java, bali] = [islandReading(days, 'java', NOW), islandReading(days, 'bali', NOW)]
    expect([java.headline, bali.headline]).toEqual(['Friday Wage', 'Thursday Pon'])
    expect(java.sections[0].rows![0].text).toBe('First to help, kind-hearted and modest.')
    expect(bali.sections[0].rows![0].text).toBe('Always wants to try new things and make progress.')
    // The next Friday Wage from 22 December 2026, and the next Thursday Pon of the same week of the 210.
    expect(java.sections.find((s) => s.id === 'again')!.plain![0]).toContain('every 35 days')
    expect(bali.sections.find((s) => s.id === 'again')!.plain![0]).toContain('otonan')
  })
  it.each(LANGS)('has two full lists of 35 days, and says so where a list names no weak side (%s)', (lang) => {
    const w = JAVABALI_WORDS[lang]
    for (const p of PAIRS) {
      const { day } = daysOf(p.chart)!.java
      for (const island of ['java', 'bali'] as const) {
        const rows = rowsOf(w, island, day)
        expect(rows.length).toBeGreaterThanOrEqual(2)
        expect(rows.every((r) => r.text.length > 3)).toBe(true)
      }
    }
    expect(new Set(PAIRS.map((p) => keyOf(pairOf(daysOf(p.chart)!.java.day))))).toEqual(new Set(Object.keys(w.lists.java)))
    expect(Object.keys(w.lists.bali).sort()).toEqual(Object.keys(w.lists.java).sort())
    expect(rowsOf(w, 'java', d('2026-01-07'))[1].text).toBeTruthy()
  })
  it('has the same days with a line in both languages: 21 for work, 16 for money, 7 for family', () => {
    const { en, th } = JAVABALI_WORDS
    for (const [s, n] of [['work', 21], ['money', 16], ['family', 7]] as const) {
      expect(Object.keys(en.lines[s])).toHaveLength(n)
      for (const [k, v] of Object.entries(en.lines[s])) expect(Object.keys(th.lines[s][k as '0L']!), `${s} ${k}`).toEqual(Object.keys(v!))
    }
  })
  it.each(LANGS)('says nothing that was left out, and puts the harsh old names only where all of them stand together (%s)', (lang) => {
    const all = [...strings(JAVABALI_WORDS[lang]), ...strings(ART_ARTICLES.javabali[lang]), ...strings(systemText('javabali', lang))]
    for (const s of all) {
      expect(s).not.toMatch(SIGNS)
      expect(s).not.toMatch(lang === 'en' ? NEVER : NEVER_TH)
    }
    const w = JAVABALI_WORDS[lang]
    const harsh = lang === 'en' ? /\bLara\b|\bPati\b/ : /ลารา|ปาตี(?!น)/
    expect(all.filter((s) => harsh.test(s))).toEqual([w.reading.count.names])
    const couple = lang === 'en' ? /Pegat|Sujanan|Padu\b/ : /เปอกัต|ซูจานัน|ปาดู/
    expect(strings(w).filter((s) => couple.test(s))).toEqual([w.reading.how.couples])
  })
  it('answers work, money and family where a day has a line, each from its own island, and gives every other day one neutral line', () => {
    const x = new Context(EVE.chart, NOW, {}, 'en')
    const { read: subject, also } = ART_ANSWERS.javabali!.subjects!
    expect(subject(x, 'work', {} as never)!.say).toEqual(['Bali, Thursday Pon: Keeps learning.'])
    expect(subject(x, 'money', {} as never)).toBeNull()
    for (const s of ['money', 'love', 'health', 'family'] as const) expect(also!(x, s)).toEqual([JAVABALI_WORDS.en.whole])
    expect(also!(x, 'work')).toEqual([])
    expect(ART_ANSWERS.javabali!.together!(x).headline).toBe('Java: Friday Wage · Bali: Thursday Pon')
  })
})

describe('days', () => {
  it('chooses days for opening a business as the village does, less the six days it leaves out', () => {
    // The expert's own example: a Monday Wage, 8, leaves 3.
    expect(openingOn(d('1991-05-06'))).toBe('luck')
    const by = (o: string) => ROUND.filter((x) => openingOn(x) === o)
    expect(by('another').length / 210).toBeCloseTo(0.36, 1)
    for (const x of ROUND.filter((k) => [11, 47, 83, 119, 149, 185].includes(cycleDay(k)))) expect(openingOn(x)).toBe('another')
    const good = isoOf(by('luck')[0])
    const bad = isoOf(by('another')[0])
    expect(read(good, 'business').grade).toBe('Good')
    expect(read(good, 'sidehustle').grade).toBe('Good')
    expect(read(bad, 'business')).toMatchObject({ grade: 'Avoid' })
    expect(dayWord(read(bad, 'business'), 'en')).toBe('Better another day')
  })
  it('has no view on any other matter, names the day all the same, and never bans', () => {
    for (const p of PURPOSES)
      for (const x of ROUND.slice(0, 35)) {
        const r = read(isoOf(x), p.id)
        expect(!!r.noView, p.id).toBe(!['business', 'sidehustle'].includes(p.id))
        expect(r.bans, p.id).toBeUndefined()
        expect(r.grade).not.toBe('Excellent')
        expect(r.notes![0].text).toMatch(/^Today is .+ in Java and (.+ in )?Bali\.$/)
      }
    expect(read('2026-12-22').notes![0].text).toBe('Today is Tuesday Pon in Java and Bali.')
  })
  it('leaves everyone’s combined answers alone but for opening a business, where it has half a voice', () => {
    for (const purpose of ['any', 'wedding', 'move', 'travel', 'study'])
      for (const x of ROUND.slice(0, 40)) {
        const ctx = ctxOf(isoOf(x), purpose)
        // Beside one art too: that art's own answer stands, as it did alone.
        for (const arts of [FIRST_NINE, ['thai'], ['western', 'numerology']] as const) {
          const mine = arts.map((a) => run(a, ctx, ctx.purpose)!).filter(Boolean)
          const a = dayAgree(ctx, mine)
          const b = dayAgree(ctx, [...mine, run('javabali', ctx, ctx.purpose)!])
          expect([b.head, b.topics]).toEqual([a.head, a.topics])
        }
      }
    const ctx = ctxOf('2026-12-22', 'business')
    const row = dayAgree(ctx, [run('western', ctx, ctx.purpose)!, run('javabali', ctx, ctx.purpose)!]).purposeRow!
    expect(row.traditions.find((t) => t.tradition === 'javabali')!.weight).toBe(0.5)
  })
  it('counts the person’s own day as the paper does, and always has a day to act within eight', () => {
    // Born Thursday Umanis, 13: 22 to 25 December 2026 leave 3, 0, 1, 0.
    const born = d('2026-01-29')
    expect(keyOf(pairOf(born))).toBe('4L')
    expect(['2026-12-22', '2026-12-23', '2026-12-24', '2026-12-25'].map((x) => stepOn(born, d(x)))).toEqual(['slow', 'quiet', 'act', 'quiet'])
    expect(isoOf(nextToAct(born, d('2026-12-22')))).toBe('2026-12-24')
    for (const p of PAIRS) {
      const b = daysOf(p.chart)!.bali.day
      const act = ROUND.slice(0, 35).filter((x) => !isSlow(stepOn(b, x))).length
      expect(act).toBeGreaterThanOrEqual(16)
      expect(act).toBeLessThanOrEqual(19)
    }
  })
  it('says the person’s own day from the Balinese birth day, and never names the step', () => {
    for (const x of ROUND.slice(0, 35)) {
      const own = ARTS.javabali.daily!(ctxOf(isoOf(x)))!
      const text = strings(own).join(' ')
      expect(text).not.toMatch(/Lara|Pati|Guru|Ratu/)
      if (isSlow(stepOn(d('1990-05-10'), x))) expect(own.lead!.why.en).toContain('Your next day to act is')
    }
    expect(ARTS.javabali.daily!(ctxOf('2026-12-22', 'any', { person: null }))).toBeNull()
  })
  it('puts the market day on the month grid, with the festivals’ own days under it', () => {
    const june = tradMonth('javabali', 2026, 6, 'en')
    // Galungan, 17 June 2026: Wednesday Kliwon of the eleventh week.
    expect(june[16]).toMatchObject({ short: 'Kliwon', full: { text: 'Java: Wednesday Kliwon. Bali: Wednesday Kliwon, week 11 of 30 (Dungulan)' } })
    expect(june[28].label).toBe('Full moon')
    expect(tradMonth('javabali', 2035, 6, 'th')[0].label).toBeUndefined()
  })
})

describe('two people', () => {
  const match = (a: typeof EVE, b: typeof EVE, purpose: Purpose = 'love', lang: 'en' | 'th' = 'en') => compare({ ...a, name: 'Ann' }, { ...b, name: 'Bob' }, purpose, NOW, lang, null, ['javabali'])
  it('gives the study’s own couple its result: Sunday Legi and Monday Pon, 21', () => {
    const legi = PAIRS.find((p) => keyOf(pairOf(daysOf(p.chart)!.java.day)) === '0L')!
    const pon = PAIRS.find((p) => keyOf(pairOf(daysOf(p.chart)!.java.day)) === '1N')!
    expect(match(legi, pon).arts[0]).toMatchObject({ tie: 'Well matched', noMark: true, uncounted: true })
  })
  it.each(LANGS)('gives all 630 pairs of days one of eight results, the same either way, never a mark, with both fixed lines (%s)', (lang) => {
    const seen = new Set<number>()
    const w = JAVABALI_WORDS[lang].match
    PAIRS.forEach((a, i) => PAIRS.slice(i).forEach((b) => {
      const [x, y] = [a, b].map((p) => daysOf(p.chart)!.java.day)
      const r = coupleResult(x, y)
      expect(coupleResult(y, x)).toBe(r)
      if (seen.has(r)) return
      seen.add(r)
      const m = match(a, b, 'love', lang)
      const [art] = m.arts
      expect(art).toMatchObject({ tie: w.result[r].head, noMark: true, uncounted: true, tone: 'mixed' })
      const lines = art.points.map((p) => p.plain)
      for (const line of w.fixed) {
        expect(lines).toContain(line)
        expect(matchCard(m, { en: 'Love' }, 'x', lang).lines).toContain(line)
      }
      if (lang === 'en') for (const line of w.fixed) expect(matchText(m, a, b)).toContain(line)
    }))
    expect([...seen].sort()).toEqual([0, 2, 3, 4, 5, 6, 7, 8])
  })
  it('says the answer depends on the hour where a birth time is missing, and only when the results differ', () => {
    const m = match(person('1990-05-10', null), PAIRS[0]).arts[0]
    expect(m.tie).toBe('Depends on the hour')
    expect(m.headline).toContain('sunset')
  })
  it('is for couples, and never counts beside other arts', () => {
    expect(match(EVE, PAIRS[3], 'friend').arts[0]).toMatchObject({ tie: 'Couples only', points: [] })
    const with_ = (arts: Parameters<typeof compare>[6]) => compare(EVE, PAIRS[3], 'love', NOW, 'en', null, arts)
    const [a, b] = [with_(['thai', 'bazi']), with_(['thai', 'bazi', 'javabali'])]
    expect([b.score, b.tone, b.good, b.together]).toEqual([a.score, a.tone, a.good, a.together])
  })
})

describe('Export', () => {
  it('has a line for each day, both islands apart, and no step by name', () => {
    const x = ARTS.javabali.export!
    const p = { id: 'a', name: 'Ann', chart: EVE.chart }
    expect(x.profile(p, NOW)).toContain('In Java: Friday Wage, number 10')
    const ctx = { person: p, days: [{ year: 2026, month: 12, day: 22, iso: '2026-12-22', weekday: 2 }] } as never
    const [line] = x.days(ctx, {})
    expect(line).toMatch(/^2026-12-22 \S+ \| Tuesday Pon 10 \| Tuesday Pon, week 8 of 30 \(Warigadean\), day \d+ of the growing moon \| another day \| step \d$/)
  })
})

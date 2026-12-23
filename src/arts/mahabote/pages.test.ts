// What Mahabote says on the pages: the reading, Good days, Year ahead, Compatibility and Export (ROADMAP J59).
import { ART_ARTICLES } from '../articles.ts'
import { afterEach, describe, expect, it } from 'vitest'
import '../everyArt.ts'
import { ARTS, FIRST_NINE } from '../registry.ts'
import { ART_ANSWERS } from '../answers.ts'
import { computeChart } from '../../chart/engine/chart.ts'
import { PURPOSES, purposeById } from '../../calendar/purposes.ts'
import { gdPerson } from '../../calendar/gooddays/person.ts'
import { dayAgree, run } from '../../calendar/gooddays/agree.ts'
import { dayWord, type ArtDay, type DayCtx } from '../../calendar/gooddays/types.ts'
import { BANGKOK, addDays, isoOf } from '../../core/time/index.ts'
import { mapText } from '../../i18n/thatDay.ts'
import { compare, matchText } from '../../match/match.ts'
import type { Purpose } from '../../match/kinds.ts'
import { NORTH_COUNTS } from '../thai/northernDays.ts'
import BIRTH_WORLD from '../../sections/birth/world.ts'
import { Context } from '../../systems/context.ts'
import { systemText } from '../../systems/systems.ts'
import { setThaiRegion } from '../../shared/thaiRegion/thaiRegion.ts'
import { yearAhead } from '../../yearahead/yearAhead.ts'
import { STARTS } from './goodDays.ts'
import { HOUSES, dayMark, houseOf, mahaboteOf } from './mahabote.ts'
import { mahaboteReading } from './reading.ts'
import { MAHABOTE_WORDS } from './words.ts'

const LANGS = ['en', 'th'] as const
const NOW = new Date('2026-12-22T03:00:00Z')
const person = (year: number, month: number, day: number, hour: number | null = 9, name = 'Ann') =>
  gdPerson(computeChart({ date: { year, month, day }, time: hour === null ? null : { hour, minute: 0 }, timeZone: 'Asia/Bangkok', latitude: 13.75, longitude: 100.5, gender: 'female', useTrueSolarTime: false, ziHourRule: 'next-day' }), name)
/** One person for each Burmese birth day: Sunday 5 to Saturday 11 August 1990, with Wednesday twice. */
const EIGHT = [person(1990, 8, 5), person(1990, 8, 6), person(1990, 8, 7), person(1990, 8, 8), person(1990, 8, 8, 14), person(1990, 8, 9), person(1990, 8, 10), person(1990, 8, 11)]
const FRI = EIGHT[6]
const ctxOf = (iso: string, purpose = 'any', over: Partial<DayCtx> = {}): DayCtx => {
  const [year, month, day] = iso.split('-').map(Number)
  return { date: { year, month, day }, iso, weekday: new Date(`${iso}T00:00:00Z`).getUTCDay(), purpose: purposeById(purpose)!, person: FRI, place: BANGKOK, daytimeOnly: true, ...over }
}
const read = (iso: string, purpose?: string, over?: Partial<DayCtx>): ArtDay => ARTS.mahabote.goodDays!(ctxOf(iso, purpose, over))!
/** The days of 2027 with a mark. */
const daysOf2027 = Array.from({ length: 365 }, (_, k) => addDays({ year: 2027, month: 1, day: 1 }, k))
const first = (mark: string | null, ok: (iso: string) => boolean = () => true) => daysOf2027.map((d) => ({ iso: isoOf(d), m: dayMark(d) })).find((d) => d.m === mark && ok(d.iso))!.iso
const strings = (x: unknown): string[] => {
  const out: string[] = []
  mapText(x, (s) => (out.push(s), s))
  return out
}
afterEach(() => setThaiRegion(null))

// Never on a page: death, illness, children, poverty; the names of the harder lists; and the Burmese memory words for the pairs.
const NEVER = /\b(die|dies|dying|sick|illness|disease|divorce|widow|enem(y|ies)|opposed|unlucky|poor|poverty|cursed|bad year|avoid)\b/i
const NEVER_TH = /เจ็บป่วย|โรค|หย่า|หม้าย|คู่ศัตรู|โชคร้าย|ยากจน|ปีมรณะ|ปีปูติ|ห้าม|บ้านที่/
const MEMORY = /ကုလား|ဦးသာ|စိန်ပန်း|ဓမ္မာ|သောက|ဦးညို|ဝေရီ/

describe('the reading', () => {
  it.each(LANGS)('reads all seven houses in plain words, with the old name only in the detail beside its note (%s)', (lang) => {
    const w = MAHABOTE_WORDS[lang]
    for (const house of HOUSES) {
      const r = mahaboteReading({ ...mahaboteOf(FRI.chart)!, house, others: [{ why: 'festival', house }, { why: 'sunrise', house }] }, NOW, lang)
      expect(r.plainHeadline).toBe(w.house[house].title)
      expect(r.headline).toBe(r.plainHeadline)
      const plain = r.sections.flatMap((s) => [s.title, ...(s.plain ?? [])]).join(' ')
      expect(plain).not.toMatch(/Binga|Marana|Ahtun|Thike|Yaza|Puti|Adipati|ภังคะ|มรณะ|ปูติ|[\u1000-\u109f]/)
      expect(plain).not.toMatch(lang === 'en' ? NEVER : NEVER_TH)
      const detail = r.sections[0].paragraphs
      expect(detail.at(-1)).toBe(`${w.house[house].name} ${w.nameNote}`)
      expect(detail.indexOf(w.house[house].adds[0])).toBe(detail.indexOf(w.reading.adds) + 1)
      expect(r.sections.map((s) => s.id)).toEqual(['house', 'year', 'corner', 'other', 'how'])
    }
  })
  it.each(LANGS)('says nothing the culture reader took out, anywhere (%s)', (lang) => {
    const all = [...strings(MAHABOTE_WORDS[lang]), ...strings(ART_ARTICLES.mahabote[lang]), ...strings(systemText('mahabote', lang))]
    for (const s of all) expect(s).not.toMatch(MEMORY)
    const { name: _n, ...rest } = MAHABOTE_WORDS[lang].house.marana
    expect(strings(rest).join(' ')).not.toMatch(lang === 'en' ? /death|die/i : /ตาย/)
    for (const h of HOUSES) expect(strings({ ...MAHABOTE_WORDS[lang].house[h], name: '' }).join(' ')).not.toMatch(lang === 'en' ? NEVER : NEVER_TH)
  })
  it('gives this year’s house, when it ends and the next', () => {
    const r = mahaboteReading(mahaboteOf(FRI.chart)!, NOW)
    // Burmese year 1388: Friday in Adipati; 1389: in Marana.
    expect(r.sections[1].plain).toEqual(['Until 16 Apr 2027: a year of more duties, when effort pays.', 'Leave time to rest.', 'After that: a year to take things one at a time.'])
  })
  it('gives both corners to a Wednesday with no birth time, and the birthday page agrees on every day', () => {
    const wed = mahaboteReading(mahaboteOf(person(1990, 8, 8, null).chart)!, NOW).sections.find((s) => s.id === 'corner')!
    expect(wed.plain![1]).toContain('before noon, it is the south corner; from noon on, the north-west corner')
    const custom = BIRTH_WORLD.birthday.find((c) => c.id === 'burmese-weekday-corner')!
    EIGHT.forEach((p, i) => {
      const me = mahaboteOf(p.chart)!
      expect(me.days).toEqual([i])
      expect(custom.find!({ birth: p.chart.input.date, time: p.chart.input.time }, { year: 2026, month: 12, day: 22 })).toEqual(me.days)
      for (const lang of LANGS) {
        const row = custom.rows![i].is[lang]
        const mine = MAHABOTE_WORDS[lang].birthDay[i]
        expect(row).toContain(lang === 'en' ? `${mine.corner} corner` : `มุม${mine.corner}`)
        expect(row.toLowerCase()).toContain(mine.animal.split(', ')[0].replace(/^the /, ''))
      }
    })
  })
  it('answers on work and leaves the other subjects', () => {
    const x = new Context(FRI.chart, NOW, {}, 'en')
    const { read: subject } = ART_ANSWERS.mahabote!.subjects!
    const said = (['love', 'work', 'money', 'health', 'family'] as const).map((s) => subject(x, s, {} as never))
    expect(said.map((s) => !!s)).toEqual([false, true, false, false, false])
    expect(said[1]!.ease).toBeNull()
    expect(ART_ANSWERS.mahabote!.together!(x).facts.map((f) => f.label)).toEqual(['This year', 'Birthday corner'])
  })
})

describe('days', () => {
  it('gives a start the day’s mark, and any other matter no view', () => {
    const [good, slow] = [first('good'), first('slow')]
    for (const p of PURPOSES)
      for (const iso of [good, slow, first('untilNoon'), first(null)]) {
        const d = read(iso, p.id)
        expect(d.bans, p.id).toBeUndefined()
        expect(!!d.noView, p.id).toBe(!STARTS.has(p.id))
        if (d.noView) expect(d.grade, p.id).toBe('Fair')
        else if (iso === slow) expect(d.grade, p.id).toBe('Avoid')
      }
    for (const id of STARTS) expect(purposeById(id), id).toBeDefined()
    for (const id of ['surgery', 'medical', 'haircut', 'funeral', 'cremation', 'separation', 'resign', 'exam', 'prayer', 'lottery', 'naming', 'lawsuit']) expect(STARTS.has(id), id).toBe(false)
  })
  it('says “Nothing marked” in place of “Mixed”, and has no word of its own on a marked day', () => {
    expect(dayWord(read(first(null)), 'en')).toBe('Nothing marked')
    expect(dayWord(read(first(null), 'surgery'), 'th')).toBe('ไม่มีกฎเรื่องนี้')
    expect(dayWord(read(first('good')), 'en')).toBe('Good')
    expect(read(first(null)).slotsNote).toContain('don’t mark today either way')
  })
  it('splits a Wednesday at noon', () => {
    const d = read(first('untilNoon'))
    expect(d.slots!.map((s) => [s.from, s.to, s.rating])).toEqual([[0, 720, 'good'], [720, 1440, 'poor']])
    expect([d.grade, d.score, d.reasons.length, d.warnings.length]).toEqual(['Fair', 0, 1, 1])
    expect(read(first('afterNoon')).slots!.map((s) => s.rating)).toEqual(['fair', 'poor'])
    expect(read(first('good')).slots).toBeUndefined()
  })
  it('knows the wedding months: only a wedding can be very good, and Lent holds a good day at middling', () => {
    expect(read('2027-05-13', 'wedding').grade).toBe('Excellent') // Kason, a Thursday
    expect(read('2027-05-13', 'business').grade).toBe('Good')
    const lent = first('good', (iso) => iso > '2027-08-05' && iso < '2027-09-20')
    expect(read(lent, 'wedding')).toMatchObject({ grade: 'Fair', score: 1 })
    expect(read('2027-12-10', 'wedding').notes![0].text).toContain('no clear answer for this month')
  })
  it('tells the reader when a good day is the day they were born on, and never on a slow day', () => {
    const fri = first('good', (iso) => new Date(`${iso}T00:00:00Z`).getUTCDay() === 5)
    expect(read(fri).reasons.join()).toContain('and you were')
    expect(read(fri, 'any', { person: null }).reasons).toHaveLength(1)
    const slow = first('slow', (iso) => new Date(`${iso}T00:00:00Z`).getUTCDay() === 5)
    expect([...read(slow).reasons, ...read(slow).warnings].join()).not.toContain('you were')
  })
  it('gives nothing before 1900 or after 2100, and says when a date is only expected', () => {
    expect(ARTS.mahabote.goodDays!(ctxOf('2101-05-01'))).toBeNull()
    expect(read('2028-05-01').slotsNote).toContain('expected')
    expect(read('2027-05-01').slotsNote).not.toContain('expected')
  })
  it('has half a voice, and none on health', () => {
    const ctx = ctxOf(first('slow'))
    const ag = dayAgree(ctx, (['western', 'mahabote'] as const).map((a) => run(a, ctx, ctx.purpose)!))
    const mine = (t: 'work' | 'health') => ag.topics[t]!.traditions.find((x) => x.tradition === 'burmese')
    expect(mine('work')).toMatchObject({ weight: 0.5, score: -1 })
    expect(mine('health')).toBeUndefined()
    // The first nine count as they did.
    expect(ag.topics.work!.traditions.find((x) => x.tradition === 'western')!.weight).toBe(1)
  })
  it('counts the slow day once with the northern Thai days, on the Thai side', () => {
    const iso = first('slow')
    const count = (arts: readonly ('thai' | 'mahabote')[], id: string) => {
      const ctx = ctxOf(iso, id)
      return dayAgree(ctx, arts.map((a) => run(a, ctx, ctx.purpose)!)).purposeRow!.traditions.map((x) => x.tradition)
    }
    expect(NORTH_COUNTS).toContain('move')
    expect(count(['thai', 'mahabote'], 'move')).toEqual(['thaiIndian', 'burmese'])
    setThaiRegion('chiangmai')
    expect(count(['thai', 'mahabote'], 'move')).toEqual(['thaiIndian'])
    // A matter the northern days don't count for, and a choice without Thai, keep the Burmese vote.
    expect(count(['thai', 'mahabote'], 'project')).toEqual(['thaiIndian', 'burmese'])
    expect(count(['mahabote'], 'move')).toEqual(['burmese'])
    expect(read(iso, 'move').notes![0].text).toContain('counted once')
  })
})

describe('the year', () => {
  it('has a card for each Burmese year and a date for the turn, and moves no month', () => {
    const start = { year: 2026, month: 12 }
    const nine = yearAhead(FRI, start, 12, 'en', null, FIRST_NINE)
    const ten = yearAhead(FRI, start, 12, 'en', null, [...FIRST_NINE, 'mahabote'])
    expect(ten.months).toEqual(nine.months)
    const mine = ten.years!.filter((y) => y.art === 'mahabote')
    expect(mine.map((y) => [isoOf(y.from), isoOf(y.to), y.title])).toEqual([
      ['2026-04-17', '2027-04-16', 'A year of more duties, when effort pays'],
      ['2027-04-17', '2028-04-16', 'A year to take things one at a time'],
    ])
    expect(ten.events.filter((e) => e.art === 'mahabote').map((e) => [isoOf(e.date), e.tone])).toEqual([['2027-04-17', 'neutral']])
    expect(yearAhead(FRI, start, 12, 'th', null, ['mahabote']).years![0].intro).toContain('วันศุกร์')
  })
})

describe('two people', () => {
  const match = (a: number, b: number, purpose: Purpose = 'love', arts: Parameters<typeof compare>[6] = ['mahabote'], lang: 'en' | 'th' = 'en') => compare({ ...EIGHT[a], name: 'Ann' }, { ...EIGHT[b], name: 'Bob' }, purpose, NOW, lang, null, arts)
  it.each(LANGS)('gives every pair a sentence and no mark (%s)', (lang) => {
    for (let a = 0; a < 8; a++)
      for (let b = a; b < 8; b++) {
        const [m] = match(a, b, 'love', ['mahabote'], lang).arts
        expect(m).toMatchObject({ noMark: true })
        expect(m.tone).not.toBe('hard')
        expect(m.points.every((p) => p.tone === 'note')).toBe(true)
        expect(m.points.at(-1)!.plain).toBe(MAHABOTE_WORDS[lang].match.talk)
        expect([m.headline, m.tie, ...m.points.map((p) => p.plain)].join(' ')).not.toMatch(lang === 'en' ? NEVER : NEVER_TH)
      }
  })
  it('counts nothing beside Thai astrology: the combined match is the same with and without it', () => {
    for (let a = 0; a < 8; a++)
      for (let b = a; b < 8; b++) {
        const [thai, both] = [match(a, b, 'love', ['thai', 'vedic']), match(a, b, 'love', ['thai', 'vedic', 'mahabote'])]
        expect(both.together).toEqual(thai.together)
        expect([both.tone, both.good, both.hard, both.score]).toEqual([thai.tone, thai.good, thai.hard, thai.score])
        expect(both.arts.find((m) => m.art === 'mahabote')!.uncounted).toBe(true)
      }
  })
  it('without Thai counts a good pair, a patient one at half strength and nothing for a pair on no list', () => {
    const burmese = (a: number, b: number) => match(a, b, 'love', ['western', 'mahabote']).together.overall.traditions.find((t) => t.tradition === 'burmese')
    expect(burmese(0, 6)).toMatchObject({ score: 1, weight: 0.5 })
    expect(burmese(5, 7)).toMatchObject({ score: -0.5, weight: 0.5 })
    expect(burmese(0, 1)).toBeUndefined()
  })
  it('has the partners for business and says nothing of friends or family', () => {
    expect(match(0, 6, 'business').arts[0].tie).toBe('Partners')
    expect(match(0, 5, 'business').arts[0]).toMatchObject({ tie: 'No rule', uncounted: true })
    expect(match(0, 6, 'friend').arts[0].headline).toContain('about couples and business partners')
  })
  it('gives both answers for a Wednesday with no time', () => {
    const wed = person(1990, 8, 8, null, 'Way')
    const m = (other: number) => compare(wed, { ...EIGHT[other], name: 'Bob' }, 'love', NOW, 'en', null, ['mahabote']).arts[0]
    expect(m(1)).toMatchObject({ tie: 'Depends on the hour', uncounted: true })
    expect(m(1).points[0].plain).toMatch(/^If Way was born before noon: .*friends/)
    expect(m(1).points[1].plain).toMatch(/^If Way was born at noon or later: .*partners/)
  })
  it('gives no mark in the text for an AI chat', () => {
    expect(matchText(match(0, 6), EIGHT[0], EIGHT[6])).toContain('Overall: In Burmese tradition, these two birth days are partners.')
    expect(matchText(match(0, 6), EIGHT[0], EIGHT[6])).not.toMatch(/of 100|\bmixed\b/)
  })
})

describe('Export', () => {
  it('has a line for each day with the Burmese date and the mark', () => {
    const x = ARTS.mahabote.export!
    const p = { id: 'a', name: 'Ann', chart: FRI.chart }
    expect(x.profile(p, NOW)).toContain('Burmese year 1352')
    expect(houseOf(1352, 5)).toBe(mahaboteOf(FRI.chart)!.house)
    const days = x.days({ person: p, days: [{ year: 2026, month: 12, day: 22, iso: '2026-12-22', weekday: 2 }] } as never, {})
    expect(days[0]).toMatch(/^2026-12-22 .* \| Day \d+ of the waxing moon in Nadaw, 1388 \| – \| –$/)
  })
})

// What the Tibetan art says on the pages: the reading, Good days, Year ahead, Compatibility and Export (ROADMAP J60).
import { describe, expect, it } from 'vitest'
import '../everyArt.ts'
import { ARTS, FIRST_NINE } from '../registry.ts'
import { ART_ANSWERS } from '../answers.ts'
import { computeChart } from '../../chart/engine/chart.ts'
import { PURPOSES, purposeById } from '../../calendar/purposes.ts'
import { gdPerson } from '../../calendar/gooddays/person.ts'
import { dayAgree, run } from '../../calendar/gooddays/agree.ts'
import { dayWord, type ArtDay, type DayCtx } from '../../calendar/gooddays/types.ts'
import { tibetanDay } from '../../core/tibetan/calendar.ts'
import { BANGKOK, addDays, isoOf } from '../../core/time/index.ts'
import { mapText } from '../../i18n/thatDay.ts'
import { compare, matchText } from '../../match/match.ts'
import { tradMonth } from '../../calendar/month/dates.ts'
import { Context } from '../../systems/context.ts'
import { systemText } from '../../systems/systems.ts'
import { yearAhead } from '../../yearahead/yearAhead.ts'
import { READS } from './goodDays.ts'
import { FORCES, PAIR_POINTS, dayPair, meetYear, tibetanOf, weekdaysOf, yearOpening } from './tibetan.ts'
import { caseOf } from './match.ts'
import { tibetanReading } from './reading.ts'
import { TIBETAN_WORDS } from './words.ts'

const LANGS = ['en', 'th'] as const
const NOW = new Date(2026, 11, 22, 10)
const person = (year: number, month = 6, day = 1, name = 'Ann', gender: 'male' | 'female' = 'female') =>
  gdPerson(computeChart({ date: { year, month, day }, time: { hour: 9, minute: 0 }, timeZone: 'Asia/Bangkok', latitude: 13.75, longitude: 100.5, gender, useTrueSolarTime: false, ziHourRule: 'next-day' }), name)
const HORSE = person(1990)
const me = (year: number) => tibetanOf(person(year).chart)!
const ctxOf = (iso: string, purpose = 'any', over: Partial<DayCtx> = {}): DayCtx => {
  const [year, month, day] = iso.split('-').map(Number)
  return { date: { year, month, day }, iso, weekday: new Date(`${iso}T00:00:00Z`).getUTCDay(), purpose: purposeById(purpose)!, person: HORSE, place: BANGKOK, daytimeOnly: true, ...over }
}
const read = (iso: string, purpose?: string, over?: Partial<DayCtx>): ArtDay => ARTS.tibetan.goodDays!(ctxOf(iso, purpose, over))!
const DAYS = Array.from({ length: 365 }, (_, k) => addDays({ year: 2027, month: 1, day: 1 }, k))
const strings = (x: unknown): string[] => {
  const out: string[] = []
  mapText(x, (s) => (out.push(s), s))
  return out
}

// Never on a page (culture.md): death and illness, the enemy, the harsh Tibetan names, a life that could run out, a dangerous year, and Source M's reputation.
const NEVER = /\b(die|dies|dying|deadly|burned|enemy|destroyer|danger\w*|unlucky|inauspicious|life force|life left|year to live|obstacles?|reputation|mantra|don’t marry)\b/i
const NEVER_TH = /ตาย|พลังชีวิต|อายุขัย|ศัตรู|เคราะห์|อันตราย|อัปมงคล|โชคร้าย(?!กว่ากัน)|โศก|ลุงตา|อุปสรรค|เรา(?!เ)/

describe('the words', () => {
  it.each(LANGS)('say nothing the culture reader took out (%s)', (lang) => {
    const never = lang === 'en' ? NEVER : NEVER_TH
    for (const s of strings(TIBETAN_WORDS[lang])) expect(s).not.toMatch(never)
    for (const s of strings(systemText('tibetan', lang))) expect(s).not.toMatch(never)
    for (const p of [ARTS.tibetan.goodDaysMethod!.plain, ARTS.tibetan.goodDaysMethod!.terms]) expect(lang === 'en' ? p.en : p.th).not.toMatch(never)
  })
  it.each(LANGS)('stay clear of illness and spirits in every reading, all sixty birth years in two years (%s)', (lang) => {
    for (const now of [NOW, new Date(2028, 5, 1)])
      for (let y = 1960; y < 2020; y++) {
        const r = tibetanReading(me(y), now, lang)
        for (const s of strings(r.sections.map((x) => [x.title, x.plain, x.rows, x.note, x.paragraphs]))) expect(s, String(y)).not.toMatch(lang === 'en' ? NEVER : NEVER_TH)
        const plain = r.sections.flatMap((x) => [x.title, ...(x.plain ?? []), ...(x.rows ?? []).flatMap((q) => [q.head, q.text])]).join(' ')
        expect(plain).not.toMatch(/[\u0f00-\u0fff]|pebble|กรวด/)
        if (lang === 'th') expect(plain).not.toMatch(/[a-z]/i)
      }
  })
})

describe('the reading', () => {
  it('gives the year with its dates, five rows in one order for everybody, and the note for every result', () => {
    const r = tibetanReading(me(1972), NOW)
    expect(r.headline).toBe('Water Mouse')
    const year = r.sections.find((s) => s.id === 'year')!
    expect(year.title).toBe('Your Tibetan year: 18 Feb 2026 to 6 Feb 2027')
    expect(year.plain).toEqual(['Best supported this year: drive, rest, work and peace of mind. Go gently with luck.'])
    expect(year.rows!.map((x) => x.head)).toEqual(['Vitality: good support', 'Body and rest: strong support', 'Work and goals: good support', 'Luck: take it gently', 'Peace of mind: good support'])
    for (const y of [1956, 1972, 1990, 2016]) expect(tibetanReading(me(y), NOW).sections.find((s) => s.id === 'year')!.note).toBe(TIBETAN_WORDS.en.tendency)
    expect(tibetanReading(me(1972), NOW, 'th').headline).toBe('หนูธาตุน้ำ')
  })
  it('keeps an all-low year short: no careful card on top and no count (Fire Monkey, 1956 and 2016, in 2026)', () => {
    for (const lang of LANGS)
      for (const y of [1956, 2016]) {
        const r = tibetanReading(me(y), NOW, lang)
        expect(r.sections.map((s) => s.id)).toEqual(['sign', 'year', 'days', 'how'])
        expect(r.sections[1].plain).toEqual([TIBETAN_WORDS[lang].opening.small])
      }
  })
  it('tells of a careful year when it is this one or the next, and never lists others', () => {
    const careful = (y: number) => tibetanReading(me(y), NOW).sections.find((s) => s.id === 'careful')?.plain![0]
    expect(careful(1990)).toMatch(/^Your birth animal comes round again/)
    expect(careful(1991)).toMatch(/^From 7 Feb 2027\. Your birth animal/)
    expect(careful(1985)).toMatch(/^From 7 Feb 2027\. The year’s animal sits opposite/)
    expect(careful(1994)).toBeUndefined()
  })
  it('waits for the next New Year with somebody born this year', () => {
    expect(tibetanReading(me(2026), NOW).sections.map((s) => s.id)).toEqual(['sign', 'year', 'days', 'how'])
    expect(tibetanReading(me(2026), NOW).sections[1].plain).toEqual([TIBETAN_WORDS.en.tooYoung])
  })
  it('gives one note to a birth another calendar counts otherwise', () => {
    const other = (y: number, m: number, d: number) => tibetanReading(tibetanOf(person(y, m, d).chart)!, NOW).sections.find((s) => s.id === 'other')?.plain
    expect(other(1990, 1, 15)).toEqual(['You were born in the Earth Snake year, which ran until the day before the Tibetan New Year on 26 Feb 1990. Some Tibetan astrologers start the year earlier, near the winter solstice. By their count you are an Iron Horse.'])
    expect(other(1984, 2, 15)![0]).toMatch(/in 1984 they gave different New Years.*Water Pig.*Wood Mouse.*Some astrologers also/)
    expect(other(1990, 6, 1)).toBeUndefined()
  })
  it('answers on work, money and rest with no mark, and is silent on love and family', () => {
    const x = new Context(HORSE.chart, NOW, {}, 'en')
    const { read: subject } = ART_ANSWERS.tibetan!.subjects!
    const said = (['love', 'work', 'money', 'health', 'family'] as const).map((s) => subject(x, s, {} as never))
    expect(said.map((s) => !!s)).toEqual([false, true, true, true, false])
    expect(said.every((s) => !s || s.ease === null)).toBe(true)
    expect(said[1]!.say[0]).toBe('Until 6 Feb 2027: take small steps and allow extra time and money.')
    expect(ART_ANSWERS.tibetan!.together!(x)).toEqual({ headline: 'Iron Horse', facts: [{ label: 'Best supported this year', value: 'rest' }, { label: 'Go gently with', value: 'drive, work, luck and peace of mind' }, { label: 'Your good weekday', value: 'Tuesday' }] })
  })
})

describe('days', () => {
  it('has a rule or no view for every matter, and never a ban or an hour', () => {
    for (const p of PURPOSES)
      for (const d of DAYS.slice(0, 40)) {
        const a = read(isoOf(d), p.id)
        expect(a.bans, p.id).toBeUndefined()
        expect(a.slots, p.id).toBeUndefined()
        expect(!!a.noView, p.id).toBe(!READS.has(p.id))
        if (a.noView) expect(dayWord(a, 'th')).toBe('ไม่มีกฎเรื่องนี้')
      }
    for (const id of READS) expect(purposeById(id), id).toBeDefined()
    for (const id of ['medical', 'surgery', 'haircut', 'study', 'exam', 'conceive', 'naming', 'funeral', 'separation', 'resign', 'court', 'lottery', 'gacha', 'competition', 'prayer', 'invest']) expect(READS.has(id), id).toBe(false)
  })
  it('counts a day for everyone, and adds the person’s weekday without ever putting a day off for it', () => {
    const { light, best } = weekdaysOf(tibetanOf(HORSE.chart)!.animal)
    for (const d of DAYS) {
      const iso = isoOf(d)
      const wd = new Date(`${iso}T00:00:00Z`).getUTCDay()
      const points = PAIR_POINTS[dayPair(d).pair]
      const alone = read(iso, 'any', { person: null })
      const mine = read(iso)
      expect(alone.score).toBe(points)
      expect(alone.grade).toBe(points > 0 ? 'Good' : points === -1 ? 'Fair' : 'Avoid')
      if (wd === best) expect(mine.score).toBe(points + 1)
      if (wd === light && alone.grade !== 'Avoid') expect(mine.grade).not.toBe('Avoid')
      if (mine.grade === 'Avoid') expect(dayWord(mine)).toBe('Quiet day')
    }
  })
  it('reads the handbook’s lists for a move, a trip and a wedding', () => {
    for (const d of DAYS) {
      const iso = isoOf(d)
      const wd = new Date(`${iso}T00:00:00Z`).getUTCDay()
      const t = tibetanDay(d)
      const move = read(iso, 'move', { person: null })
      const own = PAIR_POINTS[dayPair(d).pair] / 2
      expect(move.score).toBe((wd === 0 ? -2 : 2) + ([3, 7, 11, 12, 14, 15, 17, 19, 25].includes(t.day) ? 2 : [10, 20, 22, 30].includes(t.day) ? -2 : 0) + own)
      const wedding = read(iso, 'wedding')
      expect(wedding.grade).not.toBe('Avoid')
      if (wedding.score < 0) expect(dayWord(wedding)).toBe('Less favoured')
      expect(wedding.notes![0].text).toContain('Any day you both choose')
    }
    // 8 January 2027 is a Friday.
    expect(read('2027-01-08', 'travel').notes![0].text).toContain('Friday isn’t for heading south or west')
  })
  it('gives nothing before 1900 or after 2049', () => {
    expect(ARTS.tibetan.goodDays!(ctxOf('2050-05-01'))).toBeNull()
    expect(ARTS.tibetan.goodDays!(ctxOf('2049-12-31'))).not.toBeNull()
  })
  it('has a voice of its own, and none on health or study', () => {
    const ctx = ctxOf('2027-01-12')
    const ag = dayAgree(ctx, (['western', 'tibetan'] as const).map((a) => run(a, ctx, ctx.purpose)!))
    const mine = (t: 'work' | 'money' | 'love' | 'travel' | 'home' | 'health' | 'study') => !!ag.topics[t]!.traditions.find((x) => x.tradition === 'tibetan')
    expect([mine('work'), mine('money'), mine('love'), mine('travel'), mine('home'), mine('health'), mine('study')]).toEqual([true, true, true, true, true, false, false])
  })
  it('puts its dates on the month grid, and says when one is doubled or left out', () => {
    const feb = tradMonth('tibetan', 2026, 2, 'en')
    expect(feb[17]).toMatchObject({ short: 'Month 1', mark: 'key', full: { text: '1st day of the 1st Tibetan month' } })
    expect(feb[10].notes![0].text).toBe('This month has two days numbered 25, and this is the first.')
    expect(feb[22].notes![0].text).toBe('The number 7 is left out after this day.')
    expect(tradMonth('tibetan', 2060, 2, 'en')).toEqual([])
  })
})

describe('the year', () => {
  it('has a card for each Tibetan year and a date for Losar, and moves no month', () => {
    const start = { year: 2026, month: 12 }
    const nine = yearAhead(HORSE, start, 12, 'en', null, FIRST_NINE)
    const ten = yearAhead(HORSE, start, 12, 'en', null, [...FIRST_NINE, 'tibetan'])
    expect(ten.months).toEqual(nine.months)
    const mine = ten.years!.filter((y) => y.art === 'tibetan')
    expect(mine.map((y) => [isoOf(y.from), isoOf(y.to), y.title, y.rows.length])).toEqual([
      ['2026-02-18', '2027-02-06', 'Fire Horse year', 6],
      ['2027-02-07', '2028-02-25', 'Fire Sheep year', 5],
    ])
    expect(ten.events.filter((e) => e.art === 'tibetan').map((e) => [isoOf(e.date), e.tone])).toEqual([['2027-02-07', 'neutral']])
  })
})

describe('two people', () => {
  const match = (a: number, b: number, arts: Parameters<typeof compare>[6] = ['tibetan'], lang: 'en' | 'th' = 'en') => compare({ ...person(a), name: 'Ann' }, { ...person(b), name: 'Bob' }, 'love', NOW, lang, null, arts)
  it('compares four parts the same from either side, with no score and no side named', () => {
    for (const lang of LANGS)
      for (let y = 1984; y < 2044; y += 7) {
        const [ab, ba] = [match(1990, y, ['tibetan'], lang).arts[0], match(y, 1990, ['tibetan'], lang).arts[0]]
        expect(ab.points.map((p) => p.plain)).toEqual(ba.points.map((p) => p.plain))
        expect(ab).toMatchObject({ noMark: true, uncounted: true })
        expect(ab.points).toHaveLength(5)
        expect(ab.points.every((p) => p.tone === 'note')).toBe(true)
      }
    expect([caseOf('wood', 'water'), caseOf('water', 'wood'), caseOf('wood', 'iron'), caseOf('iron', 'wood'), caseOf('earth', 'earth'), caseOf('fire', 'fire')]).toEqual(['feeds', 'feeds', 'differs', 'differs', 'easy', 'same'])
  })
  it('changes nothing in a combined match', () => {
    const [two, three] = [match(1990, 1994, ['thai', 'vedic']), match(1990, 1994, ['thai', 'vedic', 'tibetan'])]
    expect(three.together).toEqual(two.together)
    expect([three.tone, three.good, three.hard, three.score]).toEqual([two.tone, two.good, two.hard, two.score])
  })
  it('gives no mark in the text for an AI chat, alone or beside another art that isn’t counted', () => {
    expect(matchText(match(1990, 1994), person(1990), person(1994))).toMatch(/Overall: Four things to talk about \(.*no mark given\)/)
    expect(matchText(match(1990, 1994, ['tibetan', 'mahabote']), person(1990), person(1994))).not.toMatch(/0 of 0/)
  })
})

describe('Export', () => {
  it('has a line for each day, each Tibetan year with its pebbles, and no list of careful years', () => {
    const days = DAYS.slice(35, 40).map((d) => ({ ...d, iso: isoOf(d), weekday: new Date(`${isoOf(d)}T00:00:00Z`).getUTCDay() }))
    const ctx = { person: HORSE, days, from: days[0], to: days[4] } as never
    const x = ARTS.tibetan.export!
    expect(x.days(ctx, {})).toHaveLength(5)
    expect(x.days(ctx, {})[2]).toMatch(/^2027-02-07 Sun\w* \| 1\.1 \| \w+ \| .+ \| –$/)
    const periods = x.periods(ctx).join('\n')
    expect(periods).toContain('Tibetan Fire Sheep year (2027-02-07 to 2028-02-25)')
    expect(periods + x.profile(HORSE as never, NOW)).not.toMatch(/careful|own animal|opposite/i)
    for (const f of FORCES) expect(periods).toContain(TIBETAN_WORDS.en.force[f].name)
    expect(yearOpening(meetYear(1956, 2026)).small).toBe(true)
  })
})

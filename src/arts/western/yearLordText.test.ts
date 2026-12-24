// What the year lord, day and night births and the lots say on each page (ROADMAP J58): nothing
// without a birth time or place, no care line on its own, no word that frightens, and no mark moved.
import { describe, expect, it } from 'vitest'
import { computeChart, type ChartInput } from '../../chart/engine/chart.ts'
import { gdPerson } from '../../calendar/gooddays/person.ts'
import { buildExport } from '../../export/calendar/document.ts'
import { filterYear, yearAhead, yearArts, type YearAhead } from '../../yearahead/yearAhead.ts'
import { combineSubject, SUBJECTS, subjectReader } from '../../systems/subjects.ts'
import { readTogether } from '../../systems/together.ts'
import type { ArtId } from '../../arts/ids.ts'
import type { Lang } from '../../i18n/lang.ts'
import { westernReading } from './reading.ts'
import { westernText } from './text.ts'
import { westernFromChart, westernChart, type WesternChart } from './western.ts'
import { helpersSection, subjectLines, yearCards, yearSection } from './yearLordText.ts'
import { helpers, LORDS, yearLordOn } from './yearLord.ts'
import { YEAR_LORD_WORDS } from './yearLordWords.ts'
import { WESTERN_WORDS } from './words.ts'

const LANGS: Lang[] = ['en', 'th']
const TODAY = new Date('2026-12-15T05:00:00Z')
const base = { gender: 'male', timeZone: 'Asia/Bangkok', longitude: 100.5, latitude: 13.75, useTrueSolarTime: false, ziHourRule: 'next-day' } as const
const TEST_PERSON = { ...base, date: { year: 1994, month: 4, day: 15 }, time: { hour: 9, minute: 31 } } as ChartInput
const LONDON = { ...base, date: { year: 1987, month: 11, day: 3 }, time: { hour: 22, minute: 10 }, timeZone: 'Europe/London', longitude: -0.13, latitude: 51.5 } as ChartInput
const chart = (i: ChartInput) => westernFromChart(computeChart(i))
const testPerson = chart(TEST_PERSON)
const london = chart(LONDON)

/** Births over the years, from babies to old age, at every hour. */
const births = Array.from({ length: 300 }, (_, i) => {
  const birth = { year: 1932 + ((i * 7) % 95), month: ((i * 5) % 11) + 1, day: ((i * 11) % 28) + 1 }
  return westernChart(Date.UTC(birth.year, birth.month - 1, birth.day, (i * 13) % 24, (i * 17) % 60), { timeKnown: true, latitude: 13.75, longitude: 100.5, birth })
})
const everything = (c: WesternChart, lang: Lang): string[] => {
  const w = YEAR_LORD_WORDS[lang]
  const sections = [yearSection(c, TODAY, w), helpersSection(c, TODAY, w, WESTERN_WORDS[lang].deg)].filter((s) => !!s)
  const cards = yearCards(c, { year: 2026, month: 12, day: 1 }, { year: 2027, month: 11, day: 30 }, w)
  return [
    ...sections.flatMap((s) => [s.title, s.native!, s.plainTitle!, ...s.paragraphs, ...(s.bullets ?? []), ...s.plain!]),
    ...cards.flatMap((y) => [y.heading, y.intro, y.title, y.summary, ...y.notes, ...y.rows.flatMap((r) => [r.name, r.text, r.term ?? ''])]),
    ...SUBJECTS.flatMap((s) => subjectLines(c, TODAY, s, w)),
    w.birthday(''), w.month, w.fact.label,
  ]
}

describe('the two people worked out in fit.md', () => {
  it('Test', () => {
    expect(helpers(testPerson)).toMatchObject({ day: true, helper: 'Jupiter', helperAt: { house: 6 }, patience: 'Mars', patienceAt: { house: 11 } })
    expect(yearLordOn(testPerson, { year: 2026, month: 12, day: 15 })).toMatchObject({ age: 32, house: 9, sign: 'Aquarius', lord: 'Saturn', at: { house: 10 }, here: [], care: false })
    expect(yearLordOn(testPerson, { year: 2027, month: 4, day: 15 })).toMatchObject({ house: 10, sign: 'Pisces', lord: 'Jupiter', at: { house: 6 }, here: ['Saturn'], care: true })
  })
  it('London', () => {
    expect(helpers(london)).toMatchObject({ day: false, helper: 'Venus', helperAt: { house: 4 }, patience: 'Saturn', patienceAt: { house: 5 } })
    expect(yearLordOn(london, { year: 2026, month: 12, day: 15 })).toMatchObject({ age: 39, house: 4, sign: 'Scorpio', lord: 'Mars', at: { house: 3 }, here: ['Sun', 'Venus'], care: true })
    expect(yearLordOn(london, { year: 2027, month: 11, day: 3 })).toMatchObject({ house: 5, sign: 'Sagittarius', lord: 'Jupiter', at: { house: 9 } })
  })
})

describe('the wording', () => {
  it('fills every line in both languages', () => {
    for (const lang of LANGS) {
      const w = YEAR_LORD_WORDS[lang]
      expect([w.area.length, w.fortune.length, w.spirit.length]).toEqual([12, 12, 12])
      for (const k of LORDS) expect(w.lord[k].well && w.lord[k].care && w.here[k], `${lang} ${k}`).toBeTruthy()
      for (const s of SUBJECTS) {
        expect(Object.keys(w.subject.year[s])).toEqual(Object.keys(YEAR_LORD_WORDS.en.subject.year[s]))
        expect(Object.keys(w.subject.lord[s])).toEqual(Object.keys(YEAR_LORD_WORDS.en.subject.lord[s]))
      }
      expect(Object.keys(w.childArea)).toEqual(Object.keys(YEAR_LORD_WORDS.en.childArea))
    }
  })
  it('never frightens, breaks or leaves English in the Thai, over 300 births', () => {
    for (const c of births)
      for (const lang of LANGS)
        for (const t of everything(c, lang)) {
          expect(t).not.toMatch(/demon|house of death|enemy|malefic|bad planet|illness|death|ดาวร้าย|บาปเคราะห์|พระเสาร์|พระศุกร์|วิญญาณ|ดาวให้โทษ|ความตาย|undefined|NaN/i)
          if (lang === 'th') expect(t).not.toMatch(/[A-Za-z]{3,}/)
        }
  })
  it('never says a care line without its good line first', () => {
    for (const c of births)
      for (const lang of LANGS) {
        const w = YEAR_LORD_WORDS[lang]
        const pairs = [...Object.values(w.lord), ...Object.values(w.childLord)]
        for (const t of everything(c, lang)) for (const p of pairs) if (t.includes(p.care)) expect(pairs.some((q) => t.startsWith(`${q.well} ${p.care}`)), t).toBe(true)
      }
  })
  it('keeps love, marriage, work and loans from anyone under 18, and the patience planet out of house 4', () => {
    const young = births.filter((c) => c.birth!.year > 2010)
    expect(young.length).toBeGreaterThan(20)
    const w = YEAR_LORD_WORDS
    for (const c of young) {
      for (const t of everything(c, 'en')) expect(t).not.toMatch(/\b(love|marriage|partner|work|job|loans?|contracts?|business|boss|selling|earn)/i)
      for (const t of everything(c, 'th')) expect(t).not.toMatch(/ความรัก|แฟน|แต่งงาน|เงินกู้|สัญญา|ธุรกิจ|หัวหน้า|(?<!แต่ง)งาน/)
      const h = helpersSection(c, TODAY, w.en, WESTERN_WORDS.en.deg)!
      expect(h.plain!.some((t) => t.includes('patience')) || helpers(c)!.patienceAt.house === 4 || yearLordOn(c, { year: 2026, month: 12, day: 15 }) === null).toBe(true)
      if (helpers(c)!.patienceAt.house === 4) expect(h.plain!.join(' ') + h.paragraphs.join(' ')).not.toMatch(/patience/)
    }
  })
  it('leaves the patience planet out for the second person of an export', () => {
    expect(westernText(testPerson, 'Test')).toContain('Mars in Aries (whole-sign house 11) teaches patience')
    expect(westernText(testPerson, 'Test', true)).not.toContain('patience')
    expect(JSON.stringify(westernReading(testPerson, TODAY, 'en', true).sections.find((s) => s.id === 'helpers'))).not.toMatch(/patience/)
  })
  it('notes a wheel that differs, and only then', () => {
    const whole = westernFromChart(computeChart(TEST_PERSON), 'whole')
    expect(yearSection(testPerson, TODAY, YEAR_LORD_WORDS.en)!.paragraphs).toContain(YEAR_LORD_WORDS.en.wheel)
    expect(yearSection(whole, TODAY, YEAR_LORD_WORDS.en)!.paragraphs).not.toContain(YEAR_LORD_WORDS.en.wheel)
  })
})

describe('no birth time, or no birth place', () => {
  const noTime = { ...TEST_PERSON, time: null } as ChartInput
  const noPlace = { ...TEST_PERSON, latitude: undefined, longitude: undefined } as ChartInput
  it('says nothing of the three anywhere', () => {
    for (const input of [noTime, noPlace]) {
      const chart = computeChart(input)
      const c = westernFromChart(chart)
      for (const lang of LANGS) {
        const r = westernReading(c, TODAY, lang)
        expect(r.sections.map((s) => s.id)).not.toContain('year')
        expect(r.sections.map((s) => s.id)).not.toContain('helpers')
        const ya = yearAhead(gdPerson(chart), { year: 2026, month: 12 }, 12, lang)
        expect('years' in ya).toBe(false)
        const read = subjectReader(chart, { today: TODAY }, lang)
        for (const s of SUBJECTS) expect('also' in read(s, ['western'])).toBe(false)
        const facts = readTogether('western', ['western'], chart, { today: TODAY }, lang).arts[0].facts
        expect(facts.map((f) => f.label)).not.toContain(YEAR_LORD_WORDS[lang].fact.label)
        expect(JSON.stringify([ya.events, ya.months.map((m) => m.arts)])).not.toContain(YEAR_LORD_WORDS[lang].month)
      }
      expect(westernText(c)).not.toMatch(/whole-sign|Spirit|Born by/)
      const from = { year: 2026, month: 12, day: 15 }
      const text = buildExport({ person: { id: 'x', name: 'X', chart }, arts: ['western'], from, to: { ...from, day: 20 }, place: 'bangkok', include: { profile: true, reading: true, periods: true, days: false, goodDays: null }, today: TODAY } as never)
      expect(text).not.toMatch(/profections|lord of the year|Lot of Spirit|Birthday year/i)
    }
  })
})

describe('Year ahead', () => {
  const p = gdPerson(computeChart(TEST_PERSON))
  const ya = yearAhead(p, { year: 2026, month: 12 })
  it('shows the year running now and the next', () => {
    expect(ya.years!.map((y) => [y.title, y.from, y.to])).toEqual([
      ['travel and study', { year: 2026, month: 4, day: 15 }, { year: 2027, month: 4, day: 14 }],
      ['your work and your name', { year: 2027, month: 4, day: 15 }, { year: 2028, month: 4, day: 14 }],
    ])
    expect(ya.events.find((e) => e.title === 'Your birthday')!.text).toBe('A new year of your life starts. The main theme from today: your work and your name.')
  })
  it('moves no mark, topic or best month', () => {
    // The same chart without its birth date has no year lord; everything rated must be equal.
    for (const input of [TEST_PERSON, LONDON]) {
      const full = gdPerson(computeChart(input))
      const bare = { ...full, western: { ...full.western!, birth: null } }
      const [a, b] = [full, bare].map((q) => yearAhead(q, { year: 2026, month: 12 }))
      const rated = (y: YearAhead) => [y.months.map((m) => [m.tone, m.good, m.hard, m.together, m.arts.map((x) => [x.art, x.tone, x.title, x.topics])]), y.best.map((m) => m.label), y.hardest.map((m) => m.label), y.events.map((e) => [e.art, e.date, e.tone])]
      expect(a.years).toBeTruthy()
      expect(b.years).toBeUndefined()
      expect(rated(a)).toEqual(rated(b))
      expect(yearArts(a)).toEqual(yearArts(b))
    }
  })
  it('keeps the card when another art is hidden, and drops it with Western', () => {
    expect(filterYear(ya, ['bazi']).years).toEqual(ya.years)
    expect('years' in filterYear(ya, ['western'])).toBe(false)
  })
  it('points out a month that touches the planet of the year, before what to do', () => {
    // Someone whose year goes with the Sun, Moon, Mercury, Venus or Mars; the slow planets touch only those.
    const line = YEAR_LORD_WORDS.en.month
    let seen = 0
    for (let y = 1960; y < 1980; y++) {
      const q = gdPerson(computeChart({ ...TEST_PERSON, date: { year: y, month: 6, day: 10 } } as ChartInput))
      for (const m of yearAhead(q, { year: 2027, month: 1 }).months) {
        const t = m.arts.find((a) => a.art === 'western')?.text
        if (!t?.includes(line)) continue
        seen++
        expect(t.indexOf(line)).toBeLessThan(t.indexOf('What to do:'))
      }
    }
    expect(seen).toBeGreaterThan(5)
  }, 60_000)
})

describe('readings by subject', () => {
  const ALL: ArtId[] = ['bazi', 'ziwei', 'flyingstars', 'ninestar', 'saju', 'thai', 'vedic', 'western', 'numerology']
  it('keeps the lines apart from what is compared and combined', () => {
    for (const input of [TEST_PERSON, LONDON]) {
      const read = subjectReader(computeChart(input), { today: TODAY })
      for (const s of SUBJECTS) {
        const r = read(s, ALL)
        const lines = r.also?.western ?? []
        expect(lines.length).toBeLessThanOrEqual(2)
        for (const l of lines) expect(JSON.stringify([r.arts, r.meet, r.silent, combineSubject(r.arts)])).not.toContain(l)
      }
      expect(read('health', ALL).silent).toContainEqual({ art: 'western', needsTime: false })
      expect(read('health', ALL).also!.western!.length).toBeGreaterThan(0)
      expect(read('health', ['thai']).also).toBeUndefined()
    }
  })
  it('has the lines for Test', () => {
    const read = subjectReader(computeChart(TEST_PERSON), { today: TODAY })
    // The year is about travel and study; its planet, Saturn, speaks for work.
    expect(read('work', ['western']).also!.western).toEqual(['This birthday year, slow work lasts. Do one thing at a time.', 'Support tends to come from people around your work.'])
    expect(read('love', ['western']).also).toBeUndefined()
  })
})

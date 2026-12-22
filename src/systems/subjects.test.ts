import { describe, expect, it } from 'vitest'
import { computeChart, type ChartInput } from '../chart/engine/chart.ts'
import { gdPerson } from '../calendar/gooddays/person.ts'
import { yearAhead } from '../yearahead/yearAhead.ts'
import type { ArtId } from '../arts/ids.ts'
import { purposeById } from '../calendar/purposes.ts'
import { combineSubject, subjectHead, subjectMonths, subjectReader, SUBJECT_PURPOSE, SUBJECTS, type ArtSaid, type SubjectReading } from './subjects.ts'
import { settle, together } from './subjectTone.ts'
import { SUBJECT_WORDS } from './subjectWords.ts'

const ALL: ArtId[] = ['bazi', 'ziwei', 'flyingstars', 'ninestar', 'saju', 'thai', 'vedic', 'western', 'numerology']
const base = { gender: 'female' as const, useTrueSolarTime: false, ziHourRule: 'next-day' as const }
const people: Record<string, ChartInput> = {
  bangkok: { ...base, gender: 'male', date: { year: 1994, month: 4, day: 15 }, time: { hour: 9, minute: 31 }, timeZone: 'Asia/Bangkok', longitude: 100.5, latitude: 13.75 },
  london: { ...base, date: { year: 1987, month: 11, day: 3 }, time: { hour: 22, minute: 10 }, timeZone: 'Europe/London', longitude: -0.1278, latitude: 51.5074 },
  newYork: { ...base, date: { year: 1969, month: 7, day: 20 }, time: { hour: 16, minute: 17 }, timeZone: 'America/New_York', longitude: -74.006, latitude: 40.7128 },
  noTime: { ...base, date: { year: 2000, month: 2, day: 29 }, time: null, timeZone: 'Asia/Tokyo', longitude: 139.69, latitude: 35.68 },
  noPlace: { ...base, date: { year: 1994, month: 4, day: 15 }, time: null, timeZone: 'Asia/Bangkok' },
}
const today = new Date('2026-12-22T05:00:00Z')
const readers = Object.fromEntries(Object.entries(people).map(([k, v]) => [k, { en: subjectReader(computeChart(v), { today }, 'en'), th: subjectReader(computeChart(v), { today }, 'th') }]))
const every = (lang: 'en' | 'th'): { who: string; r: SubjectReading }[] => Object.entries(readers).flatMap(([who, x]) => SUBJECTS.map((s) => ({ who, r: x[lang](s, ALL) })))
const shown = (a: ArtSaid) => [...a.say, a.todo ?? '']

describe('readings by subject', () => {
  it('says something short, or is listed as silent, for every art', () => {
    for (const lang of ['en', 'th'] as const)
      for (const { who, r } of every(lang)) {
        expect([...r.arts.map((a) => a.art), ...r.silent.map((s) => s.art)].sort(), `${who} ${r.subject}`).toEqual([...ALL].sort())
        for (const a of r.arts) {
          const at = `${who} ${lang} ${r.subject} ${a.art}`
          expect(a.say.length, at).toBeGreaterThan(0)
          expect(a.say.length, at).toBeLessThanOrEqual(3)
          expect(shown(a).join(' '), at).not.toMatch(/undefined|null|NaN|\[object/)
          expect(new Set(a.say).size, at).toBe(a.say.length)
          // Every answer can be traced to its art and the part of the art it comes from.
          expect(a.term, at).not.toBe('')
          expect(a.why.length, at).toBeGreaterThan(0)
          expect(a.why.join(' '), at).not.toMatch(/undefined|NaN/)
        }
      }
  })

  it('keeps the art’s terms out of the answer', () => {
    const terms = /[\p{Script=Han}\p{Script=Hangul}\p{Script=Hiragana}\p{Script=Katakana}\p{Script=Devanagari}]|\b(Day Master|Ten God|yongsin|lagna|Midheaven|house|nakshatra|dasha|cusp|palace)\b/u
    for (const { who, r } of every('en')) for (const a of r.arts) for (const t of shown(a)) expect(t, `${who} ${r.subject} ${a.art}`).not.toMatch(terms)
    for (const { who, r } of every('th')) {
      for (const a of r.arts) for (const t of shown(a)) expect(t, `${who} ${r.subject} ${a.art}`).not.toMatch(/[A-Za-z\p{Script=Han}\p{Script=Hangul}\p{Script=Hiragana}\p{Script=Katakana}\p{Script=Devanagari}]|ลัคนา|เรือน|ภพ|เรื่องเรื่อง/u)
      for (const m of r.meet) expect(m.text).not.toMatch(/[A-Za-z]/)
    }
  })

  it('leaves an art out honestly when it has nothing on a subject, and says when a birth time would help', () => {
    const silent = (who: string, s: (typeof SUBJECTS)[number]) => readers[who].en(s, ALL).silent
    expect(silent('bangkok', 'love')).toEqual([])
    expect(silent('bangkok', 'health')).toEqual([{ art: 'western', needsTime: false }])
    expect(silent('bangkok', 'family').map((x) => x.art)).toEqual(['ninestar', 'numerology'])
    expect(silent('noTime', 'love')).toEqual([{ art: 'ziwei', needsTime: true }])
    expect(silent('noTime', 'money')).toContainEqual({ art: 'western', needsTime: true })
    expect(silent('noTime', 'money')).toContainEqual({ art: 'ninestar', needsTime: false })
  })

  it('marks a subject with two sides as both, and says the mark when no sentence does', () => {
    const lead = (e: string) => `lead ${e}`
    expect(settle('easy', [{ t: 'a', tone: 'care' }], lead)).toEqual({ ease: 'mixed', say: ['a'] })
    expect(settle('care', [{ t: 'a', tone: 'both' }], lead).ease).toBe('mixed')
    expect(settle('easy', [{ t: 'a' }, { t: 'a' }, { t: 'b' }, { t: 'c' }], lead)).toEqual({ ease: 'easy', say: ['lead easy', 'a', 'b'] })
    expect([together(['easy', 'care']), together(['easy', 'mixed']), together(['care'])]).toEqual(['mixed', 'easy', 'care'])
  })

  it('reads only the arts asked for', () => {
    const r = readers.bangkok.en('love', ['thai', 'vedic'])
    expect(r.arts.map((a) => a.art)).toEqual(['thai', 'vedic'])
    expect(readers.bangkok.en('love', ['thai']).meet).toEqual([])
  })

  it('takes each subject from its own part of the art', () => {
    const say = (s: (typeof SUBJECTS)[number], art: ArtId) => readers.bangkok.en(s, [art]).arts[0]
    expect(say('love', 'thai').term).toContain('ภพที่ 7')
    expect(say('family', 'thai').term).toContain('ภพที่ 4')
    expect(say('health', 'thai').term).toContain('อายุ')
    expect(say('money', 'ziwei').term).toBe('財帛')
    expect(say('family', 'ziwei').term).toBe('父母 · 兄弟 · 子女')
    expect(say('health', 'flyingstars').term).toContain('天醫')
    expect(say('money', 'bazi').say[0]).toMatch(/money/i)
    expect(say('work', 'bazi').say[0]).toMatch(/^Work that suits you/)
    expect(say('money', 'numerology').say[0]).toMatch(/spend|money/i)
    expect(say('health', 'bazi').todo).toMatch(/^Make room for [^:]+[^.]\.$/)
    expect(say('health', 'saju').say.join(' ')).not.toMatch(/^This is a traditional reflection/)
  })

  it('names the same arts as agreeing or differing in both languages', () => {
    for (const who of Object.keys(readers))
      for (const s of SUBJECTS) {
        const [en, th] = [readers[who].en(s, ALL), readers[who].th(s, ALL)]
        expect(th.meet.map((m) => m.kind)).toEqual(en.meet.map((m) => m.kind))
        expect(th.arts.map((a) => a.ease)).toEqual(en.arts.map((a) => a.ease))
      }
  })

  it('says nothing on early death, poverty or a woman’s virtue', () => {
    for (const { r } of every('en')) for (const a of r.arts) expect(shown(a).join(' ')).not.toMatch(/\bdeath|\bdie\b|\bpoverty|\bvirtue|\bchast/i)
    for (const { r } of every('th')) for (const a of r.arts) expect(shown(a).join(' ')).not.toMatch(/ตาย|ยากจน|พรหมจรรย์/)
  })
})

describe('one answer when the arts are combined', () => {
  const said = (art: ArtId, ease: ArtSaid['ease']): ArtSaid => ({ art, name: art, native: '', say: ['x'], ease, term: 't', why: ['w'] })
  it('gives each tradition one voice and leaves unrated arts out', () => {
    expect(subjectHead(combineSubject([said('thai', 'easy'), said('ninestar', null)]))).toBe('easy')
    expect(subjectHead(combineSubject([said('thai', 'care')]))).toBe('care')
    expect(subjectHead(combineSubject([said('ninestar', null)]))).toBeNull()
    expect(subjectHead(combineSubject([said('thai', 'easy'), said('western', 'care')]))).toBe('split')
  })
  it('has words for every result', () => {
    for (const w of Object.values(SUBJECT_WORDS)) for (const s of SUBJECTS) for (const k of ['easy', 'mixed', 'care', 'split'] as const) expect(w.head[s][k]).toBeTruthy()
  })
})

describe('when', () => {
  const ya = yearAhead(gdPerson(computeChart(people.bangkok)), { year: 2026, month: 12 }, 12)
  it('takes the months from Year ahead, best and hardest, in date order', () => {
    const seen = SUBJECTS.map((s) => subjectMonths(ya, s))
    for (const m of seen) {
      expect(m.better.length).toBeLessThanOrEqual(3)
      expect(m.careful.length).toBeLessThanOrEqual(2)
      expect(m.better.filter((x) => m.careful.includes(x))).toEqual([])
    }
    const work = subjectMonths(ya, 'work')
    for (const x of work.better) expect(['good', 'veryGood']).toContain(x.together.topics.work!.verdict)
    for (const x of work.careful) expect(x.together.topics.work!.verdict).toBe('avoid')
    expect(seen.some((m) => m.better.length > 0)).toBe(true)
  })
  it('reads one art’s own months when the arts answer on their own', () => {
    for (const x of subjectMonths(ya, 'love', 'western').better) expect(x.arts.find((a) => a.art === 'western')!.topics!.love!).toBeGreaterThan(0)
    expect(subjectMonths(ya, 'love', 'numerology')).toEqual({ rated: false, better: [], careful: [] })
  })
  it('hands Good days a purpose it knows', () => {
    for (const s of SUBJECTS) expect(purposeById(SUBJECT_PURPOSE[s])).toBeDefined()
  })
})

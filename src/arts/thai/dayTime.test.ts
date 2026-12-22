// Good days that agree with themselves (ROADMAP J80): the Moon is judged at the time the day gives, the
// calendar and Good days don't contradict each other, and what the books leave open is said.
import { describe, expect, it } from 'vitest'
import { gdPerson } from '../../calendar/gooddays/person.ts'
import { purposeById, PURPOSES } from '../../calendar/purposes.ts'
import { computeChart } from '../../chart/engine/chart.ts'
import { DEFAULT_FORM, formToInput } from '../../chart/formState.ts'
import { addDays, BANGKOK, isoOf } from '../../core/time/index.ts'
import { thaiDay } from './goodDays.ts'
import { dayScore, thaiMonth } from './thaiDays.ts'
import { HAPPY_EVENTS } from './weekdayNote.ts'

const born = (date: string) => gdPerson(computeChart(formToInput({ ...DEFAULT_FORM, name: 'Ann', date, time: '09:31' })))
const WEEK = ['1994-04-10', '1994-04-11', '1994-04-12', '1994-04-13', '1994-04-14', '1994-04-15', '1994-04-16'].map(born)
const day = (iso: string, purpose = 'car', o: { person?: (typeof WEEK)[number] | null; lang?: 'en' | 'th'; plain?: boolean; daytimeOnly?: boolean } = {}) => {
  const [year, month, d] = iso.split('-').map(Number)
  return thaiDay({ date: { year, month, day: d }, iso, weekday: new Date(`${iso}T00:00:00Z`).getUTCDay(), purpose: purposeById(purpose)!, person: o.person ?? null, place: BANGKOK, daytimeOnly: o.daytimeOnly ?? true, lang: o.lang ?? 'en', plain: o.plain ?? true })
}
const YEAR = Array.from({ length: 365 }, (_, i) => isoOf(addDays({ year: 2027, month: 1, day: 1 }, i)))
const TIMES = /(\d\d:\d\d)(?:–| to )(\d\d:\d\d)/
const mins = (t: string) => +t.slice(0, 2) * 60 + +t.slice(3)

describe('one day, one answer', () => {
  it('praises the Moon only for hours that hold the time it gives', () => {
    for (const purpose of ['car', 'wedding', 'move'])
      for (const person of [null, WEEK[2], WEEK[5]])
        for (const iso of YEAR) {
          const d = day(iso, purpose, { person })
          const said = TIMES.exec(d.best ?? d.anyTime ?? '')
          const moon = d.reasons.find((x) => x.includes('the Moon suits'))
          if (!said || !moon) continue
          const [from, to] = said.slice(1).map(mins)
          const since = /^(?:From|Until) .*/.test(moon) ? (/^From (\d\d:\d\d)/.exec(moon)?.[1] ?? '07:00') : '07:00'
          const until = /^Until (\d\d:\d\d)/.exec(moon)?.[1] ?? /^From \d\d:\d\d to (\d\d:\d\d)/.exec(moon)?.[1] ?? '21:00'
          expect(from, `${iso} ${moon}`).toBeGreaterThanOrEqual(mins(since))
          expect(to, `${iso} ${moon}`).toBeLessThanOrEqual(mins(until))
        }
  })
  it('starts the time when the harsh Moon ends', () => {
    // 16 December 2027: the Moon leaves เพชฌฆาต at 12:30, inside the watch from 12:00.
    const d = day('2027-12-16')
    expect(d.anyTime).toContain('from 12:30 to 21:00')
    expect(d.warnings.join(' ')).toContain('Until 12:30 the Moon is in a harsh spot')
    expect(day('2027-12-16', 'car', { lang: 'th' }).warnings.join(' ')).toContain('ก่อน 12:30 น. ดวงจันทร์อยู่ในตำแหน่งที่ไม่ค่อยดี')
  })
  it('gives a time by waking hours on every day that may be used, for every purpose and birth weekday', () => {
    for (const p of PURPOSES)
      for (const person of [null, ...WEEK])
        for (const iso of YEAR.filter((_, i) => i % 13 === 0)) {
          const d = day(iso, p.id, { person })
          if (d.grade === 'Avoid') continue
          const [, from, to] = TIMES.exec(d.best ?? d.anyTime ?? '') ?? []
          expect(from, `${p.id} ${iso}`).toBeTruthy()
          expect(mins(from) >= 420 && mins(to) <= 1260, `${p.id} ${iso} ${from}`).toBe(true)
        }
  })
  it('gives the same time whether or not the page searches the night', () => {
    for (const iso of YEAR) for (const person of [null, WEEK[0]]) {
      const [a, b] = [true, false].map((daytimeOnly) => day(iso, 'wedding', { person, daytimeOnly }))
      expect([a.grade, a.best, a.anyTime]).toEqual([b.grade, b.best, b.anyTime])
    }
  })
  it('never rules a day out that the Thai calendar calls good', () => {
    for (let m = 1; m <= 12; m++)
      for (const d of thaiMonth(2027, m)) {
        const calendarGood = !d.rules.bans.length && dayScore(d) >= 1
        if (calendarGood) expect(day(d.iso, 'any').grade, d.iso).not.toBe('Avoid')
      }
  })
})

describe('what the books say of a purpose', () => {
  it('counts ทลิทโท for repairing a house and โจโร for moving abroad (พลูหลวง, pp. 6 and 7)', () => {
    const terms = (p: string, r: string) => YEAR.filter((iso) => day(iso, p, { plain: false }).reasons.some((x) => x.includes(r) && x.includes('suits'))).length
    expect(terms('renovation', 'ทลิทโท')).toBeGreaterThan(10)
    expect(terms('emigrate', 'โจโร')).toBeGreaterThan(10)
    expect(terms('groundbreaking', 'ทลิทโท')).toBe(0)
    expect(terms('travel', 'โจโร')).toBe(0)
  })
  it('says that sources differ on a day that is both วันธงชัย and วันโลกาวินาศ', () => {
    for (const plain of [true, false]) {
      expect(day('2027-01-25', 'car', { plain }).warnings.join(' ')).toContain('Some websites call it a good day')
      expect(day('2027-01-25', 'car', { plain, lang: 'th' }).warnings.join(' ')).toContain('บางเว็บนับเป็นวันดี')
    }
    expect(day('2027-01-25').grade).toBe('Avoid')
  })
  it('tells of Tuesdays and Saturdays without counting them', () => {
    const note = (iso: string, p = 'wedding') => day(iso, p).notes?.find((n) => n.kind === 'weekday')
    const usable = YEAR.filter((iso) => day(iso, 'wedding').grade !== 'Avoid')
    for (const iso of usable) {
      const wd = new Date(`${iso}T00:00:00Z`).getUTCDay()
      if (note(iso)) expect([2, 6]).toContain(wd)
      // Saturday is วันอธิบดี until 15 April 2027, which cancels it; afterwards it isn't, and Tuesday is โลกาวินาศ.
      if (wd === 6) expect(!!note(iso), iso).toBe(iso >= '2027-04-16')
    }
    expect(usable.some((iso) => note(iso))).toBe(true)
    // The Saturday rule for a new home has its own line, and a trip is no ceremony.
    for (const iso of usable.filter((x) => new Date(`${x}T00:00:00Z`).getUTCDay() === 6)) for (const p of ['housewarming', 'travel']) expect(note(iso, p)).toBeUndefined()
    for (const id of HAPPY_EVENTS) expect(purposeById(id), id).toBeTruthy()
  })
})

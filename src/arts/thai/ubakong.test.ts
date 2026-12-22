// ยามอุบากอง (ROADMAP J66): the printed table, the published examples (docs/world-2026/arts/thaimore/
// calculation.md, section 6, and sources.md, section 8), and that it never moves a score.
import { describe, expect, it } from 'vitest'
import { findDays } from '../../calendar/gooddays/finder.ts'
import { gdPerson } from '../../calendar/gooddays/person.ts'
import { purposeById, PURPOSES } from '../../calendar/purposes.ts'
import { computeChart } from '../../chart/engine/chart.ts'
import { DEFAULT_FORM, formToInput } from '../../chart/formState.ts'
import { BANGKOK } from '../../core/time/index.ts'
import { SET_OUT_FOR } from './setOutNote.ts'
import { bothGood, boxOf, goodByDay, goodWatch, lateNight, nextFine, watchAt, watchesOf, type Mark } from './ubakong.ts'

const ELEVEN = ['travel', 'flight', 'boat', 'roadtrip', 'hiking', 'emigrate', 'car', 'vip', 'pitch', 'interview', 'visitfamily']
// 20 December 2026 is a Sunday.
const on = (weekday: number) => ({ year: 2026, month: 12, day: 20 + weekday })
const at = (h: number, m = 0) => h * 60 + m

/** As Tri Petch, ENNXO, Thairath, Puean Thae and Top Film print it, copied from sources.md section 3. */
const PRINTED = ['4X021', '14X02', '214X0', '0214X', 'X0214', '4X021', '14X02']
const SIGN: Record<string, Mark> = { 4: 'best', 2: 'good', 0: 'ordinary', 1: 'wait', X: 'skip' }

describe('the table', () => {
  it('has the 35 printed boxes, by day and again by night', () => {
    PRINTED.forEach((row, w) => {
      const want = [...row].map((c) => SIGN[c])
      expect([0, 1, 2, 3, 4].map((k) => boxOf(w, k))).toEqual(want)
      expect(watchesOf(on(w)).map((x) => x.mark)).toEqual([...want, ...want])
    })
  })
  it('gives the published examples', () => {
    const cases: [string, number, number, Mark][] = [
      ['Thairath, Sunday 10:00', 0, at(10), 'skip'],
      ['Tri Petch, Saturday 10:00', 6, at(10), 'best'],
      ['ENNXO, Friday 08:00', 5, at(8), 'best'],
      ['Kapook, Tuesday 18:30', 2, at(18, 30), 'good'],
      ['Kapook, Sunday 18:20', 0, at(18, 20), 'best'],
      ['Hora Khmer, Tuesday, the fifth watch by day', 2, at(17), 'ordinary'],
    ]
    for (const [name, w, minute, mark] of cases) expect(watchAt(on(w), minute).mark, name).toBe(mark)
  })
  it('changes the weekday at 06:00 and the watch on the minute', () => {
    // Before 06:00 on a Wednesday it is still Tuesday night, watch 4.
    expect(watchAt(on(3), at(2))).toMatchObject({ mark: 'skip', night: true, from: 72, to: 216 })
    // Monday 05:59 is Sunday night's last watch; 06:00 is Monday's first.
    expect(watchAt(on(1), at(5, 59))).toMatchObject({ mark: 'wait', night: true })
    expect(watchAt(on(1), at(6))).toMatchObject({ mark: 'wait', night: false, from: 360 })
    expect(watchAt(on(0), at(8, 23)).from).toBe(360)
    expect(watchAt(on(0), at(8, 24)).from).toBe(504)
    expect(watchAt(on(0), at(17, 59)).night).toBe(false)
    expect(watchAt(on(0), at(18)).night).toBe(true)
    // Midnight and 01:12, over the end of a year: 1 January 2027 is a Friday, so Thursday's night runs.
    const newYear = { year: 2027, month: 1, day: 1 }
    expect(watchAt(newYear, 0)).toMatchObject({ mark: boxOf(4, 2), to: 72 })
    expect(watchAt(newYear, 72)).toMatchObject({ mark: boxOf(4, 3), from: 72 })
  })
})

describe('what to suggest', () => {
  it('always finds a good and a fine time ahead, never late at night', () => {
    for (let w = 0; w < 7; w++)
      for (let m = 0; m < 1440; m += 12) {
        const g = goodWatch(on(w), m)
        expect(['best', 'good']).toContain(g.watch.mark)
        expect(lateNight(g.watch)).toBe(false)
        expect(g.watch.to).toBeGreaterThan(m)
        expect(g.now).toBe(g.watch.from <= m)
        const f = nextFine(on(w), m)
        expect(f.from).toBeGreaterThan(m)
        expect(lateNight(f)).toBe(false)
        expect(['best', 'good', 'ordinary']).toContain(f.mark)
      }
  })
  it('works the time out over the 06:00 change', () => {
    // Monday night ends with ● and Tuesday starts with ●●; Sunday night ends with ● and Monday starts with ● again.
    expect(nextFine(on(2), at(5)).from).toBe(at(6))
    expect(nextFine(on(1), at(5)).from).toBe(at(8, 24))
  })
  it('joins the two tables only where both call a time good', () => {
    // Tuesday: 06:00 to 08:24 good, 10:48 to 13:12 best.
    const slot = (from: number, to: number, rating: 'good' | 'poor') => ({ from, to, rating, label: '' })
    const slots = [slot(360, 450, 'good'), slot(450, 540, 'good'), slot(630, 720, 'good'), slot(720, 810, 'poor')]
    expect(bothGood(on(2), slots, false)).toEqual([{ from: 360, to: 504 }, { from: 648, to: 720 }])
    expect(bothGood(on(2), slots, true)[0].from).toBe(420)
    expect(bothGood(on(2), [slot(480, 520, 'good')], false)).toEqual([]) // 24 minutes is too short
  })
  it('has one best and one good time every day', () => {
    for (let w = 0; w < 7; w++) expect(goodByDay(on(w)).best.from).not.toBe(goodByDay(on(w)).good.from)
  })
})

describe('on Good days', () => {
  const person = gdPerson(computeChart(formToInput({ ...DEFAULT_FORM, name: 'Ann', date: '1994-04-15', time: '09:31', gender: 'female' })))
  const read = (id: string, days = 60, lang: 'en' | 'th' = 'en', who: typeof person | null = person) => findDays(['thai'], { purpose: purposeById(id)!, from: { year: 2027, month: 1, day: 1 }, days, person: who, place: BANGKOK, lang, plain: true })
  it('is told for its eleven purposes and no other', () => {
    expect(Object.keys(SET_OUT_FOR).sort()).toEqual([...ELEVEN].sort())
    for (const p of PURPOSES) for (const d of read(p.id, 2)) expect(!!d.arts[0].notes?.some((n) => n.kind === 'setout'), p.id).toBe(p.id in SET_OUT_FOR)
  })
  it('stays out of the reasons, the warnings and the best time', () => {
    for (const id of ELEVEN)
      for (const lang of ['en', 'th'] as const)
        for (const d of read(id, 30, lang)) {
          const a = d.arts[0]
          const rest = JSON.stringify({ ...a, notes: undefined })
          expect(rest).not.toMatch(/อุบากอง|08:24|10:48/)
          expect(a.notes!.map((n) => n.kind).filter((k) => k !== 'weekday')).toEqual(['setout'])
        }
  })
  it('gives the times, and says "if you have to" on a day to avoid', () => {
    const travel = read('travel')
    // Friday 1 January 2027: 06:00 is best and 13:12 good; waking hours start at 07:00.
    expect(travel[0].arts[0].notes![0].text).toContain('07:00–08:24 is best, then 13:12–15:36')
    for (const d of travel) expect(d.arts[0].notes![0].text.startsWith('If you have to')).toBe(d.grade === 'Avoid')
    expect(travel.some((d) => d.grade === 'Avoid')).toBe(true)
    expect(read('car', 60, 'th').some((d) => d.arts[0].notes![0].text.startsWith('ออกรถ'))).toBe(true)
  })
  it('reads the same for nobody', () => {
    for (const d of read('travel', 10, 'en', null)) expect(d.arts[0].notes).toHaveLength(1)
  })
})

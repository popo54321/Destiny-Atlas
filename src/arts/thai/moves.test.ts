// The moves of Rahu, Saturn and Jupiter (ROADMAP J77) against published dates: hora.in.th's three
// pages for the Thai calendar and farmkaset.one for ลาหิรี (docs/world-2026/core/thai.md, part 3).
import { describe, expect, it } from 'vitest'
import * as S from 'suriyayatra'
import { isoOf } from '../../core/time/date.ts'
import { houseFrom, isStrong, lahiriMoves, movesBetween, pairMoves, signNow, yearRole, MOVERS, type Mover } from '../planetMoves.ts'
import { thaiChart } from './thai.ts'
import { MOVE_TEXT } from './movesText.ts'
import { yearEvents } from './yearAhead.ts'
import { YA_WORDS } from '../../yearahead/words.ts'
import { gdPerson } from '../../calendar/gooddays/person.ts'
import { computeChart } from '../../chart/engine/chart.ts'

const day = (iso: string) => {
  const [year, month, d] = iso.split('-').map(Number)
  return { year, month, day: d }
}
const list = (planet: Mover, from: string, to: string) => movesBetween(day(from), day(to), [planet]).map((m) => `${isoOf(m.date)} ${m.time} ${m.to}${m.back ? ' back' : ''}`)

describe('the dates of the moves', () => {
  it('are the ones hora.in.th prints, to the minute', () => {
    expect(list('saturn', '2025-01-01', '2030-12-31')).toEqual(['2025-05-19 02:14 11', '2025-08-23 20:37 10 back', '2026-02-13 10:34 11', '2028-04-12 12:11 0', '2030-05-27 13:11 1'])
    expect(list('rahu', '2022-01-01', '2030-12-31')).toEqual(['2022-03-30 02:42 0', '2023-10-17 06:40 11', '2025-05-05 10:02 10', '2026-11-22 05:23 9', '2028-06-10 08:44 8', '2029-12-28 12:29 7'])
    expect(list('jupiter', '2025-01-01', '2030-12-31')).toEqual([
      '2025-05-13 23:08 2', '2025-10-02 20:08 3', '2025-12-23 07:54 2 back', '2026-05-31 22:03 3', '2026-10-20 08:08 4', '2027-02-09 10:25 3 back',
      '2027-06-23 21:20 4', '2027-11-14 20:32 5', '2028-03-16 00:35 4 back', '2028-07-20 03:51 5', '2028-12-13 20:01 6',
      // hora.in.th prints 14:14 here, the first of three crossings that afternoon; this is the last one. The day is the same.
      '2029-04-16 16:20 5 back',
      '2029-08-19 08:48 6', '2030-01-12 07:21 7', '2030-05-20 02:30 6 back', '2030-09-16 13:07 7',
    ])
  })
  it('found the quick way are the library’s own', () => {
    const [from, to] = [day('2000-01-01'), day('2040-12-31')]
    const own = S.ingresses([...MOVERS], from, to, { maxDays: 20_000 }).map((x) => `${x.body} ${(x.at.jdn - 2_440_588) * 1440 + x.at.minute - 402} ${x.to}`)
    expect(movesBetween(from, to).map((m) => `${m.planet} ${m.ms / 60_000} ${m.to}`).sort()).toEqual(own.sort())
  })
  it('by ลาหิรี are the ones sites of that school print', () => {
    const other = (p: Mover, from: string, to: string) => lahiriMoves(day(from), day(to), [p]).map((m) => `${isoOf(m.date)} ${m.to}`)
    expect(other('saturn', '2026-01-01', '2028-12-31')).toEqual(['2027-06-03 0', '2027-10-20 11', '2028-02-23 0'])
    expect(other('rahu', '2026-01-01', '2030-12-31')).toEqual(['2026-12-06 9', '2028-06-24 8', '2030-01-11 7'])
    expect(other('jupiter', '2026-01-01', '2028-03-31')).toEqual(['2026-06-02 3', '2026-10-31 4', '2027-01-25 3', '2027-06-26 4', '2027-11-26 5', '2028-02-28 4'])
  })
  it('are set side by side, and Saturn’s 2027 has no Thai date', () => {
    const years = [day('2026-05-01'), day('2027-12-31')] as const
    const pairs = pairMoves(movesBetween(...years), lahiriMoves(...years))
    expect(pairs.filter((p) => !p.thai).map((p) => `${p.lahiri!.planet} ${isoOf(p.lahiri!.date)}`)).toEqual(['saturn 2027-06-03', 'saturn 2027-10-20'])
    expect(pairs.filter((p) => !p.lahiri)).toEqual([])
  })
  it('agree with where the planet is just before and just after', () => {
    for (const m of movesBetween(day('2026-01-01'), day('2030-12-31'))) {
      expect(signNow(m.planet, m.ms)).toBe(m.to)
      expect(signNow(m.planet, m.ms - 86_400_000)).toBe(m.from)
    }
  })
})

describe('the parts of the chart', () => {
  it('for ลัคนาพฤษภ in พ.ศ. 2570, as worked out in the research', () => {
    const at = (iso: string, p: Mover) => houseFrom(1, signNow(p, Date.parse(`${iso}T05:00:00Z`)))
    expect([at('2027-01-05', 'rahu'), at('2027-01-05', 'saturn')]).toEqual([9, 11])
    expect(['2027-01-05', '2027-02-10', '2027-06-25', '2027-11-20'].map((d) => at(d, 'jupiter'))).toEqual([4, 3, 4, 5])
  })
  it('have a text for every planet and part in both languages, with nothing about death or illness', () => {
    for (const p of MOVERS) {
      expect(MOVE_TEXT[p]).toHaveLength(12)
      for (const x of MOVE_TEXT[p]) {
        expect(x.en && x.th).toBeTruthy()
        expect(`${x.en} ${x.th}`).not.toMatch(/death|die\b|ill\b|illness|sick|accident|ตาย|เสียชีวิต|ป่วย|ไข้|อุบัติเหตุ/)
        expect(x.th).not.toMatch(/[A-Za-z]/)
      }
    }
  })
  it('know the signs a planet is strong in', () => {
    expect(isStrong('jupiter', 3) && isStrong('rahu', 9)).toBe(true)
    expect(isStrong('jupiter', 4) || isStrong('saturn', 0)).toBe(false)
  })
})

describe('the year of life', () => {
  const chart = thaiChart(computeChart({ date: { year: 1994, month: 4, day: 15 }, time: { hour: 9, minute: 31 }, timeZone: 'Asia/Bangkok', latitude: 13.75, longitude: 100.5, gender: 'male' } as Parameters<typeof computeChart>[0]))
  it('names the planet to be careful with, until the next birthday', () => {
    for (let y = 2026; y < 2036; y++) {
      const on = { year: y, month: 12, day: 1 }
      const places = S.taksaTransitYear(chart.taksa['บริวาร'], S.runningAge(chart.birth, on)).places
      for (const p of MOVERS) {
        const n = { rahu: 8, saturn: 7, jupiter: 5 }[p]
        const role = yearRole(chart, p, on)
        expect(role?.role ?? null).toBe(places['กาลกิณี'] === n ? 'care' : places['ศรี'] === n ? 'lucky' : null)
        if (role) expect(role.until).toEqual({ year: y + 1, month: 4, day: 15 })
      }
    }
  })
  it('keeps a birthday on 29 February on 1 March in other years', () => {
    const leapling = computeChart({ date: day('2000-02-29'), time: { hour: 9, minute: 0 }, timeZone: 'Asia/Bangkok', latitude: 13.75, longitude: 100.5, gender: 'male', useTrueSolarTime: false, ziHourRule: 'next-day' })
    const dates = yearEvents(gdPerson(leapling), Date.UTC(2026, 11, 1), Date.UTC(2028, 11, 1), YA_WORDS.en).map((e) => isoOf(e.date))
    expect(dates).toEqual(expect.arrayContaining(['2027-03-01', '2028-02-29']))
    const until = (on: string) => MOVERS.flatMap((m) => yearRole(thaiChart(leapling), m, day(on)) ?? []).map((r) => isoOf(r.until))
    expect(until('2027-02-28')).toEqual(['2027-03-01'])
    expect(until('2027-03-01')).toEqual(['2028-02-29'])
  })
})

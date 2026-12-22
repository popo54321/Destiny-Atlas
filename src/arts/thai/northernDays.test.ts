// Northern Thai days (ROADMAP J57): days printed in the Lanna calendars of Chiang Mai University (CMU) and
// Rajamangala University of Technology Lanna (RL), and what the region setting does and doesn't change
// (docs/world-2026/arts/lanna/calculation.md section 7, sources.md sections 3 to 5, fit.md section 7).
import { afterEach, describe, expect, it, vi } from 'vitest'
vi.hoisted(() => {
  const m = new Map<string, string>()
  vi.stubGlobal('localStorage', { getItem: (k: string) => m.get(k) ?? null, setItem: (k: string, v: string) => void m.set(k, v), removeItem: (k: string) => void m.delete(k), clear: () => m.clear(), key: () => null, length: 0 })
})
import { run } from '../../calendar/gooddays/agree.ts'
import { findDays, type DayResult } from '../../calendar/gooddays/finder.ts'
import { gdPerson } from '../../calendar/gooddays/person.ts'
import type { DayCtx } from '../../calendar/gooddays/types.ts'
import { tradMonth } from '../../calendar/month/dates.ts'
import { purposeById, PURPOSES } from '../../calendar/purposes.ts'
import { computeChart } from '../../chart/engine/chart.ts'
import { DEFAULT_FORM, formToInput } from '../../chart/formState.ts'
import { addDays, BANGKOK, isoOf, type YMD } from '../../core/time/index.ts'
import { setThaiRegion } from '../../shared/thaiRegion/thaiRegion.ts'
import { notesTh } from '../../pages/gooddays/calendarFile.th.ts'
import { dayEvents } from '../../pages/gooddays/calendarFile.ts'
import { thaiExport } from './export.ts'
import { ISAN_PURPOSES } from './isanDays.ts'
import { NORTH_COUNTS, NORTH_PURPOSES, NORTH_TELLS, NORTH_WEDDINGS, NORTH_WORDS, northernDay } from './northernDays.ts'

const ann = gdPerson(computeChart(formToInput({ ...DEFAULT_FORM, name: 'Ann', date: '1994-04-15', time: '09:31', gender: 'male' })))
const read = (id: string, days = 60, over: Partial<Parameters<typeof findDays>[1]> = {}) => findDays(['thai'], { purpose: purposeById(id)!, from: { year: 2027, month: 1, day: 1 }, days, person: ann, place: BANGKOK, plain: true, lang: 'en', ...over })
const good = (d: DayResult) => d.grade === 'Good' || d.grade === 'Excellent'
const ymd = (s: string): YMD => ({ year: Number(s.slice(0, 4)), month: Number(s.slice(5, 7)), day: Number(s.slice(8)) })
const north = (s: string) => northernDay(ymd(s))
const every = (from: string, to: string) => {
  const out: YMD[] = []
  for (let d = ymd(from); isoOf(d) <= to; d = addDays(d, 1)) out.push(d)
  return out
}
afterEach(() => setThaiRegion(null))

describe('the days', () => {
  it.each([
    ['2022-02-16', 5, false], // RL22
    ['2022-03-08', 6, true], // RL22
    ['2025-01-08', 4, true], // CMU25, RL25
    ['2025-04-10', 7, true], // CMU25
    ['2025-06-25', 9, false], // the extra day
    ['2021-04-14', 8, true], // CMU21: New Year's first day is no exception
    ['2026-06-16', 10, true], // RL26, the first month 10
    ['2026-07-14', 10, true], // CMU26
    ['2026-07-15', 10, false], // the second month 10 begins
    ['2026-08-11', 10, true], // CMU26, RL26
    ['2026-08-14', 11, false], // month 11 begins
    ['2026-11-24', 2, true], // CMU26
    ['2026-12-22', 3, false], // CMU26, RL26
    ['2027-01-08', 4, true], // RL26
    ['2027-04-15', 7, true], // RL26
  ])('%s is in northern month %i as printed', (iso, month, free) => {
    expect(north(iso)).toMatchObject({ month, free })
  })
  it('follow the printed list through both tenth months of 2026', () => {
    const free = every('2026-06-15', '2026-08-13').filter((d) => northernDay(d).free).map(isoOf)
    expect(free).toEqual(['2026-06-16', '2026-06-23', '2026-06-30', '2026-07-07', '2026-07-14', '2026-07-21', '2026-07-28', '2026-08-04', '2026-08-11'])
  })
  it('never keep วันพญาวัน free of celebrations, as Chiang Mai’s calendars don’t', () => {
    for (const y of [2020, 2021, 2022, 2026]) expect(north(`${y}-04-16`)).toMatchObject({ newYear: true, free: false })
    expect(every('2027-01-01', '2027-12-31').filter((d) => northernDay(d).newYear)).toHaveLength(1)
  })
  it('give the wedding mark where Chiang Mai prints it and nowhere it leaves it off', () => {
    for (const d of ['2025-04-07', '2026-04-16', '2026-11-05']) expect(north(d).wedding, d).toBe(true)
    // On the list by the moon, but unmarked: วันเสีย, then the days it avoids for other reasons, then the day before New Year.
    for (const d of ['2025-04-10', '2026-07-21', '2026-08-11', '2026-07-26', '2026-10-06', '2026-01-28', '2026-02-12', '2026-04-15']) expect(north(d).wedding, d).toBe(false)
    // The research's count for the two years.
    expect(every('2025-01-01', '2026-12-31').filter((d) => northernDay(d).wedding)).toHaveLength(164)
  })
  it('place วันเก้ากอง by both counts', () => {
    expect(north('2025-04-02').noCremation).toBe('chiangmai') // CMU25
    expect(north('2026-11-05').noCremation).toBe('chiangmai') // CMU26
    expect(north('2022-02-08').noCremation).toBe('other') // RL22
    expect([north('2026-12-21').noCremation, north('2026-12-22').noCremation]).toEqual(['chiangmai', 'other']) // CMU26, RL26
  })
  it('come as often as the research found in 2027', () => {
    const y = every('2027-01-01', '2027-12-31').map(northernDay)
    expect([y.filter((d) => d.free).length, y.filter((d) => d.noCremation).length]).toEqual([93, 62])
  })
})

const NORTH = /[Nn]orthern|ทางเหนือ|ธรรมเนียมเหนือ|ปฏิทินเหนือ|วันเสีย|หัวเรียงหมอน|พญาวัน/
describe('with the north not chosen', () => {
  it('nothing about it shows, whether off or Isan, but for a cremation', () => {
    for (const r of [null, 'isan'] as const) {
      setThaiRegion(r)
      for (const p of PURPOSES.filter((x) => x.id !== 'cremation')) for (const lang of ['en', 'th'] as const) expect(JSON.stringify(read(p.id, 14, { lang })), p.id).not.toMatch(NORTH)
      expect(JSON.stringify([...tradMonth('thai', 2027, 1, 'th'), ...tradMonth('thai', 2027, 1, 'en')])).not.toMatch(NORTH)
      expect(thaiExport.dayFields + thaiExport.school(null as never)).not.toMatch(NORTH)
    }
  })
})

describe('with the north chosen', () => {
  it('counts for its own purposes only, tells for two, and says nothing for the rest', () => {
    const bare = (d: DayResult) => JSON.stringify({ ...d, arts: d.arts.map((a) => ({ ...a, notes: undefined })) })
    for (const p of PURPOSES) {
      setThaiRegion(null)
      const off = read(p.id, 31)
      setThaiRegion('chiangmai')
      read(p.id, 31).forEach((d, i) => {
        const a = d.arts[0]
        const n = northernDay(d.date)
        const note = a.notes?.find((x) => x.kind === 'north')
        if (NORTH_COUNTS.includes(p.id) && n.free) {
          expect(d.grade, `${p.id} ${d.iso}`).toBe('Avoid')
          expect(a.bans!.at(-1)).toContain('Northern custom: no celebrations')
          expect(note!.text).toContain('If you’ve already booked, go ahead')
        } else if (NORTH_WEDDINGS.includes(p.id) && n.wedding) {
          expect(a.reasons.some((r) => r.includes('Northern calendars suggest this day for weddings'))).toBe(true)
          // It never lifts a ban.
          if (off[i].arts[0].bans?.length) expect(d.grade).toBe('Avoid')
        } else {
          expect(bare(d), `${p.id} ${d.iso}`).toBe(bare(off[i]))
          expect(!!note, `${p.id} ${d.iso}`).toBe(NORTH_TELLS.includes(p.id) && n.free)
        }
      })
    }
  })
  it('gives two points at most for a wedding day that both lists name', () => {
    const off = read('wedding', 365)
    setThaiRegion('chiangmai')
    const seen = new Set<number>()
    read('wedding', 365).forEach((d, i) => {
      if (!northernDay(d.date).wedding || d.grade === 'Avoid') return
      const riang = off[i].arts[0].reasons.some((r) => r.includes('ดิถีเรียงหมอน'))
      const more = Math.round((d.arts[0].score - off[i].arts[0].score) * 10) / 10
      expect(more, d.iso).toBe(riang ? 0 : 2)
      seen.add(more)
    })
    expect(seen.size).toBe(2)
  })
  it('changes about as many days as the research measured', () => {
    const got = ['wedding', 'move', 'business', 'car', 'any'].map((id) => {
      setThaiRegion(null)
      const off = read(id, 365)
      setThaiRegion('chiangmai')
      const on = read(id, 365)
      return [on.filter((d, i) => d.grade !== off[i].grade).length, off.filter(good).length, on.filter(good).length, on.filter((d, i) => d.grade === 'Avoid' && good(off[i])).length]
    })
    expect(got).toMatchInlineSnapshot(`
      [
        [
          54,
          73,
          53,
          26,
        ],
        [
          46,
          64,
          44,
          20,
        ],
        [
          49,
          76,
          51,
          25,
        ],
        [
          50,
          75,
          53,
          22,
        ],
        [
          0,
          80,
          80,
          0,
        ],
      ]
    `)
  })
  it('says how to choose when central custom and the north differ', () => {
    setThaiRegion('chiangmai')
    // 12 August 2027: วันธงชัย by the central books, and kept free in the north.
    const aug = read('wedding', 1, { from: ymd('2027-08-12') })[0].arts[0]
    expect(aug.grade).toBe('Avoid')
    expect(aug.notes!.find((n) => n.kind === 'north')!.more).toContain('The central books call today good')
    const both = read('wedding', 365).filter((d) => d.arts[0].notes?.some((n) => n.text.includes('Central Thai custom avoids this day')))
    expect(both.length).toBeGreaterThan(0)
    for (const d of both) expect(northernDay(d.date).wedding).toBe(true)
  })
  it('reaches results already kept, at once, and goes into the export', () => {
    const date = ymd('2027-08-12')
    const ctx: DayCtx = { date, iso: isoOf(date), weekday: 4, purpose: purposeById('wedding')!, person: ann, place: BANGKOK, daytimeOnly: false, lang: 'th', plain: true }
    const kept = () => [JSON.stringify(run('thai', ctx, ctx.purpose)), JSON.stringify(tradMonth('thai', 2027, 8, 'th')[11])]
    const off = kept()
    setThaiRegion('chiangmai')
    for (const x of kept()) expect(x).toContain('ทางเหนือเว้นงานมงคล')
    expect(kept()[1]).toContain('วันเสีย เดือน 11 แบบเหนือ')
    expect(thaiExport.dayFields).toContain('Northern month')
    expect(thaiExport.school(null as never)).toContain('วันเสีย')
    setThaiRegion(null)
    expect(kept()).toEqual(off)
  })
  it('shares its purposes with Isan, so one fold serves both', () => {
    expect([...NORTH_PURPOSES].sort()).toEqual([...ISAN_PURPOSES].sort())
  })
})

describe('the cremation note', () => {
  const note = (d: DayResult) => d.arts[0].notes?.find((n) => n.kind === 'cremation')
  it('shows off or north, changes no grade, and goes away with Isan', () => {
    const off = read('cremation', 60)
    expect(off.filter(note).length).toBeGreaterThan(5)
    for (const d of off) expect(!!note(d), d.iso).toBe(!!northernDay(d.date).noCremation)
    expect(read('funeral', 60).map((d) => [d.grade, d.score])).toEqual(off.map((d) => [d.grade, d.score]))
    setThaiRegion('chiangmai')
    expect(JSON.stringify(read('cremation', 60))).toBe(JSON.stringify(off))
    setThaiRegion('isan')
    expect(read('cremation', 60).filter(note)).toEqual([])
  })
  it('is for that purpose alone', () => {
    for (const p of PURPOSES.filter((x) => x.id !== 'cremation')) expect(read(p.id, 31).some(note), p.id).toBe(false)
  })
  it('stays out of a calendar file, which people share', () => {
    const d = read('cremation', 60, { lang: 'th' }).find(note)!
    const e = read('cremation', 60).find(note)!
    const about = { purpose: purposeById('cremation')!, place: BANGKOK }
    expect(notesTh(d, about)).not.toContain('เก้ากอง')
    const file = dayEvents([e], { ...about, lang: 'en', waking: true, shape: 'day', key: 'thai' })[0].description
    expect(file).toContain('Thai')
    expect(file).not.toContain('kao kong')
  })
})

it('never uses a frightening word', () => {
  const said = JSON.stringify(NORTH_WORDS) + NORTH_WORDS.en.calendarTerm(1) + NORTH_WORDS.th.calendarTerm(1)
  expect(said).not.toMatch(/มัจจุ|วอดวาย|วันไหม้|วันเน่า|ปรัสสทา|พละสัททา|ห้าม|เผาศพ|ตาย|unlucky|danger|bad day|death|die/i)
})

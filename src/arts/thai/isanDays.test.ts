// Isan วันจม and วันฟู (ROADMAP J66): the table, the days the printed calendar for August 2022 marks, and
// what the region setting does and doesn't change (docs/world-2026/arts/thaimore/, rules.md section 3,
// calculation.md section 6, fit.md section 5).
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
import { KEYS } from '../../core/store/keys.ts'
import { addDays, BANGKOK, isoOf } from '../../core/time/index.ts'
import { memoBy } from '../../shared/agree/memo.ts'
import { getThaiRegion, setThaiRegion } from '../../shared/thaiRegion/thaiRegion.ts'
import { notesTh } from '../../pages/gooddays/calendarFile.th.ts'
import { thaiExport } from './export.ts'
import { ISAN_COUNTS, isanDay, ISAN_TELLS } from './isanDays.ts'
import { S } from './thai.ts'

const ann = gdPerson(computeChart(formToInput({ ...DEFAULT_FORM, name: 'Ann', date: '1994-04-15', time: '09:31', gender: 'male' })))
const read = (id: string, days = 60, over: Partial<Parameters<typeof findDays>[1]> = {}) => findDays(['thai'], { purpose: purposeById(id)!, from: { year: 2027, month: 1, day: 1 }, days, person: ann, place: BANGKOK, plain: true, lang: 'en', ...over })
const good = (d: DayResult) => d.grade === 'Good' || d.grade === 'Excellent'
afterEach(() => setThaiRegion(null))

describe('the days', () => {
  it('are the ones the printed Isan calendar marks in August 2022', () => {
    const marked = (kind: string) => Array.from({ length: 31 }, (_, i) => i + 1).filter((day) => isanDay({ year: 2022, month: 8, day }) === kind)
    expect(marked('chom')).toEqual([1, 8, 15, 22, 30])
    expect(marked('fu')).toEqual([4, 11, 18, 25])
  })
  it('follow the old rhyme for all twelve months', () => {
    // "เจียงศุกร์จันทร์ ยี่เสาร์คาร สามแปดทิตย์พุธ สี่เก้าจันทร์พหัส ห้าสิบคารศุกร์ หกสิบเอ็ดพุธเสาร์ เจ็ดสิบสองพหัสทิตย์"
    const RHYME: Record<number, [number, number]> = { 1: [5, 1], 2: [6, 2], 3: [0, 3], 8: [0, 3], 4: [1, 4], 9: [1, 4], 5: [2, 5], 10: [2, 5], 6: [3, 6], 11: [3, 6], 7: [4, 0], 12: [4, 0] }
    let chom = 0
    for (let d = { year: 2026, month: 1, day: 1 }; d.year < 2036; d = addDays(d, 1)) {
      const [c, f] = RHYME[S.toThaiLunar(d).month]
      const w = S.weekday(d)
      expect(isanDay(d), isoOf(d)).toBe(w === c ? 'chom' : w === f ? 'fu' : null)
      if (w === c) chom++
    }
    expect(chom).toBe(518) // the research's count for 2026 to 2035
  })
  it('counts a second eighth month as the eighth', () => {
    const d = { year: 2026, month: 8, day: 2 }
    expect(S.toThaiLunar(d)).toMatchObject({ month: 8, secondEighth: true })
    expect(isanDay(d)).toBe('chom')
    expect(isanDay({ year: 2027, month: 8, day: 1 })).toBe('chom')
  })
})

describe('with the setting off', () => {
  it('nothing about Isan shows, for any purpose', () => {
    for (const p of PURPOSES) for (const lang of ['en', 'th'] as const) expect(JSON.stringify(read(p.id, 7, { lang })), p.id).not.toMatch(/Isan|อีสาน|วันจม|วันฟู/)
    expect(JSON.stringify(tradMonth('thai', 2027, 1, 'th'))).not.toMatch(/อีสาน/)
    expect(thaiExport.dayFields + thaiExport.school(null as never)).not.toMatch(/Isan/)
  })
  it('is how it starts, and any value this version doesn’t know means off', () => {
    expect(getThaiRegion()).toBeNull()
    for (const v of ['tailue', '', 'x']) {
      localStorage.setItem(KEYS.thaiRegion, v)
      expect(getThaiRegion()).toBeNull()
    }
    setThaiRegion('isan')
    expect(localStorage.getItem('bazi.thaiRegion.v1')).toBe('isan')
    setThaiRegion(null)
    expect(localStorage.getItem('bazi.thaiRegion.v1')).toBeNull()
  })
})

describe('with Isan chosen', () => {
  it('counts for its eleven purposes only, tells for six, and says nothing for the rest', () => {
    const bare = (d: DayResult) => JSON.stringify({ ...d, arts: d.arts.map((a) => ({ ...a, notes: undefined })) })
    for (const p of PURPOSES) {
      setThaiRegion(null)
      const off = read(p.id, 31)
      setThaiRegion('isan')
      const on = read(p.id, 31)
      const isan = on.map((d) => isanDay(d.date))
      on.forEach((d, i) => {
        const a = d.arts[0]
        if (ISAN_COUNTS.includes(p.id)) {
          if (isan[i] === 'chom') {
            expect(d.grade, `${p.id} ${d.iso}`).toBe('Avoid')
            expect(a.bans!.at(-1)).toContain('Isan custom: no celebrations')
            expect(a.notes!.find((n) => n.kind === 'isan')!.text).toContain('If you’ve already booked, go ahead')
          } else if (isan[i] === 'fu') {
            expect(a.reasons.some((r) => r.includes('Isan custom: good for celebrations'))).toBe(true)
            // It never lifts a ban.
            if (off[i].arts[0].bans?.length) expect(d.grade).toBe('Avoid')
          } else expect(JSON.stringify(d)).toBe(JSON.stringify(off[i]))
        } else {
          expect(bare(d), `${p.id} ${d.iso}`).toBe(bare(off[i]))
          expect(!!a.notes?.some((n) => n.kind === 'isan')).toBe(ISAN_TELLS.includes(p.id) && !!isan[i])
        }
      })
    }
  })
  it('changes the grades the research measured for Po in 2027', () => {
    const got = ['wedding', 'move', 'business'].map((id) => {
      setThaiRegion(null)
      const off = read(id, 365)
      setThaiRegion('isan')
      const on = read(id, 365)
      return [on.filter((d, i) => d.grade !== off[i].grade).length, off.filter(good).length, on.filter(good).length, on.filter((d, i) => d.grade === 'Avoid' && good(off[i])).length]
    })
    // Counted again when the lucky lunar days got their own weights (ROADMAP J69): more days are good, and
    // Isan customs still change about as many. The research's own numbers were for one point each.
    // And again when the Moon was judged at the time the day gives (ROADMAP J80): more good days once more.
    expect(got).toEqual([
      [29, 84, 82, 7],
      [27, 79, 75, 9],
      [29, 90, 89, 9],
    ])
  })
  it('says how to choose when the central books and Isan differ', () => {
    setThaiRegion('isan')
    const days = read('wedding', 365)
    const central = days.filter((d) => d.arts[0].notes?.some((n) => n.more?.includes('วันธงชัย')))
    expect(central.length).toBeGreaterThan(0)
    for (const d of central) expect([isanDay(d.date), S.thaiDayRules(d.date).kala.includes('thongchai')]).toEqual(['chom', true])
    const skips = days.filter((d) => d.arts[0].notes?.some((n) => n.text.startsWith('The Isan books call today good')))
    expect(skips.length).toBeGreaterThan(0)
    for (const d of skips) expect([isanDay(d.date), d.grade]).toEqual(['fu', 'Avoid'])
  })
  it('always names the book beside วันจม and วันฟู', () => {
    setThaiRegion('isan')
    for (const lang of ['en', 'th'] as const)
      for (const plain of [true, false])
        for (const d of read('wedding', 60, { lang, plain })) {
          const lines = [...d.arts[0].reasons, ...d.arts[0].warnings, ...(d.arts[0].notes ?? []).flatMap((n) => [n.text, n.more ?? ''])]
          for (const x of lines) if (/วันจม|วันฟู|wan chom|wan fu/.test(x)) expect(x).toMatch(/Isan|อีสาน/)
          expect(lines.filter((x) => /Isan|อีสาน/.test(x)).join()).not.toMatch(/ล่มจม|หายนะ|วอดวาย|ruin of|unlucky/)
        }
  })
  it('reaches results already kept, at once', () => {
    // 1 August 2027 is a วันจม.
    const date = { year: 2027, month: 8, day: 1 }
    const ctx: DayCtx = { date, iso: isoOf(date), weekday: 0, purpose: purposeById('wedding')!, person: ann, place: BANGKOK, daytimeOnly: false, lang: 'th', plain: true }
    const kept = () => [JSON.stringify(run('thai', ctx, ctx.purpose)), JSON.stringify(tradMonth('thai', 2027, 8, 'th')[0]), memoBy(ann, 'test', () => String(getThaiRegion()))]
    const off = kept()
    setThaiRegion('isan')
    const on = kept()
    for (const i of [0, 1]) {
      expect(off[i]).not.toContain('อีสาน')
      expect(on[i]).toContain('ตำราอีสาน: เว้นงานมงคล')
    }
    expect([off[2], on[2]]).toEqual(['null', 'isan'])
    setThaiRegion(null)
    expect(kept()).toEqual(off)
  })
  it('goes into the calendar file and the export', () => {
    setThaiRegion('isan')
    const d = read('wedding', 31, { lang: 'th' }).find((x) => isanDay(x.date) === 'fu' && x.grade !== 'Avoid')!
    expect(d.arts[0].reasons.join()).toContain('ตำราอีสาน: เหมาะกับงานมงคล')
    expect(notesTh(d, { purpose: purposeById('wedding')!, place: BANGKOK })).toBeTruthy()
    expect(thaiExport.dayFields).toContain('Isan day')
    expect(thaiExport.school(null as never)).toContain('ตำราอีสาน')
  })
})

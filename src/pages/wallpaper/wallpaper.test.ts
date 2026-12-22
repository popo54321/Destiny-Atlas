// The lucky wallpaper (ROADMAP J40): colours from the person's own lucky ones, the phone's size,
// and the same picture for the same choices.
import { describe, expect, it } from 'vitest'
import { ORDER } from '../../arts/base.ts'
import { DEFAULT_FORM } from '../../chart/formState.ts'
import { personLuck } from '../../lucky/forPerson.ts'
import { chartFor } from '../../people/personChart.ts'
import { colourChoices, lightness, mix, paintOf } from './colours.ts'
import { SETS, clashes, setsOn } from './sets.ts'
import { USUAL, dotRows, scatter, wallpaperSize } from './draw.ts'

const chart = chartFor({ ...DEFAULT_FORM, date: '1988-05-17', time: '09:30' }).chart!

describe('the colours', () => {
  it('are the lucky ones, never one that art says to avoid', () => {
    const list = colourChoices(chart, ORDER.culture)
    expect(list.length).toBeGreaterThan(3)
    expect(new Set(list.map((c) => c.id)).size).toBe(list.length)
    for (const a of personLuck(chart, ORDER.culture)) {
      const avoid = a.rows.filter((r) => r.avoid).flatMap((r) => r.colours.map((c) => c.hex))
      for (const c of list.filter((x) => x.art === a.art)) for (const x of c.colours) expect(avoid).not.toContain(x.hex)
    }
  })
  it('follow What to see', () => {
    expect(new Set(colourChoices(chart, ['thai']).map((c) => c.art))).toEqual(new Set(['thai']))
  })
  it('stay visible for white and for black', () => {
    expect(mix('#000000', '#ffffff', 0.5)).toBe('#808080')
    const white = paintOf(['#ffffff'])
    expect(lightness(white.sky[1]) - lightness(white.inks[0])).toBeGreaterThan(0.08)
    const black = paintOf(['#111111'])
    expect(lightness(black.sky[1])).toBeLessThan(0.45)
    expect(lightness(black.inks[0]) - lightness(black.sky[0])).toBeGreaterThan(0.2)
  })
})

describe('the size', () => {
  it('is the phone’s own screen, upright, and a usual phone on a computer', () => {
    expect(wallpaperSize({ width: 390, height: 844 }, 3, true)).toEqual({ width: 1170, height: 2532 })
    expect(wallpaperSize({ width: 844, height: 390 }, 3, true)).toEqual({ width: 1170, height: 2532 })
    expect(wallpaperSize({ width: 1920, height: 1080 }, 1, false)).toEqual(USUAL)
    expect(wallpaperSize({ width: 500, height: 1200 }, 4, true).height).toBe(4096)
  })
})

describe('the pattern', () => {
  it('comes out the same each time, changes when asked, and keeps every shape on the picture', () => {
    const a = scatter(USUAL, 2, 1)
    expect(scatter(USUAL, 2, 1)).toEqual(a)
    expect(scatter(USUAL, 2, 2)).not.toEqual(a)
    for (const s of a) {
      expect(s.x - s.r).toBeGreaterThanOrEqual(0)
      expect(s.x + s.r).toBeLessThanOrEqual(USUAL.width)
      expect(s.ink).toBeLessThan(2)
    }
  })
})

describe('the colours that are nobody’s own luck (J107)', () => {
  const NONE = { year: 2027, month: 6, day: 1 }
  it('have seven days in every week list, both languages and a source', () => {
    expect(new Set(SETS.map((s) => s.id)).size).toBe(SETS.length)
    for (const s of SETS) {
      if (s.kind === 'week') expect(s.week, s.id).toHaveLength(7)
      else expect(s.colours.length, s.id).toBeGreaterThan(0)
      expect(s.origins.length).toBeGreaterThan(0)
      expect(s.sources.every((x) => x.url?.startsWith('https://')) && s.sources.length > 0, s.id).toBe(true)
      for (const x of [s.names, s.note, ...(s.kind === 'week' ? s.week : s.colours).map((c) => c.name)]) {
        expect(x.en && x.th, s.id).toBeTruthy()
        expect(x.th!.replace('ค.ศ.', ''), s.id).not.toMatch(/[a-z]/i)
        expect(x.en, s.id).not.toMatch(/lucky/i)
      }
    }
  })
  it('puts the reader’s own peoples first, then the festival that comes next', () => {
    const ids = (month: number, shown: Parameters<typeof setsOn>[1] = []) => setsOn({ ...NONE, month }, shown).filter((s) => s.kind === 'festival').map((s) => s.id)
    expect(ids(12)[0]).toBe('new-year-yellow')
    expect(ids(2)[0]).toBe('march-thread')
    expect(ids(12, ['thai', 'chinese'])[0]).toBe('chinese-new-year')
    expect(setsOn(NONE, ['khmer'])[0].id).toBe('khmer-week')
  })
  it('offers Navaratri’s colours only around Navaratri: 30 September to 9 October 2027', () => {
    const has = (month: number, day: number) => setsOn({ year: 2027, month, day }, []).some((s) => s.id === 'navaratri-days')
    expect(has(6, 1)).toBe(false)
    expect(has(9, 15)).toBe(false)
    expect(has(9, 16)).toBe(true)
    expect(has(10, 5)).toBe(true)
    expect(has(10, 20)).toBe(false)
  })
  it('knows when a colour is the one a Thai reader skips: Friday’s blue for someone born on a Sunday', () => {
    const khmer = SETS.find((s) => s.id === 'khmer-week')!
    const born = chartFor({ ...DEFAULT_FORM, date: '1988-05-15', time: '09:30' }).chart!
    const avoid = personLuck(born, ['thai'])[0].rows.find((r) => r.avoid)!.numbers![0]
    if (khmer.kind !== 'week') throw new Error('a week list')
    expect(khmer.week.map((c) => clashes([c], avoid))).toEqual([false, false, false, false, false, true, false])
  })
  it('draws dots in even rows, all on the picture', () => {
    for (const seed of [1, 2, 3]) {
      const dots = dotRows(USUAL, 2, seed)
      expect(new Set(dots.map((d) => d.x)).size).toBe(5 + (seed % 3))
      expect(dots.every((d) => d.x - d.r >= 0 && d.x + d.r <= USUAL.width && d.ink < 2)).toBe(true)
    }
  })
})

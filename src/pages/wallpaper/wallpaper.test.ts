// The lucky wallpaper (ROADMAP J40): colours from the person's own lucky ones, the phone's size,
// and the same picture for the same choices.
import { describe, expect, it } from 'vitest'
import { ORDER } from '../../arts/base.ts'
import { DEFAULT_FORM } from '../../chart/formState.ts'
import { personLuck } from '../../lucky/forPerson.ts'
import { chartFor } from '../../people/personChart.ts'
import { colourChoices, lightness, mix, paintOf } from './colours.ts'
import { USUAL, scatter, wallpaperSize } from './draw.ts'

const chart = chartFor({ ...DEFAULT_FORM, date: '1988-05-17', time: '09:30' }, 'next-day').chart!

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

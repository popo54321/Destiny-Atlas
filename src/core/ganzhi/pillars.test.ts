import { describe, expect, it } from 'vitest'
import { Solar } from 'lunar-typescript'
import { BRANCHES, clashes, yearPillar } from './index.ts'

describe('pillar sums', () => {
  it('gives the pillar of every year as lunar-typescript does', () => {
    for (let y = 1600; y < 2400; y++) {
      const p = yearPillar(y)
      expect(p.stem + p.branch, String(y)).toBe(Solar.fromYmd(y, 7, 1).getLunar().getYearInGanZhiExact())
    }
  })
  it('counts back past year 4', () => {
    expect(yearPillar(4)).toEqual({ stem: '甲', branch: '子' })
    expect(yearPillar(3)).toEqual({ stem: '癸', branch: '亥' })
  })
  it('clashes the branches six apart, either way round', () => {
    BRANCHES.forEach((a, i) => BRANCHES.forEach((b, j) => expect(clashes(a, b)).toBe(Math.abs(i - j) === 6)))
  })
})

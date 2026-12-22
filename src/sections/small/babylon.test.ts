import { describe, expect, it } from 'vitest'
import type { YMD } from '../../core/time/date.ts'
import { _monthStartAfter, BABYLON_DAYS, BABYLON_TASKS, babylonianDay, babylonLuck } from './babylon.ts'

const DAY = 86_400_000
const at = (iso: string) => {
  const [year, month, day] = iso.split('-').map(Number)
  return babylonianDay({ year, month, day })
}
const ofJd = (jd: number): YMD => {
  const t = new Date((jd - 2440588) * DAY)
  return { year: t.getUTCFullYear(), month: t.getUTCMonth() + 1, day: t.getUTCDate() }
}

// Month starts from Parker and Dubberstein's table as R. H. van Gent gives it, as Julian days: every 217th
// of the 8,670 months, from 626 BC to AD 60. Of every seventh month, 1,161 of 1,239 are exact.
const STARTS = [1492871, 1499279, 1505688, 1512095, 1518504, 1524911, 1531320, 1537728, 1544136, 1550545, 1556953, 1563361, 1569769, 1576177, 1582585, 1588993, 1595402, 1601809, 1608218, 1614626, 1621035, 1627442, 1633851, 1640259, 1646667, 1653075, 1659483, 1665892, 1672299, 1678708, 1685115, 1691524, 1697931, 1704340, 1710748, 1717156, 1723565, 1729972, 1736381, 1742789]

describe('the Babylonian calendar', () => {
  it('begins the months with the published table, or a day beside it', () => {
    const off = STARTS.map((jd) => Math.abs(_monthStartAfter((jd - 2440588 - 8) * DAY) - (jd - 2440588)))
    expect(Math.max(...off)).toBeLessThanOrEqual(1)
    expect(off.filter((d) => d === 0).length).toBe(35)
  })
  it('puts 1 Nisannu of the Seleucid era on 3 April 311 BC, and a dated eclipse on its day', () => {
    expect(babylonianDay(ofJd(1607923))).toMatchObject({ month: 1, day: 1 }) // 3 April 311 BC, van Gent
    expect(babylonianDay(ofJd(1600788))).toMatchObject({ month: 6, day: 13 }) // 20 September 331 BC, the eclipse before Gaugamela
  })
  it('starts the year at the March equinox and gives some years a thirteenth month', () => {
    expect(at('2026-12-22')).toMatchObject({ month: 10, day: 12, edge: false, end: { year: 2027, month: 1, day: 9 } })
    let extra = 0
    for (let y = 2020; y < 2039; y++) if (babylonianDay({ year: y, month: 3, day: 19 }).month === 13) extra++
    // Seven extra months in nineteen years, as the old cycle has.
    expect(extra).toBe(7)
  })
})

describe('the good days', () => {
  it('has the tablet’s 157 days, and calls no other day bad', () => {
    expect(BABYLON_DAYS.map((m) => m.length)).toEqual([9, 15, 12, 12, 7, 14, 17, 15, 12, 14, 14, 16])
    expect(babylonLuck({ month: 1, day: 4 })).toBe('midday')
    expect(babylonLuck({ month: 1, day: 5 })).toBe('unlisted')
    expect(babylonLuck({ month: 12, day: 15 })).toBe('damaged')
    expect(babylonLuck({ month: 13, day: 1 })).toBe('extra')
  })
  it('leaves weddings, births, courts and the rest out of the work of the month', () => {
    expect(BABYLON_TASKS.map((t) => t.task.en).join()).not.toMatch(/wed|marr|bride|birth|baby|grave|court|demon|ill/i)
  })
})

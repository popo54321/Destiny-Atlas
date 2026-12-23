import { planetHours, sunDay } from '../../calendar/gooddays/sun.ts'
import { BANGKOK } from '../../core/time/index.ts'
import { describe, expect, it } from 'vitest'
import { eventsBetween, retroPeriods, westernMonth } from './westernDays.ts'

describe('Western calendar', () => {
  it('lists a month of days with moon phases and sign changes', () => {
    const t = Date.now()
    const m = westernMonth(2026, 12)
    expect(m).toHaveLength(31)
    const phases = m.flatMap((d) => d.events.filter((e) => e.kind === 'phase'))
    expect(phases.length).toBeGreaterThanOrEqual(3)
    expect(m.flatMap((d) => d.events).some((e) => e.kind === 'ingress' && e.body === 'Sun' && e.to === 'Capricorn')).toBe(true)
    expect(Date.now() - t).toBeLessThan(3000)
  })
  it('finds Mercury retrograde about three times a year', () => {
    const merc = retroPeriods(2026).filter((r) => r.body === 'Mercury')
    expect(merc.length).toBeGreaterThanOrEqual(3)
    expect(merc.length).toBeLessThanOrEqual(4)
  })
  it('finds eclipses', () => {
    const ev = eventsBetween(new Date(Date.UTC(2026, 0, 1)), new Date(Date.UTC(2027, 0, 1)), false)
    expect(ev.filter((e) => e.kind === 'eclipse').length).toBeGreaterThanOrEqual(4)
  })
  it('works out planetary hours from sunrise', () => {
    const h = planetHours(sunDay({ year: 2026, month: 12, day: 13 }, BANGKOK), 0) // a Sunday
    expect(h.map((x) => x.ruler).slice(0, 8)).toEqual(['Sun', 'Venus', 'Mercury', 'Moon', 'Saturn', 'Jupiter', 'Mars', 'Sun'])
    expect([h.length, h[12].index, h[12].night, h[12].ruler]).toEqual([24, 1, true, 'Jupiter'])
  })
})

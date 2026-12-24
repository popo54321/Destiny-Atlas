// The feng shui compass (J9): sensor readings to a heading, a heading to the 24 mountains, the front
// and back of a house, the iPhone and Android paths, the fallback when there is no compass, and that
// the house reading is the Flying Stars art's own chart.
import { describe, expect, it, vi } from 'vitest'
import { natalChart, mountainByZh } from '../../arts/flyingstars/flyingstars.ts'
import { readSectors } from '../../arts/flyingstars/home.ts'
import { computeChart } from '../../chart/engine/chart.ts'
import { facingFrom, headingFrom, isFlat, needsCalibration, norm360, roundHalf, sittingFrom, smoothHeading } from './heading.ts'
import { allMountains, houseAnswer, houseSections, mountainOf, periodFor } from './reading.ts'
import { startCompass, type CompassFix, type CompassStatus, type CompassWindow } from './sensor.ts'

/** Rows SE S SW / E C W / NE N NW, each palace as mountain, base and facing star (as in flyingstars.test.ts). */
const ORDER = ['SE', 'S', 'SW', 'E', 'C', 'W', 'NE', 'N', 'NW'] as const
const digits = (c: ReturnType<typeof natalChart>) => ORDER.map((p) => `${c.mountainStars[p]}${c.base[p]}${c.facingStars[p]}`).join(' ')

describe('heading to the 24 mountains', () => {
  it('puts each bearing in its 15° slice', () => {
    const at = (d: number) => mountainOf(d, 'en')
    expect(at(0).zh).toBe('子')
    expect(at(7.4).zh).toBe('子')
    expect(at(7.5).zh).toBe('癸')
    expect(at(352.5).zh).toBe('子')
    expect(at(352.4).zh).toBe('壬')
    expect(at(180).zh).toBe('午')
    expect(at(172.5).zh).toBe('午')
    expect(at(187.5).zh).toBe('丁')
    expect(at(181)).toMatchObject({ zh: '午', dir: 'south', slice: 2, code: 'S2', from: 172.5, to: 187.5 })
    expect(at(45)).toMatchObject({ zh: '艮', dir: 'north-east', slice: 2 })
    expect(at(-15).zh).toBe(at(345).zh)
  })
  it('lists all 24 in compass order, each slice holding its own middle', () => {
    const all = allMountains('en')
    expect(all.map((m) => m.zh).join('')).toBe('壬子癸丑艮寅甲卯乙辰巽巳丙午丁未坤申庚酉辛戌乾亥')
    for (const m of all) {
      expect(mountainOf(m.centre, 'en').index).toBe(m.index)
      expect(norm360(m.to - m.from)).toBe(15)
    }
    expect(allMountains('th')[13]).toMatchObject({ zh: '午', dir: 'ใต้', slice: 2 })
  })
})

describe('front and back', () => {
  it('reads the front from the doorway and turns a reading from inside round', () => {
    expect(facingFrom(180, 'front')).toBe(180)
    expect(facingFrom(0, 'back')).toBe(180)
    expect(facingFrom(300, 'back')).toBe(120)
    expect(sittingFrom(180)).toBe(0)
    expect(sittingFrom(10)).toBe(190)
    expect(mountainOf(sittingFrom(facingFrom(181, 'front')), 'en').zh).toBe('子')
  })
  it('rounds to the half degree the house chart takes', () => {
    expect(roundHalf(181.2)).toBe(181)
    expect(roundHalf(181.3)).toBe(181.5)
    expect(roundHalf(359.9)).toBe(0)
  })
})

describe('sensor readings to a heading', () => {
  it('takes the iPhone heading as it is, turned with the screen', () => {
    expect(headingFrom({ alpha: 10, beta: 0, gamma: 0, webkitCompassHeading: 90 })).toBe(90)
    expect(headingFrom({ alpha: null, beta: 0, gamma: 0, webkitCompassHeading: 350 }, 90)).toBe(80)
  })
  it('turns Android’s absolute alpha (anticlockwise) into a clockwise heading', () => {
    expect(headingFrom({ alpha: 90, beta: 0, gamma: 0, absolute: true })).toBe(270)
    expect(headingFrom({ alpha: 0, beta: 0, gamma: 0, absolute: true })).toBe(0)
    expect(headingFrom({ alpha: 180, beta: 0, gamma: 0, absolute: true }, 90)).toBe(270)
  })
  it('gives nothing for a reading with no north in it', () => {
    expect(headingFrom({ alpha: 90, beta: 0, gamma: 0, absolute: false })).toBeNull()
    expect(headingFrom({ alpha: 90, beta: 0, gamma: 0 })).toBeNull()
    expect(headingFrom({ alpha: null, beta: null, gamma: null, absolute: true })).toBeNull()
  })
  it('notices a tilted phone and an unsure compass', () => {
    expect(isFlat({ alpha: 0, beta: 5, gamma: -10 })).toBe(true)
    expect(isFlat({ alpha: 0, beta: 80, gamma: 0 })).toBe(false)
    expect(needsCalibration({ alpha: 0, beta: 0, gamma: 0, webkitCompassAccuracy: -1 })).toBe(true)
    expect(needsCalibration({ alpha: 0, beta: 0, gamma: 0, webkitCompassAccuracy: 30 })).toBe(true)
    expect(needsCalibration({ alpha: 0, beta: 0, gamma: 0, webkitCompassAccuracy: 10 })).toBe(false)
    expect(needsCalibration({ alpha: 0, beta: 0, gamma: 0 })).toBe(false)
  })
  it('steadies the needle the short way round north', () => {
    expect(smoothHeading(null, 370)).toBe(10)
    expect(smoothHeading(350, 10, 0.5)).toBe(0)
    expect(smoothHeading(10, 350, 0.5)).toBe(0)
    expect(smoothHeading(100, 120, 0.5)).toBe(110)
  })
})

/** A made-up window: events are fired by hand, the timer runs when `tick` is called. */
function fakeWindow(o: { permission?: 'granted' | 'denied' | 'throws'; absoluteEvent?: boolean; noSensor?: boolean } = {}) {
  const listeners = new Map<string, Set<(e: Event) => void>>()
  let timer: (() => void) | null = null
  const DOE: Record<string, unknown> = {}
  if (o.permission === 'throws')
    DOE.requestPermission = () => {
      throw new Error('not from a tap')
    }
  else if (o.permission) DOE.requestPermission = vi.fn(() => Promise.resolve(o.permission))
  const win: CompassWindow = {
    addEventListener: (t, fn) => {
      if (!listeners.has(t)) listeners.set(t, new Set())
      listeners.get(t)!.add(fn)
    },
    removeEventListener: (t, fn) => listeners.get(t)?.delete(fn),
    setTimeout: (fn) => {
      timer = fn
      return 1
    },
    clearTimeout: () => {
      timer = null
    },
    ...(o.noSensor ? {} : { DeviceOrientationEvent: DOE }),
    ...(o.absoluteEvent ? { ondeviceorientationabsolute: null } : {}),
    screen: { orientation: { angle: 0 } },
  }
  const fire = (type: string, e: Record<string, unknown>) => {
    for (const fn of listeners.get(type) ?? []) fn({ alpha: null, beta: 0, gamma: 0, ...e } as unknown as Event)
  }
  const count = () => [...listeners.values()].reduce((n, s) => n + s.size, 0)
  return { win, fire, count, tick: () => timer?.(), DOE }
}

function run(win: CompassWindow) {
  const statuses: CompassStatus[] = []
  const fixes: CompassFix[] = []
  const stop = startCompass({ win, onStatus: (s) => statuses.push(s), onFix: (f) => fixes.push(f) })
  return { statuses, fixes, stop }
}
const flush = () => new Promise((r) => setTimeout(r, 0))

describe('the sensor', () => {
  it('reads Android’s absolute event and ignores the relative one', () => {
    const f = fakeWindow({ absoluteEvent: true })
    const r = run(f.win)
    expect(r.statuses).toEqual(['waiting'])
    f.fire('deviceorientation', { alpha: 30, absolute: false })
    expect(r.fixes).toEqual([])
    f.fire('deviceorientationabsolute', { alpha: 90, absolute: true })
    expect(r.statuses).toEqual(['waiting', 'live'])
    expect(r.fixes).toEqual([{ heading: 270, flat: true, calibrate: false }])
    f.tick()
    expect(r.statuses).toEqual(['waiting', 'live'])
    r.stop()
    expect(f.count()).toBe(0)
  })
  it('asks the iPhone for permission first, then reads webkitCompassHeading', async () => {
    const f = fakeWindow({ permission: 'granted' })
    const r = run(f.win)
    expect(f.DOE.requestPermission).toHaveBeenCalledTimes(1)
    expect(r.statuses).toEqual(['asking'])
    expect(f.count()).toBe(0)
    await flush()
    expect(r.statuses).toEqual(['asking', 'waiting'])
    f.fire('deviceorientation', { alpha: 12, webkitCompassHeading: 181.5, webkitCompassAccuracy: -1, beta: 70 })
    expect(r.statuses.at(-1)).toBe('live')
    expect(r.fixes[0]).toEqual({ heading: 181.5, flat: false, calibrate: true })
    r.stop()
    expect(f.count()).toBe(0)
  })
  it('says so when the iPhone answer is no, or the question can’t be asked', async () => {
    const no = fakeWindow({ permission: 'denied' })
    const a = run(no.win)
    await flush()
    expect(a.statuses).toEqual(['asking', 'denied'])
    expect(no.count()).toBe(0)
    const bad = fakeWindow({ permission: 'throws' })
    const b = run(bad.win)
    await flush()
    expect(b.statuses).toEqual(['asking', 'denied'])
  })
  it('falls back when there is no sensor at all', () => {
    const r = run(fakeWindow({ noSensor: true }).win)
    expect(r.statuses).toEqual(['none'])
  })
  it('gives up after the wait on a computer that never sends a reading', () => {
    const f = fakeWindow()
    const r = run(f.win)
    f.fire('deviceorientation', { alpha: null }) // desktop Chrome's one empty event
    f.tick()
    expect(r.statuses).toEqual(['waiting', 'none'])
    expect(r.fixes).toEqual([])
  })
  it('tells a phone with no north apart from one with no sensor', () => {
    const f = fakeWindow()
    const r = run(f.win)
    f.fire('deviceorientation', { alpha: 40, absolute: false })
    f.tick()
    expect(r.statuses).toEqual(['waiting', 'relative'])
  })
})

describe('the house reading is the Flying Stars chart', () => {
  it('matches the art’s own chart for any direction and period', () => {
    for (const [deg, period] of [[180, 9], [43, 8], [271.5, 7], [7, 9]] as const) {
      const a = houseAnswer(deg, period, 'en', null, null, new Date('2026-12-22T00:00:00Z'))
      expect(a.chart).toEqual(natalChart(period, deg))
      // Read for the period running on the day, 9, whatever the building's own (J24).
      expect(a.sectors).toEqual(readSectors(natalChart(period, deg), 9, 'en'))
    }
  })
  it('reads a south-facing house of period 9 (子山午向) as the published chart', () => {
    const a = houseAnswer(facingFrom(0, 'back'), 9, 'en')
    // Wikibooks "Flying Star Feng Shui/Period 9", sitting 子, as in flyingstars.test.ts.
    expect(digits(a.chart)).toBe('683 148 861 772 594 326 237 959 415')
    expect(a.chart.facingDeg).toBe(mountainByZh('子').centre + 180)
    expect(a.facing).toMatchObject({ zh: '午', dir: 'south' })
    expect(a.sitting).toMatchObject({ zh: '子', dir: 'north' })
    expect(a.money).toEqual(['N'])
    expect(a.rest).toEqual(['N'])
    expect(a.quiet).toEqual(['NW'])
    expect(a.formations.map((f) => f.id)).toContain('shuangXingDaoZuo')
    expect(a.fit).toBeNull()
  })
  it('checks the house against a person’s own directions', () => {
    const testPerson = computeChart({ date: { year: 1994, month: 4, day: 15 }, time: { hour: 9, minute: 31 }, timeZone: 'Asia/Bangkok', longitude: 100.5, latitude: 13.75, gender: 'male', useTrueSolarTime: false, ziHourRule: 'next-day' })
    // Test is Gua 6, West group; a house sitting north is an East house, facing his 絕命 south with his 六煞 north behind it.
    const a = houseAnswer(180, 9, 'en', testPerson)
    expect(a.fit).toEqual({ fits: false, houseGroup: 'East', personGroup: 'West', front: 'jueMing', back: 'liuSha' })
    expect(houseSections(a, 'Home', 'en', testPerson).map((s) => s.id)).toContain('home-compass-layout')
    expect(houseSections(a, 'Home', 'en').map((s) => s.id)).not.toContain('home-compass-layout')
    expect(houseSections(a, 'Home', 'en').map((s) => s.id)).toContain('home-compass-sectors')
  })
  it('picks the period from the year built, or the present one', () => {
    expect(periodFor(2015)).toEqual({ period: 8, from: 2004, to: 2023 })
    expect(periodFor(null, new Date('2026-12-21T00:00:00Z'))).toEqual({ period: 9, from: 2024, to: 2043 })
  })
})

import { describe, expect, it } from 'vitest'
import { computeChart, type ChartInput } from './chart.ts'
import { summerMinutes } from './summerTime.ts'
import { zoneOffsetMinutes } from './time.ts'
import { BIRTH_TIME, chartForArt } from './artTime.ts'
import { sajuChart } from '../../arts/saju/chart.ts'
import { ziweiChart } from '../../arts/ziwei/chart.ts'
import { thaiChart } from '../../arts/thai/thai.ts'
import { isoOf } from '../../core/time/index.ts'
import { dayPillar } from '../../core/lunisolar/index.ts'
import { gdPerson } from '../../calendar/gooddays/person.ts'
import { formToInput } from '../formState.ts'
import { normaliseForm } from '../../people/people.ts'

// Friday 23 August 1996, 03:10 in Bangkok. Sun time there is about 17 minutes behind the clock,
// so by the sun it is the 丑 hour (01:00 to 03:00) while the clock has 寅.
const base: ChartInput = {
  date: { year: 1996, month: 8, day: 23 },
  time: { hour: 3, minute: 10 },
  timeZone: 'Asia/Bangkok',
  longitude: 100.5,
  latitude: 13.75,
  gender: 'male',
  ...BIRTH_TIME,
}
type Pillars = { pillars: { key: string; stem: string; branch: string }[] }
const pillar = (c: Pillars, key: string) => {
  const p = c.pillars.find((x) => x.key === key)!
  return p.stem + p.branch
}

describe('each art counts the birth time its own way, with nothing to choose', () => {
  it('counts Bazi and Zi Wei by the sun at the birth place, and Korean Saju close to it', () => {
    const c = computeChart(base)
    expect(pillar(c, 'hour')[1]).toBe('丑')
    expect(pillar(sajuChart(c), 'hour')[1]).toBe('丑')
    expect(ziweiChart(c)!.input.hourBranch).toBe('丑')
    // Away from midnight all three share one chart.
    expect(chartForArt(c, 'saju')).toBe(c)
    expect(chartForArt(c, 'ziwei')).toBe(c)
  })

  it('counts by where someone was born: the same clock time further west is earlier by the sun', () => {
    const at = (longitude: number) => computeChart({ ...base, timeZone: 'Asia/Shanghai', longitude, time: { hour: 9, minute: 30 } })
    expect(pillar(at(121.5), 'hour')[1]).toBe('巳') // Shanghai
    expect(pillar(at(87.6), 'hour')[1]).toBe('辰') // Ürümqi, about two hours behind its clock
  })

  it('puts a late-night birth on the next day in Bazi and Zi Wei, and keeps it on the same day in Saju', () => {
    const late = computeChart({ ...base, time: { hour: 23, minute: 40 } })
    const evening = computeChart({ ...base, time: { hour: 21, minute: 0 } })
    expect(late.usedLocalTime.hour).toBe(23)
    expect(pillar(late, 'day')).not.toBe(pillar(evening, 'day'))
    expect(pillar(sajuChart(late), 'day')).toBe(pillar(evening, 'day'))
    expect(pillar(sajuChart(late), 'hour')[1]).toBe('子')
    expect(ziweiChart(late)!.input.lunarDay).toBe(ziweiChart(evening)!.input.lunarDay + 1)
    // Good days and Compatibility read the Korean day from the same place.
    const p = gdPerson(late)
    expect(p.sajuDayBranch).not.toBe(p.dayBranch)
    // Asking twice gives the same worked-out chart.
    expect(chartForArt(late, 'saju')).toBe(chartForArt(late, 'saju'))
  })

  it('goes by the sun, not the clock, at the edge of the night', () => {
    // 23:10 on a Bangkok clock is 22:53 by the sun: still the 亥 hour, and nobody's next day.
    const c = computeChart({ ...base, time: { hour: 23, minute: 10 } })
    expect(pillar(c, 'hour')[1]).toBe('亥')
    expect(chartForArt(c, 'saju')).toBe(c)
  })

  it('starts the Thai day at 06:00 on the clock', () => {
    const before = thaiChart(computeChart(base)).weekday
    expect(before.planet).toBe(5) // Thursday: before 06:00 counts as the day before
    expect(before.previousDay).toBe(true)
    expect(thaiChart(computeChart({ ...base, time: { hour: 6, minute: 5 } })).weekday.planet).toBe(6)
  })

  it('uses the clock when it does not know how far east or west the birth place is', () => {
    const c = computeChart({ ...base, latitude: undefined, longitude: undefined })
    expect(pillar(c, 'hour')[1]).toBe('寅')
  })

  it('leaves aside what someone chose before, when there were choices', () => {
    const old = { date: '1996-08-23', time: '03:10', useTrueSolarTime: false, ziHourRule: 'same-day', artTime: { thaiDayStart: 'midnight' } }
    expect(formToInput(normaliseForm(old as never))).toMatchObject(BIRTH_TIME)
  })
})

const SEOUL = { timeZone: 'Asia/Seoul', longitude: 126.98, latitude: 37.57 }
const born = (when: string, place: Partial<ChartInput>) => {
  const [year, month, day, hour, minute] = when.split(/[- :]/).map(Number)
  return computeChart({ ...base, longitude: undefined, latitude: undefined, ...place, date: { year, month, day }, time: { hour, minute } })
}
const dayHour = (c: Pillars) => `${pillar(c, 'day')} ${pillar(c, 'hour')}`

// The births and answers of docs/world-2026/core/korean.md, part 8, rule 1 ("Korean way, same day").
describe('Korean Saju counts the birth hour the Korean way (J68)', () => {
  it.each([
    ['1988-07-15 09:30', '辛未 壬辰'],
    ['1988-07-15 00:20', '庚午 丁亥'],
    ['1987-08-01 07:20', '壬午 癸卯'],
    ['1955-06-01 05:20', '癸巳 甲寅'],
    ['1950-06-10 13:10', '丙子 甲午'],
    ['1961-08-09 15:10', '甲戌 壬申'],
    ['1961-08-10 15:10', '乙亥 癸未'],
    ['1990-05-05 23:10', '庚午 丁亥'],
    ['1990-05-05 23:40', '庚午 戊子'],
    ['1990-05-06 00:20', '庚午 戊子'],
    ['1990-02-11 09:40', '丁未 乙巳'],
    ['1962-11-30 23:25', '壬申 辛亥'],
  ])('Seoul, %s: %s', (when, want) => {
    expect(dayHour(sajuChart(born(when, SEOUL)))).toBe(want)
    // It is a flat half hour, so the map position makes no difference in Korea.
    expect(dayHour(sajuChart(born(when, { timeZone: 'asia/seoul' })))).toBe(want)
  })

  it('goes by the longitude of a birth place outside Korea', () => {
    const bangkok = sajuChart(born('1994-04-15 09:31', { longitude: 100.5 }))
    expect([dayHour(bangkok), bangkok.time!.time.hour, bangkok.time!.time.minute, bangkok.time!.minutes]).toEqual(['辛未 癸巳', 9, 13, -18])
    const la = sajuChart(born('1990-07-01 10:20', { timeZone: 'America/Los_Angeles', longitude: -118.24 }))
    expect([dayHour(la), la.time!.time.hour, la.time!.time.minute]).toEqual(['丁卯 乙巳', 9, 27])
  })

  it('leaves the Chinese arts and Good days on their own count', () => {
    const c = born('1990-02-11 09:40', SEOUL) // 09:10 the Korean way, 08:53 by the sun
    expect(pillar(c, 'hour')).toBe('甲辰')
    expect(ziweiChart(c)!.input.hourBranch).toBe('辰')
    expect(pillar(sajuChart(c), 'hour')).toBe('乙巳')
  })
})

describe('summer time is taken off before the day and hour are counted (J68)', () => {
  // docs/world-2026/core/bazi.md part 3 and ziwei-fengshui.md rule 1.
  it.each([
    ['1988-07-15 09:30', 'Asia/Shanghai', 121.47, '辛未 壬辰'],
    ['1988-07-15 23:30', 'Asia/Shanghai', 121.47, '辛未 己亥'],
    ['1988-07-15 09:30', 'Asia/Seoul', 126.98, '辛未 壬辰'],
    ['1975-07-10 13:30', 'Asia/Hong_Kong', 114.17, '丁巳 丙午'],
  ])('%s in %s, with and without a map position', (when, timeZone, longitude, want) => {
    expect(dayHour(born(when, { timeZone, longitude }))).toBe(want)
    expect(dayHour(born(when, { timeZone }))).toBe(want)
  })

  it('gives Zi Wei the published chart', () => {
    for (const longitude of [undefined, 121.5]) {
      const z = ziweiChart(born('1979-07-15 11:20', { timeZone: 'Asia/Taipei', longitude }))!
      expect(z.input.hourBranch).toBe('巳')
      expect(z.palaces.find((p) => p.name === '命宮')!.branch).toBe('寅')
      expect(ziweiChart(born('1979-07-15 23:30', { timeZone: 'Asia/Taipei', longitude }))!.input.hourBranch).toBe('亥')
    }
  })

  it('knows the changes to the minute, and the places with none', () => {
    const at = (zone: string, iso: string) => summerMinutes(zone, Date.parse(iso))
    // Seoul 1988: from 8 May 02:00 to 9 October 03:00 (a list published in Korea, korean.md S1).
    expect([at('Asia/Seoul', '1988-05-07T16:59Z'), at('Asia/Seoul', '1988-05-07T17:00Z'), at('Asia/Seoul', '1988-10-08T16:59Z'), at('Asia/Seoul', '1988-10-08T17:00Z')]).toEqual([0, 60, 60, 0])
    // A change of base time is not summer time: Korea 1961, Singapore 1982, Bangkok 1920, Britain 1968 to 1971.
    expect([at('Asia/Seoul', '1961-07-01T00:00Z'), at('Asia/Singapore', '1982-07-01T00:00Z'), at('Asia/Bangkok', '1920-07-01T00:00Z'), at('Europe/London', '1970-07-01T00:00Z')]).toEqual([0, 0, 0, 0])
    // Summer time kept through the winter, a double summer hour, 20 minutes, and Ireland, whose law names the winter as the exception.
    expect([at('Asia/Shanghai', '1943-01-15T00:00Z'), at('Europe/London', '1943-07-01T00:00Z'), at('Asia/Singapore', '1934-07-01T00:00Z'), at('Europe/Dublin', '1990-07-01T00:00Z'), at('Europe/Dublin', '1990-01-01T00:00Z')]).toEqual([60, 120, 20, 60, 0])
    expect(at('Nowhere/Else', '1990-07-01T00:00Z')).toBe(0)
  })

  it('agrees with the browser about when the clocks changed', () => {
    for (const zone of ['Asia/Seoul', 'Asia/Taipei', 'Asia/Hong_Kong', 'Europe/London', 'America/New_York', 'Australia/Sydney'])
      for (let y = 1975; y < 2026; y++)
        for (const month of [0, 6]) {
          const t = Date.UTC(y, month, 1)
          const low = Math.min(zoneOffsetMinutes(zone, Date.UTC(y, 0, 1)), zoneOffsetMinutes(zone, Date.UTC(y, 6, 1)))
          expect([zone, y, month, summerMinutes(zone, t)]).toEqual([zone, y, month, zoneOffsetMinutes(zone, t) - low])
        }
  })
})

describe('a birth before 06:00 is on the day before all through the Thai chart (J68)', () => {
  // docs/world-2026/core/thai.md, part 6, 1a; the first is worked out in a published example.
  it.each([
    ['2009-01-03 05:00', 'ศุกร์', 'ขึ้น 7 ค่ำ เดือนยี่', 'ชวด'],
    ['2001-02-10 03:20', 'ศุกร์', 'แรม 1 ค่ำ เดือน 3', 'มะโรง'],
    ['1994-04-11 05:00', 'อาทิตย์', 'แรม 15 ค่ำ เดือน 4', 'ระกา'],
  ])('%s', (when, day, moon, animal) => {
    const t = thaiChart(born(when, { longitude: 100.5, latitude: 13.75 }))
    expect([t.weekday.dayTh, t.lunar.label, t.animal]).toEqual([day, moon, animal])
    expect(t.cs).toBe(t.lunar.cs)
  })
  it('leaves a birth from 06:00 on its own day, as one with no time', () => {
    const at = (time: ChartInput['time']) => thaiChart(computeChart({ ...base, date: { year: 2009, month: 1, day: 3 }, time })).lunar.day
    expect([at({ hour: 5, minute: 59 }), at({ hour: 6, minute: 0 }), at(null)]).toEqual([7, 8, 8])
  })
})

describe('births across the date line', () => {
  // The clock's own date gives the day pillar at 10:00 in the morning, on whichever side of 180° the place keeps its date.
  it.each([
    ['Apia', 'Pacific/Apia', -171.77, 2020],
    ['Apia, before Samoa changed sides', 'Pacific/Apia', -171.77, 2005],
    ['Nukuʻalofa', 'Pacific/Tongatapu', -175.2, 1995],
    ['Chatham Islands', 'Pacific/Chatham', -176.56, 1995],
    ['Kiritimati', 'Pacific/Kiritimati', -157.4, 2005],
    ['Labasa', 'Pacific/Fiji', 179.38, 1995],
    ['Taveuni', 'Pacific/Fiji', -179.97, 1995],
    ['Attu', 'America/Adak', 172.9, 1955],
    ['Provideniya', 'Asia/Anadyr', -173.2, 1995],
    ['Uelen', 'Asia/Anadyr', -169.8, 1995],
  ])('%s keeps the day of its own calendar', (_, timeZone, longitude, year) => {
    const date = { year, month: 5, day: 5 }
    const c = computeChart({ ...base, date, time: { hour: 10, minute: 0 }, timeZone, longitude, latitude: 0 })
    const day = dayPillar(year, 5, 5)
    expect(c.usedLocalTime).toMatchObject(date)
    expect(Math.abs(c.solarCorrectionMinutes)).toBeLessThan(180)
    expect(pillar(c, 'day')).toBe(day.stem + day.branch)
    expect(pillar(sajuChart(c), 'day')).toBe(day.stem + day.branch)
    expect(ziweiChart(c)?.birth?.solar).toBe(isoOf(date))
  })
})

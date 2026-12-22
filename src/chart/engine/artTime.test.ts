import { describe, expect, it } from 'vitest'
import { computeChart, type ChartInput } from './chart.ts'
import { BIRTH_TIME, chartForArt } from './artTime.ts'
import { sajuChart } from '../../arts/saju/chart.ts'
import { ziweiChart } from '../../arts/ziwei/chart.ts'
import { thaiChart } from '../../arts/thai/thai.ts'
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
  it('counts Bazi, Korean Saju and Zi Wei by the sun at the birth place', () => {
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

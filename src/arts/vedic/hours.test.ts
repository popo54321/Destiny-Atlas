// Good days judged by the hour, and the hours of the day in the calendar (ROADMAP J93).
import { describe, expect, it } from 'vitest'
import { findDays } from '../../calendar/gooddays/finder.ts'
import type { GdPerson } from '../../calendar/gooddays/person.ts'
import { purposeById } from '../../calendar/purposes.ts'
import type { ArtDay } from '../../calendar/gooddays/types.ts'
import { beforeDawn, dayHours, monthGrades, varjyam } from './dayHours.ts'
import { planetHours } from '../../calendar/gooddays/sun.ts'
import { durMuhurta, judge } from './goodDays.ts'
import { BANGKOK, bestMidday, panchangMonth, type PanchangDay, type Place } from './panchang.ts'
import { fmtTime } from '../../core/time/index.ts'

const DELHI: Place = { name: 'New Delhi', latitude: 28.6139, longitude: 77.209, timeZone: 'Asia/Kolkata' }
const ymd = (iso: string) => {
  const [year, month, day] = iso.split('-').map(Number)
  return { year, month, day }
}
const read = (iso: string, purpose: string, place = BANGKOK, daytimeOnly = false, person: GdPerson | null = null): ArtDay =>
  findDays(['vedic'], { purpose: purposeById(purpose)!, from: ymd(iso), days: 1, person, place, daytimeOnly })[0].arts[0]
const isGood = (g: string) => g === 'Good' || g === 'Excellent'
/** The day around a moment: its limbs then. */
const at = (ls: { index: number; ends: number | null }[], t: number) => ls.find((l) => !l.ends || t < l.ends)!.index

/** The 96 wedding dates for New Delhi, 2027, at ganeshaspeaks.com/muhurat/2027/marriage-muhurat (opened 22 December 2026). */
const WEDDINGS =
  '1: 15 18 19 20 24 26 27 30 31|2: 2 3 9 10 11 14 15 21 22 25 26 27 28|3: 1 2 3 4 9 10 14|4: 18 19 21 23 24 25 26 27 28|5: 4 7 8 9 13 14 15 16 17 18 19 20 21 22 23 24 25 30 31|6: 1 5 9 10 11 12 13 15 16 17 19 20 21 26 27 28|7: 7 8 9 11 12|11: 10 11 15 16 20 21 23 24 25 26 29|12: 2 7 8 9 12 13 14'
const published = new Set(
  WEDDINGS.split('|').flatMap((m) => {
    const [month, days] = m.split(': ')
    return days.split(' ').map((d) => `2027-${month.padStart(2, '0')}-${d.padStart(2, '0')}`)
  }),
)

describe('a wedding day is judged by its hours', () => {
  it('agrees with the 96 dates published for New Delhi in 2027', () => {
    expect(published.size).toBe(96)
    const days = findDays(['vedic'], { purpose: purposeById('wedding')!, from: ymd('2027-01-01'), days: 365, person: null, place: DELHI, daytimeOnly: false })
    const count = (f: (g: string) => boolean, inList: boolean) => days.filter((d) => published.has(d.iso) === inList && f(d.grade)).length
    // Before J93: 28 good, 26 to avoid, and 13 good days that the list doesn't have.
    expect(count(isGood, true)).toBeGreaterThanOrEqual(50)
    expect(count((g) => g === 'Avoid', true)).toBeLessThanOrEqual(4)
    expect(count(isGood, false)).toBeLessThanOrEqual(2)
  }, 30_000)
  it('gives nothing for a sunrise star that has gone, in Bangkok', () => {
    // 11 March 2027: Revati at sunrise, but its last quarter; Ashwini, not a wedding star, from about 12:50.
    for (const iso of ['2027-02-12', '2027-03-11', '2027-04-22', '2027-11-12']) {
      const r = read(iso, 'wedding')
      expect(isGood(r.grade), iso).toBe(false)
      expect(r.best, iso).toBeUndefined()
      expect(r.warnings[0], iso).toContain('At no time of the day')
    }
    // Moving into a house may use all of Revati, so that day stays good and its best time ends with the star.
    expect(read('2027-03-11', 'move').best).toMatch(/^12:04–12:(49|50|51)/)
  })
  it('keeps the best time inside the star, lunar day and yoga it was graded on', () => {
    const list = { wedding: [3, 4, 9, 11, 12, 14, 16, 18, 20, 25, 26], move: [3, 4, 11, 13, 16, 20, 25, 26] }
    for (const pid of ['wedding', 'move'] as const)
      for (const m of [2, 5, 11])
        for (const d of panchangMonth(2027, m, BANGKOK)) {
          const { window } = judge({ date: d.date, iso: d.iso, weekday: d.weekday, purpose: purposeById(pid)!, person: null, place: BANGKOK, daytimeOnly: false })
          if (!window) continue
          for (const t of [window[0] + 60_000, window[1] - 60_000]) {
            expect(list[pid], `${pid} ${d.iso}`).toContain(at(d.nakshatras, t))
            expect(pid === 'wedding' ? [8, 15, 29, 30] : [4, 9, 14, 19, 24, 29, 30], `${pid} ${d.iso}`).not.toContain(at(d.tithis, t))
            expect(at(d.karanas, t) % 7 === 0 && at(d.karanas, t) > 0 && at(d.karanas, t) < 57, `${pid} ${d.iso}`).toBe(false)
          }
        }
  })
  it('is fair at most in the seasons when weddings and house-warmings wait, the season first', () => {
    for (const [pid, dates] of [['wedding', ['2027-10-04', '2027-10-06', '2027-10-20', '2027-11-01', '2027-11-03']], ['move', ['2027-10-04', '2027-10-20', '2027-11-01']]] as const)
      for (const iso of dates) {
        const r = read(iso, pid)
        expect(r.grade, `${pid} ${iso}`).toBe('Fair')
        expect(r.warnings[0], `${pid} ${iso}`).toContain('Chaturmas')
      }
    for (let day = 1; day <= 31; day++) expect(isGood(read(`2027-08-${day}`, 'wedding').grade)).toBe(false)
    expect(read('2027-12-20', 'wedding').warnings[0]).toContain('Kharmas')
  })
  it('says so when the only good time is at night', () => {
    // 19 April 2027, Bangkok: the star opens at night.
    const any = read('2027-04-19', 'wedding')
    expect(any.best).toMatch(/^22:/)
    expect(any.warnings.join()).toMatch(/only good muhurta starts at 22:\d\d, so most people/)
    const waking = read('2027-04-19', 'wedding', BANGKOK, true)
    expect([waking.grade, waking.best]).toEqual(['Fair', undefined])
    expect(waking.warnings[0]).toMatch(/only good muhurta starts at 22:\d\d/)
    // New Delhi, 30 January 2027: published from 03:57 the next morning.
    expect(read('2027-01-30', 'wedding', DELHI).warnings[0]).toMatch(/starts at 03:5\d the next morning/)
  })
})

describe('the hours of the day in the calendar', () => {
  const dec = panchangMonth(2026, 12, BANGKOK)
  const day = (n: number) => dec[n - 1]
  const hhmm = (ms: number) => fmtTime(ms, 'Asia/Bangkok')
  const near = (ms: number, want: string, by: number) => {
    const min = (s: string) => Number(s.slice(0, 2)) * 60 + Number(s.slice(3))
    expect(Math.abs(min(hhmm(ms)) - min(want)), `${hhmm(ms)} for ${want}`).toBeLessThanOrEqual(by)
  }

  it('matches Prokerala for Bangkok on 22 December 2026', () => {
    // Its sunrise is 06:40, ours 06:36: it counts the Sun's centre, so times cut from daylight differ by up to five minutes.
    const d = day(22)
    const [dur] = durMuhurta(d)
    near(dur[0], '08:55', 5)
    near(dur[1], '09:39', 5)
    near(beforeDawn(d)[0], '05:04', 5)
    near(beforeDawn(d)[1], '05:52', 5)
    const [bad] = varjyam(d)
    near(bad[0], '02:22', 2)
    near(bad[1], '03:47', 2)
  })
  it('runs from sunrise to sunrise without a gap, for everyone and for a person', () => {
    for (const lang of ['en', 'th'] as const)
      for (const me of [null, { nak: 3, moonSign: 1 }])
        for (const d of dec) {
          const { parts, start } = dayHours(d, BANGKOK, me, lang)
          expect(Math.abs(parts[0].from - d.sunrise)).toBeLessThan(60_000)
          expect(Math.abs(parts[parts.length - 1].to - d.nextSunrise)).toBeLessThan(6 * 60_000)
          parts.slice(1).forEach((p, i) => expect(p.from).toBe(parts[i].to))
          for (const p of parts) expect(p.label).not.toMatch(/night|กลางคืน/)
          // The time to start is good all through, so it never touches Rahu Kalam.
          if (start) {
            for (const p of parts) if (p.from < start[1] - 6 * 60_000 && p.to > start[0] + 6 * 60_000) expect(p.rating, d.iso).toBe('good')
            expect(start[1] <= d.rahuKalam[0] + 60_000 || start[0] >= d.rahuKalam[1] - 60_000, d.iso).toBe(true)
          }
        }
  })
  it('gives the time Good days gives', () => {
    for (const d of dec) {
      const { start } = dayHours(d, BANGKOK, null, 'en')
      const r = read(d.iso, 'any')
      expect(start ? `${hhmm(start[0])}` : null, d.iso).toBe(r.best && r.grade !== 'Avoid' ? r.best.slice(0, 5) : null)
      expect(monthGrades(dec, BANGKOK).get(d.iso)).toBe(r.grade)
    }
  })
  it('keeps the clock right on the day it changes', () => {
    const NEW_YORK: Place = { name: 'New York', latitude: 40.7128, longitude: -74.006, timeZone: 'America/New_York' }
    // Noon by the Sun is at 13:05 once the clocks go forward, and at 11:39 once they go back.
    for (const [iso, noon] of [['2027-03-14', '13:05'], ['2026-11-01', '11:39']] as const) {
      const { year, month, day } = ymd(iso)
      const d = panchangMonth(year, month, NEW_YORK)[day - 1]
      const middle = ([a, b]: [number, number]) => (a + b) / 2
      const minute = (ms: number) => {
        const [h, m] = fmtTime(ms, NEW_YORK.timeZone).split(':').map(Number)
        return h * 60 + m
      }
      expect(fmtTime(middle(d.abhijit), NEW_YORK.timeZone)).toBe(noon)
      const { parts } = dayHours(d, NEW_YORK, null, 'en')
      for (const [name, at] of [['Abhijit', middle(bestMidday(d)!)], ['Rahu Kalam', middle(d.rahuKalam)]] as const) {
        expect(read(iso, 'any', NEW_YORK).slots!.find((s) => s.from <= minute(at) && minute(at) < s.to)!.label, iso).toContain(name)
        expect(parts.find((p) => p.from <= at && at < p.to)!.label, iso).toContain(name)
      }
    }
  })
  it('begins the planetary hours with the weekday’s own planet', () => {
    const own = ['Sun', 'Moon', 'Mars', 'Mercury', 'Jupiter', 'Venus', 'Saturn']
    for (const d of dec.slice(0, 8)) {
      const h = planetHours(d, d.weekday)
      expect(h[0].ruler).toBe(own[d.weekday])
      expect([h[0].from, Math.round(h[23].to)]).toEqual([d.sunrise, d.nextSunrise])
    }
    // Tuesday: Mars, Sun, Venus, Mercury, Moon, Saturn, Jupiter.
    expect(planetHours(day(22), 2).slice(0, 7).map((x) => x.ruler)).toEqual(['Mars', 'Sun', 'Venus', 'Mercury', 'Moon', 'Saturn', 'Jupiter'])
  })
  it('keeps the same days as the search works out for itself', () => {
    const place = { ...BANGKOK, latitude: 13.751 }
    const own: PanchangDay[] = panchangMonth(2028, 2, place)
    const fresh = findDays(['vedic'], { purpose: purposeById('any')!, from: ymd('2028-02-01'), days: 29, person: null, place: { ...place, name: 'x' }, daytimeOnly: false }).map((d) => d.grade)
    expect([...monthGrades(own, place).values()]).toEqual(fresh)
  })
})

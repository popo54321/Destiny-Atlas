// "Good days you can rely on" (job J25): what each art rules out, what it only warns about, and that a
// day's best time, its hour table and the advice beside each hour say the same thing.
import { describe, expect, it } from 'vitest'
import type { ArtId } from '../../arts/ids.ts'
import { BANGKOK } from '../../arts/vedic/panchang.ts'
import { computeChart } from '../../chart/engine/chart.ts'
import { pad2 } from '../../core/time/index.ts'
import { purposeById } from '../purposes.ts'
import { artDay } from './finder.ts'
import { gdPerson, type GdPerson } from './person.ts'
import type { ArtDay } from './types.ts'

const born = (year: number, month: number, day: number, hour: number, minute = 0, gender: 'male' | 'female' = 'male') =>
  gdPerson(computeChart({ date: { year, month, day }, time: { hour, minute }, timeZone: 'Asia/Bangkok', longitude: 100.5, latitude: 13.75, gender, useTrueSolarTime: false, ziHourRule: 'next-day' }), 'T')
const friday = born(1994, 4, 15, 9, 31)
const PEOPLE = [friday, born(1990, 1, 7, 10, 0, 'female'), born(1970, 6, 22, 3, 15), born(2001, 11, 28, 22, 40, 'female'), born(1983, 8, 3, 16, 5), born(1965, 2, 10, 13, 30, 'female')]

function day(art: ArtId, iso: string, purpose: string, person: GdPerson | null = friday, opts: { plain?: boolean; lang?: 'en' | 'th' } = {}): ArtDay {
  const [year, month, d] = iso.split('-').map(Number)
  return artDay(art, { date: { year, month, day: d }, iso, weekday: new Date(Date.UTC(year, month - 1, d)).getUTCDay(), purpose: purposeById(purpose)!, person, place: BANGKOK, daytimeOnly: true, plain: true, ...opts })!
}
/** Every `step`th day of 2027. */
const year2027 = (step = 1) =>
  Array.from({ length: Math.ceil(365 / step) }, (_, i) => {
    const t = new Date(Date.UTC(2027, 0, 1 + i * step))
    return `2027-${pad2(t.getUTCMonth() + 1)}-${pad2(t.getUTCDate())}`
  })
const said = (r: ArtDay) => [...r.reasons, ...r.warnings].join(' | ')
const banned = (r: ArtDay) => r.score === -99

/** The minutes named by "HH:MM–HH:MM" in a best-time line. */
const ranges = (best = '') => [...best.matchAll(/(\d\d):(\d\d)[–-](\d\d):(\d\d)/g)].map((m) => [+m[1] * 60 + +m[2], +m[3] * 60 + +m[4] || 1440])

describe('Chinese: days the almanac closes', () => {
  // 22 December 2026, 庚午 in the 子 month, officer 破. 宜 破屋 坏垣 治病 馀事勿取.
  it('rules a month-breaking day out, save for what the almanac allows', () => {
    for (const p of ['any', 'contract', 'wedding', 'move', 'business']) {
      const r = day('bazi', '2026-12-22', p, null)
      expect(banned(r), p).toBe(true)
      expect(r.bans!.join()).toMatch(/breaks with the month/)
    }
    for (const p of ['demolition', 'surgery', 'medical']) {
      const r = day('bazi', '2026-12-22', p, null)
      expect(r.grade, p).not.toBe('Avoid')
      expect(said(r)).toContain('one of the few things the almanac still allows')
    }
  })
  it('says the same in the words of a calendar file', () => {
    for (const lang of ['en', 'th'] as const) expect(day('bazi', '2026-12-22', 'contract', null, { plain: false, lang }).bans!.join()).toContain('月破')
  })
  it('keeps a "nothing else" day at Fair for what its list leaves out, and says why', () => {
    // 14 October 2027 lists funeral work only.
    for (const p of ['proposal', 'engagement', 'any']) {
      const r = day('bazi', '2027-10-14', p)
      expect(['Fair', 'Avoid'], p).toContain(r.grade)
      expect(r.warnings.join()).toContain('nothing else')
    }
    expect(day('bazi', '2027-10-14', 'burial', null).warnings.join()).not.toContain('nothing else')
  })
})

describe('Chinese: customs against a wedding', () => {
  const plainDays = year2027()
  const find = (re: RegExp) => plainDays.filter((iso) => re.test(day('bazi', iso, 'wedding', null).warnings.join()))
  it('warns on the day before an equinox, a solstice or a new season (四離, 四絕)', () => {
    // 2027 in China time: equinox 21 Mar, solstice 21 Jun, equinox 23 Sep, solstice 22 Dec; seasons 4 Feb, 6 May, 8 Aug, 7 Nov.
    expect(find(/equinox or solstice/)).toEqual(['2027-03-20', '2027-06-20', '2027-09-22', '2027-12-21'])
    expect(find(/new season/)).toEqual(['2027-02-03', '2027-05-05', '2027-08-07', '2027-11-06'])
  })
  it('warns on the days that clash the year: 丑 days in the 未 year 2027', () => {
    for (const iso of find(/clashes with the year itself/).filter((d) => d > '2027-02-04')) expect(day('bazi', iso, 'any', null, { plain: false }).reasons[0]).toContain('丑')
  })
  it('warns, and holds the day at Good, but never bans it for a custom alone', () => {
    let open = 0
    for (const iso of plainDays) {
      const r = day('bazi', iso, 'wedding', null)
      if (!/some families|custom avoids|Many families/.test(r.warnings.join())) continue
      expect(r.grade).not.toBe('Excellent')
      if (r.grade === 'Good') open++
    }
    expect(open).toBeGreaterThan(5)
    // The same day says nothing about weddings when something else is planned.
    expect(said(day('bazi', '2027-03-20', 'contract', null))).not.toMatch(/wedding/)
  })
})

/** Advice that praises an hour, or damns it: neither may sit beside the opposite rating. */
const PRAISE = /^A lucky|^The best kind|A lucky window|a good time to act|winning hour|luckiest/
const DAMN = /worst|put off anything|^An unlucky hour:|don’t start|avoid anything important/

function hoursAgree(art: ArtId, purposes: string[], step: number) {
  for (const person of PEOPLE)
    for (const p of purposes)
      for (const iso of year2027(step)) {
        const r = day(art, iso, p, person)
        const at = `${art} ${iso} ${p}`
        for (const s of r.slots!) {
          if (s.rating === 'poor') expect(s.use?.en ?? '', at).not.toMatch(PRAISE)
          else expect(s.use?.en ?? '', `${at} ${s.label} ${s.rating}`).not.toMatch(DAMN)
        }
        for (const [from, to] of ranges(r.best)) for (const s of r.slots!.filter((x) => x.from < to && x.to > from)) expect(s.rating, `${at}: ${r.best}`).toBe('good')
      }
}

describe('the best time, the hour table and the advice agree', () => {
  it('Chinese', () => hoursAgree('bazi', ['any', 'contract', 'wedding', 'surgery'], 9))
  it('names the early Rat hour as 00:00 to 01:00 and never the 23:00 half with it', () => {
    for (const iso of year2027(3)) {
      const [y, m, d] = iso.split('-').map(Number)
      const r = artDay('bazi', { date: { year: y, month: m, day: d }, iso, weekday: 0, purpose: purposeById('contract')!, person: friday, place: BANGKOK, daytimeOnly: false })!
      expect(r.best ?? '').not.toContain('23:00–01:00')
      for (const [from, to] of ranges(r.best)) for (const s of r.slots!.filter((x) => x.from < to && x.to > from)) expect(s.rating, `${iso} ${r.best}`).toBe('good')
    }
  })
})

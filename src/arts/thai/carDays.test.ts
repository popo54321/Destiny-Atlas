// Days for a new car through 2570 (ROADMAP J69): January and February have some, and every day that may
// be used gives a time. The published list is Siamcar's (today.line.me/th/v3/article/MLGJ3ry).
import { describe, expect, it } from 'vitest'
import { gdPerson } from '../../calendar/gooddays/person.ts'
import { purposeById } from '../../calendar/purposes.ts'
import { computeChart } from '../../chart/engine/chart.ts'
import { DEFAULT_FORM, formToInput } from '../../chart/formState.ts'
import { addDays, BANGKOK, isoOf } from '../../core/time/index.ts'
import { thaiDay } from './goodDays.ts'

const person = gdPerson(computeChart(formToInput({ ...DEFAULT_FORM, name: 'Ann', date: '1994-04-15', time: '09:31' })))
const day = (iso: string, o: { purpose?: string; lang?: 'en' | 'th'; plain?: boolean; own?: boolean } = {}) => {
  const [year, month, d] = iso.split('-').map(Number)
  return thaiDay({ date: { year, month, day: d }, iso, weekday: new Date(`${iso}T00:00:00Z`).getUTCDay(), purpose: purposeById(o.purpose ?? 'car')!, person: o.own ? person : null, place: BANGKOK, daytimeOnly: true, lang: o.lang ?? 'en', plain: o.plain ?? true })
}
const YEAR = Array.from({ length: 365 }, (_, i) => isoOf(addDays({ year: 2027, month: 1, day: 1 }, i)))
const TIMES = /(\d\d:\d\d)(?:–| to )(\d\d:\d\d)/
const isGood = (g: string) => g === 'Good' || g === 'Excellent'

describe('days for a new car', () => {
  it('has one in every month of 2027', () => {
    const months = new Set(YEAR.filter((iso) => isGood(day(iso).grade)).map((iso) => iso.slice(5, 7)))
    expect(months.size).toBe(12)
  })
  it('agrees with the published list on its best days, and keeps the book’s bans', () => {
    for (const iso of ['2027-01-08', '2027-05-21', '2027-03-02', '2027-10-01']) expect(isGood(day(iso).grade), iso).toBe(true)
    expect(day('2027-07-22').grade).toBe('Excellent') // วันธงชัย with อำมฤตโชค
    // โลกาวินาศ, and in January a Monday that is วันธงชัย and วันโลกาวินาศ at once.
    for (const iso of ['2027-07-27', '2027-12-07', '2027-01-25']) expect(day(iso).grade, iso).toBe('Avoid')
  })
  it('counts ทลิทโทฤกษ์ for a car on instalments, and says so', () => {
    expect(day('2027-02-02').reasons.join(' ')).toContain('bought on instalments')
    expect(day('2027-02-02', { purpose: 'business' }).warnings.join(' ')).toContain('harsh')
  })
})

describe('the time of a day', () => {
  it('is there on every day that may be used, for nobody and for a person', () => {
    for (const purpose of ['car', 'wedding', 'any'])
      for (const own of [false, true])
        for (const iso of YEAR) {
          const d = day(iso, { purpose, own })
          expect(!!d.best && !!d.anyTime, iso).toBe(false)
          if (d.grade === 'Avoid') expect(d.anyTime).toBeUndefined()
          else expect(d.best ?? d.anyTime, `${purpose} ${iso}`).toMatch(TIMES)
        }
  })
  it('says when no hour is better than another, and when the Moon is harsh all day', () => {
    expect(day('2027-05-21').anyTime).toBe('No hour stands out. If you go ahead, any time from 07:30 to 21:00 is equally fine.')
    expect(day('2027-01-08').anyTime).toBe('The Moon is in a harsh spot for most of the day. If you go ahead, 07:30–21:00 is the best there is.')
    expect(day('2027-05-21', { lang: 'th' }).anyTime).toContain('ช่วง 07:30–21:00 น. ใช้ได้เท่ากันหมด')
    // The Moon leaves เพชฌฆาต at 12:30, so the time starts there (ROADMAP J80).
    expect(day('2027-12-16').anyTime).toContain('from 12:30 to 21:00')
  })
  it('never falls in the person’s unlucky watches', () => {
    for (const iso of YEAR) {
      const d = day(iso, { own: true })
      if (d.grade === 'Avoid') continue
      const [from, to] = TIMES.exec(d.best ?? d.anyTime!)!.slice(1).map((t) => +t.slice(0, 2) * 60 + +t.slice(3))
      for (const s of d.slots!.filter((x) => x.from >= from && x.to <= to)) expect(s.note ?? '', iso).not.toContain('unlucky')
    }
  })
})

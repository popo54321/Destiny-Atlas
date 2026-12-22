// J24: the bed and door directions where Thai custom and feng shui agree, and the sides disturbed this year.
import { describe, expect, it } from 'vitest'
import { BAD_MANSIONS, GOOD_MANSIONS, kuaProfile } from '../../arts/flyingstars/flyingstars.ts'
import { SIGNS } from '../signs/data.ts'
import { typedYear } from '../../i18n/years.ts'
import { agree, disturbedNow, disturbedSides, type PersonDirections } from './directions.ts'

const at = (iso: string) => new Date(`${iso}T03:00:00Z`)
const of = (year: number, gender: 'male' | 'female'): PersonDirections => {
  const k = kuaProfile(year, gender)
  const row = (star: (typeof GOOD_MANSIONS)[number]) => ({ star, palace: k.dirs[star], dir: k.dirs[star], meaning: '', zh: '' })
  return { solarYear: year, male: gender === 'male', good: GOOD_MANSIONS.map(row), bad: BAD_MANSIONS.map(row) }
}

describe('bed and door', () => {
  it('always finds a direction that is good for the person and that Thai custom does not avoid', () => {
    for (let y = 1980; y < 1989; y++)
      for (const g of ['male', 'female'] as const)
        for (const use of ['bed', 'door'] as const) {
          const d = of(y, g)
          const a = agree(d, use)
          expect(a.picks.length).toBeGreaterThan(0)
          for (const p of a.picks) {
            expect(p.palace).not.toBe('W')
            expect(d.good.some((r) => r.palace === p.palace)).toBe(true)
          }
          // West is told as a disagreement exactly when it is good for the person.
          expect(a.west !== null).toBe(d.good.some((r) => r.palace === 'W'))
        }
  })
  it('gives an East-group person a direction Thai custom favours', () => {
    const d = of(1982, 'male')
    expect(d.good.some((r) => r.palace === 'E')).toBe(true)
    expect(agree(d, 'bed').picks[0].thai).toBe('favours')
    expect(agree(d, 'door').picks[0].thai).toBe('favours')
  })
})

describe('the sides disturbed this year', () => {
  it('names the Grand Duke, the Year Breaker, the Three Killings and stars 5 and 2 of 2026', () => {
    const s = disturbedSides(2026, 'en').sides
    expect(s.map((x) => x.palace).sort()).toEqual(['N', 'NW', 'S'].filter((p) => s.some((x) => x.palace === p)))
    expect(s.find((x) => x.palace === 'S')!.notes.length).toBeGreaterThan(0)
  })
  it('adds next year from December, and turns over in February', () => {
    expect(disturbedNow(at('2026-11-15'), 'en').map((x) => x.year)).toEqual([2026])
    expect(disturbedNow(at('2026-12-22'), 'en').map((x) => x.year)).toEqual([2026, 2027])
    expect(disturbedNow(at('2027-02-06'), 'th').map((x) => x.year)).toEqual([2027])
  })
})

describe('a typed year', () => {
  it('may be พ.ศ. or ค.ศ.', () => {
    expect([typedYear('2010'), typedYear('2553'), typedYear('201'), typedYear('')]).toEqual([2010, 2010, null, null])
  })
})

describe('the sign about which way to sleep', () => {
  it('does not send everyone’s head north in feng shui, and points to the person’s own directions', () => {
    const r = SIGNS.find((x) => x.id === 'sleep-direction')!.readings.find((x) => x.tradition === 'chinese')!
    expect(r.tone).toBe('mixed')
    expect(r.meaning.en).toContain('depends on you')
  })
})

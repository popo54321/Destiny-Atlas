import { describe, expect, it } from 'vitest'
import { TURKIC_ANIMALS, turkicYear } from './turkic.ts'

const at = (iso: string, hm: string | null = '12:00', timeZone = 'Asia/Bangkok') => {
  const [year, month, day] = iso.split('-').map(Number)
  const [hour, minute] = (hm ?? '0:0').split(':').map(Number)
  const { animal, ...rest } = turkicYear({ date: { year, month, day }, time: hm ? { hour, minute } : null, timeZone })
  return { ...rest, animal: TURKIC_ANIMALS[animal].name.en }
}

describe('the Turkic animal year', () => {
  it('matches the twelve years of the 17th-century table Göncöl published (springs of 1624 to 1635)', () => {
    expect(Array.from({ length: 12 }, (_, i) => at(`${1624 + i}-05-01`).animal)).toEqual(TURKIC_ANIMALS.map((a) => a.name.en))
  })
  it('matches Hakkı: sheep until March 1752, then monkey', () => {
    expect(at('1752-02-01').animal).toBe('Sheep')
    expect(at('1752-04-01').animal).toBe('Monkey')
  })
  it('begins the year at the equinox, whatever the Chinese year does', () => {
    expect(at('1990-05-10')).toEqual({ animal: 'Horse', before: false, next: null })
    expect(at('1990-02-10')).toEqual({ animal: 'Snake', before: true, next: null })
    expect(at('1990-03-05')).toEqual({ animal: 'Snake', before: true, next: 10 - 4 })
  })
  it('splits the day of the equinox by the time (20 March 2024, 03:06 UT), and names both animals with no time', () => {
    expect(at('2024-03-20', '10:00').animal).toBe('Hare')
    expect(at('2024-03-20', '10:10').animal).toBe('Dragon')
    expect(at('2024-03-20', null)).toEqual({ animal: 'Hare', before: true, next: 4 })
  })
})

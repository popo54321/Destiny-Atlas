// The unlucky ages (ROADMAP J44) against the tables the sources print.
import { describe, expect, it } from 'vitest'
import { countedAge, goingOn, runningAge, thaiAgeNow, thaiAgeSpans, yakuNow, yakuYears, type Sex } from './ages.ts'
import { AGE_SOURCES, JAPAN_AGE_DO, THAI_AGE_DO } from './agesText.ts'

const d = (year: number, month: number, day: number) => ({ year, month, day })

describe('เบญจเพส', () => {
  it('starts on the 24th birthday and ends the day before the 25th', () => {
    expect(goingOn(d(1994, 4, 15), 25)).toEqual({ age: 25, from: d(2018, 4, 15), to: d(2019, 4, 14) })
    expect(thaiAgeSpans(d(1994, 4, 15)).map((s) => s.age)).toEqual([13, 25, 37, 49, 61])
  })
  it('finds the running age, before and after the birthday', () => {
    expect(runningAge(d(1994, 4, 15), d(2026, 12, 22))).toBe(33)
    expect(runningAge(d(1994, 12, 23), d(2026, 12, 22))).toBe(32)
    expect(runningAge(d(1994, 12, 22), d(2026, 12, 22))).toBe(33)
  })
  it('says where someone stands', () => {
    // Thairath: people who complete 25 in พ.ศ. 2568 (2025) were born in พ.ศ. 2543 (2000).
    expect(thaiAgeNow(d(2000, 6, 1), d(2025, 5, 31)).now?.age).toBe(25)
    const after = thaiAgeNow(d(2000, 6, 1), d(2025, 6, 1))
    expect([after.now, after.full25, after.next?.age]).toEqual([null, true, 37])
    expect(thaiAgeNow(d(1950, 1, 1), d(2026, 1, 1))).toEqual({ now: null, full25: false, next: null })
  })
  it('keeps a 29 February birthday on 1 March in other years', () => {
    expect(goingOn(d(2004, 2, 29), 25)).toEqual({ age: 25, from: d(2028, 2, 29), to: d(2029, 2, 28) })
    expect(goingOn(d(2004, 2, 29), 26).from).toEqual(d(2029, 3, 1))
  })
})

describe('厄年', () => {
  // ALSOK's tables for 2026, 2027 and 2028: birth years for the year before, the year itself and the year after.
  const TABLE: Record<number, Record<Sex, number[][]>> = {
    2026: { male: [[2003, 2002, 2001], [1986, 1985, 1984], [1967, 1966, 1965]], female: [[2009, 2008, 2007], [1995, 1994, 1993], [1991, 1990, 1989], [1967, 1966, 1965]] },
    2027: { male: [[2004, 2003, 2002], [1987, 1986, 1985], [1968, 1967, 1966]], female: [[2010, 2009, 2008], [1996, 1995, 1994], [1992, 1991, 1990], [1968, 1967, 1966]] },
    2028: { male: [[2005, 2004, 2003], [1988, 1987, 1986], [1969, 1968, 1967]], female: [[2011, 2010, 2009], [1997, 1996, 1995], [1993, 1992, 1991], [1969, 1968, 1967]] },
  }
  it('matches the published tables, for men and women', () => {
    for (const [year, bySex] of Object.entries(TABLE))
      for (const sex of ['male', 'female'] as const)
        bySex[sex].forEach((row, i) =>
          row.forEach((born, k) => {
            const now = yakuNow(d(born, 7, 1), sex, Number(year))
            expect([born, now.part, now.now?.age]).toEqual([born, (['before', 'main', 'after'] as const)[k], yakuYears(d(born, 7, 1), sex)[i].age])
          }),
        )
  })
  it('counts one at birth and a year more each January', () => {
    expect(countedAge(d(1994, 4, 15), 1994)).toBe(1)
    expect(countedAge(d(1994, 4, 15), 2026)).toBe(33)
  })
  it('names the next one, and marks the big ones', () => {
    const now = yakuNow(d(1994, 4, 15), 'male', 2026)
    expect(now.part).toBeNull()
    expect(now.next).toEqual({ age: 42, great: true, some: false, before: 2034, main: 2035, after: 2036 })
    expect(yakuYears(d(1994, 1, 1), 'female').filter((y) => y.great).map((y) => y.age)).toEqual([33])
  })
})

it('says what people do in both languages, and never threatens', () => {
  for (const x of [...THAI_AGE_DO, ...JAPAN_AGE_DO]) {
    expect(x.th).toMatch(/[ก-๙]/)
    expect(x.en).not.toMatch(/\b(will|die|disaster|must)\b/i)
    expect(x.th).not.toMatch(/ตาย|หายนะ|แน่ๆ/)
  }
  for (const s of AGE_SOURCES) expect(s.url).toMatch(/^https:\/\//)
})

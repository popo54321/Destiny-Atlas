// The calendars of the rest of the world (J101) against dates that others have published.
import { describe, expect, it } from 'vitest'
import { isoOf, type YMD } from '../../core/time/date.ts'
import { datesOf } from './dates.ts'
import WORLD from './world.ts'
import { cycle, ethiopianNewYear, lunarNewYear, nowruz, thadingyut, thingyan, tibetanFullMoon } from './calendars.ts'

const YEARS = [2026, 2027, 2028, 2029, 2030]
const run = (rule: (y: number) => YMD | null, years = YEARS) => years.map((y) => isoOf(rule(y)!))

describe('the calendars of the rest of the world', () => {
  it('finds Losar in Janson’s table 1, and the days printed for Saga Dawa', () => {
    expect(run((y) => lunarNewYear('phugpa', y), [2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024, 2025, ...YEARS])).toEqual(['2017-02-27', '2018-02-16', '2019-02-05', '2020-02-24', '2021-02-12', '2022-03-03', '2023-02-21', '2024-02-10', '2025-02-28', '2026-02-18', '2027-02-07', '2028-02-26', '2029-02-14', '2030-03-05'])
    expect(run((y) => tibetanFullMoon(y, 4), [2023, 2024, 2025, 2026, 2027, 2028])).toEqual(['2023-06-04', '2024-05-23', '2025-06-11', '2026-05-31', '2027-06-18', '2028-06-07'])
  })
  it('finds Mongolia’s new year', () => {
    expect(run((y) => lunarNewYear('mongolian', y), [2022, 2023, 2024, 2025, ...YEARS])).toEqual(['2022-02-02', '2023-02-21', '2024-02-10', '2025-03-01', '2026-02-18', '2027-02-07', '2028-02-26', '2029-02-14', '2030-02-03'])
  })
  it('finds the Burmese new year and the full moon of Thadingyut', () => {
    expect(run((y) => thingyan(y)!.start)).toEqual(['2026-04-13', '2027-04-13', '2028-04-13', '2029-04-13', '2030-04-13'])
    expect(run((y) => thingyan(y)!.newYear)).toEqual(['2026-04-17', '2027-04-17', '2028-04-17', '2029-04-17', '2030-04-17'])
    expect(run(thadingyut, [2015, 2018, 2019, 2023, 2024, 2025, ...YEARS])).toEqual(['2015-10-28', '2018-10-24', '2019-10-13', '2023-10-29', '2024-10-17', '2025-10-06', '2026-10-26', '2027-10-15', '2028-10-03', '2029-10-22', '2030-10-11'])
  })
  it('finds Nowruz in Iran and the Ethiopian new year', () => {
    expect(run(nowruz, [2024, 2025, ...YEARS])).toEqual(['2024-03-20', '2025-03-21', '2026-03-21', '2027-03-21', '2028-03-20', '2029-03-20', '2030-03-21'])
    expect(run(ethiopianNewYear, [2023, 2024, ...YEARS])).toEqual(['2023-09-12', '2024-09-11', '2026-09-11', '2027-09-12', '2028-09-11', '2029-09-11', '2030-09-11'])
  })
  it('counts a cycle from a known day, before it and after', () => {
    expect(cycle({ year: 2026, month: 6, day: 17 }, 210)(2027).map(isoOf)).toEqual(['2027-01-13', '2027-08-11'])
    expect(cycle({ year: 2027, month: 1, day: 3 }, 42)(2026).map(isoOf)).toContain('2026-03-15')
    expect(cycle({ year: 2027, month: 3, day: 9 }, 260)(2027).map(isoOf)).toEqual(['2027-03-09', '2027-11-24'])
  })
})

describe('the days of the world festivals, 2026 to 2030 (J101)', () => {
  const days = (id: string) => YEARS.map((y) => datesOf(WORLD.festivals.find((f) => f.id === id)!, y).map((d) => isoOf(d.start).slice(5)).join(' '))
  it.each([
    // The first three are checked against printed lists for 2027 (docs/world-2026/gaps/festivals-places.md) and the python-holidays tables.
    ['galungan', ['06-17 06-27', '01-13 01-23 08-11 08-21', '03-08 03-18 10-04 10-14', '05-02 05-12 11-28 12-08', '06-26 07-06']],
    ['bali-saraswati', ['04-04 10-31', '05-29 12-25', '07-22', '02-17 09-15', '04-13 11-09']],
    ['tumpek-wariga', ['05-23 12-19', '07-17', '02-12 09-09', '04-07 11-03', '06-01 12-28']],
    ['akwasidae', ['02-01 03-15 04-26 06-07 07-19 08-30 10-11 11-22', '01-03 02-14 03-28 05-09 06-20 08-01 09-12 10-24 12-05', '01-16 02-27 04-09 05-21 07-02 08-13 09-24 11-05 12-17', '01-28 03-11 04-22 06-03 07-15 08-26 10-07 11-18 12-30', '02-10 03-24 05-05 06-16 07-28 09-08 10-20 12-01']],
    ['chaharshanbe-suri', ['03-17', '03-16', '03-14', '03-13', '03-19']],
    ['sizdah-bedar', ['04-02', '04-02', '04-01', '04-01', '04-02']],
    ['yalda', ['12-21', '12-21', '12-20', '12-20', '12-21']],
    ['tirgan', ['07-01 07-04', '07-01 07-04', '06-30 07-03', '06-30 07-03', '07-01 07-04']],
    ['mehregan', ['10-02', '10-02', '10-01', '10-01', '10-02']],
    ['sadeh', ['01-30', '01-30', '01-30', '01-29', '01-29']],
    ['parsi-new-year', ['08-15', '08-15', '08-14', '08-14', '08-14']],
    ['umuganura', ['08-07', '08-06', '08-04', '08-03', '08-02']],
    ['iceland-summer', ['04-23', '04-22', '04-20', '04-19', '04-25']],
    ['thorrablot', ['01-23', '01-22', '01-21', '01-19', '01-25']],
    ['rasos', ['06-21', '06-21', '06-20', '06-21', '06-21']],
    ['we-tripantu', ['06-21', '06-21', '06-20', '06-20', '06-21']],
    ['zozobra', ['09-04', '09-03', '09-01', '08-31', '08-30']],
    ['matariki', ['07-10', '06-25', '07-14', '07-06', '06-21']],
    ['waqxaqib-batz', ['06-22', '03-09 11-24', '08-10', '04-27', '01-12 09-29']],
    ['maya-solar-new-year', ['02-14 02-18', '02-14 02-18', '02-14 02-18', '02-13 02-17', '02-13 02-17']],
    ['nyepi', ['03-19', '03-08', '', '', '']],
    ['pchum-ben', ['09-27', '09-16', '09-04', '09-23', '']],
  ])('%s', (id, expected) => expect(days(id)).toEqual(expected))

  it('gives every festival an exact day or a time of year, in every year the page shows', () => {
    for (const f of WORLD.festivals) for (const y of [1889, 1950, 2000, ...YEARS, 2053, 2150, 2238]) expect(datesOf(f, y).length > 0 || !!f.about, `${f.id} ${y}`).toBe(true)
  })
  it('puts “about” where the exact days have been', () => {
    for (const f of WORLD.festivals)
      if (f.about)
        for (const y of YEARS)
          for (const { start, main = start } of datesOf(f, y)) {
            const n = main.month * 100 + main.day
            expect(n, `${f.id} ${y}`).toBeGreaterThanOrEqual(f.about.from[0] * 100 + f.about.from[1])
            expect(n, `${f.id} ${y}`).toBeLessThanOrEqual(f.about.to[0] * 100 + f.about.to[1])
          }
  })
})

// The Songkran lady (ROADMAP J66) against the palace's notices, the royal proclamations of 1864 and
// 1895 and the list of birth years (docs/world-2026/arts/thaimore/rules.md section 5, calculation.md
// section 6 and sources.md sections 7 and 8).
import { describe, expect, it } from 'vitest'
import { eraYear, fromJdn, thaloengSokSeconds } from 'suriyayatra'
import { LADIES, ladiesAtBirth, LADY_YEARS, NOTICES, songkranLady, type Pose } from './songkranLady.ts'

const hms = (s: number) => [Math.floor(s / 3600), Math.floor(s / 60) % 60, s % 60].map((x) => String(x).padStart(2, '0')).join(':')
/** The sum alone, with no notice: day of April and time. */
const sum = (year: number) => {
  const e = eraYear(year - 638)
  const at = e.thaloengSokJdn * 86_400 + thaloengSokSeconds(year - 638) - 187_056
  const d = fromJdn(Math.floor(at / 86_400))
  return `${d.day} ${hms(at % 86_400)}`
}

describe('the sum', () => {
  it('gives the calculated times written in the research', () => {
    const want: Record<number, string> = { 1895: '12 13:12:00', 1999: '14 11:02:24', 2004: '13 18:05:24', 2006: '14 06:30:36', 2009: '14 01:08:24', 2021: '14 03:39:36', 2024: '13 22:17:24', 2025: '14 04:30:00', 2026: '14 10:42:36', 1975: '14 06:00:00', 1948: '13 06:19:48', 2033: '14 06:10:48' }
    for (const [y, t] of Object.entries(want)) expect(sum(+y), y).toBe(t)
    expect(sum(2027)).toMatch(/^14 16:55/)
  })
  it('gives the proclamation of 1895: Friday 12 April at 13:12, the era changing on the 14th at 17:09:36', () => {
    const l = songkranLady(1895)!
    expect([l.date, hms(l.second), l.ladies[0].weekday]).toEqual([{ year: 1895, month: 4, day: 12 }, '13:12:00', 5])
    expect(hms(thaloengSokSeconds(1895 - 638))).toBe('17:09:36')
  })
})

describe('the palace’s notices', () => {
  // Year, day of April, weekday of the lady (0 Sunday), pose.
  const PRINTED: [number, number, number, Pose][] = [
    [1999, 14, 3, 'stand'], [2004, 13, 2, 'sit'], [2006, 14, 5, 'stand'], [2008, 13, 0, 'sit'], [2009, 14, 1, 'eyesClosed'], [2010, 14, 3, 'stand'], [2011, 14, 4, 'sit'],
    [2012, 13, 5, 'eyesOpen'], [2013, 14, 6, 'eyesClosed'], [2014, 14, 1, 'stand'], [2015, 14, 2, 'sit'], [2016, 13, 3, 'eyesOpen'], [2018, 14, 6, 'stand'], [2020, 13, 1, 'eyesOpen'],
    [2021, 14, 2, 'eyesClosed'], [2022, 14, 4, 'stand'], [2023, 14, 5, 'sit'], [2024, 13, 6, 'eyesOpen'], [2025, 14, 0, 'eyesClosed'], [2026, 14, 2, 'stand'],
  ]
  it('names the same lady and pose in all twenty', () => {
    expect(PRINTED.map((x) => x[0])).toEqual(Object.keys(NOTICES).map(Number))
    for (const [y, day, weekday, pose] of PRINTED) {
      const l = songkranLady(y)!
      expect([l.date.day, l.ladies.map((x) => x.weekday), l.pose, l.notice], String(y)).toEqual([day, [weekday], pose, true])
    }
  })
  it('finds the lady without the notice’s help, and the pose in all but 2004 and 2008', () => {
    const off: number[] = []
    for (const [y, , weekday, pose] of PRINTED) {
      const [, t] = sum(y).split(' ')
      const s = t.split(':').reduce((a, x) => a * 60 + Number(x), 0)
      const d = new Date(Date.UTC(y, 3, Number(sum(y).split(' ')[0]))).getUTCDay()
      expect((d + (s < 21_600 ? 6 : 0)) % 7, String(y)).toBe(weekday)
      if ((s < 21_600 ? 'eyesClosed' : s < 43_200 ? 'stand' : s < 64_800 ? 'sit' : 'eyesOpen') !== pose) off.push(y)
    }
    expect(off).toEqual([2004, 2008])
  })
})

describe('other years', () => {
  it('gives the lady of every birth year in the list, B.E. 2473 to 2580', () => {
    const LIST = [
      '2473 2479 2484 2490 2495 2501 2512 2523 2529 2534 2540 2551 2562 2568 2573 2579',
      '2474 2485 2496 2502 2507 2513 2518 2524 2535 2541 2546 2552 2557 2563 2574',
      '2475 2480 2486 2491 2497 2508 2514 2519 2525 2530 2536 2547 2558 2564 2569 2575 2580',
      '2481 2487 2492 2498 2503 2509 2520 2531 2537 2542 2548 2553 2559 2570',
      '2476 2482 2493 2504 2510 2515 2521 2526 2532 2543 2554 2560 2565 2571 2576',
      '2477 2483 2488 2494 2499 2505 2516 2527 2533 2538 2544 2549 2555 2566 2572 2577',
      '2478 2489 2500 2506 2511 2517 2522 2528 2539 2545 2550 2556 2561 2567 2578',
    ].map((x) => x.split(' ').map(Number))
    expect(LIST.flat()).toHaveLength(108)
    LIST.forEach((years, weekday) => {
      for (const be of years) expect(songkranLady(be - 543)!.ladies[0].weekday, String(be)).toBe(weekday)
    })
  })
  it('shows both ladies for 1975 and one for every other year in reach', () => {
    expect(songkranLady(1975)!.ladies.map((x) => x.lady.name.en)).toEqual(['Khorakha Thewi', 'Thungsa Thewi'])
    for (let y = 1930; y <= 2100; y++) if (y !== 1975) expect(songkranLady(y)!.ladies, String(y)).toHaveLength(1)
  })
  it('leaves the pose out near a change of pose', () => {
    expect(songkranLady(2027)).toMatchObject({ pose: 'sit', notice: false, exact: false, date: { day: 14 } })
    for (const y of [1948, 1975, 2033]) expect(songkranLady(y)!.pose, String(y)).toBeUndefined()
  })
  it('stops at the calendar’s years', () => {
    expect(songkranLady(LADY_YEARS.from)).not.toBeNull()
    expect(songkranLady(LADY_YEARS.to)).not.toBeNull()
    expect(songkranLady(LADY_YEARS.from - 1)).toBeNull()
    expect(songkranLady(LADY_YEARS.to + 1)).toBeNull()
  })
})

describe('at a birth', () => {
  const at = (year: number, month: number, day: number, h: number | null = 12, m = 0) => ladiesAtBirth({ year, month, day }, h === null ? null : h * 3600 + m * 60).map((x) => `${x.year} ${x.ladies[0].lady.name.th}`)
  it('takes last year’s lady until the Sun crosses', () => {
    expect(at(1990, 1, 10)).toEqual(['1989 กิริณีเทวี'])
    expect(at(1990, 4, 20)).toEqual(['1990 กิมิทาเทวี'])
    expect(at(1994, 4, 15)).toEqual(['1994 มณฑาเทวี'])
  })
  it('on the day itself goes by the time, and shows both without one', () => {
    // 14 April 1990: the Sun crosses at about 03:09.
    expect(at(1990, 4, 14, 2)).toEqual(['1989 กิริณีเทวี'])
    expect(at(1990, 4, 14, 4)).toEqual(['1990 กิมิทาเทวี'])
    expect(at(1990, 4, 14, null)).toEqual(['1989 กิริณีเทวี', '1990 กิมิทาเทวี'])
  })
})

it('never uses the name that sounds like bad luck', () => {
  expect(JSON.stringify(LADIES)).not.toMatch(/กาฬกิณี|kalakini/i)
})

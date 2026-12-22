// Festivals and offerings (J8): every festival is written in both languages,
// names its sources and has a date rule, and the dates match published calendars.
import { describe, expect, it } from 'vitest'
import { purposeById } from '../../calendar/purposes.ts'
import { isoOf } from '../../core/time/date.ts'
import { FESTIVALS, MOVED_FESTIVALS, festivalById } from './data.ts'
import { DATED_IDS, festivalDate, festivalDates, FESTIVAL_YEARS } from './dates.ts'
import { FIRST_TIME } from './firstTime.ts'
import { holyDaysOn, nameOn, nextWithin, startingOn } from './upcoming.ts'
import { hinduDate, type HinduRule } from './hindu.ts'

const THAI = /[฀-๿]/
const iso = (id: string, year: number) => {
  const d = festivalDate(id, year)
  return d ? isoOf(d.start) : null
}
const isoEnd = (id: string, year: number) => {
  const d = festivalDate(id, year)
  return d?.end ? isoOf(d.end) : null
}

/** Every { en, th } pair inside a value. */
function pairs(v: unknown, out: { en: string; th: string }[] = []): { en: string; th: string }[] {
  if (Array.isArray(v)) for (const x of v) pairs(x, out)
  else if (v && typeof v === 'object') {
    const o = v as Record<string, unknown>
    if (typeof o.en === 'string' && 'th' in o) out.push(o as { en: string; th: string })
    for (const x of Object.values(o)) pairs(x, out)
  }
  return out
}

describe('festival data', () => {
  it('has unique ids, sources with links, and every text in both languages', () => {
    const ids = FESTIVALS.map((f) => f.id)
    expect(new Set(ids).size).toBe(ids.length)
    for (const f of FESTIVALS) {
      expect(f.id).toMatch(/^[a-z0-9-]+$/)
      expect(f.sources.length, f.id).toBeGreaterThan(0)
      for (const s of f.sources) expect(s.url, f.id).toMatch(/^https:\/\//)
      expect(f.offerings.length, f.id).toBeGreaterThan(0)
      expect(f.whatToDo.length, f.id).toBeGreaterThan(0)
      for (const p of pairs(f)) {
        expect(p.en.trim(), f.id).toBeTruthy()
        expect(p.th, `${f.id}: ${p.en}`).toMatch(THAI)
      }
    }
  })

  it('covers all six traditions, with at least eight festivals each', () => {
    for (const c of ['thai', 'chinese', 'japanese', 'korean', 'indian', 'western'] as const) expect(FESTIVALS.filter((f) => f.origins.includes(c)).length, c).toBeGreaterThanOrEqual(8)
  })

  it('gives every festival one easy way in for someone new to it, in both languages', () => {
    expect(Object.keys(FIRST_TIME).sort()).toEqual(FESTIVALS.map((f) => f.id).sort())
    for (const [id, p] of Object.entries(FIRST_TIME)) {
      expect(p.en.length, id).toBeGreaterThan(10)
      expect(p.en.length, id).toBeLessThan(160)
      expect(p.th, id).toMatch(THAI)
    }
  })

  it('gives every festival a date rule, and every rule a festival', () => {
    expect([...DATED_IDS].sort()).toEqual(FESTIVALS.map((f) => f.id).sort())
  })

  it('sends the id of a festival taken out to the one in its place, and never reuses it', () => {
    const ids = FESTIVALS.map((f) => f.id)
    for (const [old, now] of Object.entries(MOVED_FESTIVALS)) {
      expect(ids).not.toContain(old)
      expect(festivalById(old)?.id).toBe(now ?? undefined)
    }
    expect(festivalById('halloween')?.id).toBe('samhain')
    expect(festivalById('songkran')?.id).toBe('songkran')
  })

  it('links only to purposes Good days has, within its longest search', () => {
    for (const f of FESTIVALS)
      for (const l of f.goodDays ?? []) {
        expect(purposeById(l.purpose), `${f.id}: ${l.purpose}`).toBeTruthy()
        expect(l.days, f.id).toBeGreaterThan(0)
        expect(l.days, f.id).toBeLessThanOrEqual(120)
      }
  })

  // Ten years a test: all 61 in one took over 8 seconds of work, and ran past the time limit on a busy computer (ROADMAP J74).
  it.each([2000, 2010, 2020, 2030, 2040, 2050, 2060])('finds a day for every festival in every year, ten years from %i (up to 2060)', (from) => {
    for (let y = from; y <= Math.min(from + 9, 2060); y++)
      for (const id of DATED_IDS) {
        const d = festivalDate(id, y)
        expect(d, `${id} ${y}`).not.toBeNull()
        expect(d!.start.year, `${id} ${y}`).toBe(y)
      }
  })

  it('gives no date outside the years the calendars cover', () => {
    expect(festivalDate('songkran', FESTIVAL_YEARS.from - 1)).toBeNull()
    expect(festivalDate('songkran', FESTIVAL_YEARS.to + 1)).toBeNull()
  })
})

describe('festival dates', () => {
  it('Thai Buddhist days 2026 (the official holidays: an extra eighth month this year)', () => {
    expect(iso('makha-bucha', 2026)).toBe('2026-03-03')
    expect(iso('visakha-bucha', 2026)).toBe('2026-05-31')
    expect(iso('asanha-bucha', 2026)).toBe('2026-07-29')
    expect(iso('khao-phansa', 2026)).toBe('2026-07-30')
    expect(iso('ok-phansa', 2026)).toBe('2026-10-26')
    expect(iso('loy-krathong', 2026)).toBe('2026-11-24')
    expect(isoEnd('kathin', 2026)).toBe('2026-11-24')
    expect(iso('loy-krathong', 2025)).toBe('2025-11-05')
  })

  it('Sart Thai falls on the last day of the tenth lunar month', () => {
    expect(iso('sart-thai', 2025)).toBe('2025-09-22')
    expect(iso('sart-thai', 2026)).toBe('2026-10-11')
  })

  it('Chinese New Year: shopping day, offering day and New Year’s Day', () => {
    // New Year's Day: 29 Jan 2025, 17 Feb 2026, 6 Feb 2027, 26 Jan 2028.
    expect([iso('chinese-new-year', 2025), isoEnd('chinese-new-year', 2025)]).toEqual(['2025-01-27', '2025-01-29'])
    expect(isoEnd('chinese-new-year', 2026)).toBe('2026-02-17')
    expect(isoEnd('chinese-new-year', 2027)).toBe('2027-02-06')
    expect(isoEnd('chinese-new-year', 2028)).toBe('2028-01-26')
  })

  it('Chinese lunar festivals and solar terms', () => {
    expect(iso('mid-autumn', 2025)).toBe('2025-10-06')
    expect(iso('mid-autumn', 2026)).toBe('2026-09-25')
    expect(iso('dragon-boat', 2025)).toBe('2025-05-31')
    expect(iso('ghost-festival', 2025)).toBe('2025-09-06')
    expect([iso('vegetarian-festival', 2025), isoEnd('vegetarian-festival', 2025)]).toEqual(['2025-10-21', '2025-10-29'])
    expect(iso('qingming', 2025)).toBe('2025-04-04')
    expect(iso('qingming', 2026)).toBe('2026-04-05')
    expect(iso('dongzhi', 2025)).toBe('2025-12-21')
  })

  it('Japanese days by the solar terms: Setsubun and the Higan weeks', () => {
    expect(iso('setsubun', 2025)).toBe('2025-02-02')
    expect(iso('setsubun', 2026)).toBe('2026-02-03')
    expect([iso('spring-higan', 2026), isoEnd('spring-higan', 2026)]).toEqual(['2026-03-17', '2026-03-23'])
    expect([iso('autumn-higan', 2026), isoEnd('autumn-higan', 2026)]).toEqual(['2026-09-20', '2026-09-26'])
  })

  // timeanddate.com's tables for India, 2021 to 2031 (opened 17 December 2026).
  // Holi there is the day of colours, the day after the bonfire this app starts with.
  const TAD: Partial<Record<HinduRule, string[]>> = {
    holi: ['03-29', '03-18', '03-08', '03-25', '03-14', '03-04', '03-22', '03-11', '03-01', '03-20', '03-09'],
    'maha-shivaratri': ['03-11', '03-01', '02-18', '03-08', '02-26', '02-15', '03-06', '02-23', '02-11', '03-02', '02-20'],
    'raksha-bandhan': ['08-22', '08-11', '08-30', '08-19', '08-09', '08-28', '08-17', '08-05', '08-23', '08-13', '08-02'],
    janmashtami: ['08-30', '08-19', '09-07', '08-26', '08-16', '09-04', '08-25', '08-13', '09-01', '08-21', '08-10'],
    'ganesh-chaturthi': ['09-10', '08-31', '09-19', '09-07', '08-27', '09-14', '09-04', '08-23', '09-11', '09-01', '09-20'],
    navaratri: ['10-07', '09-26', '10-15', '10-03', '09-22', '10-11', '09-30', '09-19', '10-08', '09-28', '10-17'],
    dussehra: ['10-15', '10-05', '10-24', '10-12', '10-02', '10-20', '10-09', '09-27', '10-16', '10-06', '10-25'],
    diwali: ['11-04', '10-24', '11-12', '10-31', '10-20', '11-08', '10-29', '10-17', '11-05', '10-26', '11-14'],
  }
  it.each(Object.entries(TAD))('Hindu %s matches timeanddate.com for 2021–2031', (rule, want) => {
    const got = want.map((_, i) => {
      const y = 2021 + i
      const d = hinduDate(rule as HinduRule, y)!
      if (rule === 'holi') return isoEnd('holi', y)!.slice(5)
      return isoOf(d).slice(5)
    })
    expect(got).toEqual(want)
  })

  it('Makar Sankranti: the day the Sun enters Capricorn, the next day if after sunset', () => {
    // 2024: 02:43 on the 15th; 2027 and 2031: after sunset on the 14th, so the 15th.
    expect([2024, 2025, 2026, 2027, 2028, 2031].map((y) => iso('makar-sankranti', y)!.slice(5))).toEqual(['01-15', '01-14', '01-14', '01-15', '01-15', '01-15'])
  })
})

/** Every date of a festival's rule in a year, by the day that counts, as "02-17". */
const mains = (id: string, year: number) => festivalDates(id, year).map((d) => isoOf(d.main ?? d.start).slice(5))

// Published calendars for 2026, 2027 and 2028, opened 22 December 2026.
describe('festival dates 2026 to 2028, against published calendars', () => {
  // Korea: the national astronomy institute's yearly calendar data (KASI 월력요항); Seollal,
  // Buddha's Birthday and Chuseok from timeanddate.com's Korean holidays.
  const KOREA: Record<string, [string, string, string]> = {
    seollal: ['02-17', '02-07', '01-27'],
    daeboreum: ['03-03', '02-21', '02-10'],
    hansik: ['04-06', '04-06', '04-05'],
    'korean-buddha-birthday': ['05-24', '05-13', '05-02'],
    dano: ['06-19', '06-09', '05-28'],
    chilseok: ['08-19', '08-08', '08-26'],
    chuseok: ['09-25', '09-15', '10-03'],
    'korean-dongji': ['12-22', '12-22', '12-21'],
  }
  it.each(Object.entries(KOREA))('Korean %s', (id, want) => {
    expect([2026, 2027, 2028].map((y) => mains(id, y)[0])).toEqual(want)
  })
  it('Korean sambok, the three hottest days (KASI)', () => {
    expect(mains('sambok', 2026)).toEqual(['07-15', '07-25', '08-14'])
    expect(mains('sambok', 2027)).toEqual(['07-20', '07-30', '08-09'])
    expect(mains('sambok', 2028)).toEqual(['07-14', '07-24', '08-13'])
  })

  // Chinese: timeanddate.com's calendar for Taiwan, which lists the gods' days.
  const CHINESE: Record<string, [string, string, string]> = {
    'lantern-festival': ['03-03', '02-20', '02-09'],
    'earth-god': ['03-20', '03-09', '02-26'],
    guanyin: ['04-06', '03-26', '03-14'],
    mazu: ['05-09', '04-29', '04-17'],
    'dragon-boat': ['06-19', '06-09', '05-28'],
    'guan-yu': ['06-27', '06-17', '06-05'],
    qixi: ['08-19', '08-08', '08-26'],
    'ghost-festival': ['08-27', '08-16', '09-03'],
    'mid-autumn': ['09-25', '09-15', '10-03'],
    'double-ninth': ['10-18', '10-08', '10-26'],
    dongzhi: ['12-22', '12-22', '12-21'],
  }
  it.each(Object.entries(CHINESE))('Chinese %s', (id, want) => {
    expect([2026, 2027, 2028].map((y) => mains(id, y)[0])).toEqual(want)
  })
  it('Chinese days of 2570 in a Thai newspaper’s list (Thairath)', () => {
    const want = { 'kitchen-god': '01-31', 'chinese-new-year': '02-06', 'gods-return': '02-09', 'jade-emperor': '02-14', 'lantern-festival': '02-20', qingming: '04-05', 'dragon-boat': '06-09', 'ghost-festival': '08-16' }
    expect(Object.fromEntries(Object.keys(want).map((id) => [id, mains(id, 2027)[0]]))).toEqual(want)
  })

  it('Western equinoxes and solstices in London (timeanddate.com)', () => {
    const sun = ['spring-equinox', 'summer-solstice', 'autumn-equinox', 'winter-solstice']
    expect(sun.map((id) => mains(id, 2027)[0])).toEqual(['03-20', '06-21', '09-23', '12-22'])
    expect(sun.map((id) => mains(id, 2028)[0])).toEqual(['03-20', '06-20', '09-22', '12-21'])
  })

  it('the old days of Ireland and Rome fall on the same dates every year (J67)', () => {
    for (const y of [2026, 2027, 2028]) {
      expect(['imbolc', 'beltane'].map((id) => mains(id, y)[0])).toEqual(['02-01', '05-01'])
      expect([iso('samhain', y), isoEnd('samhain', y)]).toEqual([`${y}-10-31`, `${y}-11-01`])
      expect([iso('parentalia', y), isoEnd('parentalia', y)]).toEqual([`${y}-02-13`, `${y}-02-22`])
      expect([iso('saturnalia', y), isoEnd('saturnalia', y)]).toEqual([`${y}-12-17`, `${y}-12-23`])
    }
  })

  // Kapook's วันพระ list, for 2569 and 2570.
  const PHRA_2569 = '1/3 1/11 1/18 1/26 2/2 2/10 2/16 2/24 3/3 3/11 3/18 3/26 4/2 4/10 4/16 4/24 5/1 5/9 5/16 5/24 5/31 6/8 6/14 6/22 6/29 7/7 7/14 7/22 7/29 8/6 8/13 8/21 8/28 9/5 9/11 9/19 9/26 10/4 10/11 10/19 10/26 11/3 11/9 11/17 11/24 12/2 12/9 12/17 12/24'
  // Kapook also lists 7/19, Khao Phansa: a Buddhist holiday, but not a holy day by the Moon's quarters.
  const PHRA_2570 = '1/1 1/7 1/15 1/22 1/30 2/6 2/14 2/21 3/1 3/7 3/15 3/22 3/30 4/6 4/14 4/21 4/29 5/5 5/13 5/20 5/28 6/4 6/12 6/19 6/27 7/3 7/11 7/18 7/26 8/2 8/10 8/17 8/25 8/31 9/8 9/15 9/23 9/30 10/8 10/15 10/23 10/29 11/6 11/13 11/21 11/28 12/6 12/13 12/21 12/27'
  it('Thai holy days (วันพระ) of 2569 and 2570', () => {
    const got = (y: number) => festivalDates('wan-phra', y).map((d) => `${d.start.month}/${d.start.day}`).join(' ')
    expect(got(2026)).toBe(PHRA_2569)
    expect(got(2027)).toBe(PHRA_2570)
  })

  it('Pongal, and Wai Khru on the second Thursday of June', () => {
    expect([2026, 2027, 2028].map((y) => festivalDates('pongal', y)[0].days && mains('pongal', y)[0])).toEqual(['01-14', '01-15', '01-15'])
    expect([2026, 2027, 2028].map((y) => mains('wai-khru', y)[0])).toEqual(['06-11', '06-10', '06-08'])
  })
})

describe('what falls on a day', () => {
  const at = (s: string) => {
    const [year, month, day] = s.split('-').map(Number)
    return { year, month, day }
  }
  const ids = (s: string, ...c: Parameters<typeof holyDaysOn>[1]) => holyDaysOn(at(s), c).map((x) => x.f.id)

  it('names the festivals of the traditions asked for, festivals first', () => {
    expect(ids('2026-12-22', 'thai')).toEqual([])
    expect(ids('2026-12-22', 'chinese', 'korean')).toEqual(['dongzhi', 'korean-dongji'])
    expect(ids('2026-07-29', 'thai')).toEqual(['asanha-bucha', 'wan-phra'])
  })

  it('keeps a festival that runs over New Year, and names each day of Chinese New Year', () => {
    expect(ids('2027-01-01', 'western')).toEqual(['western-new-year'])
    const names = ['2027-02-04', '2027-02-05', '2027-02-06'].map((d) => {
      const x = holyDaysOn(at(d), ['chinese']).find((c) => c.f.id === 'chinese-new-year')!
      return nameOn(x.f, x.date, at(d)).en
    })
    expect(new Set(names).size).toBe(3)
  })

  it('does not repeat a month-long festival every day', () => {
    expect(ids('2026-11-10', 'thai')).not.toContain('kathin')
    expect(ids('2026-10-27', 'thai')).toContain('kathin')
  })

  it('looks ahead for the next festival, past the monthly days', () => {
    expect(nextWithin(at('2027-02-16'), 7, ['thai'])?.x.f.id).toBe('makha-bucha')
    expect(nextWithin(at('2026-12-22'), 7, ['thai'])).toBeNull()
    expect(startingOn(at('2026-12-24'), ['thai']).map((x) => x.f.id)).toEqual(['wan-phra'])
  })
})

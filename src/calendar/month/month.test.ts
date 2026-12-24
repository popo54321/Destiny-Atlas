// The month grid's traditional dates, festivals and choices (ROADMAP J19), checked on known days.
import { describe, expect, it, vi } from 'vitest'
vi.hoisted(() => {
  // The Moon's phase is worked out for the device's day; Bangkok's, as for Test.
  ;(globalThis as unknown as { process: { env: Record<string, string | undefined> } }).process.env.TZ = 'Asia/Bangkok'
})
import { chineseDay } from '../../core/lunisolar/chineseDate.ts'
import { gridKey, tradMonth, DATE_CULTURES } from './dates.ts'
import { festivalCultures, monthFestivals, shortName } from './festivals.ts'
import { festivalDates } from '../../sections/festivals/dates.ts'
import { isoOf } from '../../core/time/index.ts'
import { dateCultures, dotArts, dotOf, startCulture } from './choice.ts'
import { MONTH_GRID_WORDS } from './words.ts'
import type { RowResult } from '../../core/agree/index.ts'

const day = (c: Parameters<typeof tradMonth>[0], lang: 'en' | 'th', year: number, month: number, d: number) => tradMonth(c, year, month, lang)[d - 1]

describe('traditional dates, December 2026', () => {
  it('Thai: waxing or waning day, the month on its first day, and the holy days', () => {
    expect(day('thai', 'th', 2026, 12, 14).short).toBe('ขึ้น๕ค่ำ')
    expect(day('thai', 'en', 2026, 12, 14).short).toBe('waxing 5')
    expect(day('thai', 'th', 2026, 12, 14).full.text).toBe('ขึ้น 5 ค่ำ เดือนอ้าย')
    expect(day('thai', 'en', 2026, 12, 14).full).toEqual({ text: 'Day 5 of the waxing moon, 1st Thai lunar month', term: 'ขึ้น 5 ค่ำ เดือนอ้าย' })
    // 10 December is ขึ้น 1 ค่ำ เดือนอ้าย: the cell names the month.
    expect(day('thai', 'th', 2026, 12, 10).short).toBe('เดือนอ้าย')
    expect(day('thai', 'en', 2026, 12, 10).short).toBe('month 1')
    // วันพระ: แรม 8 (2 December), แรม 15 (9 December), ขึ้น 8 (17 December), ขึ้น 15 (24 December).
    const holy = tradMonth('thai', 2026, 12, 'th').filter((d) => d.label === 'วันพระ').map((d) => d.iso.slice(8))
    expect(holy).toEqual(['02', '09', '17', '24'])
    expect(day('thai', 'en', 2026, 12, 17)).toMatchObject({ label: 'Holy day', mark: 'key' })
  })

  it('Chinese: the lunar month and day in numbers, and 初一, 十五 and the solar terms marked', () => {
    expect(day('chinese', 'en', 2026, 12, 13).short).toBe('11.5')
    expect(day('chinese', 'en', 2026, 12, 13).full).toEqual({ text: 'Day 5 of the 11th month, Chinese lunar calendar', term: '冬月初五' })
    expect(day('chinese', 'th', 2026, 12, 13).full.text).toBe('วันที่ 5 เดือน 11 ตามปฏิทินจีน')
    expect(day('chinese', 'en', 2026, 12, 9)).toMatchObject({ short: '11.1', mark: 'key' })
    expect(day('chinese', 'en', 2026, 12, 23)).toMatchObject({ short: '11.15', mark: 'key' })
    expect(day('chinese', 'en', 2026, 12, 22)).toMatchObject({ label: 'Winter Solstice', mark: 'key' })
    expect(day('chinese', 'th', 2026, 12, 22).label).toBe('เหมายัน')
    expect(day('chinese', 'en', 2026, 12, 14).mark).toBeUndefined()
    // An extra month says so in words: 闰六月 of 2025.
    expect(day('chinese', 'en', 2025, 7, 25).short).toBe('leap 6.1')
    expect(day('korean', 'th', 2025, 7, 25).short).toBe('แทรก 6.1')
  })

  it('reads Chinese day numbers', () => {
    expect(['初一', '初十', '十一', '十五', '二十', '廿三', '三十'].map(chineseDay)).toEqual([1, 10, 11, 15, 20, 23, 30])
  })

  it('Korean: the lunar month and day, with the holidays named in the reader’s language', () => {
    expect(day('korean', 'en', 2026, 12, 13).short).toBe('11.5')
    expect(day('korean', 'en', 2026, 12, 13).full).toEqual({ text: 'Day 5 of the 11th month, Korean lunar calendar', term: '음력 11월 5일' })
    expect(day('korean', 'th', 2026, 12, 22).label).toBe('เหมายัน')
    // Chuseok 2026 is 25 September (음력 8월 15일).
    expect(day('korean', 'en', 2026, 9, 25)).toMatchObject({ short: '8.15', label: 'Chuseok', mark: 'key' })
    expect(day('korean', 'th', 2026, 9, 25).notes[0].text).toBe('ชูซอก (เทศกาลเก็บเกี่ยว) วันหยุดราชการเกาหลี')
  })

  it('Japanese: the six-day luck cycle, with the old-calendar date in the panel', () => {
    expect(day('japanese', 'en', 2026, 12, 4)).toMatchObject({ short: '大安', mark: 'good' })
    expect(day('japanese', 'en', 2026, 12, 3)).toMatchObject({ short: '仏滅', mark: 'bad' })
    expect(day('japanese', 'en', 2026, 12, 4).notes[0].text).toBe('Old Japanese calendar: day 26 of the 10th month')
    expect(day('japanese', 'th', 2026, 12, 4).full.text).toContain('ดีทั้งวัน')
    // The cycle runs 先勝 友引 先負 仏滅 大安 赤口 through each lunar month.
    expect(tradMonth('japanese', 2026, 12, 'en').slice(8, 14).map((d) => d.short)).toEqual(['大安', '赤口', '先勝', '友引', '先負', '仏滅'])
  })

  it('Japanese: a word under the kanji, one label, and a list of what they mean', () => {
    expect(day('japanese', 'en', 2026, 12, 15)).toMatchObject({ short: '大安', word: 'Lucky', label: 'Grow', labelBad: false })
    expect(day('japanese', 'en', 2026, 12, 13)).toMatchObject({ label: 'No start', labelBad: true })
    expect(day('japanese', 'th', 2026, 12, 16)).toMatchObject({ short: '赤口', word: 'เที่ยง', label: 'ดีที่สุด' })
    // The new moon of 7 February 2027 in Japan, a day after China's.
    expect(day('japanese', 'en', 2027, 2, 7)).toMatchObject({ short: '先勝', word: 'Early' })
    expect(day('japanese', 'en', 2027, 2, 7).notes[0].term).toBe('旧暦 1月1日')
    const key = gridKey('japanese', tradMonth('japanese', 2026, 12, 'en'), 'en')!
    expect(key.items.slice(0, 2)).toEqual([{ term: '大安', word: 'Lucky', text: 'good all day' }, { term: '赤口', word: 'Noon', text: 'only the hours around noon are good' }])
    expect(key.items.map((k) => k.term)).toContain('一粒万倍日')
    expect(gridKey('chinese', tradMonth('chinese', 2026, 12, 'en'), 'en')).toBeNull()
  })

  it('Indian: the lunar day at sunrise, with Ekadashi, full moon and new moon marked', () => {
    expect(day('indian', 'en', 2026, 12, 14).short).toBe('waxing 5')
    expect(day('indian', 'th', 2026, 12, 14).short).toBe('ขึ้น 5')
    expect(day('indian', 'en', 2026, 12, 14).full).toEqual({ text: 'Day 5 of the waxing moon, in the Indian month of Margashirsha', term: 'Shukla Panchami' })
    expect(day('indian', 'en', 2026, 12, 20)).toMatchObject({ label: 'Ekadashi', mark: 'key' })
    expect(day('indian', 'en', 2026, 12, 24)).toMatchObject({ short: 'waxing 15', label: 'Full moon' })
    expect(day('indian', 'th', 2026, 12, 8).label).toBe('เดือนดับ')
  })

  it('Western: the Moon’s shape, with full and new moon marked', () => {
    expect(day('western', 'en', 2026, 12, 9)).toMatchObject({ short: '🌑', label: 'New moon' })
    expect(day('western', 'en', 2026, 12, 24)).toMatchObject({ short: '🌕', label: 'Full moon' })
    expect(day('western', 'en', 2026, 12, 17).short).toBe('🌓')
    expect(day('western', 'en', 2026, 12, 13).short).toBe('🌒')
    expect(day('western', 'th', 2026, 12, 24).full.text).toBe('จันทร์เต็มดวง สว่าง 100%')
  })

  it('gives every culture a date for every day, in both languages', () => {
    for (const c of DATE_CULTURES)
      for (const lang of ['en', 'th'] as const) {
        const m = tradMonth(c, 2027, 2, lang)
        expect(m, `${c} ${lang}`).toHaveLength(28)
        for (const d of m) expect(d.short && d.full.text, `${c} ${lang} ${d.iso}`).toBeTruthy()
      }
  })

  it('has every word in Thai', () => {
    expect(Object.keys(MONTH_GRID_WORDS.th)).toEqual(Object.keys(MONTH_GRID_WORDS.en))
  })
})

describe('festivals on the grid', () => {
  it('lists the festivals of a month on each of their days', () => {
    const dec = monthFestivals(2026, 12, ['chinese', 'japanese'])
    expect(dec.get('2026-12-22')!.map((f) => f.festival.id)).toEqual(['dongzhi'])
    expect(dec.get('2026-12-31')!.map((f) => f.festival.id)).toEqual(['omisoka'])
    // Thailand has no festival this month; its holy days come from the date in the cell, not from here.
    expect(monthFestivals(2026, 12, ['thai']).size).toBe(0)
    // Chinese New Year 2027: the shopping day (4 February), the eve and New Year's Day (6 February).
    const feb = monthFestivals(2027, 2, ['chinese'])
    expect(['2027-02-04', '2027-02-05', '2027-02-06'].map((d) => feb.get(d)?.[0])).toMatchObject([
      { festival: { id: 'chinese-new-year' }, starts: true },
      { festival: { id: 'chinese-new-year' }, starts: true },
      { festival: { id: 'chinese-new-year' }, starts: true },
    ])
  })

  it('shows only the festival calendars in the choice, the dates shown first', () => {
    expect(festivalCultures('japanese', ['chinese', 'japanese', 'korean'])).toEqual(['japanese', 'chinese', 'korean'])
    expect(festivalCultures('western', ['western'])).toEqual(['western'])
    expect(festivalCultures('thai', ['chinese', 'japanese', 'korean', 'thai', 'indian', 'western'])).toEqual(['thai', 'chinese', 'japanese', 'korean', 'indian', 'western'])
  })

  it('shortens a festival’s name for a day cell', () => {
    const f = monthFestivals(2026, 12, ['japanese']).get('2026-12-31')![0]
    expect(shortName(f, 'en')).toBe('Ōmisoka')
    expect(shortName(f, 'th')).toBe('โอมิโซกะ')
  })

  it('marks Ekadashi on the same days as the Festivals page', () => {
    for (let m = 1; m <= 12; m++) {
      const grid = tradMonth('indian', 2027, m, 'en').filter((d) => d.label === 'Ekadashi').map((d) => d.iso)
      const page = festivalDates('ekadashi', 2027).map((d) => isoOf(d.start)).filter((d) => Number(d.slice(5, 7)) === m)
      expect(grid).toEqual(page)
    }
  })
})

describe('Dates from and the dots follow the choice of what to see', () => {
  it('offers only the cultures in the choice', () => {
    expect(dateCultures('all')).toEqual(['chinese', 'japanese', 'korean', 'thai', 'indian', 'western'])
    expect(dateCultures('mix:chinese+korean+japanese')).toEqual(['chinese', 'japanese', 'korean'])
    expect(dateCultures('mix:indian+thai')).toEqual(['thai', 'indian'])
    expect(dateCultures('culture:thai')).toEqual(['thai'])
    expect(dateCultures('art:ziwei')).toEqual(['chinese'])
    expect(dateCultures('art:numerology')).toEqual(['western'])
  })

  it('starts on the one culture, the tradition followed, Thai for Thai readers, or the first', () => {
    expect(startCulture('art:saju', null, 'th')).toBe('korean')
    expect(startCulture('all', 'thaiIndian', 'en')).toBe('thai')
    expect(startCulture('mix:indian+thai', 'thaiIndian', 'en')).toBe('thai')
    expect(startCulture('all', 'japanese', 'th')).toBe('japanese')
    expect(startCulture('all', null, 'th')).toBe('thai')
    expect(startCulture('all', null, 'en')).toBe('chinese')
    expect(startCulture('mix:chinese+korean+japanese', 'western', 'th')).toBe('chinese')
  })

  it('colours the dots by the main art of the dates shown, or every art when combined', () => {
    expect(dotArts('all', false, 'korean')).toEqual(['saju'])
    expect(dotArts('all', false, 'chinese')).toEqual(['bazi'])
    expect(dotArts('culture:western', false, 'western')).toEqual(['western'])
    expect(dotArts('art:numerology', false, 'western')).toEqual(['numerology'])
    expect(dotArts('mix:chinese+korean+japanese', true, 'chinese')).toEqual(['bazi', 'ziwei', 'flyingstars', 'ninestar', 'saju'])
    expect(dotArts('mix:chinese+korean+japanese', true, 'chinese', ['ziwei'])).toEqual(['bazi', 'flyingstars', 'ninestar', 'saju'])
  })

  it('turns a day’s result into a dot', () => {
    const r = (verdict: RowResult['verdict'], raw: RowResult['raw'] = verdict, settledBy?: RowResult['settledBy']) => ({ verdict, raw, settledBy }) as RowResult
    expect(dotOf(undefined)).toBeUndefined()
    expect(dotOf(null)).toBeUndefined()
    expect(dotOf(r('veryGood'))).toBe('good')
    expect(dotOf(r('good'))).toBe('good')
    expect(dotOf(r('mixed'))).toBe('mixed')
    expect(dotOf(r('avoid'))).toBe('bad')
    expect(dotOf(r('mixed', 'split'))).toBe('split')
    expect(dotOf(r('good', 'split', 'thaiIndian'))).toBe('good')
  })
})

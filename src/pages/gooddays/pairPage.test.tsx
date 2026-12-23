// Good days for two people on the page (ROADMAP J38): opened from Compatibility, offered for a wedding, and the calendar file.
import { beforeAll, beforeEach, describe, expect, it, vi } from 'vitest'
vi.hoisted(() => {
  vi.useFakeTimers({ toFake: ['Date'] })
  vi.setSystemTime(new Date('2026-12-22T05:00:00Z'))
})
vi.mock('../../i18n/lang.ts', async (orig) => {
  const real = await orig<typeof import('../../i18n/lang.ts')>()
  return { ...real, useLang: () => [real.getLang(), real.setLang] as const }
})
import { renderToString } from 'react-dom/server'
import { inLang } from '../../golden/fixtures.ts'
import { _resetPeopleCache } from '../../people/people.ts'
import { BANGKOK } from '../../core/time/index.ts'
import { pairDays, type PairDay } from '../../calendar/gooddays/pair.ts'
import { findDays } from '../../calendar/gooddays/finder.ts'
import { gdPerson, type GdPerson } from '../../calendar/gooddays/person.ts'
import { purposeById } from '../../calendar/purposes.ts'
import { computeChart } from '../../chart/engine/chart.ts'
import GoodDaysView from './GoodDaysView.tsx'
import MatchPage from '../match/MatchPage.tsx'
import { askGoodDays, clearGoodDaysAsk } from './handoff.ts'
import { dayEvents, fileName, pairEvents } from './calendarFile.ts'
import { toIcs } from '../../calendar/ics.ts'

const mem = new Map<string, string>()
beforeAll(() => {
  globalThis.localStorage = {
    getItem: (k: string) => mem.get(k) ?? null,
    setItem: (k: string, v: string) => void mem.set(k, String(v)),
    removeItem: (k: string) => void mem.delete(k),
    clear: () => mem.clear(),
    key: (i: number) => [...mem.keys()][i] ?? null,
    get length() {
      return mem.size
    },
  } as Storage
})
const place = { name: 'Bangkok', latitude: 13.75, longitude: 100.5, timeZone: 'Asia/Bangkok' }
const who = (id: string, name: string, date: string, gender: string) => ({ id, form: { name, date, time: '09:00', timeUnknown: false, place, manualZone: '', manualLongitude: '', manualLatitude: '', gender, useTrueSolarTime: false, ziHourRule: 'next-day' }, updated: 1 })
const save = (n: number) => {
  mem.set('bazi.people.v1', JSON.stringify({ people: [who('p1', 'Ann', '1991-03-04', 'female'), who('p2', 'Ben', '1990-09-12', 'male')].slice(0, n), activeId: 'p1', meId: 'p1' }))
  _resetPeopleCache()
}
const text = (html: string) => html.replace(/<[^>]*>/g, '').replace(/&quot;/g, '"')
beforeEach(() => {
  clearGoodDaysAsk()
  save(2)
})

describe('Good days for two', () => {
  it('opens with both people when another page asks for it', () => {
    // The days themselves are read after the first render (pairSlices.test.tsx).
    askGoodDays({ purpose: 'wedding', from: '2027-01-01', days: 60, with: 'p2' })
    expect(inLang('en', () => text(renderToString(<GoodDaysView />)))).toContain('for Ann and Ben')
    askGoodDays({ purpose: 'wedding', from: '2027-01-01', days: 60, with: 'p2' })
    expect(inLang('th', () => text(renderToString(<GoodDaysView />)))).toContain('สำหรับ Ann และ Ben')
  })

  it('reads one person unless asked, and offers the second for a wedding', () => {
    expect(inLang('en', () => text(renderToString(<GoodDaysView />)))).not.toContain('second person too')
    askGoodDays({ purpose: 'wedding', from: '2027-01-01', days: 30 })
    const html = inLang('en', () => text(renderToString(<GoodDaysView />)))
    expect(html).toContain('Check the days for a second person too')
    expect(html).toContain('No, only Ann')
    expect(html).not.toContain('Good for both of you.')
  })

  it('asks for the other person’s details when only one is saved', () => {
    save(1)
    askGoodDays({ purpose: 'wedding', from: '2027-01-01', days: 30 })
    expect(inLang('en', () => text(renderToString(<GoodDaysView />)))).toContain('Add the other person’s birth details')
  })

  it('writes one event for both, inside their shared hours', () => {
    const one = (grade: string) => ({ date: { year: 2027, month: 1, day: 8 }, grade, arts: [{ art: 'bazi', score: 3, grade, reasons: ['a fine day'], warnings: [] }] })
    const d = { iso: '2027-01-08', fit: 'both', grade: 'Good', a: one('Good'), b: one('Excellent') } as unknown as PairDay
    const file = toIcs(pairEvents([{ d, best: { from: 540, to: 660 } }], { a: 'Ann', b: 'Ben' }, { purpose: { id: 'wedding', en: 'Wedding' }, place: BANGKOK, key: 'bazi-pair' }), 'x').replace(/\r\n /g, '')
    expect(file).toContain('DTSTART:20270108T020000Z')
    expect(file).toContain('DTEND:20270108T040000Z')
    expect(file).toContain('for Ann and Ben')
    expect(file).toContain('good time for both')
  })

  it('writes the file in Thai when the app is in Thai, with the same date and time fields', () => {
    const born = (year: number, gender: 'male' | 'female') => gdPerson(computeChart({ timeZone: 'Asia/Bangkok', longitude: 100.5, latitude: 13.75, useTrueSolarTime: false, ziHourRule: 'next-day', date: { year, month: 3, day: 4 }, time: { hour: 9, minute: 0 }, gender }), 'x')
    const purpose = purposeById('wedding')!
    const read = (person: GdPerson, lang: 'en' | 'th') => findDays(['bazi', 'thai'], { purpose, from: { year: 2027, month: 1, day: 8 }, days: 4, person, place: BANGKOK, lang, plain: lang === 'th' })
    const ann = born(1991, 'female')
    const ben = born(1990, 'male')
    const unfold = (t: string) => t.replace(/\r\n /g, '')
    const fields = (t: string) => t.split('\r\n').filter((l) => /^(UID|DTSTART|DTEND|BEGIN|END|VERSION|PRODID)/.test(l))
    const one = (lang: 'en' | 'th') => unfold(toIcs(dayEvents(read(ann, lang), { purpose, place: BANGKOK, name: 'Ann', waking: true, shape: 'best', key: 'all', lang }), fileName(purpose, lang)))
    const two = (lang: 'en' | 'th') => unfold(toIcs(pairEvents(pairDays(read(ann, lang), read(ben, lang)).map((d) => ({ d, best: { from: 540, to: 660 } })), { a: 'Ann', b: 'Ben' }, { purpose, place: BANGKOK, key: 'x', lang }), fileName(purpose, lang)))
    for (const file of [one, two]) {
      const th = file('th')
      expect(fields(th)).toEqual(fields(file('en')))
      expect(th).toContain('X-WR-CALNAME:วันดีสำหรับแต่งงาน')
      expect(th).toContain('วันศุกร์ที่ 8 มกราคม 2570')
      expect(th).toContain('เวลาทั้งหมดเป็นเวลาที่กรุงเทพฯ')
      expect(th).toContain('เป็นความเชื่อส่วนบุคคล')
      expect(th).not.toContain('\u2063')
      const said = th.split('\r\n').filter((l) => /^(SUMMARY|DESCRIPTION)/.test(l)).map((l) => l.slice(l.indexOf(':')).replaceAll('\\n', ' '))
      expect([...new Set(said.join(' ').match(/[A-Za-z]{2,}/g))].filter((w) => !['Holy', 'Moo', 'Ann', 'Ben'].includes(w))).toEqual([])
    }
    expect(two('th')).not.toMatch(/(?<!ขอบ)คุณ(?!ธรรม)/)
    expect(two('th')).toContain('SUMMARY:แต่งงาน เวลาที่ดีกับทั้งคู่')
    expect(two('en')).toContain('SUMMARY:Wedding: good time for both')
  })
})

describe('Compatibility', () => {
  it('shows each art in three parts and leads to a day for both', () => {
    for (const [lang, words] of [
      ['en', ['What goes well', 'Where you may rub', 'Make the most of it:', 'What to do:', 'Find a wedding day for both of you']],
      ['th', ['ข้อดีของคู่นี้', 'เรื่องที่อาจขัดกัน', 'วิธีใช้ข้อดีนี้', 'หาวันแต่งงานที่ดีกับทั้งคู่']],
    ] as const) {
      const html = inLang(lang, () => text(renderToString(<MatchPage />)))
      for (const w of words) expect(html).toContain(w)
    }
  })

  it('gives the same piece of advice at most twice: once up front and once in the detail', () => {
    const html = inLang('en', () => text(renderToString(<MatchPage />)))
    const tips = [...html.matchAll(/What to do: ([^.]+\.)/g)].map((m) => m[1]).filter((t) => !t.startsWith('see the advice'))
    expect(tips.length).toBeGreaterThan(2)
    for (const t of tips) expect(tips.filter((x) => x === t).length, t).toBeLessThanOrEqual(2)
  })
})

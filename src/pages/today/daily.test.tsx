// @vitest-environment happy-dom
// The person's own day (ROADMAP J75): it differs between people and days, never says the opposite of
// Today, and Home, Today and the week give one answer.
import { afterEach, beforeAll, describe, expect, it, vi } from 'vitest'
vi.hoisted(() => {
  vi.useFakeTimers({ toFake: ['Date'] })
  vi.setSystemTime(new Date('2026-12-22T03:00:00Z'))
})
import { act } from 'react'
import { createRoot, type Root } from 'react-dom/client'
import { DAILY_AREAS } from '../../arts/daily.types.ts'
import { gdPerson } from '../../calendar/gooddays/person.ts'
import { computeChart } from '../../chart/engine/chart.ts'
import { DEFAULT_FORM } from '../../chart/formState.ts'
import { addDays, isoOf } from '../../core/time/index.ts'
import { _resetPeopleCache } from '../../people/people.ts'
import { lensView, _resetLensCache, type Lens } from '../../shared/lens/lens.ts'
import { dayAnswer } from './dayAnswer.ts'
import { areaLevel, dailyOf, lineAt } from './daily.ts'
import { DAILY_WORDS } from './dailyWords.ts'
import type { AreaLevel } from './dailyWords.types.ts'
import type { Saved } from './dayParts.ts'
import TodayPage from './TodayPage.tsx'
import YourDay from './YourDay.tsx'

const saved: Saved = { purpose: 'any', place: 'bangkok', waking: false, hidden: [] }
type Who = Parameters<typeof dayAnswer>[0]['who']
const whoOf = (n: number): Who => {
  const date = { year: 1950 + n * 3, month: (n * 5) % 12 + 1, day: (n * 7) % 28 + 1 }
  const p = gdPerson(computeChart({ date, time: { hour: (n * 5) % 24, minute: 20 }, timeZone: 'Asia/Bangkok', latitude: 13.75, longitude: 100.5, gender: n % 2 ? 'male' : 'female', useTrueSolarTime: false, ziHourRule: 'next-day' }))
  return { person: { id: 'p', form: DEFAULT_FORM, updated: '' }, index: 0, name: 'x', chart: p.chart, views: p, birthPlace: null } as unknown as Who
}
const answer = (who: Who, iso: string, lens: Lens = 'art:thai', combine = false) => dayAnswer({ iso, saved, who, lens: lensView({ lens, combine, chosen: true }), own: null, lang: 'en' })
const days = (n: number) => Array.from({ length: n }, (_, i) => isoOf(addDays({ year: 2026, month: 12, day: 22 }, i)))
const LEVELS: AreaLevel[] = ['good', 'small', 'ordinary', 'care']

describe('20 births over 30 days', () => {
  it('nobody sees the same card more than three times, or the same line twice in a week', () => {
    for (let n = 0; n < 20; n++) {
      const who = whoOf(n)
      const seen = new Map<string, number>()
      const last = new Map<string, number>()
      days(30).forEach((iso, i) => {
        const a = answer(who, iso)
        const d = dailyOf(a)!
        const card = [d.own!.lead!.text.en, d.own!.best!.text.en, ...d.rows.map((r) => lineAt(iso, r.area, DAILY_WORDS.en.line[r.area][r.level]))].join('|')
        seen.set(card, (seen.get(card) ?? 0) + 1)
        for (const r of d.rows) {
          const line = lineAt(iso, r.area, DAILY_WORDS.en.line[r.area][r.level])
          // `small` has three lines, so it may come back after three days.
          if (last.has(line)) expect(i - last.get(line)!).toBeGreaterThanOrEqual(r.level === 'small' ? 3 : 8)
          last.set(line, i)
          // Never the opposite of what Today says of the topic.
          const v = a.ag!.topics[r.area]!.verdict
          if (v === 'avoid') expect(r.level).not.toBe('good')
          if (v === 'good' || v === 'veryGood') expect(r.level).not.toBe('care')
        }
        // On a day to be careful the card never sends anyone to a big thing.
        if (a.grade === 'Avoid') expect(d.careful).toBe(true)
      })
      expect(Math.max(...seen.values())).toBeLessThanOrEqual(3)
    }
  })
  it('uses every level, so a poor day still has its better parts', () => {
    const found = new Set(days(30).flatMap((iso) => dailyOf(answer(whoOf(3), iso))!.rows.map((r) => r.level)))
    expect([...found].sort()).toEqual([...LEVELS].sort())
  })
})

describe('an area’s level', () => {
  const s = (day: number[], slow = 0) => ({ day, slow, why: [] })
  it('adds the day’s signs, and lets the slow ones settle a tie only', () => {
    expect(areaLevel('mixed', true, s([1]))).toBe('good')
    expect(areaLevel('mixed', true, s([-1], 2))).toBe('care')
    expect(areaLevel('mixed', true, s([], 2))).toBe('ordinary')
    expect(areaLevel('mixed', true, s([1, -1], -1))).toBe('care')
    expect(areaLevel('mixed', true, s([1, -1]))).toBe('ordinary')
  })
  it('stays on Today’s side of each topic', () => {
    expect(areaLevel('avoid', false, s([1]))).toBe('small')
    expect(areaLevel('avoid', false, s([]))).toBe('ordinary')
    expect(areaLevel('avoid', true, s([]))).toBe('care')
    expect(areaLevel('good', true, s([-1, -1]))).toBe('ordinary')
  })
})

describe('other arts', () => {
  it('have the three rows from their topics, with no reasons of a person', () => {
    const d = dailyOf(answer(whoOf(1), '2026-12-22', 'art:vedic'))!
    expect(d.own).toBeNull()
    expect(d.rows.map((r) => r.area)).toEqual([...DAILY_AREAS])
    expect(d.rows.every((r) => !r.signs)).toBe(true)
  })
  it('Korean has a sentence and reasons of its own, on Today’s side of each topic (J88)', () => {
    for (let n = 0; n < 6; n++)
      for (const iso of days(12)) {
        const a = answer(whoOf(n), iso, 'art:saju')
        const d = dailyOf(a)!
        expect(d.art).toBe('saju')
        expect(d.own!.lead).toBeDefined()
        for (const r of d.rows) {
          expect(r.signs).toBeDefined()
          const v = a.ag!.topics[r.area]!.verdict
          if (v === 'avoid') expect(r.level).not.toBe('good')
          if (v === 'good' || v === 'veryGood') expect(r.level).not.toBe('care')
        }
      }
  })
  it('with one mood for the whole day have none', () => {
    expect(dailyOf(answer(whoOf(1), '2026-12-22', 'art:numerology'))!.rows).toEqual([])
  })
  it('put together: the combined topics give the rows, and Thai still gives its sentence', () => {
    const a = answer(whoOf(1), '2026-12-22', 'all', true)
    const d = dailyOf(a)!
    expect(d.art).toBe('thai')
    for (const r of d.rows) expect(r.level).toBe(areaLevel(a.ag!.topics[r.area]!.verdict, true))
  })
})

describe('words', () => {
  it('eight lines for each level, three for a small good, none about today', () => {
    for (const [lang, w] of Object.entries(DAILY_WORDS))
      for (const a of DAILY_AREAS)
        for (const l of LEVELS) {
          expect(new Set(w.line[a][l]).size).toBe(l === 'small' ? 3 : 8)
          for (const line of w.line[a][l]) {
            expect(line).not.toMatch(/today|tomorrow|วันนี้|พรุ่งนี้/i)
            if (lang === 'th') expect(line).not.toMatch(/[A-Za-z]/)
          }
        }
  })
})

let root: Root | null = null
let box: HTMLDivElement
beforeAll(() => {
  ;(globalThis as unknown as { IS_REACT_ACT_ENVIRONMENT: boolean }).IS_REACT_ACT_ENVIRONMENT = true
})
afterEach(() => {
  act(() => root?.unmount())
  root = null
  box?.remove()
  localStorage.clear()
  _resetLensCache()
  _resetPeopleCache()
  vi.setSystemTime(new Date('2026-12-22T03:00:00Z'))
})
const settle = async (done: () => boolean) => {
  for (let i = 0; i < 900 && !done(); i++) await act(() => new Promise((r) => setTimeout(r, 5)))
}
async function show(el: React.ReactElement, lang = 'en', lens = 'art:thai', form: object = {}) {
  localStorage.setItem('bazi.lang.v1', lang)
  localStorage.setItem('bazi.lens.v1', JSON.stringify({ lens, combine: false, chosen: true }))
  localStorage.setItem('bazi.people.v1', JSON.stringify({ people: [{ id: 'p0', form: { ...DEFAULT_FORM, name: 'Ann', date: '1994-04-15', time: '09:31', ...form }, updated: '2026-12-01T00:00:00.000Z' }], activeId: 'p0', meId: 'p0' }))
  _resetLensCache()
  _resetPeopleCache()
  box = document.createElement('div')
  document.body.append(box)
  root = createRoot(box)
  act(() => root!.render(el))
  await settle(() => !!box.querySelector('.day-own'))
}
const tab = (i: number) => act(() => box.querySelectorAll<HTMLButtonElement>('.day-tabs button')[i].click())
const rows = () => [...box.querySelectorAll('.day-own')][0].querySelector('.own-rows')!.textContent
const close = () => {
  act(() => root!.unmount())
  root = null
  box.remove()
}

describe('on the pages', () => {
  it('Home, Today and the week say the same of today and of tomorrow', async () => {
    await show(<YourDay />)
    const today = rows()
    tab(1)
    await settle(() => !!box.querySelector('.day-own'))
    const tomorrow = rows()
    expect(tomorrow).not.toBe(today)
    expect(box.querySelector('.yd-date')!.textContent).toContain('23 December 2026')
    tab(2)
    await settle(() => box.querySelectorAll('.day-own').length === 7)
    const week = [...box.querySelectorAll('.week-day .own-rows')].map((x) => x.textContent)
    expect(week).toHaveLength(7)
    expect(week.slice(0, 2)).toEqual([today, tomorrow])
    close()
    await show(<TodayPage />)
    expect(rows()).toBe(today)
    tab(1)
    expect(rows()).toBe(tomorrow)
  })
  it('tomorrow never calls itself today, and has no hour of now', async () => {
    for (const lang of ['en', 'th']) {
      await show(<YourDay />, lang)
      tab(1)
      await settle(() => !!box.querySelector('.day-own'))
      const text = box.querySelector('.your-day')!.textContent!
      expect(text).not.toMatch(/\btoday\b|วันนี้|now until|ตอนนี้/i)
      close()
    }
  })
  it('a day opened from the week shows whole, with the way back', async () => {
    await show(<TodayPage />)
    tab(2)
    await settle(() => box.querySelectorAll('.day-own').length === 7)
    act(() => box.querySelectorAll<HTMLButtonElement>('.week-open .btn')[3].click())
    expect(box.querySelector('h2')!.textContent).toContain('25 December 2026')
    expect(box.querySelector('.today-now')).not.toBeNull()
    act(() => [...box.querySelectorAll('button')].find((b) => b.textContent!.includes('Back to 7 days'))!.click())
    expect(box.querySelectorAll('.week-day')).toHaveLength(7)
  })
  it('in the evening shows tomorrow’s colours and leads there', async () => {
    await show(<YourDay />)
    expect(box.querySelector('.day-evening')).toBeNull()
    close()
    vi.setSystemTime(new Date(2026, 11, 22, 18, 5))
    await show(<YourDay />)
    const line = box.querySelector('.day-evening')!
    expect(line.textContent).toMatch(/Tomorrow’s lucky colour: \w+/)
    act(() => line.querySelector('button')!.click())
    await settle(() => !!box.querySelector('.day-own'))
    expect(box.querySelectorAll('.day-tabs button')[1].getAttribute('aria-pressed')).toBe('true')
  })
  it('with no birth time asks for it, and gives no sentence of the Moon’s house', async () => {
    await show(<YourDay />, 'en', 'art:thai', { time: '', timeUnknown: true })
    expect(box.querySelector('.own-lead')).toBeNull()
    expect(box.textContent).toContain('Add your birth time')
  })
})

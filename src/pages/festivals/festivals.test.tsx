// @vitest-environment happy-dom
// The Festivals and offerings page: the list for a year in date order, the
// tradition filter, the year switch, the detail, and the link to Good days.
import { afterEach, beforeAll, describe, expect, it, vi } from 'vitest'
import { act } from 'react'
import { createRoot, type Root } from 'react-dom/client'
import FestivalsPage from './FestivalsPage.tsx'
import { dateLabel, festivalsOf, nextFestivals, yearAhead } from './list.ts'
import { FESTIVALS_WORLD } from '../../sections/world.ts'
import { festivalEvents } from './calendarFile.ts'
import { askFestival, clearFestivalAsk, peekFestivalAsk } from './handoff.ts'
import { toIcs } from '../../calendar/ics.ts'
import { festivalDates } from '../../sections/festivals/dates.ts'
import { FESTIVAL_WORDS } from './words.ts'
import { FESTIVALS } from '../../sections/festivals/data.ts'
import { clearGoodDaysAsk, peekGoodDaysAsk } from '../gooddays/handoff.ts'

vi.mock('../../shared/useInSteps.ts', () => import('../../shared/atOnce.ts'))

let root: Root | null = null
let box: HTMLDivElement
let went: string[] = []
beforeAll(() => {
  ;(globalThis as unknown as { IS_REACT_ACT_ENVIRONMENT: boolean }).IS_REACT_ACT_ENVIRONMENT = true
  window.scrollTo = () => {}
})
afterEach(() => {
  act(() => root?.unmount())
  root = null
  box?.remove()
  localStorage.clear()
  clearGoodDaysAsk()
  clearFestivalAsk()
  went = []
})
async function show(lang: 'en' | 'th' = 'en') {
  localStorage.setItem('bazi.lang.v1', lang)
  box = document.createElement('div')
  document.body.append(box)
  root = createRoot(box)
  // The rest of the world comes once the page has drawn; here it is always in.
  await FESTIVALS_WORLD.load()
  await act(async () => root!.render(<FestivalsPage go={(t) => went.push(t)} tabs={[]} />))
}
const click = (text: string) => {
  const b = [...box.querySelectorAll('button')].find((x) => x.textContent?.includes(text))
  if (!b) throw new Error(`no button “${text}”`)
  act(() => b.click())
}

describe('festival list', () => {
  it('puts a year’s festivals in date order', () => {
    const list = festivalsOf(FESTIVALS, 2026)
    expect(list.length).toBe(FESTIVALS.length)
    // 1 January 2026: New Year in Japan, and a monthly evening of Shiva.
    expect(list.filter((x) => x.date.start.month === 1 && x.date.start.day === 1).map((x) => x.f.id)).toContain('shogatsu')
    // New Year's Eve is Omisoka in Japan and the start of the Western New Year.
    expect(list.slice(-2).map((x) => x.f.id)).toEqual(['omisoka', 'western-new-year'])
    const starts = list.map((x) => x.date.start.month * 100 + x.date.start.day)
    expect([...starts].sort((a, b) => a - b)).toEqual(starts)
    expect(festivalsOf(FESTIVALS, 2026, { culture: 'thai' }).every((x) => x.f.origins.includes('thai'))).toBe(true)
  })

  it('puts a festival with no exact day at its time of year, and never calls it next or over (J101)', () => {
    const says = { en: 'About August', th: 'ราวเดือนสิงหาคม' }
    const f = { ...FESTIVALS[0], id: 'pretend-yams', origins: ['igbo' as const], dates: (y: number) => (y === 2026 ? [{ start: { year: 2026, month: 8, day: 8 } }] : []), about: { from: [8, 1] as const, to: [8, 31] as const, says } }
    // The announced day is used; once it is over the next one is "about", a year on.
    expect(yearAhead([f], { year: 2026, month: 7, day: 1 })[0]).toMatchObject({ date: { start: { month: 8, day: 8 } } })
    expect(yearAhead([f], { year: 2026, month: 8, day: 20 })[0]).toMatchObject({ all: [], about: says, date: { start: { year: 2027, month: 8, day: 1 } } })
    // In a year with no known day it stays this year's until its time is over.
    expect(yearAhead([f], { year: 2027, month: 8, day: 20 })[0].date.start.year).toBe(2027)
    expect(yearAhead([f], { year: 2027, month: 9, day: 1 })[0].date.start.year).toBe(2028)
    expect(festivalsOf([FESTIVALS[0], f], 2027).map((x) => x.f.id)).toEqual(['songkran', 'pretend-yams'])
    expect(nextFestivals([f], { year: 2027, month: 8, day: 1 }, null)).toEqual([])
    expect(festivalEvents([{ f, dates: yearAhead([f], { year: 2027, month: 1, day: 1 })[0].all }], 'en')).toEqual([])
  })

  it('finds the next festival, into next year after the last one', () => {
    expect(nextFestivals(FESTIVALS, { year: 2026, month: 11, day: 20 }, 'thai')[0]).toMatchObject({ f: { id: 'kathin' }, days: 0 })
    expect(nextFestivals(FESTIVALS, { year: 2026, month: 11, day: 25 }, 'thai')[0]?.f.id).toBe('makha-bucha')
    expect(nextFestivals(FESTIVALS, { year: 2026, month: 11, day: 22 }, 'indian')[0]?.days).toBeGreaterThan(30)
  })

  it('counts to New Year’s Day, not to the shopping day, and still has a festival that began last year', () => {
    expect(nextFestivals(FESTIVALS, { year: 2027, month: 2, day: 2 }, 'chinese')[0]).toMatchObject({ f: { id: 'chinese-new-year' }, days: 4 })
    expect(nextFestivals(FESTIVALS, { year: 2027, month: 1, day: 1 }, 'western')[0]).toMatchObject({ f: { id: 'western-new-year' }, days: 0 })
  })

  it('names every festival that is on today, not only the first', () => {
    // Dongzhi, Korea's Dongji and the Western winter solstice.
    const today = nextFestivals(FESTIVALS, { year: 2026, month: 12, day: 22 }, null)
    expect(today.map((x) => x.f.id)).toEqual(expect.arrayContaining(['dongzhi', 'korean-dongji']))
    expect(today.every((x) => x.days === 0)).toBe(true)
    // Two on the same coming day are both named, and none of the monthly days.
    const next = nextFestivals(FESTIVALS, { year: 2026, month: 12, day: 29 }, null)
    expect(new Set(next.map((x) => x.days)).size).toBe(1)
    expect(next.map((x) => x.f.id)).not.toContain('wan-phra')
    expect(nextFestivals([], { year: 2026, month: 12, day: 22 }, null)).toEqual([])
  })

  it('shows every festival from today on, each at its next day', () => {
    const today = { year: 2026, month: 12, day: 22 }
    const list = yearAhead(FESTIVALS, today)
    expect(list.length).toBe(FESTIVALS.length)
    expect(list.every((x) => (x.date.end ?? x.date.start).year >= 2026)).toBe(true)
    expect(list.find((x) => x.f.id === 'songkran')!.date.start.year).toBe(2027)
    expect(yearAhead(FESTIVALS, today, { kind: 'monthly' }).map((x) => x.f.id).sort()).toEqual(['ekadashi', 'first-and-fifteenth', 'pradosh', 'sankashti', 'wan-phra'])
  })

  it('writes dates in both languages', () => {
    expect(dateLabel({ start: { year: 2026, month: 4, day: 13 }, end: { year: 2026, month: 4, day: 15 } }, FESTIVAL_WORDS.en)).toBe('Mon 13 April – Wed 15 April')
    expect(dateLabel({ start: { year: 2026, month: 11, day: 24 } }, FESTIVAL_WORDS.th, true)).toBe('อ. 24 พฤศจิกายน 2569')
  })
})

describe('the calendar file', () => {
  const f = (id: string) => FESTIVALS.find((x) => x.id === id)!
  const file = (id: string, year: number, lang: 'en' | 'th') => festivalEvents([{ f: f(id), dates: festivalDates(id, year) }], lang)

  it('writes a whole-day event for each named day, with what to do in the notes', () => {
    const events = file('chinese-new-year', 2027, 'en')
    expect(events.map((e) => e.date.day)).toEqual([4, 5, 6])
    expect(new Set(events.map((e) => e.title)).size).toBe(3)
    expect(events[0].description).toContain('What to offer')
    const ics = toIcs(events, 'Festivals')
    expect(ics).toContain('DTSTART;VALUE=DATE:20270206')
    // No alarms: reminders are the app's own choice.
    expect(ics).not.toContain('VALARM')
  })

  it('marks only the ends of a long festival, and every date of a monthly day', () => {
    expect(file('vegetarian-festival', 2027, 'en').map((e) => e.title.replace(/^.*(starts|last day)$/, '$1'))).toEqual(['starts', 'last day'])
    const phra = file('wan-phra', 2027, 'th')
    expect(phra.length).toBe(festivalDates('wan-phra', 2027).length)
    expect(new Set(phra.map((e) => e.uid)).size).toBe(phra.length)
    expect(phra[0].title).toContain('วันพระ')
  })
})

describe('festivals page', () => {
  it('lists the festivals, filters by tradition and opens one', async () => {
    await show()
    expect(box.textContent).toContain('Festivals and offerings')
    const open = () => [...box.querySelectorAll('.shelf-card')].filter((c) => !c.closest('.festival-past')).length
    expect(open()).toBe(FESTIVALS.length)
    // The year and the culture sit behind Adjust (J20); the line beside it says what shows.
    expect(box.querySelector('.shelf-adjust')!.textContent).toContain(`${FESTIVALS.length} festivals and holy days, counting from today`)
    expect(box.querySelector('.festival-year')).toBeNull()
    click('Adjust')
    // With the rest of the world's peoples in it, whose festival to show is a drop-down (J100, J101).
    const whose = box.querySelector<HTMLSelectElement>('.shelf-picker select')!
    act(() => {
      whose.value = 'japanese'
      whose.dispatchEvent(new Event('change', { bubbles: true }))
    })
    click('Done')
    expect(open()).toBe(FESTIVALS.filter((f) => f.origins.includes('japanese')).length)
    expect(box.querySelector('.shelf-adjust')!.textContent).toContain('Japanese')
    click('Obon')
    expect(box.textContent).toContain('What to offer')
    expect(box.textContent).toContain('cucumber horse')
    expect(box.textContent).toContain('Where this comes from')
  })

  it('switches the year and shows that year’s date in the detail', async () => {
    await show()
    click('Adjust')
    const now = Number(box.querySelector('.festival-year-now')!.textContent)
    click(`${now + 1} ›`)
    expect(box.querySelector('.festival-year-now')!.textContent).toBe(String(now + 1))
    click('Done')
    click('Loy Krathong')
    expect(box.textContent).toContain(`November ${now + 1}`)
  })

  it('opens Good days with the festival’s purpose and days', async () => {
    await show()
    click('Diwali, ')
    click('Open Good days')
    expect(went).toEqual(['gooddays'])
    const ask = peekGoodDaysAsk()!
    expect(['cleaning', 'gold']).toContain(ask.purpose)
    expect(ask.from).toMatch(/^\d{4}-\d{2}-\d{2}$/)
  })

  it('opens on the festival another page asked for, with an easy way in and a calendar button', async () => {
    askFestival({ id: 'dano', year: 2027 })
    await show()
    expect(peekFestivalAsk()).toBeNull()
    expect(box.textContent).toContain('9 June 2027')
    expect(box.textContent).toContain('New to it? Start here')
    expect([...box.querySelectorAll('button')].some((b) => b.textContent === 'Add to my calendar')).toBe(true)
  })

  it('opens the older day for a festival that was taken out, and the list when none stands in its place', async () => {
    askFestival({ id: 'halloween', year: 2027 })
    await show()
    expect(box.querySelector('h2')!.textContent).toContain('Samhain')
    expect(box.textContent).toContain('31 October 2027')
    act(() => root!.unmount())
    box.remove()
    clearFestivalAsk()
    askFestival({ id: 'easter', year: 2027 })
    await show()
    expect(box.querySelectorAll('.shelf-card').length).toBeGreaterThan(20)
  })

  it('narrows to the days that come every month', async () => {
    await show()
    click('Adjust')
    click('Every month')
    click('Done')
    expect([...box.querySelectorAll('.shelf-card')].filter((c) => !c.closest('.festival-past')).length).toBe(5)
    expect(box.querySelector('.festival-past')).toBeNull()
  })

  it('reads in Thai', async () => {
    await show('th')
    expect(box.textContent).toContain('เทศกาลและของไหว้')
    click('ลอยกระทง')
    expect(box.textContent).toContain('พระแม่คงคา')
    expect(box.textContent).toContain('ของไหว้')
  })
})

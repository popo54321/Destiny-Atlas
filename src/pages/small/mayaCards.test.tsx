// @vitest-environment happy-dom
// The three Maya cards (ROADMAP J63): each line under its own credit, blanks left out, the note for a
// birth after dark, and the words the culture check rules out.
import { afterEach, beforeAll, beforeEach, describe, expect, it, vi } from 'vitest'
import { act, type ComponentProps, type ReactElement } from 'react'
import { createRoot } from 'react-dom/client'
import { DEFAULT_FORM } from '../../chart/formState.ts'
import { setLang } from '../../i18n/lang.ts'
import { chartFor } from '../../people/personChart.ts'
import type * as FoldFile from '../../shared/answer/Fold.tsx'
import { MayaDay } from './MayaDay.tsx'
import { MayaToday } from './MayaToday.tsx'
import { MayaYear } from './MayaYear.tsx'

// Folds are drawn open here, so the whole card is read.
vi.mock('../../shared/answer/Fold.tsx', async (load) => {
  const { Fold } = await load<typeof FoldFile>()
  return { Fold: (p: ComponentProps<typeof Fold>) => <Fold {...p} eager /> }
})
function show(card: ReactElement): string {
  const box = document.createElement('div')
  const root = createRoot(box)
  act(() => root.render(card))
  const html = box.innerHTML
  act(() => root.unmount())
  return html.replace(/<[^>]+>/g, ' ').replace(/&nbsp;/g, ' ').replace(/\s+/g, ' ')
}
beforeAll(() => {
  ;(globalThis as unknown as { IS_REACT_ACT_ENVIRONMENT: boolean }).IS_REACT_ACT_ENVIRONMENT = true
})
const born = (date: string, time: string | null = '09:31') => {
  const { chart } = chartFor({ ...DEFAULT_FORM, date, time: time ?? '12:00', timeUnknown: !time })
  return show(<MayaDay birth={chart!.input.date} chart={chart!} />)
}
beforeEach(() => vi.useFakeTimers({ toFake: ['Date'], now: new Date('2026-12-22T05:00:00Z') }))
afterEach(() => {
  vi.useRealTimers()
  setLang('en')
})

describe('the birth card', () => {
  it('gives each account its own credit, and the number a line that is no score', () => {
    const t = born('1994-04-15')
    expect(t).toMatch(/daykeepers in Zunil, Guatemala, say about people born on it Kind, friendly/)
    expect(t).toMatch(/Your number: 4 A small day, steady like something on four legs\. A big number isn’t luckier/)
    expect(t).toContain('Four K’iche’ daykeepers, as summed up by a researcher')
    expect(t).toContain('In Momostenango in the 1970s, a researcher was told')
    expect(t).toContain('Lucky with money. This is an old belief, not money advice.')
    expect(t).not.toContain('Family')
  })
  it('leaves out what a day has no line for', () => {
    const t = born('1994-04-12') // 1 E: work and family, no love, no money
    expect(t).toContain('Often on the road')
    expect(t).not.toMatch(/ Love | Money |money advice/)
  })
  it('tells only people born after dark about the next day', () => {
    expect(born('2026-06-22', '08:00')).not.toContain('after dark')
    expect(born('2026-06-22', '23:30')).toContain('You were born after dark. Some Maya communities start the next day at nightfall, and would count your day as 9 E, the road.')
    expect(born('2026-06-22', null)).toContain('If you were born after dark, some communities would count the next day: 9 E, the road.')
    setLang('th')
    expect(born('2026-06-22', '23:30')).toContain('จึงอาจนับเป็นวัน 9 เอ (ถนน)')
  })
})

describe('the today and year cards', () => {
  it('names today, the next days for a journey and the days ahead', () => {
    const t = show(<MayaToday />)
    expect(t).toContain('Tuesday 22 December 2026: the jaguar 9 I’x')
    expect(t).toContain('Any other day is fine too.')
    expect(t).toContain('Thursday 18 February 2027 New year for the K’iche’')
    expect(t).toContain('It is the name of a day, not a forecast.')
  })
  it('says the year is the same for everyone', () => {
    const t = show(<MayaYear />)
    expect(t).toContain('The year of the deer 1 Kej · 18 Feb 2026 to 17 Feb 2027')
    expect(t).toContain('This is about the whole year, for everyone.')
    expect(t).toContain('Next comes the year of the road (2 E), from Thursday 18 February 2027. A calm year')
    expect(t).toContain('13 Feb 2027 to 17 Feb 2027')
  })
  it.each(['en', 'th'] as const)('keeps to the culture check in %s', (lang) => {
    setLang(lang)
    const all = [born('1994-04-15'), show(<MayaToday />), show(<MayaYear />)].join(' ')
    expect(all).not.toMatch(/2012|2555|Mayan (horoscope|zodiac)|horoscope|zodiac|prophec|ancient wisdom|the Maya say|Dreamspell|your year/i)
    // มายา alone means an illusion.
    if (lang === 'th') expect(all).toContain('ปีของกวาง')
    if (lang === 'th') expect(all.replace(/ชาวมายา|มายายูกาตัน/g, '')).not.toContain('มายา')
  })
})

// @vitest-environment happy-dom
// The Thai colours of the day (ROADMAP J79): the shades people know, everyone's colours beside the
// person's own, and the picture, which holds nothing about the person.
import { act } from 'react'
import { createRoot } from 'react-dom/client'
import { afterEach, describe, expect, it } from 'vitest'
import { thaiDayLuck, thaiLucky } from '../arts/thai/lucky.ts'
import type { GdPerson } from '../calendar/gooddays/person.ts'
import { setLang } from '../i18n/lang.ts'
import { LuckList } from './LuckView.tsx'
import { tableCard } from './tableCard.ts'

const born = (thaiPlanet: number) => ({ thaiPlanet }) as GdPerson
const day = { year: 2026, month: 12, day: 24 } // a Thursday
const all = [1, 2, 3, 4, 5, 6, 7, 8] as const
afterEach(() => setLang('en'))

describe('the Thai colours of the day', () => {
  it('names the shades, and leaves black out where it is to be avoided', () => {
    const rows = (p: 1 | 2 | 3 | 4 | 5 | 6 | 7) => Object.fromEntries(thaiDayLuck(p).table!.rows.map((r) => [r.occasion.en, `${r.day.name.th} ${r.day.shades?.th ?? ''}`.trim()]))
    // hora.in.th/color: money is purple and black on Monday; on Thursday purple and black are avoided, and grey goes without black.
    expect(rows(2)['Money and charm']).toBe('ม่วง ดำ')
    expect(rows(5)).toMatchObject({ Avoid: 'ม่วง ดำ', Health: 'เทา น้ำตาล', 'Work and authority': 'ฟ้า น้ำเงิน กรมท่า' })
    expect(rows(3)['Work and authority']).toBe('ม่วง ดำ')
  })
  it('says when a colour is lucky that day but not for this person', () => {
    for (const d of [1, 2, 3, 4, 5, 6, 7] as const)
      for (const b of all) {
        const t = thaiLucky.day(day, d - 1, born(b)).table!
        const mine = t.rows.find((r) => r.avoid)!.mine!.name.en
        const same = t.rows.find((r) => r.avoid)!.day.name.en === mine
        expect(t.rows.filter((r) => r.skipDay).map((r) => r.day.name.en)).toEqual(same ? [] : [mine])
        expect(/not for you/.test(t.says!.en)).toBe(!same)
        expect(same).toBe(d === b)
      }
  })
  it('shows the two side by side only when somebody is chosen', () => {
    ;(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true
    const host = document.body.appendChild(document.createElement('div'))
    const root = createRoot(host)
    act(() => root.render(<LuckList list={[thaiLucky.day(day, 4, null)]} />))
    expect(host.querySelector('.luck-day')).toBeNull()
    act(() => root.render(<LuckList list={[thaiLucky.day(day, 4, born(1))]} />))
    expect(host.querySelectorAll('.luck-day tbody tr')).toHaveLength(8)
    // Born on a Sunday: light blue is to be avoided, and it is Thursday's colour for work.
    expect(host.textContent).toContain('Light blue is a lucky colour for everyone today, but not for you.')
    act(() => root.unmount())
    host.remove()
  })
  it('puts only everyone’s colours on the picture', () => {
    const [mine, everyone] = [born(1), null].map((p) => tableCard(thaiLucky.day(day, 4, p).table!.rows, day, 'th'))
    expect(mine).toEqual(everyone)
    expect(mine.title).toBe('สีมงคลวันพฤหัสบดี')
    expect(mine.rows).toHaveLength(8)
  })
})

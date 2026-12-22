// @vitest-environment happy-dom
// The Reminders page (ROADMAP J40): everything off, permission asked only for the first one turned
// on, and honest words on the web and in an Android app from before the reminders.
import { act } from 'react'
import { createRoot, type Root } from 'react-dom/client'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { setLang } from '../../i18n/lang.ts'
import { _resetReminders, getReminders } from '../../reminders/settings.ts'
import RemindersPage from './RemindersPage.tsx'
import { REMINDERS_WORDS } from './words.ts'

const phone = vi.hoisted(() => ({ way: 'web', allowed: false, answer: true, asked: 0, planned: 0 }))
vi.mock('../../reminders/notify.ts', () => ({
  AHEAD: 14,
  reminderWay: () => phone.way,
  allowed: async () => phone.allowed,
  askPermission: async () => {
    phone.asked++
    return (phone.allowed = phone.answer)
  },
  planReminders: async () => void phone.planned++,
  planStart: () => ({ year: 2026, month: 12, day: 22 }),
}))

let root: Root
let host: HTMLElement
beforeEach(() => {
  ;(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true
  localStorage.clear()
  _resetReminders()
  Object.assign(phone, { way: 'web', allowed: false, answer: true, asked: 0, planned: 0 })
  host = document.body.appendChild(document.createElement('div'))
  root = createRoot(host)
})
afterEach(async () => {
  await act(async () => root.unmount())
  host.remove()
  setLang('en')
})
const show = () => act(async () => root.render(<RemindersPage />))
const switches = () => [...host.querySelectorAll<HTMLElement>('[role=switch]')]
const settle = () => act(async () => void (await new Promise((r) => setTimeout(r, 20))))

describe('the Reminders page', () => {
  it('starts with every reminder off, in both languages', async () => {
    for (const lang of ['en', 'th'] as const) {
      setLang(lang)
      await show()
      expect(host.textContent).toContain(REMINDERS_WORDS[lang].way.web)
      expect(switches().length).toBeGreaterThanOrEqual(4)
      expect(switches().every((s) => s.getAttribute('aria-checked') === 'false')).toBe(true)
    }
    expect(phone.asked).toBe(0)
  })
  it('asks for permission when the first one is turned on, and not again', async () => {
    phone.way = 'app'
    await show()
    expect(phone.asked).toBe(0)
    await act(async () => switches().at(-1)!.click())
    await settle()
    expect(phone.asked).toBe(1)
    expect(getReminders().on).toEqual(['colour'])
    expect(phone.planned).toBeGreaterThan(0)
    await act(async () => switches()[0].click())
    await settle()
    expect(phone.asked).toBe(1)
    expect(getReminders().on).toHaveLength(2)
  })
  it('stays off and says what to do when the phone says no', async () => {
    phone.way = 'app'
    phone.answer = false
    await show()
    await act(async () => switches()[0].click())
    await settle()
    expect(getReminders().on).toEqual([])
    expect(host.textContent).toContain(REMINDERS_WORDS.en.blocked)
  })
  it('tells an older Android app to update, and still offers the calendar file', async () => {
    phone.way = 'old-app'
    await show()
    expect(host.textContent).toContain(REMINDERS_WORDS.en.way['old-app'])
    expect(host.querySelector('a.btn')!.getAttribute('href')).toMatch(/\.apk$/)
    await act(async () => switches()[0].click())
    expect(phone.asked).toBe(0)
    expect(host.textContent).toContain(REMINDERS_WORDS.en.save)
  })
})

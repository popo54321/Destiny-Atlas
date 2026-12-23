// The reminders (ROADMAP J40): off at first, one notice a day at most, the right days, a calendar
// file with alerts, and in the Android app never without permission and never twice.
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { DEFAULT_FORM } from '../chart/formState.ts'
import { gdPerson } from '../calendar/gooddays/person.ts'
import { chartFor } from '../people/personChart.ts'
import { KEYS } from '../core/store/index.ts'
import type { ArtId } from '../arts/ids.ts'
import { findDays } from '../calendar/gooddays/finder.ts'
import { ART_NAMES } from '../calendar/gooddays/types.ts'
import { purposeById } from '../calendar/purposes.ts'
import { BANGKOK, addDays } from '../core/time/index.ts'
import { setYears } from '../i18n/years.ts'
import { lensArts, type Lens } from '../shared/lens/lens.ts'
import { goodDayArts } from './input.ts'
import { reminderEvents, reminderFile } from './calendar.ts'
import { planNotices, type PlanInput } from './plan.ts'
import { makeNotices } from './run.ts'
import { KINDS, _resetReminders, getReminders, setReminders, type ReminderKind } from './settings.ts'
import { loadToldFestivals } from '../sections/world.ts'
import { ORIGINS, type OriginId } from '../systems/regions.ts'
import type { ToWorker } from '../export/worker/protocol.ts'
import { createRunner } from '../export/worker/runner.ts'
import type { WorkerLike } from '../export/worker/client.ts'

const phone = vi.hoisted(() => ({
  native: true,
  hasPlugin: true,
  permission: 'prompt' as 'prompt' | 'granted' | 'denied',
  answer: 'granted' as 'granted' | 'denied',
  asked: 0,
  pending: new Map<number, { id: number; title: string; body: string; schedule: { at: Date } }>(),
  shown: [] as { id: number }[],
  log: [] as string[],
  tap: null as null | ((x: unknown) => void),
}))
vi.mock('@capacitor/core', () => ({ Capacitor: { isNativePlatform: () => phone.native, isPluginAvailable: () => phone.hasPlugin }, registerPlugin: () => ({}) }))
vi.mock('@capacitor/local-notifications', () => ({
  LocalNotifications: {
    checkPermissions: async () => ({ display: phone.permission }),
    requestPermissions: async () => {
      phone.asked++
      phone.permission = phone.answer
      return { display: phone.permission }
    },
    getPending: async () => ({ notifications: [...phone.pending.values()] }),
    getDeliveredNotifications: async () => ({ notifications: phone.shown }),
    removeDeliveredNotifications: async ({ notifications }: { notifications: { id: number }[] }) => {
      phone.shown = phone.shown.filter((s) => !notifications.some((n) => n.id === s.id))
    },
    cancel: async ({ notifications }: { notifications: { id: number }[] }) => {
      phone.log.push('cancel')
      for (const n of notifications) phone.pending.delete(n.id)
    },
    createChannel: async () => {},
    schedule: async ({ notifications }: { notifications: { id: number; title: string; body: string; schedule: { at: Date } }[] }) => {
      phone.log.push('schedule')
      for (const n of notifications) phone.pending.set(n.id, n)
    },
    addListener: async (_: string, f: (x: unknown) => void) => {
      phone.tap = f
    },
  },
}))

const FROM = { year: 2026, month: 12, day: 22 }
const input = (on: ReminderKind[], more: Partial<PlanInput> = {}, time = '07:00'): PlanInput => ({ goodDayArts: more.arts ?? ['thai'], settings: { on, time, purpose: 'any' }, person: null, arts: ['thai'], cultures: ['thai'], own: null, lang: 'en', vows: [], ...more })
const titles = (p: PlanInput, days = 40) => planNotices(p, FROM, days).map((n) => `${n.title} | ${n.body}`)

beforeEach(() => {
  const m = new Map<string, string>()
  vi.stubGlobal('localStorage', { getItem: (k: string) => m.get(k) ?? null, setItem: (k: string, v: string) => void m.set(k, v), removeItem: (k: string) => void m.delete(k), clear: () => m.clear(), key: (i: number) => [...m.keys()][i] ?? null, get length() { return m.size } })
  _resetReminders()
})
afterEach(() => {
  vi.unstubAllGlobals()
  vi.useRealTimers()
})

describe('the choices', () => {
  it('has every reminder off at first, and keeps what is chosen', () => {
    expect(getReminders()).toEqual({ on: [], time: '07:00', purpose: 'any' })
    setReminders({ on: ['colour', 'vow'], time: '20:30' })
    _resetReminders()
    expect(getReminders()).toEqual({ on: ['vow', 'colour'], time: '20:30', purpose: 'any' })
  })
  it('falls back when the saved value is damaged', () => {
    localStorage.setItem(KEYS.reminders, '{"on":["colour","nonsense",3],"time":"25:99","purpose":4}')
    expect(getReminders()).toEqual({ on: ['colour'], time: '07:00', purpose: 'any' })
  })
})

describe('what is said on which day', () => {
  it('says nothing when nothing is on', () => {
    expect(planNotices(input([]), FROM, 365)).toEqual([])
  })
  it('gives one notice a day at most, with everything on', () => {
    const list = planNotices(input([...KINDS], { vows: ['2026-12-24'] }), FROM, 60)
    const days = list.map((n) => `${n.date.year}-${n.date.month}-${n.date.day}`)
    expect(new Set(days).size).toBe(days.length)
    expect(list).toHaveLength(60)
  })
  it('names wan phra on the holy day itself: 24 December 2026, the full moon', () => {
    expect(titles(input(['holyDay']))[0]).toBe('24 Dec 2026 · Buddhist holy day | Buddhist holy day (wan phra): a good day to visit a temple or give alms.')
    // Four in a lunar month or so.
    expect(planNotices(input(['holyDay']), FROM, 365).length).toBeGreaterThan(44)
  })
  it('speaks of a vow a week and a day before, and on the day, and never says what it is', () => {
    const list = titles(input(['vow'], { vows: ['2026-12-31'] }))
    expect(list.map((t) => t.split(' · ')[0])).toEqual(['24 Dec 2026', '30 Dec 2026', '31 Dec 2026'])
    expect(list[0]).toContain('Thursday 31 December 2026')
  })
  it('speaks of festivals three days before and on the day, only from the chosen cultures', () => {
    const chinese = planNotices(input(['festival'], { cultures: ['chinese'] }), { year: 2027, month: 2, day: 1 }, 10)
    // Shopping day, the first of Chinese New Year's three, is 4 February 2027, and New Year's Day is the 6th.
    expect(chinese.filter((n) => n.body.includes('Chinese New Year starts on')).map((n) => n.date.day)).toEqual([1])
    expect(chinese.filter((n) => n.body.includes('New Year')).map((n) => n.date.day)).toEqual([1, 4, 6])
    expect(chinese.find((n) => n.date.day === 4)!.body).toMatch(/shopping.* is on this day/i)
    expect(titles(input(['festival'], { cultures: [] }))).toEqual([])
  })
  it('leaves out the days that come every month, and opens the vows page for a vow', () => {
    const hindu = planNotices(input(['festival'], { cultures: ['hindu'] }), FROM, 30)
    expect(hindu.map((n) => n.body).join()).not.toMatch(/Ekadashi|Pradosh|Sankashti/)
    expect(planNotices(input(['vow'], { vows: ['2026-12-31'] }), FROM, 14).every((n) => n.tab === 'vows')).toBe(true)
  })
  it('tells of a good day the day before', () => {
    const person = gdPerson(chartFor({ ...DEFAULT_FORM, date: '1988-05-17', time: '09:30' }).chart!)
    const [n] = planNotices(input(['goodDay'], { person }), FROM, 14)
    expect(n.title).toContain('A good day is coming')
    expect(n.body).toMatch(/is a (very )?good day for: any important matter\./)
  })
  it('goes by one art, and names it, when the arts are not combined (J74)', () => {
    const person = gdPerson(chartFor({ ...DEFAULT_FORM, date: '1988-05-17', time: '09:30' }).chart!)
    const three: ArtId[] = ['bazi', 'thai', 'western']
    const good = (goodDayArts: ArtId[]) => planNotices(input(['goodDay'], { person, arts: three, goodDayArts }), FROM, 60)
    for (const art of three) {
      const own = findDays([art], { purpose: purposeById('any')!, from: { year: 2026, month: 12, day: 23 }, days: 60, person, place: BANGKOK, daytimeOnly: false })
      const list = good([art])
      expect(list.map((n) => addDays(n.date, 1))).toEqual(own.filter((x) => x.grade === 'Good' || x.grade === 'Excellent').map((x) => x.date))
      expect(list.every((n) => n.body.endsWith(`Read by: ${ART_NAMES[art].name}.`))).toBe(true)
    }
    const together = good(three)
    expect(together.map((n) => n.date)).not.toEqual(good(['bazi']).map((n) => n.date))
    expect(together.map((n) => n.body).join()).not.toContain('Read by')
  })
  it('takes the art from the Good days page while Combine is off, and every art while it is on (J74)', () => {
    const lens = (lens: Lens, combine: boolean) => goodDayArts({ lens, combine, chosen: true })
    expect(lens('all', false)).toEqual(['bazi'])
    localStorage.setItem(KEYS.goodDaysArt, 'western')
    expect(lens('all', false)).toEqual(['western'])
    expect(lens('mix:thai+chinese', false)).toHaveLength(1)
    expect(lens('mix:thai+chinese', false)).not.toContain('western')
    expect(lens('culture:thai', true)).toEqual(['thai'])
    expect(lens('mix:thai+chinese', true)).toEqual(lensArts('mix:thai+chinese'))
  })
  it('says what to wear and what to skip, for the person or for everyone', () => {
    const person = gdPerson(chartFor({ ...DEFAULT_FORM, date: '1988-05-17', time: '09:30' }).chart!)
    const [mine] = planNotices(input(['colour'], { person }), FROM, 1)
    expect(mine.body).toBe('Wear purple (work, authority and winning), or orange (money, luck and charm). Skip yellow.')
    expect(planNotices(input(['colour']), FROM, 1)[0].body).toContain('Wear ')
  })
  it('speaks of the next day from five in the afternoon on', () => {
    const [n] = planNotices(input(['holyDay'], {}, '20:00'), FROM, 14)
    expect(n.date.day).toBe(23)
    expect(n.title).toContain('24 Dec 2026')
  })
  it('never says today or tomorrow, because a phone that was off shows it late', () => {
    for (const lang of ['en', 'th'] as const)
      for (const n of planNotices(input([...KINDS], { lang, vows: ['2026-12-30'], cultures: ['thai', 'chinese'] }), FROM, 90)) expect(n.title + n.body).not.toMatch(/today|tomorrow|วันนี้|พรุ่งนี้/i)
  })
})

describe('the birthday year (J107)', () => {
  const person = gdPerson(chartFor({ ...DEFAULT_FORM, date: '1988-05-17', time: '09:30' }).chart!)
  const list = (more: Partial<PlanInput>, on: ReminderKind[] = ['birthYear']) => planNotices(input(on, { person, ...more }), FROM, 365)
  it('comes once a year, a week before the birthday, and opens Year ahead', () => {
    for (const arts of [['thai'], ['western']] as ArtId[][]) {
      const got = list({ arts })
      expect(got.map((n) => n.date)).toEqual([{ year: 2027, month: 5, day: 10 }])
      expect(got[0].tab).toBe('year')
      expect(got[0].body).toBe('Your birthday is Monday 17 May 2027. A new year of your own starts then. See what it is about.')
    }
    expect(list({ lang: 'th' })[0].body).toContain('วันเกิดคุณคือ')
    // Several people and none marked as me: it can't say “your”.
    expect(list({ who: 'Ann' })[0].body).toBe('Ann’s birthday is Monday 17 May 2027. A new year starts for Ann then. See what it is about.')
  })
  it('stays away from someone whose new year can’t be read', () => {
    expect(list({ person: null })).toEqual([])
    expect(list({ arts: ['bazi'] })).toEqual([])
    const noTime = gdPerson(chartFor({ ...DEFAULT_FORM, date: '1988-05-17', timeUnknown: true }).chart!)
    expect(list({ arts: ['western'], person: noTime })).toEqual([])
    expect(list({ arts: ['thai'], person: noTime })).toHaveLength(1)
  })
  it('keeps 29 February on 1 March in a year without one', () => {
    const leap = gdPerson(chartFor({ ...DEFAULT_FORM, date: '1988-02-29', time: '09:30' }).chart!)
    expect(list({ person: leap })[0].date).toEqual({ year: 2027, month: 2, day: 22 })
  })
})

describe('festivals of other peoples (J107)', () => {
  const told = async (who: OriginId[], year = 2027) => {
    await loadToldFestivals(who)
    return planNotices(input(['festival'], { cultures: who }), { year, month: 1, day: 1 }, 365)
  }
  it('tells of a day of silence without asking anyone to get things ready', async () => {
    const nyepi = (await told(['balinese'])).filter((n) => n.body.includes('Nyepi'))
    expect(nyepi).toHaveLength(2)
    expect(nyepi.map((n) => n.body).join()).not.toContain('get things ready')
  })
  it('sends nothing for a royal day that comes every six weeks', async () => {
    expect((await told(['asante'])).map((n) => n.body).join()).not.toContain('Akwasidae')
  })
  it('never speaks of bad luck, in a whole year of every people', async () => {
    const all = Object.keys(ORIGINS) as OriginId[]
    await loadToldFestivals(all)
    for (const lang of ['en', 'th'] as const) {
      const list = planNotices(input(['festival', 'birthYear', 'holyDay'], { cultures: all, lang }), { year: 2027, month: 1, day: 1 }, 365)
      expect(new Set(list.map((n) => JSON.stringify(n.date))).size).toBe(list.length)
      for (const n of list) expect(n.title + n.body).not.toMatch(/unlucky|ไม่ดี|โชคร้าย/i)
    }
  }, 60_000)
})

describe('worked out away from the page', () => {
  const worker = (): WorkerLike => {
    const w: WorkerLike = { postMessage: (m: ToWorker) => run(structuredClone(m)), terminate: () => {}, onmessage: null, onerror: null }
    const run = createRunner((m) => queueMicrotask(() => w.onmessage?.({ data: structuredClone(m) })), () => {})
    return w
  }
  const p = input(['goodDay', 'holyDay'])
  it('gives the same notices in workers, in the page, and when a worker fails', async () => {
    const plain = planNotices(p, FROM, 70)
    const parts: number[] = []
    expect(await makeNotices(p, FROM, 70, { makeWorker: worker, onProgress: (x) => parts.push(x) })).toEqual(plain)
    expect(parts.at(-1)).toBe(1)
    expect(await makeNotices(p, FROM, 70, { makeWorker: null })).toEqual(plain)
    const broken = (): WorkerLike => {
      const w: WorkerLike = { postMessage: () => queueMicrotask(() => w.onerror?.('no')), terminate: () => {}, onmessage: null, onerror: null }
      return w
    }
    expect(await makeNotices(p, FROM, 70, { makeWorker: broken })).toEqual(plain)
  })
})

describe('the calendar file', () => {
  it('has an alert in every event, at the chosen time, and one id for each date', () => {
    const events = reminderEvents(planNotices(input(['holyDay'], {}, '06:30'), FROM, 30), 'Asia/Bangkok')
    const ics = reminderFile(events)
    expect(ics.match(/BEGIN:VEVENT/g)!.length).toBe(events.length)
    expect(ics.match(/BEGIN:VALARM\r\nACTION:DISPLAY\r\nDESCRIPTION:[^\r]+\r\nTRIGGER:PT0S\r\nEND:VALARM\r\nEND:VEVENT/g)!.length).toBe(events.length)
    expect(ics).toContain('UID:reminder-2026-12-24@holy-moo')
    expect(ics).toContain('SUMMARY:Holy Moo: Buddhist holy day')
    expect(ics).toContain('DTSTART:20261223T233000Z')
  })
})

describe('in the Android app', () => {
  const load = async () => {
    const m = await import('./notify.ts')
    m._forgetPlan()
    return m
  }
  beforeEach(() => {
    Object.assign(phone, { native: true, hasPlugin: true, permission: 'granted', answer: 'granted', asked: 0, shown: [], log: [], tap: null })
    phone.pending.clear()
    vi.useFakeTimers({ toFake: ['Date'], now: new Date(2026, 11, 22, 9, 0) })
  })

  it('knows the app, an older app without the plugin, and the web', async () => {
    const m = await load()
    expect(m.reminderWay()).toBe('app')
    phone.hasPlugin = false
    expect(m.reminderWay()).toBe('old-app')
    setReminders({ on: ['colour'] })
    m.startReminders()
    await m.planReminders()
    expect(phone.log).toEqual([])
    phone.native = false
    expect(m.reminderWay()).toBe('web')
  })
  it('never asks by itself, and plans nothing without permission or with everything off', async () => {
    const m = await load()
    await m.planReminders()
    expect(phone.pending.size).toBe(0)
    phone.permission = 'prompt'
    setReminders({ on: ['colour'] })
    await m.planReminders()
    expect(phone.pending.size).toBe(0)
    expect(phone.asked).toBe(0)
  })
  it('plans two weeks, the last with a line to open the app, and never doubles', async () => {
    const m = await load()
    setReminders({ on: ['colour'] })
    await m.planReminders()
    // Nine in the morning: today's seven o'clock has gone.
    expect([...phone.pending.keys()][0]).toBe(20261223)
    expect(phone.pending.size).toBe(13)
    expect([...phone.pending.values()].at(-1)!.body).toContain('Open Holy Moo to plan the next reminders.')
    expect([...phone.pending.values()][0].schedule.at).toEqual(new Date(2026, 11, 23, 7, 0))
    await m.planReminders()
    expect(phone.log).toEqual(['schedule'])
    // The app starts anew: the old plan is replaced.
    m._forgetPlan()
    await Promise.all([m.planReminders(), m.planReminders()])
    expect(phone.log).toEqual(['schedule', 'cancel', 'schedule'])
    expect(phone.pending.size).toBe(13)
  })
  it('follows a change of choices, and takes everything away when the last one goes off', async () => {
    const m = await load()
    setReminders({ on: ['colour'] })
    await m.planReminders()
    setReminders({ time: '21:00' })
    await m.planReminders()
    expect([...phone.pending.values()][0].schedule.at).toEqual(new Date(2026, 11, 22, 21, 0))
    phone.pending.set(5, { id: 5, title: '', body: '', schedule: { at: new Date() } })
    setReminders({ on: [] })
    await m.planReminders()
    // Only ours: number 5 is someone else's.
    expect([...phone.pending.keys()]).toEqual([5])
  })
  it('plans again when the years change between พ.ศ. and ค.ศ., as the notices hold dates', async () => {
    const m = await load()
    setReminders({ on: ['colour'] })
    await m.planReminders()
    setYears('be')
    await m.planReminders()
    expect(phone.log).toEqual(['schedule', 'cancel', 'schedule'])
  })
  it('clears notices from days gone by', async () => {
    const m = await load()
    phone.shown = [{ id: 20261221 }, { id: 20261222 }, { id: 7 }]
    await m.planReminders()
    expect(phone.shown).toEqual([{ id: 20261222 }, { id: 7 }])
  })
})

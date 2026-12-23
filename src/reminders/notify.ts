// The reminders in the Android app (ROADMAP J40, HANDOVER "Reminders"): Android's own local
// notifications (@capacitor/local-notifications), planned on the phone for two weeks ahead and
// planned again each time the app opens or is put away. Android keeps them through a restart.
// They can't double: a day has one notice, whose number is the date, and every plan first takes
// away the old one. After two weeks without opening the app they stop, so they can't pile up.
import type { LocalNotificationsPlugin } from '@capacitor/local-notifications'
import { Capacitor } from '@capacitor/core'
import { isNative } from '../install/native.ts'
import { todayYmd, type YMD } from '../core/time/index.ts'
import { getThaiRegion } from '../shared/thaiRegion/thaiRegion.ts'
import { pick } from '../i18n/lang.ts'
import { getYears } from '../i18n/years.ts'
import { REMINDER_LINES } from './lines.ts'
import type { Notice } from './plan.ts'
import { makeNotices } from './run.ts'
import { getReminders } from './settings.ts'

/** How far ahead notices are planned. */
export const AHEAD = 14
const CHANNEL = 'reminders'

/** 'app': the Android app can remind. 'old-app': an Android app from before the reminders. 'web': a browser or a home screen app. */
export type ReminderWay = 'app' | 'old-app' | 'web'
export const reminderWay = (): ReminderWay => (!isNative() ? 'web' : Capacitor.isPluginAvailable('LocalNotifications') ? 'app' : 'old-app')

const plugin = async (): Promise<{ LN: LocalNotificationsPlugin }> => ({ LN: (await import('@capacitor/local-notifications')).LocalNotifications })

/** A notice's number: its date as 20261222. */
export const noticeId = (d: YMD): number => d.year * 10_000 + d.month * 100 + d.day
/** Our numbers only, in case the app ever sends other kinds of notice. */
const ours = (id: number) => id > 20_000_000 && id < 30_000_000

/** What to hand to Android: the notices still ahead, the last one with a line asking to open the app. */
export function toSchedule(notices: Notice[], now: Date, lastLine: string) {
  const ahead = notices
    .map((n) => ({ n, at: new Date(n.date.year, n.date.month - 1, n.date.day, Math.floor(n.minute / 60), n.minute % 60) }))
    .filter((x) => x.at.getTime() > now.getTime())
  return ahead.map(({ n, at }, i) => {
    const body = i === ahead.length - 1 ? `${n.body}\n${lastLine}` : n.body
    return {
      id: noticeId(n.date),
      title: n.title,
      body,
      largeBody: body,
      channelId: CHANNEL,
      group: CHANNEL,
      schedule: { at, allowWhileIdle: true },
      // An exact alarm needs a further permission and a visit to the phone's settings. A few minutes late is fine.
      isExactNotification: false,
      extra: { tab: n.tab },
    }
  })
}

/** May the app show notices? Never asks. */
export async function allowed(): Promise<boolean> {
  const { LN } = await plugin()
  return (await LN.checkPermissions()).display === 'granted'
}
/** Asks the person, once, through Android's own window. Called only when they turn a reminder on. */
export async function askPermission(): Promise<boolean> {
  const { LN } = await plugin()
  return (await LN.requestPermissions()).display === 'granted'
}

/** What the plan Android holds was made from, as this visit last sent it: the same plan is not made twice. */
let sent: string | null = null

async function plan(): Promise<void> {
  if (reminderWay() !== 'app') return
  const { LN } = await plugin()
  const now = new Date()
  const today = todayYmd(now)
  const w = pick(REMINDER_LINES)
  const wanted = getReminders().on.length > 0 && (await allowed())
  // The rules of every art load only for someone who wants reminders.
  const input = wanted ? (await import('./input.ts')).planInput() : null
  const from = JSON.stringify([today, getThaiRegion(), getYears(), input && { ...input, person: input.person?.chart.input }])
  if (from === sent) return
  const list = input ? toSchedule(await makeNotices(input, today, AHEAD), now, w.last) : []
  // Yesterday's notice, if nobody opened it, is of no more use.
  const shown = (await LN.getDeliveredNotifications()).notifications.filter((n) => ours(n.id) && n.id < noticeId(today))
  if (shown.length) await LN.removeDeliveredNotifications({ notifications: shown })
  // The new plan is ready before the old one goes, in case Android stops the app in between.
  const old = (await LN.getPending()).notifications.filter((n) => ours(n.id))
  if (old.length) await LN.cancel({ notifications: old.map((n) => ({ id: n.id })) })
  if (list.length) {
    await LN.createChannel({ id: CHANNEL, name: w.channel, importance: 3 })
    await LN.schedule({ notifications: list })
  }
  sent = from
}

let running: Promise<void> | null = null
let again = false
/** Plans the notices afresh. Calls made while one runs become a single run after it. */
export function planReminders(): Promise<void> {
  if (running) {
    again = true
    return running
  }
  running = (async () => {
    do {
      again = false
      await plan().catch((e: unknown) => console.warn('Reminders could not be planned', e))
    } while (again)
    running = null
  })()
  return running
}

/** For tests. */
export function _forgetPlan(): void {
  sent = null
}

/** Called once from main.tsx in the Android app. */
export function startReminders(): void {
  if (reminderWay() !== 'app') return
  void plugin().then(({ LN }) =>
    LN.addListener('localNotificationActionPerformed', ({ notification }) => {
      const tab = (notification.extra as { tab?: unknown } | null)?.tab
      if (typeof tab === 'string') location.hash = `#${tab}`
    }),
  )
  void planReminders()
  // Put away: people, language and choices may have changed since the last plan.
  document.addEventListener('visibilitychange', () => void planReminders())
}

/** The first day of a plan made now. */
export const planStart = (now = new Date()): YMD => todayYmd(now)

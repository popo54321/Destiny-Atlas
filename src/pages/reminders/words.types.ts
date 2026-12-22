import type { ReminderKind } from '../../reminders/settings.ts'

export interface RemindersWords {
  title: string
  intro: string
  /** What works where: in the Android app, an Android app from before the reminders, and a web page. */
  way: { app: string; 'old-app': string; web: string }
  getApp: string
  choose: string
  chooseHelp: string
  kinds: Record<ReminderKind, { label: string; note: string }>
  /** Under Festivals, when the reader follows peoples for their customs only. */
  followed: (names: string) => string
  on: string
  off: string
  goodDayFor: string
  time: string
  timeHelp: string
  workedOutFor: (name: string) => string
  noPerson: string
  nextOne: string
  noneSoon: string
  /** How many notices the next 30 days bring, when none comes every day. */
  count: (n: number) => string
  noneOn: string
  /** Android said no, or its settings block the app's notices. */
  blocked: string
  late: string
  calendarTitle: string
  calendarText: string
  calendarHow: string
  howLong: string
  spans: Record<30 | 90 | 365, string>
  save: string
  working: string
  empty: string
}

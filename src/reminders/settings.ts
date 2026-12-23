// Which reminders someone wants (ROADMAP J40), kept on this device. Every one is off until they
// turn it on. One time of day serves them all, so a day never brings more than one notice.
import { KEYS, createStore, readJson, useStore, writeJson } from '../core/store/index.ts'

/** In the order their lines stand in a notice. */
export const KINDS = ['vow', 'festival', 'birthYear', 'holyDay', 'goodDay', 'colour'] as const
export type ReminderKind = (typeof KINDS)[number]

export interface ReminderSettings {
  on: ReminderKind[]
  /** "07:00", on the phone's own clock. */
  time: string
  /** What the good days are for (calendar/purposes.ts). */
  purpose: string
  /** Festivals of the peoples followed for their customs only (shared/lens/customs.ts) too. Following them never turns this on (J107). */
  followed?: boolean
}

export const DEFAULTS: ReminderSettings = { on: [], time: '07:00', purpose: 'any' }

function clean(v: unknown): ReminderSettings {
  const o = v && typeof v === 'object' ? (v as Partial<Record<keyof ReminderSettings, unknown>>) : {}
  return {
    on: Array.isArray(o.on) ? KINDS.filter((k) => (o.on as unknown[]).includes(k)) : [],
    time: typeof o.time === 'string' && /^([01]\d|2[0-3]):[0-5]\d$/.test(o.time) ? o.time : DEFAULTS.time,
    purpose: typeof o.purpose === 'string' ? o.purpose : DEFAULTS.purpose,
    ...(o.followed === true && { followed: true }),
  }
}

let cache: ReminderSettings | null = null
export const getReminders = (): ReminderSettings => (cache ??= clean(readJson<unknown>(KEYS.reminders, null)))
const store = createStore(getReminders, KEYS.reminders, () => { cache = null })
export const useReminders = (): ReminderSettings => useStore(store)

export function setReminders(part: Partial<ReminderSettings>): void {
  cache = clean({ ...getReminders(), ...part })
  writeJson(KEYS.reminders, cache)
  store.notify()
}

/** For tests. */
export function _resetReminders(): void {
  cache = null
}

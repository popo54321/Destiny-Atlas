// The Reminders page (ROADMAP J40): each reminder off until it is turned on, one time of day, what
// the next one will say, and a calendar file with alerts for phones the app can't remind itself.
import { useEffect, useRef, useState } from 'react'
import { PURPOSES, PURPOSE_GROUPS } from '../../calendar/purposes.ts'
import { useWords } from '../../core/text/t.ts'
import { tr, useLang } from '../../i18n/lang.ts'
import { ANDROID_APK_URL } from '../../install/android.ts'
import { isUnfilled, personLabel, usePeople } from '../../people/people.ts'
import { reminderEvents, reminderFile } from '../../reminders/calendar.ts'
import { planInput, reminderPerson } from '../../reminders/input.ts'
import { AHEAD, allowed, askPermission, planReminders, planStart, reminderWay } from '../../reminders/notify.ts'
import type { Notice } from '../../reminders/plan.ts'
import { makeNotices } from '../../reminders/run.ts'
import { KINDS, setReminders, useReminders, type ReminderKind } from '../../reminders/settings.ts'
import { VOWS } from '../../reminders/vows.ts'
import { usePageArt } from '../../systems/pageTheme.ts'
import { ORIGIN_NAMES } from '../../systems/regions.ts'
import { addDays } from '../../core/time/index.ts'
import { useFollowed } from '../../shared/lens/customs.ts'
import { lensCultures, useLens } from '../../shared/lens/lens.ts'
import { downloadIcs } from '../gooddays/ics.ts'
import { REMINDERS_WORDS } from './words.ts'
import './reminders.css'

const MONTH = 30
const SPANS = [30, 90, 365] as const

export default function RemindersPage() {
  usePageArt(null)
  const [lang] = useLang()
  const w = useWords(REMINDERS_WORDS)
  const s = useReminders()
  const people = usePeople()
  const person = reminderPerson(people)
  const way = reminderWay()
  const [blocked, setBlocked] = useState(false)
  const [span, setSpan] = useState<(typeof SPANS)[number]>(90)
  const [state, setState] = useState<'idle' | 'working' | 'empty'>('idle')
  const [part, setPart] = useState(0)
  const [next, setNext] = useState<Notice | null | 'working'>('working')
  const [count, setCount] = useState<number | null>(null)
  const lens = useLens()
  const followed = useFollowed()
  const others = followed.filter((o) => !lensCultures(lens.lens).some((c) => c === o))
  const here = useRef(true)
  useEffect(() => {
    here.current = true
    return () => { here.current = false }
  }, [])
  const kinds = KINDS.filter((k) => k !== 'vow' || VOWS)
  const anyOn = s.on.length > 0

  // Someone may have blocked the notices in the phone's settings since.
  useEffect(() => {
    if (way !== 'app' || !anyOn) return
    let here = true
    void allowed().then((ok) => here && setBlocked(!ok))
    return () => { here = false }
  }, [way, anyOn])

  const change = (part: Parameters<typeof setReminders>[0]) => {
    setReminders(part)
    setState('idle')
    if (way === 'app') void planReminders()
  }
  const flip = async (k: ReminderKind) => {
    if (s.on.includes(k)) return change({ on: s.on.filter((x) => x !== k) })
    // Android's own question comes only here, when someone turns a reminder on.
    if (way === 'app') {
      const ok = (await allowed()) || (await askPermission())
      setBlocked(!ok)
      if (!ok) return
    }
    change({ on: [...s.on, k] })
  }

  // The next notice, word for word. An older answer that comes back late is dropped.
  useEffect(() => {
    let live = true
    const now = new Date()
    const minute = now.getHours() * 60 + now.getMinutes()
    const today = planStart(now)
    const wait = setTimeout(() => {
      setNext('working')
      setCount(null)
    }, 0)
    const input = planInput()
    void makeNotices(input, today, AHEAD).then(async (list) => {
      clearTimeout(wait)
      if (!live) return
      setNext(list.find((n) => n.date.day !== today.day || n.date.month !== today.month || n.minute > minute) ?? null)
      // How many a month, so nobody turns on more than they meant to. The day's colour comes every day anyway.
      if (!input.settings.on.length || input.settings.on.includes('colour')) return
      const rest = await makeNotices(input, addDays(today, AHEAD), MONTH - AHEAD)
      if (live) setCount(list.length + rest.length)
    })
    return () => {
      live = false
      clearTimeout(wait)
    }
  }, [s, people, lang, lens, followed])

  const save = async () => {
    setState('working')
    setPart(0)
    const list = await makeNotices(planInput(), planStart(), span, { onProgress: (x) => here.current && setPart(x) })
    if (!here.current) return
    if (list.length) downloadIcs('holy-moo-reminders.ics', reminderFile(reminderEvents(list, Intl.DateTimeFormat().resolvedOptions().timeZone)))
    setState(list.length ? 'idle' : 'empty')
  }

  return (
    <div className="reminders-page">
      <h2>🔔 {w.title}</h2>
      <p>{w.intro}</p>
      <section className="card">
        <p>{w.way[way]}</p>
        {way === 'old-app' && <a className="btn" href={ANDROID_APK_URL}>{w.getApp}</a>}
      </section>

      <section className="card" aria-labelledby="rem-choose">
        <h3 id="rem-choose">{w.choose}</h3>
        <p className="small muted">{w.chooseHelp}</p>
        {kinds.map((k) => {
          const on = s.on.includes(k)
          return (
            <div key={k} className="rem-kind">
              <button type="button" role="switch" aria-checked={on} className="rem-row" onClick={() => void flip(k)}>
                <span className="rem-text">
                  <b>{w.kinds[k].label}</b>
                  <span className="small muted">{w.kinds[k].note}</span>
                </span>
                <span className="rem-switch" aria-hidden="true">
                  <span className="rem-knob" />
                </span>
                <span className="rem-state small" aria-hidden="true">{on ? w.on : w.off}</span>
              </button>
              {k === 'festival' && on && others.length > 0 && (
                <label className="rem-also">
                  <input type="checkbox" checked={!!s.followed} onChange={(e) => change({ followed: e.target.checked })} />
                  <span>{w.followed(others.map((o) => ORIGIN_NAMES[lang][o]).join(lang === 'th' ? ' ' : ', '))}</span>
                </label>
              )}
              {k === 'goodDay' && on && (
                <label className="rem-field">
                  <span className="small">{w.goodDayFor}</span>
                  <select value={s.purpose} onChange={(e) => change({ purpose: e.target.value })}>
                    {PURPOSE_GROUPS.map((g) => (
                      <optgroup key={g.id} label={tr(g, lang)}>
                        {PURPOSES.filter((p) => p.group === g.id).map((p) => (
                          <option key={p.id} value={p.id}>{tr(p, lang)}</option>
                        ))}
                      </optgroup>
                    ))}
                  </select>
                </label>
              )}
            </div>
          )
        })}
        {blocked && <p className="rem-blocked" role="alert">{w.blocked}</p>}
        <label className="rem-field">
          <span>{w.time}</span>
          <input type="time" required value={s.time} onChange={(e) => e.target.value && change({ time: e.target.value })} />
        </label>
        <p className="small muted">{w.timeHelp}</p>
      </section>

      <section className="card" aria-live="polite">
        <h3>{w.nextOne}</h3>
        {next === 'working' && anyOn ? (
          <p className="muted">{w.working}</p>
        ) : next && next !== 'working' ? (
          <div className="rem-notice">
            <b>{next.title}</b>
            <p>{next.body}</p>
          </div>
        ) : (
          <p className="muted">{anyOn ? w.noneSoon : w.noneOn}</p>
        )}
        {count !== null && <p className="small">{w.count(count)}</p>}
        <p className="small muted">{isUnfilled(person) ? w.noPerson : w.workedOutFor(personLabel(person, people.people.indexOf(person), lang))}</p>
        {way === 'app' && <p className="small muted">{w.late}</p>}
      </section>

      <details className="card" open={way !== 'app' || undefined}>
        <summary>
          <h3>{w.calendarTitle}</h3>
        </summary>
        <p>{w.calendarText}</p>
        <label className="rem-field">
          <span>{w.howLong}</span>
          <select value={span} onChange={(e) => { setSpan(Number(e.target.value) as typeof span); setState('idle') }}>
            {SPANS.map((n) => (
              <option key={n} value={n}>{w.spans[n]}</option>
            ))}
          </select>
        </label>
        <button type="button" className="btn" disabled={!anyOn || state === 'working'} onClick={() => void save()}>{state === 'working' ? `${w.working} ${Math.round(part * 100)}%` : w.save}</button>
        {state === 'empty' && <p role="alert">{w.empty}</p>}
        <p className="small muted">{w.calendarHow}</p>
      </details>
    </div>
  )
}

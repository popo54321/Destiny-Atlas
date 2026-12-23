// The Indian special days on the calendar page (ROADMAP J95): the opened day's own, and the month's list, folded.
// The rules are in specialDays.ts.
import { useMemo } from 'react'
import type { Lang } from '../../i18n/lang.ts'
import { span } from './clock.ts'
import { DAY_HOURS } from './dayHoursWords.ts'
import type { PanchangDay } from './panchang.ts'
import { usableRuns, type SpecialKind } from './specialDays.ts'
import { SPECIAL_DAYS } from './specialDaysWords.ts'
import { fmtTime } from '../../core/time/index.ts'

export function DaySpecials({ d, t, lang }: { d: PanchangDay; t: (ms: number) => string; lang: Lang }) {
  const w = SPECIAL_DAYS[lang]
  return usableRuns(d).map((r) => (
    <p key={`${r.kind}${r.from}`}>
      <b>{w.name[r.kind]}</b> {span(t, [r.from, r.to], DAY_HOURS[lang].next)}{lang === 'en' ? '.' : ''} {w.use(r.kind, d.weekday)}{' '}
      <span className="cal-term">{[r.kind, ...r.also].map((k) => w.term[k]).join(', ')}</span>
    </p>
  ))
}

const LISTED: SpecialKind[][] = [['guruPushya', 'raviPushya'], ['amrita'], ['twofold'], ['threefold'], ['sarvartha']]

/** The month's special days by what they are for, with the date and the hours. */
export function MonthSpecials({ days, tz, lang }: { days: PanchangDay[]; tz: string; lang: Lang }) {
  const w = SPECIAL_DAYS[lang]
  const all = useMemo(() => days.flatMap((d) => usableRuns(d).map((r) => ({ d, r }))), [days])
  const clock = (ms: number, d: PanchangDay) => `${fmtTime(ms, tz)}${lang === 'th' ? ' น.' : ''}${ms >= d.nextSunrise - 60_000 || new Date(ms).toLocaleDateString('en-CA', { timeZone: tz }) !== d.iso ? DAY_HOURS[lang].next : ''}`
  const groups = LISTED.map((kinds) => all.filter((x) => kinds.includes(x.r.kind))).filter((g) => g.length)
  return (
    <details className="vd-month-special">
      <summary>{w.monthTitle}</summary>
      {groups.length === 0 && <p className="small">{w.monthNone}</p>}
      <dl className="small">
        {groups.map((g) => (
          <div key={g[0].r.kind}>
            <dt>
              <b>{w.name[g[0].r.kind]}</b> <span className="cal-term">{[...new Set(g.map((x) => w.term[x.r.kind]))].join(', ')}</span>
            </dt>
            {g.map(({ d, r }) => (
              <dd key={r.from}>
                {w.date(d.weekday, d.date.day)} {span((ms) => clock(ms, d), [r.from, r.to], DAY_HOURS[lang].next)}
              </dd>
            ))}
          </div>
        ))}
      </dl>
      <p className="small muted">{w.monthNote}</p>
    </details>
  )
}

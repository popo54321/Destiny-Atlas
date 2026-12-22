// The hours of an Indian day in the calendar's day panel (ROADMAP J93): one line saying when to start and
// when to wait, a strip from sunrise to sunrise, and what each stretch is. The sums are in dayHours.ts.
import { SLOT_WORD } from '../../core/tone/index.ts'
import { splitTerm } from '../../calendar/gooddays/term.ts'
import type { Lang } from '../../i18n/lang.ts'
import { beforeDawn, horas, varjyam, type DayHours as Hours } from './dayHours.ts'
import { durMuhurta } from './goodDays.ts'
import { DAY_HOURS } from './dayHoursWords.ts'
import type { PanchangDay } from './panchang.ts'

/** A moment as the day panel writes it, "(next day)" included. */
type Clock = (ms: number) => string
/** The first of two times: Thai writes "น." once, after the second. */
const first = (t: Clock, ms: number) => t(ms).replace(' น.', '')
/** Two times, the "(next day)" said once. */
const span = (t: Clock, [a, b]: [number, number], next: string) => {
  const [x, y] = [first(t, a), t(b)]
  return y.endsWith(next) && x.endsWith(next) ? `${x.slice(0, -next.length)}–${y}` : `${x}–${y}`
}

export function DayHours({ d, hours, t, lang }: { d: PanchangDay; hours: Hours; t: Clock; lang: Lang }) {
  const w = DAY_HOURS[lang]
  const { start, parts } = hours
  const all = d.nextSunrise - d.sunrise
  return (
    <div className="vd-hours">
      <p className="vd-hours-say">
        <b className={start ? 'good-text' : undefined}>{start ? w.start(first(t, start[0]), t(start[1])) : hours.othersOnly ? w.othersOnly : w.none}</b> {w.leave(first(t, d.rahuKalam[0]), t(d.rahuKalam[1]))}{' '}
        <span className="cal-term">{w.rahu}</span>
      </p>
      <div className="vd-strip" role="img" aria-label={w.strip}>
        {parts.map((p) => (
          <span key={p.from} className={p.rating} style={{ width: `${((p.to - p.from) / all) * 100}%` }} title={`${span(t, [p.from, p.to], w.next)} ${splitTerm(p.label).text}`} />
        ))}
        <i style={{ left: `${((d.sunset - d.sunrise) / all) * 100}%` }} />
      </div>
      <div className="vd-strip-scale small muted" aria-hidden="true">
        <span>{w.sunrise} {t(d.sunrise)}</span>
        <span>{w.sunset} {t(d.sunset)}</span>
        <span>{w.sunrise}</span>
      </div>
      <details className="vd-each">
        <summary>{w.each}</summary>
        <ul className="vd-parts small">
          {parts.map((p) => {
            const label = splitTerm(p.label)
            // Only a so-so stretch needs a reason: the others say it in their name and their mark.
            const note = p.note && p.rating === 'fair' ? splitTerm(p.note) : null
            return (
              <li key={p.from}>
                <span className="vd-part-time">{span(t, [p.from, p.to], w.next)}</span>
                <b className={p.rating}>{SLOT_WORD[p.rating][lang]}</b>
                <span>
                  {label.text}
                  {note && <span className="muted">: {note.text}</span>} {(label.term || note?.term) && <span className="cal-term">{[label.term, note?.term].filter(Boolean).join(' · ')}</span>}
                </span>
              </li>
            )
          })}
        </ul>
        <p className="small muted">{w.sameAsGoodDays}</p>
      </details>
    </div>
  )
}

/** The rest of the day's marks, for people who read an Indian almanac: under "Details". */
export function HourDetails({ d, t, lang }: { d: PanchangDay; t: Clock; lang: Lang }) {
  const w = DAY_HOURS[lang]
  const list = (xs: [number, number][]) => xs.map((x) => span(t, x, w.next)).join(lang === 'th' ? ' และ ' : ' and ')
  const dawn = beforeDawn(d)
  const bad = varjyam(d)
  const hs = horas(d)
  return (
    <ul>
        <li><b>{w.dawn}</b> {span(t, dawn, w.next)}</li>
        <li><b>{w.dur}</b> {list(durMuhurta(d))}</li>
        {bad.length > 0 && <li><b>{w.varjyam}</b> {list(bad)}{lang === 'th' ? '' : '.'} {w.varjyamNote}</li>}
        <li>
          <b>{w.hora}</b> {w.horaNote}{' '}
          {hs.map((h, i) => (
            <span key={h.from} className="vd-hora">{t(h.from)} {w.planets[h.lord]}{i < 23 ? (lang === 'th' ? ' ' : ', ') : ''}</span>
          ))}
        </li>
    </ul>
  )
}

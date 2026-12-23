// "When to set out" (ROADMAP J66): ยามอุบากอง, the old Thai table of good times to leave home, as a card
// on Today and on the Calendar's tapped day, and as one row on Home's "Your day". It needs no birth
// date and never counts in a grade or in the good hours (src/arts/thai/ubakong.ts). The present
// moment is read from the phone's own clock: people leave from where they are.
import type { TimeSlot, YMD } from '../../calendar/gooddays/types.ts'
import { hm } from '../../calendar/gooddays/types.ts'
import { addDays, isoOf, nowIn, weekdayOf } from '../../core/time/index.ts'
import { pick, tr } from '../../i18n/lang.ts'
import { bothGood, goodWatch, lateNight, MARK_SIGN, nextFine, thaiDayOf, watchAt, watchesOf, type Mark, type Watch } from '../../arts/thaiRules.ts'
import { AskAi } from '../../shared/askai/AskAi.tsx'
import { WEEK } from './dayParts.ts'
import { TODAY_PAGE_WORDS } from './words.ts'
import { SET_OUT_WORDS } from './setOutWords.ts'
import './setout.css'

/** The date and minute on the phone itself. */
const phoneNow = (at: Date): { date: YMD; minute: number } => ({ date: { year: at.getFullYear(), month: at.getMonth() + 1, day: at.getDate() }, minute: at.getHours() * 60 + at.getMinutes() })

/** The colours of the hour bars: green for good, gold for ordinary and "wait", a light red for "skip" alone. */
const COLOUR: Record<Mark, TimeSlot['rating']> = { best: 'good', good: 'good', ordinary: 'fair', wait: 'fair', skip: 'poor' }
const MARKS: readonly Mark[] = ['best', 'good', 'ordinary', 'wait', 'skip']

/** Home's row: the good time running now, or the next one. */
export function SetOutLine({ clock, art }: { clock: Date; /** "Thai", when several arts are read together. */ art?: string }) {
  const w = pick(SET_OUT_WORDS)
  const { date, minute } = phoneNow(clock)
  const { watch, now } = goodWatch(date, minute)
  return (
    <>
      {now ? w.nowUntil(hm(watch.to)) : w.stretch(hm(watch.from), hm(watch.to), watch.from >= 1440)}{' '}
      <span className="yd-from">
        {!now && w.nextGood}
        {art && ` (${art})`}
      </span>{' '}
      <a className="yd-link" href="#today" data-no-ask>
        {w.see}
      </a>
    </>
  )
}

function List({ watches, now }: { watches: Watch[]; now?: number }) {
  const w = pick(SET_OUT_WORDS)
  return (
    <ul className="gd-slot-list small set-out-list">
      {watches.map((x) => {
        const on = now != null && now >= x.from && now < x.to
        return (
          <li key={x.from} className={on ? 'now' : undefined} aria-current={on ? 'time' : undefined}>
            <span className="gd-slot-time">
              {hm(x.from)}–{hm(x.to)}
            </span>
            <span className={`gd-slot-rate ${COLOUR[x.mark]}`}>{w.short[x.mark]}</span>
            {on && <b className="gd-now-tag">{pick(TODAY_PAGE_WORDS).now}</b>}
          </li>
        )
      })}
    </ul>
  )
}

/** With a `clock` it is read for now; without one it lists the day `date`. `slots`: the Thai art's own hours of `date`. */
export default function SetOut({ date, clock, timeZone, slots, waking }: { date: YMD; clock?: Date; timeZone: string; slots?: readonly TimeSlot[]; waking: boolean }) {
  const w = pick(SET_OUT_WORDS)
  const phone = clock ? phoneNow(clock) : null
  // Minutes are counted from midnight of the Thai day shown, so a time after midnight is past 1440.
  const day = phone ? thaiDayOf(phone.date, phone.minute) : date
  const early = !!phone && phone.minute < 360
  const minute = phone ? phone.minute + (early ? 1440 : 0) : undefined
  const evening = minute != null && minute >= 1080
  const all = watchesOf(day)
  const [shown, folded] = evening ? [all.slice(5), watchesOf(addDays(day, 1)).slice(0, 5)] : [all.slice(0, 5), all.slice(5)]
  const here = phone ? watchAt(phone.date, phone.minute) : null
  const good = phone ? goodWatch(phone.date, phone.minute) : null
  const then = phone && here && (here.mark === 'wait' || here.mark === 'skip') ? nextFine(phone.date, phone.minute) : null
  const at = clock ? nowIn(timeZone, clock) : null
  // Another town's clock: the rest of the page speaks of its own place's time.
  const otherClock = !!at && !!phone && (at.iso !== isoOf(phone.date) || at.minute !== phone.minute)
  // The Thai art's hours belong to the page's own date. Once an hour has passed it says nothing about it.
  const both = isoOf(day) === isoOf(date) && slots && !early ? bothGood(date, slots, waking).filter((x) => minute == null || (!otherClock && x.to > minute)) : []
  const start = shown[0].from
  const span = shown[4].to - start
  const title = phone ? w.title : w.titleThatDay
  return (
    <section className="card set-out" data-ask>
      <h3>{title}</h3>
      {phone && here && good && (
        <>
          {/* Late at night the list marks the time running, and nothing here tells anyone to go out and drive. */}
          {!lateNight(here) && (
            <p className="set-out-now">
              <b>{w.now}</b> {w.says[here.mark](then ? w.at(hm(then.from), then.from >= 1440) : '')}
              {/* "Leave after 10:48" already says how long. */}
              {!then && <span className="muted"> {w.until(hm(here.to))}</span>}
            </p>
          )}
          {!good.now && (
            <p className="small">
              {w.next} <b>{w.stretch(hm(good.watch.from), hm(good.watch.to), good.watch.from >= 1440)}</b>
            </p>
          )}
        </>
      )}
      <div className="gd-bar" aria-hidden="true">
        {shown.map((x) => (
          <span key={x.from} className={`gd-seg ${COLOUR[x.mark]}`} style={{ left: `${((x.from - start) / span) * 100}%`, width: `${((x.to - x.from) / span) * 100}%` }} />
        ))}
        {minute != null && <span className="gd-now" style={{ left: `${((minute - start) / span) * 100}%` }} />}
      </div>
      <List watches={shown} now={minute} />
      {both.length > 0 && (
        <p className="small">
          {w.both(both.map((x) => `${hm(x.from)}–${hm(x.to)}`))} <span className="muted">{w.bothNote}</span>
        </p>
      )}
      {early && <p className="small">{w.beforeSix(tr(WEEK[weekdayOf(day)]))}</p>}
      {otherClock && <p className="small">{w.phoneClock}</p>}
      <p className="small">{w.justGo}</p>
      {evening && <p className="small">{w.sleepy}</p>}
      <details className="set-out-more small">
        <summary>{w.fold[!phone ? 'thatNight' : early ? 'daytime' : evening ? 'tomorrow' : 'tonight']}</summary>
        <List watches={folded} />
        {!evening && <p>{w.sleepy}</p>}
        <p>{w.drive}</p>
        <p>{w.about}</p>
        <p>
          {w.signs} {MARKS.map((m) => `${MARK_SIGN[m] || w.blank} = ${w.short[m]}`).join(' · ')}
        </p>
        {!!slots?.length && (
          <p>
            {w.twoTables} <span className="today-term">ยามอัฐกาล</span>
          </p>
        )}
      </details>
      <AskAi title={title} people={[]} />
    </section>
  )
}

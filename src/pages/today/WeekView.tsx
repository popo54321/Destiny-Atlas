// Today and the six days after it (ROADMAP J75): how each day is, its lucky colour and good hours in a
// row, and money, work and love when it is tapped. Every day is the same answer Today gives for that
// date (dayAnswer.ts, daily.ts). The days are read one after another, a little at a time.
import { useMemo, useState } from 'react'
import type { ArtId } from '../../arts/types.ts'
import { dayWord, hm, wakingSlots } from '../../calendar/gooddays/types.ts'
import { AGREE_WORDS, type TraditionId } from '../../core/agree/index.ts'
import { addDays, isoOf } from '../../core/time/index.ts'
import { GRADE_WORD } from '../../core/tone/index.ts'
import { useWords } from '../../core/text/t.ts'
import { shortDate } from '../../i18n/dates.ts'
import { pick, tr } from '../../i18n/lang.ts'
import { useInSteps } from '../../shared/useInSteps.ts'
import { getThaiRegion } from '../../shared/thaiRegion/thaiRegion.ts'
import { answerOfOne, dayAnswerSteps, placeOfSaved, type DayAnswer, type DayAsk } from './dayAnswer.ts'
import { dailyOf } from './daily.ts'
import { dayLucky, goodStretches, luckOrder } from './dayCard.ts'
import { WEEK, weekdayOf, ymdOfIso } from './dayParts.ts'
import DayOwn from './DayOwn.tsx'
import { DAILY_WORDS } from './dailyWords.ts'
import { YOUR_DAY_WORDS } from './yourDayWords.ts'

/** What the week is asked for: a day's question without its date. `art` is the one art shown when several answer apart. */
export interface WeekAsk extends Omit<DayAsk, 'iso'> {
  art: (names: readonly ArtId[]) => ArtId
}

export default function WeekView({ from, ask, onOpen }: { from: string; ask: WeekAsk; onOpen?: (iso: string) => void }) {
  const w = useWords(DAILY_WORDS)
  const days = Array.from({ length: 7 }, (_, i) => isoOf(addDays(ymdOfIso(from), i)))
  // Each day waits for the one before it, so the first ones show soon on a slow phone.
  const [done, setDone] = useState(0)
  return (
    <div className="week" data-ask>
      <p className="small muted" data-no-ask>{w.weekLead}</p>
      <ul className="week-days">
        {days.map((iso, i) => (
          <WeekDay key={iso} iso={iso} index={i} ask={ask} start={i <= done} onDone={() => setDone((n) => Math.max(n, i + 1))} onOpen={onOpen} />
        ))}
      </ul>
    </div>
  )
}

function WeekDay({ iso, index, ask, start, onDone, onOpen }: { iso: string; index: number; ask: WeekAsk; start: boolean; onDone: () => void; onOpen?: (iso: string) => void }) {
  const w = useWords(DAILY_WORDS)
  const { saved, who, lens, own, lang } = ask
  const region = getThaiRegion()
  const place = placeOfSaved(saved, who)
  // Kept here and not in the shared cache: seven days of nine arts would push each other out of it.
  // Another object with the same choices is the same question.
  const choices = JSON.stringify(saved)
  const work = useMemo(
    () =>
      function* () {
        const a = yield* dayAnswerSteps({ iso, saved, who, lens, own, lang })
        onDone()
        return a
      },
    // The place, the arts and the region decide the answer; onDone only counts.
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [iso, choices, who?.views, lens.arts, lens.combine, own, lang, region, place.name, place.latitude],
  )
  const whole = useInSteps<DayAnswer>(start ? work : null)
  const name = index === 0 ? w.today : index === 1 ? w.tomorrow : null
  const weekday = tr(WEEK[weekdayOf(ymdOfIso(iso))], lang)
  const date = (
    <span className="week-date">
      {name ? `${name} · ` : ''}{weekday} {shortDate(iso, lang)}
    </span>
  )
  if (!whole?.arts.length) return <li className="week-day"><div className="week-open">{date} <span className="muted">…</span></div></li>
  return <WeekRow whole={whole} iso={iso} date={date} index={index} own={own} ask={ask} onOpen={onOpen} />
}

function WeekRow({ whole, iso, date, index, own, ask, onOpen }: { whole: DayAnswer; iso: string; date: React.ReactNode; index: number; own: TraditionId | null; ask: WeekAsk; onOpen?: (iso: string) => void }) {
  const w = useWords(DAILY_WORDS)
  const y = useWords(YOUR_DAY_WORDS)
  const { lens, lang } = ask
  const names = whole.arts.map((a) => a.art)
  const answer = whole.oneAnswer ? whole : answerOfOne(whole, ask.art(names), own)
  const { ag, grade } = answer
  if (!ag || !grade) return null
  const daily = dailyOf(answer)
  const lucky = dayLucky(answer, whole.oneAnswer ? luckOrder(lens.arts, own) : answer.arts.map((a) => a.art))
  const hours = wakingSlots(goodStretches(answer, own)).slice(0, 2)
  const colours = lucky.wear[0]?.colours ?? []
  return (
    <li>
      <details className="week-day">
        <summary>
          {date}
          <span className={`week-grade ${grade.toLowerCase()}`}>{ag.head.solo || !ag.head.verdict ? answer.arts.length === 1 ? dayWord(answer.arts[0], lang) : tr(GRADE_WORD[grade], lang) : pick(AGREE_WORDS, lang).verdict[ag.head.verdict]}</span>
          <span className="week-bits">
            {colours.length > 0 && (
              <span>
                <span aria-hidden="true">🎨</span> {colours.map((c) => tr(c.name, lang)).join(lang === 'th' ? ' ' : ', ')}
              </span>
            )}
            {hours.length > 0 && (
              <span>
                <span aria-hidden="true">⏰</span> {hours.map((s) => y.stretch(hm(s.from), s.to >= 1440 ? '' : hm(s.to))).join(lang === 'th' ? ' ' : ', ')}
              </span>
            )}
          </span>
        </summary>
        <div className="week-open">
          {daily && <DayOwn daily={daily} iso={iso} when={index === 0 ? 'today' : index === 1 ? 'tomorrow' : 'other'} lang={lang} named={answer.arts.length > 1} best={answer.arts.length === 1} />}
          {onOpen && (
            <button className="btn secondary" data-no-ask onClick={() => onOpen(iso)}>
              {w.openDay}
            </button>
          )}
        </div>
      </details>
    </li>
  )
}

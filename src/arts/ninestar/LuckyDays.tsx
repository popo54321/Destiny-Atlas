// The next strong days of the Japanese almanac, folded, on the Calendar tab: under the month when it
// shows Japan's dates, and on the art's own calendar (ROADMAP J91).
import { useMemo } from 'react'
import { useWords } from '../../core/text/index.ts'
import { isoOf, todayYmd } from '../../core/time/index.ts'
import { longDate } from '../../i18n/dates.ts'
import { useLang } from '../../i18n/lang.ts'
import { Fold } from '../../shared/answer/Fold.tsx'
import { nextLuckyDays } from './luckyDays.ts'
import { LUCKY_DAYS_WORDS } from './luckyDaysWords.ts'
import './luckyDays.css'

const COUNT = 6

/** `onPick`: opens a day on the calendar around it. */
export function LuckyDays({ onPick }: { onPick?: (iso: string) => void }) {
  const w = useWords(LUCKY_DAYS_WORDS)
  return (
    <Fold title={w.title} note={w.note} className="jp-lucky">
      <Days onPick={onPick} />
    </Fold>
  )
}

function Days({ onPick }: { onPick?: (iso: string) => void }) {
  const [lang] = useLang()
  const w = useWords(LUCKY_DAYS_WORDS)
  const today = isoOf(todayYmd())
  const days = useMemo(() => {
    const [year, month, day] = today.split('-').map(Number)
    return nextLuckyDays({ year, month, day }, COUNT)
  }, [today])
  return (
    <>
      <p className="small">{w.intro}</p>
      <ul className="jp-lucky-days">
        {days.map((d) => {
          const iso = isoOf(d.date)
          return (
            <li key={iso}>
              {onPick ? (
                <button type="button" className="mg-link" data-ask-keep onClick={() => onPick(iso)}>
                  {longDate(d.date, lang)}
                </button>
              ) : (
                <b>{longDate(d.date, lang)}</b>
              )}
              <div>{w.good(d.shop)}</div>
              <div className="small">{d.signs.map((x) => w.sign[x]).join(' ')}</div>
              {d.against.map((x) => (
                <div key={x} className="small jp-lucky-care">
                  {w.against[x]}
                </div>
              ))}
              <div className="cal-term small muted">{[...d.signs, ...d.against].join(' · ')}</div>
            </li>
          )
        })}
      </ul>
      <p className="small">{w.wedding}</p>
      <p className="small muted">{w.foot}</p>
      <p className="small muted">{w.sources}</p>
    </>
  )
}

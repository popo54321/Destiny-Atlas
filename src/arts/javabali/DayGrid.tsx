// The 35 days as a page of squares: seven weekdays by five market days. The headings carry the names, since a
// square is too small on a phone, and a tap says the day in the line below.
import { useState } from 'react'
import { valueOfPair } from '../../core/javabali/cycle.ts'
import { pick, useLang } from '../../i18n/lang.ts'
import type { Island } from './birth.ts'
import { MARKET, WEEKDAY_SHORT, pairName } from './calendarWords.ts'
import { JAVABALI_WORDS } from './words.ts'

/** The pair with this weekday and market day: the only number below 35 that leaves both. */
const pairWith = (weekday: number, market: number) => (weekday * 15 + market * 21) % 35

export default function DayGrid({ island, mine }: { island: Island; mine: number }) {
  const [lang] = useLang()
  const w = pick(JAVABALI_WORDS, lang)
  const [open, setOpen] = useState(mine)
  return (
    <>
      <div className="jb-grid" role="group" aria-label={w.grid.title}>
        <span />
        {WEEKDAY_SHORT[lang].map((d) => (
          <span key={d} className="jb-wd">{d}</span>
        ))}
        {[4, 0, 1, 2, 3].flatMap((m) => [
          <span key={`m${m}`} className="jb-md">{MARKET[lang][island][m]}</span>,
          ...WEEKDAY_SHORT[lang].map((d, wd) => {
            const pair = pairWith(wd, m)
            const own = pair === mine
            return (
              <button key={`${d}${m}`} type="button" className={`jb-box${own ? ' mine' : ''}`} aria-pressed={open === pair} aria-label={`${pairName(pair, island, lang)}${own ? `, ${w.grid.you}` : ''}`} data-ask-keep onClick={() => setOpen(pair)}>
                {own ? w.grid.you : ''}
              </button>
            )
          }),
        ])}
      </div>
      <p className="jb-open" aria-live="polite">
        <b>{pairName(open, island, lang)}</b> <span className="small muted">{w.calendar.number}: {valueOfPair(open)}</span>
      </p>
    </>
  )
}

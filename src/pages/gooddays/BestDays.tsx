// Good days, answer first (ROADMAP J20): one card with the best few days in the search, each with
// its grade, one line on why and its best time. Every day and its reasons sit in the fold below.
import type { DayResult } from '../../calendar/gooddays/finder.ts'
import { VerdictBadge } from '../../shared/agree/AgreeBlock.tsx'
import { daySentence } from '../../shared/agree/rows.ts'
import { AGREE_WORDS } from '../../core/agree/index.ts'
import { longDate } from '../../i18n/dates.ts'
import { pick, type Lang } from '../../i18n/lang.ts'
import { bestOf, gradeWord } from '../../calendar/gooddays/choices.ts'
import { todayIso } from '../../core/time/index.ts'
import { thatDay } from '../../i18n/thatDay.ts'
import { DayNotes } from './DayNotes.tsx'
import TermText from './TermText.tsx'
import { AskAi } from '../../shared/askai/AskAi.tsx'
import type { Person } from '../../people/people.ts'
import { GOODDAYS_PAGE_WORDS as W } from './words.ts'

export default function BestDays({ days, silent, searched, lang, people }: { days: DayResult[]; /** The arts have no rule for the matter: their own line says so (noViewLine). */ silent?: string | null; searched: number; lang: Lang; /** Who the days are read for, for "Ask AI". */ people: readonly Person[] }) {
  const w = pick(W, lang)
  const aw = pick(AGREE_WORDS, lang)
  const best = bestOf(days)
  return (
    <section className="card gd-best" aria-labelledby="gd-best-title" data-ask>
      <h3 id="gd-best-title">{w.bestDays}</h3>
      {best.length === 0 ? (
        <p className="small">{silent ?? w.noGoodDay(searched)}</p>
      ) : (
        <ol className="gd-best-list">
          {best.map((d) => {
            const said = {
              one: d.arts.length === 1 ? { reasons: d.arts[0].reasons.slice(0, 1), best: d.arts[0].best, anyTime: d.arts[0].anyTime } : null,
              notes: d.arts.flatMap((a) => a.notes ?? []),
            }
            const { one, notes } = d.iso === todayIso() ? said : thatDay(said)
            return (
              <li key={d.iso} className={`grade-${d.grade.toLowerCase()}`}>
                <span className="gd-best-head">
                  <b>{longDate(d.iso, lang)}</b>{' '}
                  {d.together ? <VerdictBadge v={d.together.head.verdict} lang={lang} /> : <span className={`grade ${d.grade.toLowerCase()}`}>{gradeWord(d.grade, lang)}</span>}
                </span>
                {d.together ? (
                  <span className="small">
                    {daySentence(d.together, lang)}
                    {d.together.head.total > 0 && d.together.head.verdict !== 'split' && <span className="muted"> · {aw.agreeCount(d.together.head)}</span>}
                  </span>
                ) : (
                  one?.reasons[0] && (
                    <span className="small">
                      <TermText s={one.reasons[0]} />
                    </span>
                  )
                )}
                {one?.best && (
                  <span className="small gd-best-time">
                    {w.bestTime}
                    <TermText s={one.best} />
                  </span>
                )}
                {one?.anyTime && <span className="small gd-best-time">{one.anyTime}</span>}
                <DayNotes notes={notes} />
              </li>
            )
          })}
        </ol>
      )}
      {best.length > 0 && <AskAi title={w.bestDays} people={people} />}
    </section>
  )
}

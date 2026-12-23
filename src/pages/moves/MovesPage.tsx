// ราหูย้าย เสาร์ย้าย พฤหัสย้าย (ROADMAP J77): when each of the three slow planets changes sign, which
// part of the person's life it turns to and what to do, and why another site may print another day.
// The dates and meanings are in src/arts/thai/moves.ts and movesText.ts.
import { useMemo, useState } from 'react'
import { useWords } from '../../core/text/t.ts'
import { longDate, shortDate } from '../../i18n/dates.ts'
import { useLang } from '../../i18n/lang.ts'
import { MOVERS, lahiriMoves, movesBetween, signNow, thaiOf, thaiOutside, type Move, type Mover } from '../../arts/planetMoves.ts'
import { todayYmd } from '../../core/time/index.ts'
import { isoOf } from '../../core/time/date.ts'
import { MOVE_SOURCES } from '../../sections/birth/sources.ts'
import { daysBetween } from '../../sections/festivals/upcoming.ts'
import type { TabProps } from '../../sections/types.ts'
import { AdjustRow } from '../../shared/answer/AdjustRow.tsx'
import { Fold } from '../../shared/answer/Fold.tsx'
import { AskAi } from '../../shared/askai/AskAi.tsx'
import { ThaiWay } from '../../shared/lens/LensNote.tsx'
import { usePageArt } from '../../systems/pageTheme.ts'
import { useBirthPerson } from '../birth/helpers.ts'
import { openChant } from '../chants/handoff.ts'
import { openPlace } from '../pray/handoff.ts'
import { Lines, Part, ShelfIntro, Sources } from '../shelf/Shelf.tsx'
import { useClock } from '../today/useClock.ts'
import { MoveList, MoveOwn } from './MoveOwn.tsx'
import { OtherDates } from './OtherDates.tsx'
import { MOVES_WORDS } from './words.ts'
import './moves.css'

/** How many years after this one the list of dates goes on for. */
const YEARS_ON = 4

function RisingButtons({ value, onPick }: { value: number | null; onPick: (sign: number) => void }) {
  const w = useWords(MOVES_WORDS)
  return (
    <div className="moves-signs" role="group" aria-label={w.risingPick}>
      {w.signs.map((s, i) => (
        <button key={s} type="button" className={`person-chip${value === i ? ' active' : ''}`} aria-pressed={value === i} onClick={() => onPick(i)}>
          {s}
        </button>
      ))}
    </div>
  )
}

export default function MovesPage({ go }: TabProps) {
  usePageArt(null)
  const [lang] = useLang()
  const w = useWords(MOVES_WORDS)
  const person = useBirthPerson()
  const clock = useClock()
  const today = todayYmd(clock)
  const nowMs = clock.getTime()
  const [picked, setPicked] = useState<number | null>(null)

  const all = useMemo(() => movesBetween({ year: today.year, month: 1, day: 1 }, { year: today.year + YEARS_ON, month: 12, day: 31 }), [today.year])
  const now = Object.fromEntries(MOVERS.map((p) => [p, signNow(p, nowMs)])) as Record<Mover, number>
  const next: Partial<Record<Mover, Move>> = Object.fromEntries(MOVERS.map((p) => [p, all.find((m) => m.planet === p && m.ms > nowMs)]))
  // On the day itself the page still leads with that move, even once its hour has passed.
  const lead = all.find((m) => isoOf(m.date) >= isoOf(today))!
  const leadDays = daysBetween(today, lead.date)

  const own = person ? thaiOf(person.views.chart) : null
  const rising = picked ?? own?.lagna?.sign ?? null
  const mine = picked === null && !!own?.lagna
  const chart = mine ? own : null
  const ask = mine ? 'person' : 'nobody'
  const pick = (sign: number) => setPicked(sign)

  // "เสาร์ย้าย 2570" is asked even when nothing moves that year: say so, and what the other calendar prints.
  const still = useMemo(
    () =>
      [today.year, today.year + 1].flatMap((year) =>
        MOVERS.filter((p) => !all.some((m) => m.planet === p && m.date.year === year)).map((planet) => {
          const after = all.find((m) => m.planet === planet && m.date.year > year)
          return { planet, year, sign: after?.from ?? signNow(planet, Date.UTC(year, 6, 1)), until: after, other: lahiriMoves({ year, month: 1, day: 1 }, { year, month: 12, day: 31 }, [planet])[0] }
        }),
      ),
    [all, today.year],
  )

  const near = mine ? own!.lagnaNear : undefined
  const summary = mine ? `${w.ofPerson(person!.name)} · ${w.risingPick}: ${w.signs[rising!]}` : rising === null ? '' : `${w.risingPick}: ${w.signs[rising]}`

  return (
    <div className="shelf-page moves-page" data-ask data-ask-in={summary ? `${w.title} · ${summary}` : w.title}>
      <ShelfIntro pose="stars" cowAlt={w.cowAlt} title={w.title} notice={w.notice}>
        <p>{w.intro}</p>
        <ThaiWay />
      </ShelfIntro>

      <section className="card moves-next" data-ask>
        <h3>{leadDays === 0 ? w.latest : w.next}</h3>
        <p className="moves-lead">{w.moves(w.planet[lead.planet], w.signs[lead.to], lead.back)}</p>
        <p>
          <strong>{longDate(lead.date, lang)}</strong> {w.at(lead.time)} <span className="moves-count">{w.count(leadDays)}</span>
        </p>
        {lead.back && <p className="small muted">{w.backNote(w.planet[lead.planet])}</p>}
        <h4>{w.nowTitle}</h4>
        <ul className="moves-now">
          {MOVERS.map((p) => (
            <li key={p}>
              <strong>{w.planet[p]}</strong> {w.nowIn(w.signs[now[p]], next[p] ? shortDate(next[p]!.date, lang) : null)}
            </li>
          ))}
        </ul>
        <AskAi title={w.next} people={[]} />
      </section>

      {rising !== null && (
        <>
          <AdjustRow className="shelf-adjust" title={w.whose} summary={summary}>
            <div className="adjust-choices">
              {own?.lagna && (
                <button type="button" className={`person-chip${picked === null ? ' active' : ''}`} aria-pressed={picked === null} onClick={() => setPicked(null)}>
                  {w.ofPerson(person!.name)}
                </button>
              )}
              <span className="small muted">{w.risingPick}</span>
              <RisingButtons value={picked} onPick={pick} />
              <p className="small muted">{w.pickText}</p>
            </div>
          </AdjustRow>
          <Part title={mine ? w.ownTitle(person!.name) : w.signTitle(w.signs[rising])} ask={ask}>
            {mine && <p className="small muted">{w.ownBasis(w.signs[rising])}</p>}
            {near && (
              <div className="shelf-notice small">
                <p>{w.near(near.minutes, near.when, w.signs[near.sign])}</p>
                <button type="button" className="btn secondary" onClick={() => setPicked(near.sign)}>
                  {w.seeSign(w.signs[near.sign])}
                </button>
              </div>
            )}
            <MoveOwn rising={rising} chart={chart} now={now} next={next} today={today} />
          </Part>
        </>
      )}

      {!own?.lagna && (
        <section className="card moves-ask">
          <h3>{w.noTimeTitle}</h3>
          <p>{!person ? w.nobody : !own ? thaiOutside(lang) : own.timeKnown ? w.noPlace : w.noTime}</p>
          {(!person || (own && !own.timeKnown)) && (
            <button type="button" className="btn" onClick={() => go('people')}>
              {person ? w.addTime : w.addBirth}
            </button>
          )}
          {rising === null && (
            <>
              <h4>{w.pickTitle}</h4>
              <p>{w.pickText}</p>
              <RisingButtons value={picked} onPick={pick} />
            </>
          )}
        </section>
      )}

      <Part title={w.datesTitle} ask={ask}>
        <p>{w.datesIntro(today.year + YEARS_ON)}</p>
        {still.map((s) => (
          <p key={`${s.planet}${s.year}`}>
            {w.noMove(w.planet[s.planet], s.year, w.signs[s.sign], s.until ? shortDate(s.until.date, lang) : null)} {s.other && w.noMoveOther(shortDate(s.other.date, lang))}
          </p>
        ))}
        {MOVERS.map((p) => (
          <Fold key={p} title={w.allOf(w.planet[p])}>
            <MoveList moves={all.filter((m) => m.planet === p)} rising={rising} chart={chart} nowMs={nowMs} />
          </Fold>
        ))}
      </Part>

      <Part title={w.whyTitle} ask="nobody">
        <Lines items={[...w.why]} />
        <Fold title={w.bothTitle}>
          <OtherDates year={today.year} />
        </Fold>
      </Part>

      <Part title={w.doTitle} ask="nobody">
        <Lines items={[...w.doLines]} />
        <div className="moves-go">
          <button type="button" className="btn secondary" onClick={() => openChant(go, 'rahu')}>
            {w.toRahuChant}
          </button>
          <button type="button" className="btn secondary" onClick={() => openPlace(go, 'wat-sisa-thong')}>
            {w.toRahuTemple}
          </button>
        </div>
      </Part>

      <AskAi whole="page" title={w.title} people={mine ? undefined : []} />
      <Fold title={w.sources}>
        <Sources sources={MOVE_SOURCES} />
      </Fold>
    </div>
  )
}

// The Home page's own cards: the person's good directions (Eight Mansions, from
// the Flying Stars art's own working, so the two always agree), a way into the
// Flying Stars house chart, the feng shui compass (J9), and moving day in Good days.
import { useMemo, useState } from 'react'
import { useWords } from '../../core/text/t.ts'
import { lensCultures, useLens } from '../../shared/lens/lens.ts'
import { useLang } from '../../i18n/lang.ts'
import { usePersonChart } from '../../people/usePerson.ts'
import { agree, disturbedNow, personDirections, type DirectionRow, type PersonDirections } from '../../sections/house/directions.ts'
import { openGoodDay, openHouseChart } from './links.ts'
import { HOUSE_WORDS } from './words.ts'
import { AskAi } from '../../shared/askai/AskAi.tsx'

/** What this year (and, near its end, next year) leaves disturbed in any home. */
function Disturbed({ mine }: { mine: string[] }) {
  const [lang] = useLang()
  const w = useWords(HOUSE_WORDS)
  const [today] = useState(() => new Date())
  const years = useMemo(() => disturbedNow(today, lang), [today, lang])
  return (
    <>
      {years.map(({ year, sides }, i) => (
        <div key={year}>
          <h4>{i === 0 ? w.disturbedNow(year + 1) : w.disturbedNext(year)}</h4>
          <ul className="small">
            {sides.map((s) => (
              <li key={s.palace}>
                <b>{s.dir}</b>: {lang === 'th' ? s.notes.join(' · ') : `${s.notes.join('; ')}.`}{mine.includes(s.palace) && <span className="muted"> {s.notToFace ? w.disturbedNotDesk : w.disturbedMine}</span>}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </>
  )
}

/** Bed and door where Thai custom and feng shui agree, and both views where they do not. */
function BedAndDoor({ dirs }: { dirs: PersonDirections }) {
  const w = useWords(HOUSE_WORDS)
  const bed = agree(dirs, 'bed')
  const door = agree(dirs, 'door')
  return (
    <>
      <h4>{w.bothTitle}</h4>
      <ul className="small">
        <li>
          {w.bothBed(bed.picks[0], bed.picks[1])} {bed.picks[0].palace === 'N' && w.bothLanna}
        </li>
        <li>{w.bothDoor(door.picks[0], door.picks[1])}</li>
        {bed.west && <li>{w.bothWest}</li>}
      </ul>
    </>
  )
}

export function Directions({ go }: { go: (tab: string) => void }) {
  const [lang] = useLang()
  const w = useWords(HOUSE_WORDS)
  const { chart, name } = usePersonChart()
  const { lens } = useLens()
  const dirs = useMemo(() => (chart ? personDirections(chart, lang) : null), [chart, lang])
  const row = (r: DirectionRow) => (
    <li key={r.star}>
      <b>{r.dir}</b>: {r.meaning}{lang === 'th' ? '' : '.'} <span className="muted">{w.dirUse[r.star]}</span> <span className="cn small muted">{r.zh}</span>
    </li>
  )
  return (
    <section className="card house-dirs" aria-labelledby="house-dirs-title" data-ask>
      <h3 id="house-dirs-title">🧭 {w.dirTitle}</h3>
      <p className="small">{w.dirIntro}</p>
      {dirs ? (
        <>
          <p className="small muted">{w.dirFor(name, dirs.solarYear, dirs.male)}</p>
          <div className="house-dirs-lists">
            <div>
              <h4>{w.dirGood}</h4>
              <ul>{dirs.good.map(row)}</ul>
            </div>
            <div>
              <h4>{w.dirBad}</h4>
              <ul>{dirs.bad.map(row)}</ul>
            </div>
          </div>
          {lensCultures(lens).includes('thai') && <BedAndDoor dirs={dirs} />}
        </>
      ) : (
        <p data-no-ask>
          {w.dirNoChart}{' '}
          <button className="btn secondary" onClick={() => go('people')}>
            {w.dirAddDetails}
          </button>
        </p>
      )}
      <h4>{w.partTitle}</h4>
      <p className="small">{w.partText}</p>
      <Disturbed mine={dirs ? dirs.good.map((r) => r.palace) : []} />
      <p className="house-actions" data-no-ask>
        <span className="small muted">{w.dirHowToFace}</span>
        <button className="btn secondary" onClick={() => go('compass')}>
          🧭 {w.compassButton}
        </button>
      </p>
      <p className="house-actions" data-no-ask>
        <button className="btn" onClick={() => openHouseChart(go)}>
          {w.houseChart}
        </button>
        <span className="small muted">{w.houseChartNote}</span>
      </p>
      <AskAi title={w.dirTitle} people={dirs ? undefined : []} />
    </section>
  )
}

export function MovingDay({ go }: { go: (tab: string) => void }) {
  const w = useWords(HOUSE_WORDS)
  return (
    <section className="card house-moving" aria-labelledby="house-moving-title">
      <h3 id="house-moving-title">📦 {w.movingTitle}</h3>
      <p className="small">{w.movingText}</p>
      <p>
        <button className="btn secondary" onClick={() => openGoodDay(go, 'housewarming')}>
          {w.movingButton}
        </button>
      </p>
    </section>
  )
}

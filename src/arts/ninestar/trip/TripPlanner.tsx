// Lucky trips and moving house: pick a home town, a kind of trip and a place, and see when to go.
// Everything is worked out on the phone from towns.ts. Nothing chosen here is saved or sent.
import { useMemo, useState } from 'react'
import { useWords } from '../../../core/text/index.ts'
import { todayYmd } from '../../../core/time/index.ts'
import { useLang } from '../../../i18n/lang.ts'
import { AskAi } from '../../../shared/askai/AskAi.tsx'
import type { NineStarChart } from '../ninestar.ts'
import { PLAIN_NS_VIEW } from '../plainView.ts'
import { SIDES, TOO_NEAR_KM, kmBetween, sidesOf, type Side } from './bearing.ts'
import { LENGTHS, bestWindows, daysAhead, goodSides, levelOf, planTrip, townsTowards, type Length, type Plan, type Window } from './plan.ts'
import { TOWNS, homeTown, townName, type Town } from './towns.ts'
import { TRIP_WORDS } from './words.ts'

export const TRIP_ID = 'ninestar-trip'

const INLAND = TOWNS.filter((t) => !t.abroad)
const ABROAD = TOWNS.filter((t) => t.abroad)
const SIDE_VALUE = 'side:'

interface Props {
  chart: NineStarChart
  birthPlace: { name?: string; latitude?: number; longitude?: number }
}

export default function TripPlanner({ chart, birthPlace }: Props) {
  const w = useWords(TRIP_WORDS)
  const [lang] = useLang()
  const born = homeTown(birthPlace)
  const [homeId, setHomeId] = useState<string | null>(null)
  const [length, setLength] = useState<Length>('short')
  const [to, setTo] = useState('')
  const home = homeId === null ? born : ([...TOWNS, born].find((t) => t?.id === homeId) ?? null)
  const listed = !born || TOWNS.includes(born)
  return (
    <section className="card ns-trip" id={TRIP_ID} data-ask>
      <h2>
        {w.title} <span className="cn small muted">{w.term}</span>
      </h2>
      <p>{w.intro}</p>
      <div className="controls ns-trip-controls">
        <label>
          {w.home}
          <select value={home?.id ?? ''} onChange={(e) => setHomeId(e.target.value)}>
            {!home && <option value="">–</option>}
            {!listed && <option value={born.id}>{w.birthPlace(townName(born, lang))}</option>}
            <TownOptions />
          </select>
        </label>
        <label>
          {w.length}
          <select value={length} onChange={(e) => setLength(e.target.value as Length)}>
            {LENGTHS.map((l) => (
              <option key={l} value={l}>
                {w.lengths[l]}
              </option>
            ))}
          </select>
        </label>
        <label>
          {w.to}
          <select value={to} onChange={(e) => setTo(e.target.value)}>
            <option value="">{w.anywhere}</option>
            <optgroup label={w.directions}>
              {SIDES.map((s) => (
                <option key={s} value={SIDE_VALUE + s}>
                  {w.side[s]}
                </option>
              ))}
            </optgroup>
            <TownOptions not={home?.id} />
          </select>
        </label>
      </div>
      {homeId === null && home && <p className="small muted">{w.homeNote}</p>}
      <div aria-live="polite">{home ? <Answer key={`${home.id} ${length} ${to}`} chart={chart} home={home} length={length} to={to === home.id ? '' : to} /> : <p>{w.homeMissing}</p>}</div>
      <details className="small">
        <summary>{w.how}</summary>
        {w.howText.map((t) => (
          <p key={t}>{t}</p>
        ))}
      </details>
      <AskAi title={w.title} />
    </section>
  )
}

/** The listed towns in the order of the reader's alphabet, Thailand first. */
function TownOptions({ not }: { not?: string }) {
  const w = useWords(TRIP_WORDS)
  const [lang] = useLang()
  const sort = (ts: readonly Town[]) => ts.filter((t) => t.id !== not).sort((a, b) => townName(a, lang).localeCompare(townName(b, lang), lang))
  const country = (t: Town) => t.abroad![lang === 'th' ? 1 : 0]
  const countries = [...new Set(ABROAD.map(country))]
  const option = (t: Town) => (
    <option key={t.id} value={t.id}>
      {townName(t, lang)}
    </option>
  )
  return (
    <>
      <optgroup label={w.thailand}>{sort(INLAND).map(option)}</optgroup>
      {countries.map((c) => (
        <optgroup key={c} label={c}>
          {sort(ABROAD.filter((t) => country(t) === c)).map(option)}
        </optgroup>
      ))}
    </>
  )
}

function Answer({ chart, home, length, to }: { chart: NineStarChart; home: Town; length: Length; to: string }) {
  if (!to) return <Anywhere chart={chart} home={home} length={length} />
  if (to.startsWith(SIDE_VALUE)) return <OneWay chart={chart} length={length} sides={[to.slice(SIDE_VALUE.length) as Side]} km={null} />
  const town = TOWNS.find((t) => t.id === to)!
  return <ToTown chart={chart} home={home} length={length} town={town} />
}

function ToTown({ chart, home, length, town }: { chart: NineStarChart; home: Town; length: Length; town: Town }) {
  const w = useWords(TRIP_WORDS)
  const [lang] = useLang()
  const km = kmBetween(home, town)
  if (km < TOO_NEAR_KM) return <p>{w.tooNear(townName(town, lang))}</p>
  const sides = sidesOf(home, town)
  return (
    <>
      <p>
        <b>{w.distance({ town: townName(town, lang), home: townName(home, lang), side: sides[0], km: Math.round(km / 10) * 10 })}</b>
        {sides[1] && ` ${w.edge(sides[0], sides[1])}`}
      </p>
      <OneWay chart={chart} length={length} sides={sides} km={km} />
    </>
  )
}

/** When to go in one direction. */
function OneWay({ chart, length, sides, km }: { chart: NineStarChart; length: Length; sides: Side[]; km: number | null }) {
  const w = useWords(TRIP_WORDS)
  const level = levelOf(length, km)
  const key = sides.join()
  const plan = useMemo(() => planTrip(daysAhead(chart, todayYmd(), level), level, key.split(',') as Side[]), [chart, level, key])
  const why = useWhy()
  if (level === 'day')
    return (
      <>
        {km === null && <p>{w.towards(sides[0])}</p>}
        <p>{w.counts.day}</p>
        {plan.days.length ? (
          <>
            <h3>{w.dayHead}</h3>
            <p>{w.soonest(plan.days)}</p>
          </>
        ) : (
          <p>{w.noDay}</p>
        )}
      </>
    )
  const { kind, windows } = bestWindows(plan, 4)
  // Once the year has turned against it: the months to choose for a visit.
  const later = plan.windows.filter((x) => x.yearAgainst && x.monthClear).slice(0, 4)
  const against = kind === 'care' && windows[0]?.yearAgainst
  return (
    <>
      <p>
        {km === null && `${w.towards(sides[0])} `}
        {w.counts[level]}
      </p>
      {plan.centreUntil && <p>{w.centre(plan.centreUntil)}</p>}
      {against && <p>{w.yearAgainst(why(windows[0].why))}</p>}
      {windows.length > 0 && (
        <>
          <h3>{kind === 'care' ? w.clearMonths : w.head[kind]}</h3>
          <Windows windows={windows} level={level} />
        </>
      )}
      {kind === 'care' && !windows.length && <p>{level === 'move' ? w.noMove : w.noTime}</p>}
      {kind === 'care' && <p>{w.detour}</p>}
      {plan.turns && level !== 'month' && <p className="ns-trip-note">{w.turns(plan.turns.from, why(plan.turns.why), level === 'move')}</p>}
      {plan.turns && level === 'year' && later.length > 0 && (
        <>
          <h3>{w.clearMonths}</h3>
          <Windows windows={later} level={level} />
        </>
      )}
    </>
  )
}

/** The reasons against a direction in everyday words. */
function useWhy() {
  const [lang] = useLang()
  return (terms: string[]) => terms.map((t) => PLAIN_NS_VIEW[lang].why[t] ?? t)
}

/** `brief` leaves out the reasons the year is against a direction. */
function Windows({ windows, level, brief }: { windows: Window[]; level: Plan['level']; brief?: boolean }) {
  const w = useWords(TRIP_WORDS)
  const why = useWhy()
  return (
    <ul className="ns-trip-windows">
      {windows.map((x) => (
        <li key={`${x.from.year}-${x.from.month}-${x.from.day}`}>
          <b>{w.range(x.from, x.to)}</b>
          {x.days.length > 0 && <div className="small">{(level === 'move' ? w.moveIn : w.setOff)(x.days)}</div>}
          {level === 'month' && x.yearAgainst && <div className="small">{w.keepShort(brief ? [] : why(x.why))}</div>}
        </li>
      ))}
    </ul>
  )
}

/** The good directions for a kind of trip, the soonest first, with towns that lie that way. */
function Anywhere({ chart, home, length }: { chart: NineStarChart; home: Town; length: Length }) {
  const w = useWords(TRIP_WORDS)
  const [lang] = useLang()
  const plans = useMemo(() => goodSides(chart, todayYmd(), length), [chart, length])
  const level = levelOf(length, null)
  const centre = useMemo(() => (length === 'move' ? planTrip(daysAhead(chart, todayYmd(), 'move'), 'move', ['N']).centreUntil : null), [chart, length])
  const names = (side: Side) => {
    // A long trip leads with two places at home and up to four abroad; the others stay near.
    const near = townsTowards(home, INLAND, side, length, length === 'long' ? 2 : 4)
    const far = length === 'day' ? [] : townsTowards(home, ABROAD, side, length, length === 'long' ? 4 : 2)
    return [...near, ...far].map((t) => townName(t, lang))
  }
  return (
    <>
      <p>{w.counts[level]}</p>
      {centre && <p>{w.centre(centre)}</p>}
      {plans.length > 0 ? (
        <>
          <h3>{w.goodSides[length]}</h3>
          <ul className="ns-trip-sides">
            {plans.map((p) => {
              const towns = names(p.sides[0])
              return (
                <li key={p.sides[0]}>
                  <b className="ns-trip-side">{w.side[p.sides[0]]}</b>
                  {towns.length > 0 && <div>{w.towns(towns)}</div>}
                  {level === 'day' ? <div className="small">{w.soonest(p.days.slice(0, 4))}</div> : <Windows windows={bestWindows(p, length === 'short' ? 1 : 2).windows} level={level} brief />}
                </li>
              )
            })}
          </ul>
        </>
      ) : (
        <p>{w.noSides}</p>
      )}
    </>
  )
}

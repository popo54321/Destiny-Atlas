// What the three planets mean from one rising sign (ROADMAP J77): each planet's part of life now,
// what to do, and the next part. With the person's own chart, their year of life is added.
import { useWords } from '../../core/text/t.ts'
import type { YMD } from '../../core/time/index.ts'
import { shortDate } from '../../i18n/dates.ts'
import { tr, useLang } from '../../i18n/lang.ts'
import { HOUSE_PART, MOVERS, MOVE_TEXT, houseFrom, isStrong, yearRole, type Move, type MoveMark, type Mover, type ThaiChart } from '../../arts/planetMoves.ts'
import { MOVES_WORDS } from './words.ts'

const RANK: Record<MoveMark, number> = { good: 0, mixed: 1, care: 2 }

export function MarkTag({ mark }: { mark: MoveMark }) {
  return <span className={`moves-mark ${mark}`}>{useWords(MOVES_WORDS).mark[mark]}</span>
}

/** One planet in one sign: the mark and the lines. `on` is the day the person's year of life is read for. */
function stayText(planet: Mover, sign: number, rising: number, chart: ThaiChart | null, on: YMD) {
  const house = houseFrom(rising, sign)
  const text = MOVE_TEXT[planet][house - 1]
  const role = chart && yearRole(chart, planet, on)
  // A good part with the planet to be careful with is good with more care (thai.md, part 6 rule 4).
  const eased = role?.role === 'care' && (house === 12 || text.mark === 'good')
  return { house, text, role, mark: eased ? ('mixed' as const) : text.mark, strong: isStrong(planet, sign) }
}

function Stay({ planet, sign, rising, chart, on }: { planet: Mover; sign: number; rising: number; chart: ThaiChart | null; on: YMD }) {
  const [lang] = useLang()
  const w = useWords(MOVES_WORDS)
  const { house, text, role, strong } = stayText(planet, sign, rising, chart, on)
  const until = role && shortDate(role.until, lang)
  return (
    <p>
      {text[lang]}
      {strong && ` ${w.strong(w.planet[planet], w.signs[sign])}`}
      {role?.role === 'care' && house === 12 && ` ${w.careYearTwelve(w.planet[planet], until!)}`}
      {role?.role === 'care' && house !== 12 && text.mark === 'good' && ` ${w.careYear(w.planet[planet], until!)}`}
      {role?.role === 'lucky' && house === 12 && ` ${w.luckyYearTwelve}`} <span className="small muted">{w.term(house)}</span>
    </p>
  )
}

export function MoveOwn({ rising, chart, now, next, today }: { rising: number; chart: ThaiChart | null; now: Record<Mover, number>; next: Partial<Record<Mover, Move>>; today: YMD }) {
  const [lang] = useLang()
  const w = useWords(MOVES_WORDS)
  const at = (p: Mover, sign: number, on: YMD) => stayText(p, sign, rising, chart, on)
  const part = (house: number) => tr(HOUSE_PART[house - 1], lang)
  // What is easier first.
  const order = [...MOVERS].sort((a, b) => RANK[at(a, now[a], today).mark] - RANK[at(b, now[b], today).mark])
  return (
    <>
      {order.map((p) => {
        const here = at(p, now[p], today)
        const move = next[p]
        const then = move && at(p, move.to, move.date)
        return (
          <section key={p} className="moves-own" aria-label={w.planet[p]}>
            <h4>
              {w.planet[p]} <MarkTag mark={here.mark} />
            </h4>
            <p className="moves-part">{w.about(part(here.house), move ? shortDate(move.date, lang) : null)}</p>
            <Stay planet={p} sign={now[p]} rising={rising} chart={chart} on={today} />
            {move && then && (
              <div className="moves-then">
                <p className="moves-part">
                  {w.from(shortDate(move.date, lang), w.signs[move.to])}: {part(then.house)} <MarkTag mark={then.mark} />
                </p>
                <Stay planet={p} sign={move.to} rising={rising} chart={chart} on={move.date} />
              </div>
            )}
          </section>
        )
      })}
    </>
  )
}

/** One planet's moves over the years, with what each means from the rising sign when it is known. */
export function MoveList({ moves, rising, chart, nowMs }: { moves: readonly Move[]; rising: number | null; chart: ThaiChart | null; nowMs: number }) {
  const [lang] = useLang()
  const w = useWords(MOVES_WORDS)
  return (
    <ul className="moves-list">
      {moves.map((m) => {
        const own = rising === null ? null : stayText(m.planet, m.to, rising, chart, m.date)
        return (
          <li key={m.ms}>
            <strong>{shortDate(m.date, lang)}</strong> <span>{w.hour(m.time)}</span>
            {m.ms <= nowMs && <span className="small muted"> ({w.done})</span>}
            <p>
              {w.moves(w.planet[m.planet], w.signs[m.to], m.back)}
              {own && (
                <>
                  : {tr(HOUSE_PART[own.house - 1], lang)} <MarkTag mark={own.mark} />
                </>
              )}
            </p>
            {own && m.ms > nowMs && <Stay planet={m.planet} sign={m.to} rising={rising!} chart={chart} on={m.date} />}
          </li>
        )
      })}
    </ul>
  )
}

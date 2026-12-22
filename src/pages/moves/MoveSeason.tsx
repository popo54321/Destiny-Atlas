// The season card on Home when Rahu, Saturn or Jupiter is about to change sign or just has
// (ROADMAP J77): the day, and for someone whose rising sign is known, the part of life it turns to.
import { useWords } from '../../core/text/t.ts'
import type { YMD } from '../../core/time/index.ts'
import { longDate } from '../../i18n/dates.ts'
import { tr, useLang } from '../../i18n/lang.ts'
import { HOUSE_PART, MOVE_TEXT, houseFrom, thaiChartOf, type Move } from '../../arts/planetMoves.ts'
import { daysBetween } from '../../sections/festivals/upcoming.ts'
import { useBirthPerson } from '../birth/helpers.ts'
import { MOVES_WORDS } from './words.ts'

export function MoveSeason({ move, today, onGo }: { move: Move; today: YMD; onGo: (tab: string) => void }) {
  const [lang] = useLang()
  const w = useWords(MOVES_WORDS)
  const person = useBirthPerson()
  const lagna = person && thaiChartOf(person.views.chart).lagna
  const house = lagna && houseFrom(lagna.sign, move.to)
  return (
    <section className="card season season-move">
      <h2>
        <span aria-hidden="true">🪐</span> {w.moves(w.planet[move.planet], w.signs[move.to], move.back)}
      </h2>
      <p className="season-when">
        {longDate(move.date, lang)} {w.at(move.time)} <span className="season-count">{w.count(daysBetween(today, move.date))}</span>
      </p>
      <p>{house ? `${w.homeOwn(tr(HOUSE_PART[house - 1], lang))} ${MOVE_TEXT[move.planet][house - 1][lang]}` : w.homeNoTime}</p>
      <div className="season-go">
        <button type="button" className="btn" onClick={() => onGo('moves')}>
          {w.homeButton}
        </button>
      </div>
    </section>
  )
}

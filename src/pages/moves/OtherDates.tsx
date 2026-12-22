// The moves of this year and next by both calendars, side by side (ROADMAP J77). Drawn only when
// its fold is opened: the Indian dates take a moment to work out.
import { useMemo } from 'react'
import { useWords } from '../../core/text/t.ts'
import { shortDate } from '../../i18n/dates.ts'
import { useLang } from '../../i18n/lang.ts'
import { bothDates } from '../../arts/planetMoves.ts'
import { MOVES_WORDS } from './words.ts'

export function OtherDates({ year }: { year: number }) {
  const [lang] = useLang()
  const w = useWords(MOVES_WORDS)
  const pairs = useMemo(() => bothDates(year), [year])
  return (
    <table className="moves-both">
      <thead>
        <tr>
          <th scope="col">{w.bothMove}</th>
          <th scope="col">{w.bothThai}</th>
          <th scope="col">{w.bothOther}</th>
        </tr>
      </thead>
      <tbody>
        {pairs.map((p) => {
          const m = (p.thai ?? p.lahiri)!
          return (
            <tr key={`${m.planet}${m.ms}`}>
              <th scope="row">{w.moves(w.planet[m.planet], w.signs[m.to], m.back)}</th>
              <td>{p.thai ? shortDate(p.thai.date, lang) : w.none}</td>
              <td>{p.lahiri ? shortDate(p.lahiri.date, lang) : w.none}</td>
            </tr>
          )
        })}
      </tbody>
    </table>
  )
}

// The five parts with both elements and the pebbles, under "the chart this came from". Pebbles can't be read
// without a key, so their word is always the label for a screen reader and the key stands below.
import { pick, useLang } from '../../i18n/lang.ts'
import { FORCES, PEBBLES, RESULTS, meetYear, yearForces, type El, type Result, type Tibetan } from './tibetan.ts'
import { TIBETAN_WORDS } from './words.ts'

export function Pebbles({ result }: { result: Result }) {
  const [lang] = useLang()
  const [white, black] = PEBBLES[result]
  return (
    <span role="img" aria-label={pick(TIBETAN_WORDS, lang).result[result]}>
      {Array.from({ length: white + black }, (_, i) => (
        <span key={i} className={`tb-pebble${i >= white ? ' black' : ''}`} />
      ))}
    </span>
  )
}

export function PebbleTable({ me, year }: { me: Tibetan; year: number }) {
  const [lang] = useLang()
  const w = pick(TIBETAN_WORDS, lang)
  const v = w.view
  const theirs = yearForces(year)
  const r = meetYear(me.year, year)
  const chip = (el: El) => <span className={`tb-el tb-${el}`}>{w.element[el]}</span>
  return (
    <>
      <p className="small">{v.pebbleIntro}</p>
      <table className="tb-table">
        <thead>
          <tr>
            <th />
            <th scope="col">{v.yours}</th>
            <th scope="col">{v.years}</th>
            <th />
          </tr>
        </thead>
        <tbody>
          {FORCES.map((f) => (
            <tr key={f}>
              <th scope="row">{w.force[f].name}</th>
              <td>{chip(me.forces[f])}</td>
              <td>{chip(theirs[f])}</td>
              <td>
                <Pebbles result={r[f]} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <h4>{v.pebbleKey}</h4>
      <ul className="tb-key small">
        {RESULTS.map((k) => (
          <li key={k}>
            <Pebbles result={k} />
            <span>
              <b>{w.result[k]}</b>
              {lang === 'th' ? ' ' : ': '}
              {w.why[k]}
            </span>
          </li>
        ))}
      </ul>
    </>
  )
}

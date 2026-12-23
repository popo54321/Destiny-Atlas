import { PLAIN_NU_VIEW } from './plainView.ts'
import { useLang, pick } from '../../i18n/lang.ts'
import NumberCheck from './NumberCheck.tsx'
import type { numerologyChart } from './reading.ts'
import { birthPlanet, THAI_TABLE } from './thaiNumbers.ts'
import type { NumerologyWords } from './words.ts'
import { AskAi } from '../../shared/askai/AskAi.tsx'

/** Thai name numbers: each letter's value, the whole name, the กาลกิณี letters, the letter table and the number check. */
export default function ThaiCard({ c, w }: { c: ReturnType<typeof numerologyChart>; w: NumerologyWords }) {
  const THAI_TOTAL = w.thaiTotal
  const [lang] = useLang()
  return (
    <section className="card nu-chart" data-ask>
      <h3>{pick(PLAIN_NU_VIEW).thaiNameNumbers} {lang === 'en' && <span className="nu-term" lang="th">เลขศาสตร์</span>}</h3>
      <p className="small muted">
        {pick(PLAIN_NU_VIEW).thaiPopularPracticeSeparate}
      </p>
      {c.thai ? (
        <>
          <div className="nu-letters">
            {c.thai.name.words.map((w, wi) => (
              <div key={wi} className="nu-word">
                <div className="nu-word-row" data-ask-say={w.letters.map((l) => `${l.ch} ${l.value}`).join(' · ')}>
                  {w.letters.map((l, i) => (
                    <span key={i} className="nu-letter thai">
                      <b>{l.ch}</b>
                      <span>{l.value}</span>
                    </span>
                  ))}
                </div>
                <span className="small">
                  {w.word} = <b>{w.total}</b> {THAI_TOTAL[w.total] && <span className={`nu-v ${THAI_TOTAL[w.total].v}`}>{THAI_TOTAL[w.total].title}</span>}
                </span>
              </div>
            ))}
          </div>
          {c.thai.name.words.length > 1 && (
            <p>
              {pick(PLAIN_NU_VIEW).wholeName}: <b>{c.thai.name.total}</b> {THAI_TOTAL[c.thai.name.total] && <span className={`nu-v ${THAI_TOTAL[c.thai.name.total].v}`}>{THAI_TOTAL[c.thai.name.total].title}</span>}
            </p>
          )}
          <p className="small">
            {pick(PLAIN_NU_VIEW).lettersAChildShould(w.day(c.thai.kalakini.dayTh))}: {[...c.thai.kalakini.letters].join(' ')}.{' '}
            {c.thai.kalakini.found.length ? (
              <span className="bad-text">
                {pick(PLAIN_NU_VIEW).foundInTheName}: {c.thai.kalakini.found.join(' ')}
              </span>
            ) : (
              <span className="good-text">{pick(PLAIN_NU_VIEW).noneInTheName}</span>
            )}
          </p>
        </>
      ) : (
        <p className="small">{pick(PLAIN_NU_VIEW).enterAThaiName}</p>
      )}
      <details className="small">
        <summary>{pick(PLAIN_NU_VIEW).theLetterTable}</summary>
        <table className="nu-table thai-table">
          <tbody>
            {THAI_TABLE.map((r) => (
              <tr key={r.value}>
                <td>
                  <b>{r.value}</b>
                </td>
                <td lang="th">{r.chars.map((ch) => (/[ัิ-ฺ็-๎]/.test(ch) ? `◌${ch}` : ch)).join(' ')}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <p className="muted">
          {pick(PLAIN_NU_VIEW).fromSinsaeComS}
        </p>
      </details>
      {c.thai && <AskAi title={pick(PLAIN_NU_VIEW).thaiNameNumbers} />}
      <NumberCheck birth={birthPlanet(c.birth, c.time)} />
    </section>
  )
}

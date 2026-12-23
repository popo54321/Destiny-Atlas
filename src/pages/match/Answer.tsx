// The answer of the Compatibility page: the card at the top, and what stands under "Why?" before the arts' own cards.
import type { Person } from '../../people/people.ts'
import { pick, tr, type Lang } from '../../i18n/lang.ts'
import { thaiList } from '../../i18n/thai.ts'
import { countedArts, MATCH_ROWS, type Match } from '../../match/match.ts'
import type { Advice } from '../../match/advice.ts'
import { ADVICE_WORDS } from '../../match/advice.words.ts'
import { MATCH_TONE_WORD } from '../../core/tone/index.ts'
import { MATCH_PAGE_WORDS as W } from './words.ts'
import { AGREE_WORDS } from '../../core/agree/index.ts'
import { AgreeRows } from '../../shared/agree/AgreeBlock.tsx'
import { matchRows } from '../../shared/agree/rows.ts'
import { AskAi } from '../../shared/askai/AskAi.tsx'

/** The answer card: the overall verdict (when there is one answer), each art's score and the first thing to do. */
export function AnswerCard({ m, v, a, b, lang, summary, people }: { m: Match; v: Advice; a: string; b: string; lang: Lang; /** The answer in a sentence or two; null when each art answers on its own. */ summary: string | null; people: readonly Person[] }) {
  const ui = pick(W, lang)
  const aw = ADVICE_WORDS[lang]
  const first = v.watch[0]
  return (
    <div className={`card mt-summary${summary ? ` mt-${m.tone}` : ''}`}>
      <h3>
        {ui.and(a, b)} {summary && countedArts(m).some((x) => !x.noMark) && <span className={`mt-tone ${m.tone}`}>{tr(MATCH_TONE_WORD[m.tone], lang)}</span>}
      </h3>
      {summary && <p>{summary}</p>}
      <div className="mt-bars" role="group" aria-label={ui.scoreInEachArt}>
        {m.arts.map((x) => (
          <div key={x.art} className="mt-bar-row" data-ask-as="line">
            <span className="small">{x.name}</span>
            {x.tie ? (
              <span className="small mt-tie">{x.tie}</span>
            ) : (
              <>
                <span className="mt-bar">
                  <span className={`mt-fill ${x.tone}`} style={{ width: `${x.score}%` }} />
                </span>
                <span className="small mt-num">{x.score}</span>
              </>
            )}
          </div>
        ))}
      </div>
      {m.arts.some((x) => !x.tie) && <p className="small muted">{ui.scoreScale}</p>}
      {/* An art's standing words, after the results they are about. */}
      {m.arts.filter((x) => x.always?.length).map((x) => (
        <p key={x.art} className="small">
          <b>{x.name}:</b> {x.always!.join(' ')}
        </p>
      ))}
      {first && (
        <p className="small mt-first">
          <b>
            {aw.watch}: {first.title}
          </b> <span className="muted">({first.arts.join(', ')})</span>
          <span className="mt-tip">
            <b>{aw.whatToDo}</b> {first.tip}
          </span>
        </p>
      )}
      {/* The whole comparison, with each art's card. */}
      <AskAi whole="all" title={ui.compatibility} people={people} />
    </div>
  )
}

function AdviceBlock({ v, lang, full }: { v: Advice; lang: Lang; full: boolean }) {
  const w = ADVICE_WORDS[lang]
  const roles = v.roles.flatMap((r) => r.roles.map((x) => ({ name: r.name, ...x })))
  return (
    <>
      {full && v.works.length > 0 && (
        <>
          <p className="mt-sub">{w.works}</p>
          <ul className="small">
            {v.works.map((p, k) => (
              <li key={k}>
                <b>{p.art}:</b> {p.plain ?? p.text}
              </li>
            ))}
          </ul>
        </>
      )}
      {full && v.watch.length > 0 && (
        <>
          <p className="mt-sub">{w.watch}</p>
          <ul className="small mt-watch">
            {v.watch.map((x) => (
              <li key={x.topic}>
                <b>{x.title}</b> <span className="muted">({x.arts.join(', ')})</span>
                <span className="mt-tip">
                  <b>{w.whatToDo}</b> {x.tip}
                </span>
              </li>
            ))}
          </ul>
        </>
      )}
      {(roles.length > 0 || v.roleNotes.length > 0) && (
        <>
          <p className="mt-sub">{w.roles}</p>
          <ul className="small">
            {roles.map((x, k) => (
              <li key={k}>
                <b>{x.name}</b> {x.text} <span className="muted">({x.arts.join(', ')})</span>
              </li>
            ))}
            {v.roleNotes.map((n, k) => (
              <li key={`n${k}`}>{n}</li>
            ))}
          </ul>
        </>
      )}
    </>
  )
}

/** Under "Why?": where the arts agree (combined), what works, what to watch, the roles and what was left out. */
export function WhyBlock({ m, v, lang, one }: { m: Match; v: Advice; lang: Lang; one: boolean }) {
  const rows = matchRows(m.together, MATCH_ROWS, lang)
  // Read together, the arts' points are drawn up here once. One art, or each art on its own, says them in its card.
  const together = one && m.arts.length > 1
  if (!together && !v.roleNotes.length && !v.roles.some((r) => r.roles.length) && !m.skipped.length) return null
  return (
    <div className="card mt-why-card">
      {together && <AgreeRows rows={rows} lang={lang} follow={false} note={rows.some((r) => r.result.verdict === 'split') ? <p className="small agree-split-note">{pick(AGREE_WORDS, lang).matchSplit}</p> : null} />}
      <AdviceBlock v={v} lang={lang} full={together} />
      {m.skipped.length > 0 && (
        <p className="small muted">
          {lang === 'th' ? `ไม่ได้นำมาคิด: ${thaiList(m.skipped.map((s) => `${s.name} (${s.why})`))}` : `Left out: ${m.skipped.map((s) => `${s.name} (${s.why})`).join('; ')}.`}
        </p>
      )}
    </div>
  )
}

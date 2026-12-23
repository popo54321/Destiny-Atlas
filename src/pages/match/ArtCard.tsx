// One art's card on the Compatibility page: its points, its advice and what it says of the years.
import { ARTS } from '../../arts/registry.ts'
import { comparedFor } from '../../match/names.ts'
import type { Person } from '../../people/people.ts'
import { pick, tr, type Lang } from '../../i18n/lang.ts'
import { artCard } from '../../match/card.ts'
import { ADVICE_WORDS } from '../../match/advice.words.ts'
import { MATCH_PLAIN } from '../../match/plainView.ts'
import { MATCH_WORDS } from '../../match/words.ts'
import { bondOf, type ArtMatch, type MatchNow, type MatchPoint, type Purpose, type Topic } from '../../match/types.ts'
import { MATCH_TONE_WORD } from '../../core/tone/index.ts'
import { MATCH_PAGE_WORDS as W } from './words.ts'
import { BirthYearsPart } from './BirthYears.tsx'
import { TwoLives } from './TwoLives.tsx'
import { AskAi } from '../../shared/askai/AskAi.tsx'
import { Native } from '../../shared/Native.tsx'

/** Points of one kind, in everyday words, with the art's own term small under each. */
function Points({ points, lang }: { points: MatchPoint[]; lang: Lang }) {
  const ui = pick(W, lang)
  const mark = (p: MatchPoint) => (p.tone === 'good' ? ui.helps : p.tone === 'hard' ? ui.strains : ui.note)
  return (
    <ul className="mt-points">
      {points.map((p, k) => (
        <li key={k} className={p.tone}>
          <span className="mt-mark" role="img" aria-label={mark(p)} data-ask-say={`${mark(p)}:`}>
            {p.tone === 'good' ? '+' : p.tone === 'hard' ? '−' : '·'}
          </span>
          <span className="small">
            {p.plain ?? p.text}
            {p.term && <span className="muted mt-term">{p.term}</span>}
          </span>
        </li>
      ))}
    </ul>
  )
}

const TONE_CLASS = { favourable: 'good', mixed: 'mixed', challenging: 'hard' } as const

/** What the year, or the years ahead, hold for the two of them, in the art's own card (Nine Star Ki, ROADMAP J91; Bazi, J83). */
function NowPart({ now }: { now: MatchNow }) {
  return (
    <section>
      <h4 className="mt-sub">{now.title}</h4>
      {now.first && <p className="small">{now.first}</p>}
      {now.parts.map((p) => (
        <div key={p.head} className="mt-now">
          <b className="small">{p.head}</b>
          {p.lines.map((t) => (
            <p key={t} className="small">
              {t}
            </p>
          ))}
        </div>
      ))}
      {now.table && (
        <details className="small mt-tech">
          <summary>{now.table.title}</summary>
          <table className="table mt-years-two">
            <thead>
              <tr>
                {now.table.head.map((h, i) => (
                  <th key={i} scope="col">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {now.table.rows.map((r) => (
                <tr key={r.year}>
                  <th scope="row">{r.year}</th>
                  {r.marks.map((x, i) => (
                    <td key={i}>
                      <span className={`mt-tone ${TONE_CLASS[x.tone]}`}>{x.text}</span>
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </details>
      )}
      <p className="small muted">
        {now.basis} ({now.term})
      </p>
    </section>
  )
}

/**
 * One art: what goes well and how to use it, where the two will rub and what to do, then what is
 * good to know (ROADMAP J38). `tipAbove` holds the topics whose advice an earlier card already gave.
 */
export function ArtCard({ m, purpose, lang, tipAbove, people }: { m: ArtMatch; purpose: Purpose; lang: Lang; tipAbove: ReadonlySet<Topic>; people: readonly Person[] }) {
  const c = artCard(m)
  const aw = ADVICE_WORDS[lang]
  const pw = MATCH_PLAIN[lang]
  const ui = pick(W, lang)
  // Everyday words first: the usual verdict for this bond, and what the art looks at. The art's own
  // headline (the Hindu "15 of 36 gunas") and method follow in small grey type and under Details.
  // An art that names a kind of tie (Sukuyō) leads with it and has no score.
  const head = m.tie ? m.headline : MATCH_WORDS[lang].headline[m.tone][purpose]
  const bond = bondOf(purpose)
  const names = ARTS[m.art].match!.names
  return (
    <div className={`card mt-art mt-${m.tone}`} data-ask>
      <h3>
        {m.name} <Native of={m.native} name={m.name} className="muted" /> {!m.noMark && <span className={`mt-tone ${m.tone}`}>{tr(MATCH_TONE_WORD[m.tone], lang)}</span>}
        {!m.tie && <span className="mt-score small muted"> {ui.of100(m.score)}</span>}
      </h3>
      <p className="mt-headline">
        <b>
          {head}
          {lang === 'th' ? '' : '.'}
        </b>
        {head !== m.headline && <span className="small muted"> {lang === 'th' ? m.headline : `${m.headline}.`}</span>} <span className="small muted mt-looks">{pw.looksAt(tr(comparedFor(names, bond).looksAt, lang))}</span>
      </p>
      {(!m.noMark || c.goes.length > 0) && <section>
        <h4 className="mt-sub">{ui.goesWell}</h4>
        {c.goes.length ? <Points points={c.goes} lang={lang} /> : <p className="small">{ui.nothingGoes}</p>}
        {c.use && (
          <p className="small mt-tip">
            <b>{aw.useHead}</b> {aw.use[c.use][bond]}
          </p>
        )}
      </section>}
      {(!m.noMark || c.rubs.length > 0) && <section>
        <h4 className="mt-sub">{ui.whereYouRub}</h4>
        {c.rubs.length === 0 && <p className="small">{ui.nothingRubs}</p>}
        {c.rubs.map((r) => (
          <div key={r.topic ?? 'other'} className="mt-rub">
            {r.topic && <p className="small mt-rub-title">{aw.topic[r.topic]}</p>}
            <Points points={r.points} lang={lang} />
            {r.topic && (
              <p className="small mt-tip">
                <b>{aw.whatToDo}</b> {/* Copied on its own, the card has no "above" to point to. */}
                <span data-ask-say={aw.tip[r.topic][bond]}>{tipAbove.has(r.topic) ? ui.tipAbove(aw.topic[r.topic]) : aw.tip[r.topic][bond]}</span>
              </p>
            )}
          </div>
        ))}
      </section>}
      {m.years && <BirthYearsPart y={m.years} />}
      {m.now && <NowPart now={m.now} />}
      {m.lives && <TwoLives v={m.lives} />}
      {c.notes.length > 0 && (
        <section>
          <h4 className="mt-sub">{ui.goodToKnow}</h4>
          <Points points={c.notes} lang={lang} />
        </section>
      )}
      <details className="small muted mt-tech">
        <summary>{pw.details(m.name)}</summary>
        <p>{pw.compared(m.method)}</p>
        <ul>
          {m.points.map((p, k) => (
            <li key={k}>{p.text}</li>
          ))}
        </ul>
      </details>
      <AskAi title={m.name} people={people} />
    </div>
  )
}

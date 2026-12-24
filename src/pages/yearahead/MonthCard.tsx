// One month of the Year ahead page, the lines an art says in it, and the key to the marks.
import type { ArtId } from '../../arts/types.ts'
import { AGREE_WORDS, allAgree, DAY_TOPICS, type DayTopic } from '../../core/agree/index.ts'
import { YEAR_TONE_WORD, type Tone } from '../../core/tone/index.ts'
import { pick, tr, type Lang } from '../../i18n/lang.ts'
import { AgreeHeadline, AgreeRows, type FindNearest } from '../../shared/agree/AgreeBlock.tsx'
import { monthRows, overallSentence } from '../../shared/agree/rows.ts'
import { termLang } from '../../i18n/termLang.ts'
import { AskAi } from '../../shared/askai/AskAi.tsx'
import type { Repeat } from '../../yearahead/repeats.ts'
import type { YaMonth } from '../../yearahead/types.ts'
import { YA_WORDS } from '../../yearahead/words.ts'
import { monthCardId } from './monthCardId.ts'
import { monthWord } from './monthWord.ts'
import { YEARAHEAD_PAGE_WORDS as W } from './words.ts'

const toneWord = (t: Tone) => tr(YEAR_TONE_WORD[t])

/** What an art says: the everyday words first, the art's own term after them in small grey type. */
export function Said({ title, text, term, lang, run }: { title: string; text: string; term: string; lang: Lang; run?: Repeat }) {
  const w = pick(W, lang)
  // Said in an earlier month already (ROADMAP J47): one line that points back, with the words a tap away.
  if (run?.since)
    return (
      <div className="small ya-said">
        <b>{title}</b>
        <details className="ya-same">
          <summary>{w.sameSince(run.since.label)}</summary>
          {text}
          {term ? <span className="muted ya-term" lang={termLang(term, lang)}>{term}</span> : null}
        </details>
      </div>
    )
  return (
    <span className="small">
      <b>
        {title}
        {lang === 'th' ? '' : '.'}
      </b>
      {text ? ` ${text}` : ''}
      {run?.until ? ` ${w.sameUntil(run.until.label)}` : ''}
      {term ? <span className="muted ya-term" lang={termLang(term, lang)}>{term}</span> : null}
    </span>
  )
}

/** The first later month in view where every tradition agrees on a topic (or on the month as a whole). */
function nearestMonth(months: YaMonth[], from: YaMonth, lang: Lang): FindNearest {
  return (key) => {
    const w = pick(AGREE_WORDS, lang)
    const after = months.slice(months.indexOf(from) + 1)
    const found = after.find((m) => {
      const r = DAY_TOPICS.includes(key as DayTopic) ? m.together.topics[key as DayTopic] : m.together.overall.result
      return !!r && allAgree(r)
    })
    return found ? w.nearestMonth(found.label) : w.noNearestMonth
  }
}

/** Each split topic of a month, unless the user's tradition settled it: which side sees a good month and which a hard one. */
function SplitSides({ m, lang }: { m: YaMonth; lang: Lang }) {
  const w = pick(AGREE_WORDS, lang)
  const lines = DAY_TOPICS.flatMap((t) => {
    const r = m.together.topics[t]
    if (!r || r.verdict !== 'split' || !r.sides) return []
    const names = (vs: typeof r.sides.yes) => vs.map((v) => w.tradition[v.tradition])
    return [w.monthSides(w.topic[t], names(r.sides.yes), names(r.sides.no))]
  })
  if (!lines.length) return null
  return (
    <ul className="agree-sides small">
      {lines.map((l) => (
        <li key={l}>{l}</li>
      ))}
    </ul>
  )
}

/**
 * One month, closed to a line (ROADMAP J18): its name and, when there is one answer, its mark and
 * what it holds for each topic. Tapped open: the combined headline and topics (when combined), and
 * what each art says.
 */
export function MonthCard({ m, months, lang, one, runs }: { m: YaMonth; months: YaMonth[]; lang: Lang; one: boolean; runs: Partial<Record<ArtId, Repeat>> }) {
  const w = pick(YA_WORDS, lang)
  const rated = m.arts.filter((a) => a.tone !== 'neutral').length
  const nearest = nearestMonth(months, m, lang)
  /** The month's mark in a word: with several arts, the same word as the badge inside. */
  const mark = monthWord(m, lang)
  /** Each art's own mark, said beside the dots. */
  const marks = m.arts.map((a) => `${w.art[a.art]?.name ?? a.art}: ${toneWord(a.tone)}`).join(', ')
  const line = !one ? null : m.arts.length > 1 ? overallSentence(m.together.overall, lang) : m.arts[0]?.title
  return (
    <details id={monthCardId(m)} className={`card ya-month ya-${one ? m.tone : 'neutral'}`} data-ask>
      <summary className="ya-month-head">
        <span className="ya-month-name">
          <b>{m.label}</b> {one && m.arts.length > 0 && <span className={`ya-tone ${m.tone}`}>{mark}</span>}
        </span>
        {!m.arts.length && <span className="ya-month-line small muted">{pick(W, lang).quietMonth}</span>}
        {line && <span className="ya-month-line small">{line}</span>}
        {!one && m.arts.length > 0 && (
          <span className="ya-dots" title={marks}>
            {m.arts.map((a) => (
              <span key={a.art} className={`ya-dot ${a.tone}`} aria-hidden="true" />
            ))}
            <span className="said-only">{marks}</span>
          </span>
        )}
      </summary>
      {one && m.tone !== 'neutral' && m.arts.length > 1 && (
        <p className="small muted ya-count">{pick(W, lang).ofSayGood(m.good, rated, m.hard)}</p>
      )}
      {one && m.arts.length > 1 && (
        <>
          <AgreeHeadline r={m.together.overall.result} sentence={overallSentence(m.together.overall, lang)} lang={lang} nearest={nearest} rowKey="overall" />
          <SplitSides m={m} lang={lang} />
          <AgreeRows rows={monthRows(m.together.topics, lang)} lang={lang} nearest={nearest} />
        </>
      )}
      <ul className="ya-arts">
        {m.arts.map((a) => (
          <li key={a.art}>
            <span className="ya-art-name">{w.art[a.art]?.name ?? a.art}</span>
            <span className={`ya-tone ${a.tone}`}>{toneWord(a.tone)}</span>
            <Said title={a.title} text={a.text} term={a.term} lang={lang} run={runs[a.art]} />
          </li>
        ))}
      </ul>
      {m.arts.length > 0 && <AskAi title={m.label} />}
    </details>
  )
}

/** What the four marks mean, folded under the months. */
export function ToneKey() {
  const w = pick(W)
  return (
    <details className="card ya-key small">
      <summary>
        <b>{w.howToReadMarks}</b>
      </summary>
      <p>{w.eachArtGivesIts}</p>
      <ul>
        <li>
          <span className="ya-tone good">{toneWord('good')}</span> {w.favourMeaning}
        </li>
        <li>
          <span className="ya-tone mixed">{toneWord('mixed')}</span> {w.theArtSeesHelp}
        </li>
        <li>
          <span className="ya-tone hard">{toneWord('hard')}</span> {w.warnMeaning}
        </li>
        <li>
          <span className="ya-tone neutral">{toneWord('neutral')}</span> {w.theArtSaysWhat}
        </li>
      </ul>
      <p>{w.marksHelp}</p>
    </details>
  )
}

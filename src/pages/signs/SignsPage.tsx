// Signs and everyday beliefs (ลางบอกเหตุ, ROADMAP J5): everyday omens and the
// everyday don'ts, what each tradition says, the ways people undo a bad sign, and moles (J44).
// The search box (ROADMAP J31) is the main way in; the topic and the tradition are filters. The data is in
// src/sections/signs/data.ts.
import { useState } from 'react'
import { inFilter, type CultureFilter } from '../../shared/lens/lens.ts'
import { filterLabel, mineOption } from '../../shared/lens/lensLabel.ts'
import { useCultureFilter } from '../../shared/lens/useCultureFilter.ts'
import { pick, useLang } from '../../i18n/lang.ts'
import { useWords } from '../../core/text/t.ts'
import { usePageArt } from '../../systems/pageTheme.ts'
import { SIGNS, UNDO_WAYS } from '../../sections/signs/data.ts'
import { SIGN_TOPICS, type Sign, type SignReading, type SignTable, type SignTopic } from '../../sections/signs/types.ts'
import type { Both } from '../../sections/content.types.ts'
import { Part, Picker, ShelfAdjust, ShelfCard, ShelfDetail, ShelfIntro, ShelfList, ShelfNote, ShelfNotFound, ShelfSearch, Sources, Topics } from '../shelf/Shelf.tsx'
import { SHELF_WORDS } from '../shelf/words.ts'
import { filterSigns, orderedReadings, searchSigns, signTraditions, topicCounts } from './filters.ts'
import { Moles } from './Moles.tsx'
import { SIGNS_WORDS } from './words.ts'
import './signs.css'
import { originsIn, shownWith, type OriginId } from '../../systems/regions.ts'

/** The signs people look up most, offered when a search finds nothing. */
const COMMON_SIGNS = ['eye-twitch', 'lizard-call', 'black-cat', 'itchy-palm', 'broken-mirror', 'owl']

/** An icon per topic, on the topic buttons. */
const TOPIC_ICON: Record<SignTopic, string> = { body: '👁️', animals: '🦎', home: '🪞', taboos: '🚫' }

function useText() {
  const [lang] = useLang()
  return (b: Both) => pick(b, lang)
}

/** The short tag for a reading's tone; a don't that is bad says "bad luck if you do it". */
function toneLabel(r: SignReading, topic: SignTopic, w: ReturnType<typeof useWords<typeof SIGNS_WORDS.en>>): string {
  return topic === 'taboos' && r.tone === 'bad' ? w.taboo : w.tone[r.tone]
}

/** One tag a tradition on a card; one whose own readings differ (Britain says bad, Scotland good) is "good or bad". */
function cardTags(readings: SignReading[], topic: SignTopic, w: ReturnType<typeof useWords<typeof SIGNS_WORDS.en>>): string[] {
  return [...new Set(readings.map((r) => r.tradition))].map((tr) => {
    const labels = [...new Set(readings.filter((r) => r.tradition === tr).map((r) => toneLabel(r, topic, w)))]
    return `${w.traditions[tr]}: ${labels.length === 1 ? labels[0] : w.tone.mixed}`
  })
}

function Reading({ r, topic }: { r: SignReading; topic: SignTopic }) {
  const w = useWords(SIGNS_WORDS)
  const t = useText()
  return (
    <li className={`sign-reading tone-${r.tone}`}>
      <div className="sign-reading-head">
        <strong>
          {w.traditions[r.tradition]}
          {r.where && <span className="muted"> · {t(r.where)}</span>}
        </strong>
        <span className={`sign-tone small tone-${r.tone}`}>{toneLabel(r, topic, w)}</span>
      </div>
      <p>{t(r.meaning)}</p>
    </li>
  )
}

function Table({ table }: { table: SignTable }) {
  const w = useWords(SIGNS_WORDS)
  const t = useText()
  return (
    <Part title={`${t(table.title)} (${w.traditions[table.tradition]})`}>
      <div className="sign-table-wrap">
        <table className="sign-table" role="table">
          <thead role="rowgroup">
            <tr role="row">
              <th scope="col" role="columnheader">{t(table.rowLabel)}</th>
              {table.columns.map((c) => (
                <th key={c.en} scope="col" role="columnheader">
                  {t(c)}
                </th>
              ))}
            </tr>
          </thead>
          <tbody role="rowgroup">
            {table.rows.map((row) => (
              <tr key={row.label.en} role="row">
                <th scope="row" role="rowheader">{t(row.label)}</th>
                {row.cells.map((c, i) => (
                  <td key={i} role="cell" data-label={table.columns[i] ? t(table.columns[i]) : undefined}>
                    {t(c)}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Part>
  )
}

function SignDetail({ s, first, onBack }: { s: Sign; first: CultureFilter<OriginId>; onBack: () => void }) {
  const [lang] = useLang()
  const w = useWords(SIGNS_WORDS)
  const t = useText()
  const other = lang === 'th' ? s.names.en : s.names.th
  const local = s.names.local?.map((n) => n.text) ?? []
  return (
    <ShelfDetail title={t(s.names)} sub={`${w.topic[s.topic]} · ${[other, ...local].join(' · ')}`} onBack={onBack} ask>
      <Part title={w.whatTheySay}>
        <ul className="sign-readings">
          {orderedReadings(s, first).map((r, i) => (
            <Reading key={i} r={r} topic={s.topic} />
          ))}
        </ul>
        <p className="small muted">{w.beliefNote}</p>
      </Part>
      {s.tables?.map((tb) => <Table key={tb.title.en} table={tb} />)}
      {s.undo && s.undo.length > 0 && (
        <Part title={w.undo}>
          <ul>
            {s.undo.map((u) => (
              <li key={u.text.en}>
                <strong>{w.traditions[u.tradition]}:</strong> {t(u.text)}
              </li>
            ))}
          </ul>
        </Part>
      )}
      {s.known && (
        <Part title={w.known} tone="care">
          <p>{t(s.known)}</p>
        </Part>
      )}
      <Sources sources={s.sources} />
    </ShelfDetail>
  )
}

/** The ways to undo bad luck, tradition by tradition. */
function UndoWays({ tradition }: { tradition: CultureFilter<OriginId> }) {
  const w = useWords(SIGNS_WORDS)
  const t = useText()
  const ways = UNDO_WAYS.filter((u) => inFilter(tradition, shownWith({ origins: [u.tradition] })))
  return (
    <>
      <p>{w.undoIntro}</p>
      {originsIn(ways.map((u) => u.tradition)).map((tr) => {
        const own = ways.filter((u) => u.tradition === tr)
        return (
          <section key={tr} className="sign-undo-group">
            <h3>{w.traditions[tr]}</h3>
            {own.map((u) => (
              <article key={u.id} className="shelf-part card sign-undo">
                <h4>{t(u.names)}</h4>
                {u.names.local && <p className="small muted">{u.names.local.map((n) => n.text).join(' · ')}</p>}
                <p>{t(u.what)}</p>
                {u.how.length > 0 && (
                  <>
                    <p className="small">
                      <strong>{w.howItIsDone}</strong>
                    </p>
                    <ul>
                      {u.how.map((h) => (
                        <li key={h.en}>{t(h)}</li>
                      ))}
                    </ul>
                  </>
                )}
                <ul className="small sign-undo-sources">
                  {u.sources.map((src) => (
                    <li key={src.title}>
                      {src.url ? (
                        <a href={src.url} target="_blank" rel="noreferrer">
                          {src.title}
                        </a>
                      ) : (
                        src.title
                      )}
                      {src.by && `, ${src.by}`}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </section>
        )
      })}
    </>
  )
}

export default function SignsPage() {
  const [lang] = useLang()
  usePageArt(null)
  const w = useWords(SIGNS_WORDS)
  const t = useText()
  const sw = useWords(SHELF_WORDS)
  const [query, setQuery] = useState('')
  const [shelf, setShelf] = useState<'signs' | 'undoWays' | 'moles'>('signs')
  const [topic, setTopic] = useState<SignTopic | null>(null)
  // Starts on the culture chosen in the header (ROADMAP J16).
  const [tradition, setTradition] = useCultureFilter(signTraditions(SIGNS))
  const [open, setOpen] = useState<string | null>(null)
  const show = (id: string | null) => {
    setOpen(id)
    window.scrollTo({ top: 0 })
  }
  const sign = open ? SIGNS.find((s) => s.id === open) : undefined
  if (sign)
    return (
      <div className="shelf-page signs-page">
        <SignDetail s={sign} first={tradition} onBack={() => show(null)} />
      </div>
    )

  const { found: all, meant } = searchSigns(SIGNS, query)
  const matching = filterSigns(all, topic, tradition)
  // A filter left on must not hide the one sign someone typed the name of.
  const outside = !matching.length && all.length > 0 && !!query.trim()
  const signs = outside ? all : matching
  const reset = () => { setQuery(''); setTopic(null); setTradition(null) }
  const counts = topicCounts(SIGNS, tradition)
  const picker = <Picker label={w.tradition} options={[...mineOption(lang), ...signTraditions(SIGNS).map((id) => ({ id, label: w.traditions[id] }))]} value={tradition} onChange={setTradition} />
  return (
    <div className="shelf-page signs-page">
      <ShelfIntro pose="lizard" cowAlt={w.cowAlt} title={w.title} notice={w.notice}>
        <p>{w.intro}</p>
      </ShelfIntro>
      <div className="shelf-switch" role="group" aria-label={w.title}>
        {(['signs', 'moles', 'undoWays'] as const).map((s) => (
          <button key={s} className={`btn${shelf === s ? '' : ' secondary'}`} aria-pressed={shelf === s} onClick={() => setShelf(s)}>
            {w[s]}
          </button>
        ))}
      </div>
      {shelf === 'moles' ? (
        <Moles />
      ) : shelf === 'undoWays' ? (
        <>
          <ShelfAdjust shown={UNDO_WAYS.filter((u) => inFilter(tradition, shownWith({ origins: [u.tradition] }))).length} total={UNDO_WAYS.length} on={tradition ? [filterLabel(tradition, w.traditions, lang)!] : []} onClear={() => setTradition(null)}>
            <div className="shelf-filters">{picker}</div>
          </ShelfAdjust>
          <UndoWays tradition={tradition} />
        </>
      ) : (
        <>
          <div className="shelf-filters">
            <ShelfSearch label={w.search} hint={w.searchHint} value={query} onChange={setQuery} />
          </div>
          {/* Moles have a page of their own; the way in stays in view until a search is about something else (ROADMAP J47). */}
          {(!query.trim() || /mole|ไฝ|ขี้แมลงวัน/i.test(query)) && (
            <button type="button" className="card sign-to-moles" onClick={() => setShelf('moles')}>
              <strong>{w.mole.toMoles}</strong>
              <span className="muted">{w.mole.toMolesNote}</span>
            </button>
          )}
          {/* The topic and the tradition sit behind Adjust (ROADMAP J20). */}
          <ShelfAdjust shown={signs.length} total={SIGNS.length} on={[topic && `${TOPIC_ICON[topic]} ${w.topic[topic]}`, filterLabel(tradition, w.traditions, lang)].filter((x): x is string => !!x)} onClear={() => { setTopic(null); setTradition(null) }}>
            <Topics
              id="signs-topics-title"
              title={w.topicsTitle}
              options={SIGN_TOPICS.map((id) => ({ id, icon: TOPIC_ICON[id], label: w.topic[id], count: counts[id], countLabel: w.count(counts[id]) }))}
              value={topic}
              onChange={setTopic}
            />
            <div className="shelf-filters">{picker}</div>
          </ShelfAdjust>
          {topic && (
            <p className="sign-chosen">
              <strong>
                {TOPIC_ICON[topic]} {w.topic[topic]}
              </strong>{' '}
              <span className="muted">{w.topicNote[topic]}</span>
            </p>
          )}
          {meant && <ShelfNote>{sw.didYouMean(meant.join(' '))}</ShelfNote>}
          {outside && <ShelfNote>{sw.outsideFilter}</ShelfNote>}
          {!all.length ? (
            <ShelfNotFound query={query} near={false} offers={COMMON_SIGNS.flatMap((id) => SIGNS.filter((s) => s.id === id)).map((s) => ({ id: s.id, label: t(s.names) }))} onOpen={show} onReset={reset} />
          ) : (
          <ShelfList pose="lizard" total={SIGNS.length} shown={signs.length} onReset={reset}>
            {signs.map((s) => {
              const readings = orderedReadings(s, tradition)
              return (
                <ShelfCard
                  key={s.id}
                  title={t(s.names)}
                  sub={w.topic[s.topic]}
                  text={`${w.traditions[readings[0].tradition]}: ${t(readings[0].meaning)}`}
                  tags={cardTags(readings, s.topic, w)}
                  onOpen={() => show(s.id)}
                />
              )
            })}
          </ShelfList>
          )}
        </>
      )}
    </div>
  )
}

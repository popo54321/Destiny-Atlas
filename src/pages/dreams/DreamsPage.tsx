// Dream meanings (ทำนายฝัน, ROADMAP J4): type or pick what you dreamt, and read
// what the Thai dream books, the Chinese Duke of Zhou's dream book and Miller's
// Western dream book (1901) say, with the Thai lucky numbers and where each set
// comes from. The search (ROADMAP J31) takes a word or a whole sentence; see filters.ts.
// The data is in src/sections/dreams/data.ts.
import { useState, type ReactNode } from 'react'
import type { CultureId } from '../../arts/ids.ts'
import { getLensState, lensCultures } from '../../shared/lens/lens.ts'
import { LENS_WORDS } from '../../shared/lens/words.ts'
import { pick, useLang, type Lang } from '../../i18n/lang.ts'
import { useWords } from '../../core/text/t.ts'
import { usePageArt } from '../../systems/pageTheme.ts'
import { COMMON_DREAMS, DREAMS, DREAM_TIMING } from '../../sections/dreams/data.ts'
import { DREAM_THEMES, type Dream, type DreamTheme } from '../../sections/dreams/types.ts'
import type { Both } from '../../sections/content.types.ts'
import { Part, Picker, ShelfAdjust, ShelfCard, ShelfDetail, ShelfIntro, ShelfList, ShelfNote, ShelfNotFound, ShelfSearch, Sources } from '../shelf/Shelf.tsx'
import { SHELF_WORDS } from '../shelf/words.ts'
import { searchDreams } from './filters.ts'
import { DREAMS_WORDS } from './words.ts'
import './dreams.css'

function DreamDetail({ d, onBack }: { d: Dream; onBack: () => void }) {
  const [lang] = useLang()
  const w = useWords(DREAMS_WORDS)
  const t = (b: Both) => pick(b, lang)
  const other = lang === 'th' ? d.names.en : d.names.th
  /** Books with nothing on this dream: named in one line, with no card of their own. */
  const missing = (['thai', 'chinese', 'western'] as const).filter((c) => !d[c])
  const local = d.names.local?.map((n) => n.text) ?? []
  return (
    <ShelfDetail title={`${d.icon} ${t(d.names)}`} sub={`${w.themes[d.theme]} · ${[other, ...local].join(' · ')}`} onBack={onBack}>
      <Part title={w.inPlainWords}>
        <p>{t(d.calm)}</p>
        <p className="small muted">{w.beliefNote}</p>
      </Part>
      {sortBooks(([
      { culture: 'thai', node: <Part key="thai" title={`🇹🇭 ${w.thai}`}>
        {d.thai && (
          <>
            <p>{t(d.thai.says)}</p>
            {d.thai.numbers.length > 0 && (
              <div className="dream-numbers">
                <h4>{w.luckyNumbers}</h4>
                {d.thai.numbers.map((n) => (
                  <p key={n.from.en + n.digits.join()} className="dream-number-row">
                    <span className="dream-digits">
                      {n.digits.map((x) => (
                        <span key={x} className="dream-digit">
                          {x}
                        </span>
                      ))}
                    </span>
                    <span className="small muted">
                      {w.from} {t(n.from)}
                    </span>
                  </p>
                ))}
                <p className="small muted">{w.numbersNote}</p>
              </div>
            )}
          </>
        )}
      </Part> },
      { culture: 'chinese', node: <Part key="chinese" title={`🇨🇳 ${w.chinese}`}>
        {d.chinese && (
          <>
            <p>{t(d.chinese.says)}</p>
            <details className="dream-lines">
              <summary className="small">{w.originalLines}</summary>
              <ul lang="zh-Hant">
                {d.chinese.lines.map((l) => (
                  <li key={l}>{l}</li>
                ))}
              </ul>
            </details>
          </>
        )}
      </Part> },
      { culture: 'western', node: <Part key="western" title={`📖 ${w.western}`}>{d.western && <p>{t(d.western.says)}</p>}</Part> },
      ] satisfies Parameters<typeof sortBooks>[0]).filter((b) => !missing.some((c) => c === b.culture)), lang)}
      {missing.length > 0 && <p className="small muted">{w.notInBook(missing.map((c) => w[c]).join(' · '))}</p>}
      <Sources sources={d.sources} />
    </ShelfDetail>
  )
}

/**
 * The dream books of the cultures chosen in the header come first; the others fold away
 * under "What other traditions say" (ROADMAP J16). With no book from the choice, all show.
 */
function sortBooks(books: { culture: CultureId; node: ReactNode }[], lang: Lang): ReactNode {
  const cultures = lensCultures(getLensState().lens)
  const mine = books.filter((b) => cultures.includes(b.culture))
  if (!mine.length || mine.length === books.length) return books.map((b) => b.node)
  return (
    <>
      {mine.map((b) => b.node)}
      <details className="dream-others">
        <summary>{pick(LENS_WORDS, lang).otherTraditions}</summary>
        {books.filter((b) => !mine.includes(b)).map((b) => b.node)}
      </details>
    </>
  )
}

/** The three books in plain words, and the Thai belief about the time of night, folded away. */
function About() {
  const [lang] = useLang()
  const w = useWords(DREAMS_WORDS)
  return (
    <section className="dream-about card">
      <details>
        <summary>
          <strong>{w.booksTitle}</strong>
        </summary>
        <ul>
          <li>{w.books.thai}</li>
          <li>{w.books.chinese}</li>
          <li>{w.books.western}</li>
        </ul>
      </details>
      <details>
        <summary>
          <strong>{w.timingTitle}</strong>
        </summary>
        <p>{w.timingNote}</p>
        <ul>
          {DREAM_TIMING.watches.map((x) => (
            <li key={x.when.en}>
              <strong>{pick(x.when, lang)}</strong> {pick(x.says, lang)}
            </li>
          ))}
        </ul>
        <p className="small muted">
          {w.from}{' '}
          {DREAM_TIMING.source.url ? (
            <a href={DREAM_TIMING.source.url} target="_blank" rel="noreferrer">
              {DREAM_TIMING.source.title}
            </a>
          ) : (
            DREAM_TIMING.source.title
          )}
          {DREAM_TIMING.source.by && `, ${DREAM_TIMING.source.by}`}
        </p>
      </details>
    </section>
  )
}

/** In place of a reading, when the dream is about being hurt or wanting to die: a kind word and who to call. */
function Care() {
  const w = useWords(DREAMS_WORDS).care
  return (
    <section className="dream-care card shelf-care">
      <h3>{w.title}</h3>
      <p>{w.text}</p>
      <div className="dream-calls">
        <a className="btn" href="tel:1323">{w.mind}</a>
        <a className="btn" href="tel:1300">{w.abuse}</a>
        <a className="btn secondary" href="https://findahelpline.com/" target="_blank" rel="noreferrer">{w.elsewhere}</a>
      </div>
    </section>
  )
}

export default function DreamsPage() {
  usePageArt(null)
  const [lang] = useLang()
  const w = useWords(DREAMS_WORDS)
  const shelf = useWords(SHELF_WORDS)
  const t = (b: Both) => pick(b, lang)
  const [query, setQuery] = useState('')
  const [theme, setTheme] = useState<DreamTheme | null>(null)
  const [open, setOpen] = useState<string | null>(null)
  const show = (id: string | null) => {
    setOpen(id)
    window.scrollTo({ top: 0 })
  }
  const dream = open ? DREAMS.find((d) => d.id === open) : undefined
  if (dream)
    return (
      <div className="shelf-page dreams-page">
        <DreamDetail d={dream} onBack={() => show(null)} />
      </div>
    )

  const { found: all, meant, near, care } = searchDreams(DREAMS, query)
  const inTheme = all.filter((d) => !theme || d.theme === theme)
  // A group left on must not hide the one dream someone typed the name of.
  const outside = !inTheme.length && all.length > 0
  const found = outside ? all : inTheme
  const reset = () => { setQuery(''); setTheme(null) }
  const offers = (near.length ? near : COMMON_DREAMS.slice(0, 8).flatMap((id) => DREAMS.filter((d) => d.id === id))).map((d) => ({ id: d.id, label: `${d.icon} ${t(d.names)}` }))
  return (
    <div className="shelf-page dreams-page">
      <ShelfIntro pose="dream" cowAlt={w.cowAlt} title={w.title} notice={w.notice}>
        <p>{w.intro}</p>
      </ShelfIntro>
      <div className="shelf-filters dream-filters">
        <ShelfSearch label={w.search} hint={w.searchHint} value={query} onChange={setQuery} />
      </div>
      {/* The kind of dream sits behind Adjust (ROADMAP J20); the search box stays in view. */}
      <ShelfAdjust shown={found.length} total={DREAMS.length} on={theme ? [w.themes[theme]] : []} onClear={() => setTheme(null)}>
        <Picker label={w.theme} options={DREAM_THEMES.map((id) => ({ id, label: w.themes[id] }))} value={theme} onChange={setTheme} />
      </ShelfAdjust>
      {meant && <ShelfNote>{shelf.didYouMean(meant.join(' '))}</ShelfNote>}
      {outside && <ShelfNote>{shelf.outsideFilter}</ShelfNote>}
      {care && <Care />}
      {!care && !found.length && query.trim() && <ShelfNotFound query={query} near={near.length > 0} offers={offers} onOpen={show} onReset={reset} />}
      {found.length > 0 && <ShelfList pose="dream" total={DREAMS.length} shown={found.length} onReset={reset}>
        {found.map((d) => (
          <ShelfCard
            key={d.id}
            title={`${d.icon} ${t(d.names)}`}
            sub={w.themes[d.theme]}
            text={t(d.calm)}
            tags={[d.thai && w.short.thai, d.chinese && w.short.chinese, d.western && w.short.western, ...(d.thai?.numbers[0]?.digits.slice(0, 3).map((x) => `🔢 ${x}`) ?? [])].filter((x): x is string => !!x)}
            onOpen={() => show(d.id)}
          />
        ))}
      </ShelfList>}
      <About />
    </div>
  )
}

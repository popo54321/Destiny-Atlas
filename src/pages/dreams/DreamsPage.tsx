// Dream meanings (ทำนายฝัน, ROADMAP J4): type or pick what you dreamt, and read
// what the Thai dream books, the Chinese Duke of Zhou's dream book and Miller's
// Western dream book (1901) say, with the Thai lucky numbers and where each set
// comes from. Inside a dream, "What happened in it?" narrows the answer, and other
// countries add theirs; the diary and "After a bad dream" open from here too (J32). The search (ROADMAP J31) takes a word or a whole sentence; see filters.ts.
// The data is in src/sections/dreams/data.ts.
import { useState } from 'react'
import { useBackCloses } from '../../app/back.ts'
import { pick, useLang } from '../../i18n/lang.ts'
import { useWords } from '../../core/text/t.ts'
import { usePageArt } from '../../systems/pageTheme.ts'
import { THAI_UNDO, SANOOK_UNDO } from '../../sections/dreams/after.ts'
import { DREAM_CHOICES } from '../../sections/dreams/choices/index.ts'
import { COUNTRY_READINGS } from '../../sections/dreams/countries.ts'
import { COMMON_DREAMS, DREAMS, DREAM_TIMING } from '../../sections/dreams/data.ts'
import { DREAM_THEMES, type Dream, type DreamTheme } from '../../sections/dreams/types.ts'
import type { Both } from '../../sections/content.types.ts'
import { Part, Picker, ShelfAdjust, ShelfCard, ShelfDetail, ShelfIntro, ShelfList, ShelfNote, ShelfNotFound, ShelfSearch, Sources } from '../shelf/Shelf.tsx'
import { SHELF_WORDS } from '../shelf/words.ts'
import { AfterBadDream } from './AfterBadDream.tsx'
import { allSources, FLAG, sortBooks } from './books.tsx'
import { Care } from './Care.tsx'
import { Diary, DiaryDoor } from './Diary.tsx'
import { searchDreams } from './filters.ts'
import { OwnLines } from './OwnLines.tsx'
import { WhatHappened } from './WhatHappened.tsx'
import { SharePicture } from '../../shared/picture/SharePicture.tsx'
import { DREAMS_WORDS } from './words.ts'
import './dreams.css'

function DreamDetail({ d, back, onBack, onDiary, onAfter }: { d: Dream; back?: string; onBack: () => void; onDiary: () => void; onAfter: () => void }) {
  const [lang] = useLang()
  const w = useWords(DREAMS_WORDS)
  const t = (b: Both) => pick(b, lang)
  const other = lang === 'th' ? d.names.en : d.names.th
  /** Books with nothing on this dream: named in one line, with no card of their own. */
  const missing = (['thai', 'chinese', 'western'] as const).filter((c) => !d[c])
  const local = d.names.local?.map((n) => n.text) ?? []
  const choices = DREAM_CHOICES[d.id]?.choices
  const undo = THAI_UNDO[d.id]
  const books: Parameters<typeof sortBooks>[0] = []
  if (d.thai)
    books.push({ id: 'thai', key: 'thai', node: (
      <Part title={`${FLAG.thai} ${w.thai}`}>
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
      </Part>
    ) })
  if (d.chinese)
    books.push({ id: 'chinese', key: 'chinese', node: (
      <Part title={`${FLAG.chinese} ${w.chinese}`}>
        <p>{t(d.chinese.says)}</p>
        <OwnLines lines={d.chinese.lines} />
      </Part>
    ) })
  if (d.western) books.push({ id: 'western', key: 'western', node: <Part title={`${FLAG.western} ${w.western}`}><p>{t(d.western.says)}</p></Part> })
  for (const c of COUNTRY_READINGS[d.id] ?? [])
    books.push({ id: c.tradition, key: c.tradition, node: <Part title={`${FLAG[c.tradition]} ${w.countries[c.tradition]}`}><p>{t(c.says)}</p></Part> })
  return (
    <ShelfDetail title={`${d.icon} ${t(d.names)}`} sub={`${w.themes[d.theme]} · ${[other, ...local].join(' · ')}`} back={back} onBack={onBack} ask>
      <Part title={w.inPlainWords}>
        <p>{t(d.calm)}</p>
        <p className="small muted">{w.beliefNote}</p>
        <SharePicture key={d.id} name={`holy-moo-dream-${d.id}`} card={() => ({ over: w.cardOver, title: `${d.icon} ${t(d.names)}`, lines: [t(d.calm)] })} />
      </Part>
      {choices && <WhatHappened key={d.id} choices={choices} />}
      {sortBooks(books, lang)}
      {missing.length > 0 && <p className="small muted">{w.notInBook(missing.map((c) => w[c]).join(' · '))}</p>}
      <Part title={w.nextTitle}>
        {undo && (
          <>
            <p>{w.undo} {t(undo)}</p>
            <p className="small muted">
              {w.from} <a className="source-link" href={SANOOK_UNDO.url} target="_blank" rel="noreferrer">{SANOOK_UNDO.title}</a>
            </p>
          </>
        )}
        <div className="dream-calls">
          <button type="button" className="btn secondary" onClick={onDiary}>📔 {w.after.write}</button>
          <button type="button" className="btn secondary" onClick={onAfter}>🌤️ {w.after.title}</button>
        </div>
      </Part>
      <Sources sources={allSources(d)} />
    </ShelfDetail>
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
          <li>{w.books.others}</li>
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
            <a className="source-link" href={DREAM_TIMING.source.url} target="_blank" rel="noreferrer">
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

type Screen = { dream: string } | { page: 'diary'; dreams?: string[] } | { page: 'after' }

export default function DreamsPage() {
  usePageArt(null)
  const [lang] = useLang()
  const w = useWords(DREAMS_WORDS)
  const shelf = useWords(SHELF_WORDS)
  const t = (b: Both) => pick(b, lang)
  const [query, setQuery] = useState('')
  const [theme, setTheme] = useState<DreamTheme | null>(null)
  /** The screens opened over the list, the newest last: a dream, the diary, "After a bad dream". */
  const [screens, setScreens] = useState<Screen[]>([])
  const go = (s: Screen) => {
    setScreens([...screens, s])
    window.scrollTo({ top: 0 })
  }
  const show = (id: string) => go({ dream: id })
  const back = () => {
    setScreens(screens.slice(0, -1))
    window.scrollTo({ top: 0 })
  }
  useBackCloses(screens.length > 0, back)
  const top = screens.at(-1)
  /** Opened from another of these screens: the button goes back there, not to the list. */
  const deep = screens.length > 1 ? w.back : undefined
  const dream = top && 'dream' in top ? DREAMS.find((d) => d.id === top.dream) : undefined
  if (top && (dream || !('dream' in top)))
    return (
      <div className="shelf-page dreams-page">
        {dream && <DreamDetail d={dream} back={deep} onBack={back} onDiary={() => go({ page: 'diary', dreams: [dream.id] })} onAfter={() => go({ page: 'after' })} />}
        {'page' in top && top.page === 'diary' && <Diary start={top.dreams && { dreams: top.dreams }} back={deep} onBack={back} onDream={show} />}
        {'page' in top && top.page === 'after' && <AfterBadDream back={deep} onBack={back} onDiary={() => go({ page: 'diary' })} />}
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
      <div className="dream-calls dream-doors">
        <DiaryDoor onOpen={() => go({ page: 'diary' })} />
        <button type="button" className="btn secondary" onClick={() => go({ page: 'after' })}>🌤️ {w.after.title}</button>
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
            tags={[d.thai && w.short.thai, d.chinese && w.short.chinese, d.western && w.short.western, d.thai?.numbers[0] && `🔢 ${w.luckyNumbers} ${d.thai.numbers[0].digits.slice(0, 3).join(' · ')}`].filter((x): x is string => !!x)}
            onOpen={() => show(d.id)}
          />
        ))}
      </ShelfList>}
      <About />
    </div>
  )
}

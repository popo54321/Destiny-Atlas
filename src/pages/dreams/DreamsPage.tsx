// Dream meanings (ทำนายฝัน, ROADMAP J4): type or pick what you dreamt, and read
// what the Thai dream books, the Chinese Duke of Zhou's dream book and Miller's
// Western dream book (1901) say, with the Thai lucky numbers and where each set
// comes from. Inside a dream, "What happened in it?" narrows the answer, and other
// countries add theirs; the diary and "After a bad dream" open from here too (J32). The search (ROADMAP J31) takes a word or a whole sentence; see filters.ts.
// The data is in src/sections/dreams/data.ts.
import { useState } from 'react'
import { pick, useLang } from '../../i18n/lang.ts'
import { useWords } from '../../core/text/t.ts'
import { useBackCloses } from '../../app/back.ts'
import { usePageArt } from '../../systems/pageTheme.ts'
import { THAI_UNDO, SANOOK_UNDO } from '../../sections/dreams/after.ts'
import { DREAM_CHOICES } from '../../sections/dreams/choices/index.ts'
import { COUNTRY_READINGS } from '../../sections/dreams/countries.ts'
import { COMMON_DREAMS, DREAMS, DREAM_TIMING } from '../../sections/dreams/data.ts'
import { DREAM_THEMES, type Dream, type DreamNote, type DreamTheme, type WorldDream } from '../../sections/dreams/types.ts'
import type { Both } from '../../sections/content.types.ts'
import { useFolds } from '../shelf/useFolds.ts'
import { WorldFold } from '../shelf/WorldFold.tsx'
import { originsIn } from '../../systems/regions.ts'
import { Part, Picker, ShelfAdjust, ShelfCard, ShelfDetail, ShelfIntro, ShelfList, ShelfNote, ShelfNotFound, ShelfSearch, Sources } from '../shelf/Shelf.tsx'
import { SHELF_WORDS } from '../shelf/words.ts'
import { AfterBadDream } from './AfterBadDream.tsx'
import { allSources, flagged, sortBooks, type DreamBook } from './books.tsx'
import { Care } from './Care.tsx'
import { Diary, DiaryDoor } from './Diary.tsx'
import { searchDreams } from './filters.ts'
import { OwnLines } from './OwnLines.tsx'
import { WhatHappened } from './WhatHappened.tsx'
import { SharePicture } from '../../shared/picture/SharePicture.tsx'
import { DREAMS_WORLD } from '../../sections/world.ts'
import { useFollowed } from '../../shared/lens/customs.ts'
import { isMine } from '../../shared/lens/lens.ts'
import { useWorld } from '../../shared/lens/useWorld.ts'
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
  const books: DreamBook[] = []
  if (d.thai)
    books.push({ id: 'thai', key: 'thai', node: (
      <Part title={flagged('thai', w.thai)}>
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
      <Part title={flagged('chinese', w.chinese)}>
        <p>{t(d.chinese.says)}</p>
        <OwnLines lines={d.chinese.lines} />
      </Part>
    ) })
  if (d.western) books.push({ id: 'western', key: 'western', node: <Part title={flagged('western', w.western)}><p>{t(d.western.says)}</p></Part> })
  // What the rest of the world says of it comes once the page has drawn (J100).
  const world = useWorld(DREAMS_WORLD)
  const more = world.readings.filter((r) => r.dream === d.id)
  const own = world.dreams.find((x) => x.id === d.id)?.readings ?? []
  const shared = world.shared.find((x) => x.dream === d.id)
  useFollowed()
  /** The rest of the world's pages stay in the fold with its readings; those of a people chosen or followed join the dream's own. */
  const away = [...new Set([...more.filter((r) => !isMine(r.tradition)), ...(shared ? [shared] : [])].flatMap((r) => r.sources))]
  for (const c of [...(COUNTRY_READINGS[d.id] ?? []), ...own, ...more]) {
    const where = c.where && <span className="small muted">{t(c.where)}</span>
    books.push({
      id: c.tradition,
      key: c.tradition,
      node: <Part title={flagged(c.tradition, w.countries[c.tradition])}>{where}<p>{t(c.says)}</p></Part>,
      line: more.includes(c as (typeof more)[number]) || own.includes(c) ? <><strong>{w.countries[c.tradition]}</strong> {where}<p>{t(c.says)}</p></> : undefined,
    })
  }
  return (
    <ShelfDetail stacked title={`${d.icon} ${t(d.names)}`} sub={`${w.themes[d.theme]} · ${[other, ...local].join(' · ')}`} back={back} onBack={onBack} ask>
      <Part title={w.inPlainWords}>
        <p>{t(d.calm)}</p>
        <p className="small muted">{w.beliefNote}</p>
        <SharePicture key={d.id} name={`holy-moo-dream-${d.id}`} card={() => ({ over: w.cardOver, title: `${d.icon} ${t(d.names)}`, lines: [t(d.calm)] })} />
      </Part>
      {choices && <WhatHappened key={d.id} choices={choices} />}
      {sortBooks(books, lang, shared && <p className="dream-shared">{t(shared.says)}</p>, away.length > 0 && <Sources sources={away} />)}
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
        <div className="btn-row">
          <button type="button" className="btn secondary" onClick={onDiary}>📔 {w.after.write}</button>
          <button type="button" className="btn secondary" onClick={onAfter}>🌤️ {w.after.title}</button>
        </div>
      </Part>
      <Sources sources={allSources(d, more.filter((r) => isMine(r.tradition)))} />
    </ShelfDetail>
  )
}

/** A note of the rest of the world, with the pages it comes from. */
function Note({ note }: { note: DreamNote }) {
  const [lang] = useLang()
  const w = useWords(DREAMS_WORDS)
  return (
    <>
      <p>{note.place === 'timing' && <strong>{pick(note.title, lang)}: </strong>}{pick(note.says, lang)}</p>
      <p className="small muted">
        {w.from}{' '}
        {note.sources.map((s, i) => <span key={s.title}>{i > 0 && ' · '}<a className="source-link" href={s.url} target="_blank" rel="noreferrer">{s.title}</a></span>)}
      </p>
    </>
  )
}

/** The three books in plain words, and the Thai belief about the time of night, folded away. */
function About() {
  const [lang] = useLang()
  const { notes } = useWorld(DREAMS_WORLD)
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
        {notes.filter((n) => n.place === 'timing').map((n) => <Note key={n.id} note={n} />)}
      </details>
      {notes.filter((n) => n.place === 'own').map((n) => (
        <details key={n.id}>
          <summary>
            <strong>{pick(n.title, lang)}</strong>
          </summary>
          <Note note={n} />
        </details>
      ))}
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
  useBackCloses(screens.length, back)
  const { dreams: elsewhere } = useWorld(DREAMS_WORLD)
  const folds = useFolds()
  const top = screens.at(-1)
  /** Opened from another of these screens: the button goes back there, not to the list. */
  const deep = screens.length > 1 ? w.back : undefined
  const dream = top && 'dream' in top ? [...DREAMS, ...elsewhere].find((d) => d.id === top.dream) : undefined
  if (top && (dream || !('dream' in top)))
    return (
      <div className="shelf-page dreams-page">
        {dream && <DreamDetail d={dream} back={deep} onBack={back} onDiary={() => go({ page: 'diary', dreams: DREAMS.includes(dream) ? [dream.id] : [] })} onAfter={() => go({ page: 'after' })} />}
        {'page' in top && top.page === 'diary' && <Diary start={top.dreams && { dreams: top.dreams }} back={deep} onBack={back} onDream={show} />}
        {'page' in top && top.page === 'after' && <AfterBadDream back={deep} onBack={back} onDiary={() => go({ page: 'diary' })} />}
      </div>
    )

  const { found: all, meant, near, care } = searchDreams(DREAMS, query)
  // A dream only other peoples read (J104): in the list when one of them is the person's own, else in the fold, open when a search finds nothing else.
  const others = (care ? [] : searchDreams(elsewhere, query).found).filter((d) => !theme || d.theme === theme)
  const own = (d: WorldDream) => d.readings.some((r) => isMine(r.tradition))
  const away = others.filter((d) => !own(d))
  const inTheme = all.filter((d) => !theme || d.theme === theme)
  // A group left on must not hide the one dream someone typed the name of.
  const outside = !inTheme.length && !others.some(own) && all.length > 0
  const mine = outside ? [] : others.filter(own)
  const found = outside ? all : inTheme
  const shown = mine.length + found.length
  const otherCard = (d: WorldDream) => <ShelfCard key={d.id} title={`${d.icon} ${t(d.names)}`} sub={w.themes[d.theme]} text={t(d.calm)} tags={d.readings.map((r) => w.countries[r.tradition])} onOpen={() => show(d.id)} />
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
      <div className="btn-row">
        <DiaryDoor onOpen={() => go({ page: 'diary' })} />
        <button type="button" className="btn secondary" onClick={() => go({ page: 'after' })}>🌤️ {w.after.title}</button>
      </div>
      {/* The kind of dream sits behind Adjust (ROADMAP J20); the search box stays in view. */}
      <ShelfAdjust shown={shown} total={Math.max(DREAMS.length, shown)} on={theme ? [w.themes[theme]] : []} onClear={() => setTheme(null)}>
        <Picker label={w.theme} options={DREAM_THEMES.map((id) => ({ id, label: w.themes[id] }))} value={theme} onChange={setTheme} />
      </ShelfAdjust>
      {meant && <ShelfNote>{shelf.didYouMean(meant.join(' '))}</ShelfNote>}
      {outside && <ShelfNote>{shelf.outsideFilter}</ShelfNote>}
      {care && <Care />}
      {!care && !shown && !away.length && query.trim() && <ShelfNotFound query={query} near={near.length > 0} offers={offers} onOpen={show} onReset={reset} />}
      {shown > 0 && <ShelfList pose="dream" total={DREAMS.length} shown={shown} onReset={reset}>
        {mine.map(otherCard)}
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
      <WorldFold entries={away} peopleOf={(d) => originsIn(d.readings.map((r) => r.tradition))} folds={folds} startOpen={!!query.trim() && !shown}>
        {(l) => <div className="shelf-cards">{l.map(otherCard)}</div>}
      </WorldFold>
      <About />
    </div>
  )
}

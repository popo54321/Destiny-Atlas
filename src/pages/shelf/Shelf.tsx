// The parts the list sections share (charms, places to pray, signs): the intro
// with the cow, the filters (topic buttons, pills and drop-downs), the cards, the detail frame
// and the sources.
import { useEffect, useRef, type ReactNode } from 'react'
import { Chips } from '../../shared/answer/Chips.tsx'
import { focusOn } from '../../core/ui/goTo.ts'
import { Cow, type CowPose } from '../../mascot/Cow.tsx'
import { useWords } from '../../core/text/t.ts'
import type { Source } from '../../sections/content.types.ts'
import { SHELF_WORDS } from './words.ts'
import { useBackCloses } from '../../app/back.ts'
import { AskAi } from '../../shared/askai/AskAi.tsx'
import { useLang, tr } from '../../i18n/lang.ts'
import { mineOption } from '../../shared/lens/lensLabel.ts'
import type { CultureFilter } from '../../shared/lens/lens.ts'
import { FIRST_SIX, regionsWith, type OriginId } from '../../systems/regions.ts'
import type { Person } from '../../people/people.ts'
import { AdjustRow } from '../../shared/answer/AdjustRow.tsx'
import { FollowPeople } from '../../shared/lens/FollowPeople.tsx'
import { ANSWER_WORDS } from '../../shared/answer/words.ts'
import './shelf.css'

/** The top of a section page: the cow, the title, what the page holds and the notice. */
export function ShelfIntro({ pose, cowAlt, title, children, notice }: { pose: CowPose; cowAlt: string; title: string; children: ReactNode; notice: string }) {
  return (
    <section className="shelf-intro card">
      <Cow pose={pose} size={72} title={cowAlt} className="shelf-cow" />
      <div>
        <h2>{title}</h2>
        {children}
        <p className="shelf-notice small">{notice}</p>
      </div>
    </section>
  )
}

const NOBODY: readonly Person[] = []

interface PillOption<T extends string> {
  id: T
  label: string
}

/** One row of filter pills, with "All" first. */
export function Pills<T extends string>({ label, options, value, onChange }: { label: string; options: readonly PillOption<T>[]; value: T | null; onChange: (v: T | null) => void }) {
  const w = useWords(SHELF_WORDS)
  return (
    <div className="shelf-filter">
      <span className="small muted">{label}</span>
      <div className="system-pills" role="group" aria-label={label}>
        <Chips<T | null> options={[{ id: null, label: w.all }, ...options]} value={value} onChange={onChange} />
      </div>
    </div>
  )
}

interface TopicOption<T extends string> {
  id: T
  icon: string
  label: string
  /** "12 places" under the name; a topic with nothing in it is greyed out. */
  count: number
  countLabel: string
}

/** The big topic buttons with an icon, a name and a count, and "All" first, as in every other filter: the main way into a list. */
export function Topics<T extends string>({ id, title, options, value, onChange }: { id: string; title: string; options: readonly TopicOption<T>[]; value: T | null; onChange: (v: T | null) => void }) {
  const all = useWords(SHELF_WORDS).all
  return (
    <section className="shelf-topics-box" aria-labelledby={id}>
      <h3 id={id}>{title}</h3>
      <div className="shelf-topics" role="group" aria-labelledby={id}>
        <button className={`shelf-topic shelf-topic-all${value === null ? ' active' : ''}`} aria-pressed={value === null} onClick={() => onChange(null)}>
          <span className="shelf-topic-name">{all}</span>
        </button>
        {options.map((o) => (
          <button key={o.id} className={`shelf-topic${value === o.id ? ' active' : ''}`} aria-pressed={value === o.id} disabled={!o.count} onClick={() => onChange(value === o.id ? null : o.id)}>
            <span className="shelf-topic-icon" aria-hidden="true">
              {o.icon}
            </span>
            <span className="shelf-topic-name">{o.label}</span>
            <span className="shelf-topic-count small">{o.countLabel}</span>
          </button>
        ))}
      </div>
    </section>
  )
}

/** A labelled drop-down with "All" first: for filters with too many choices for a row of pills on a phone. */
export function Picker<T extends string>({ label, options, value, onChange }: { label: string; options: readonly PillOption<T>[]; value: T | null; onChange: (v: T | null) => void }) {
  const w = useWords(SHELF_WORDS)
  return (
    <label className="shelf-filter shelf-picker">
      <span className="small muted">{label}</span>
      <select value={value ?? ''} onChange={(e) => onChange(e.target.value === '' ? null : (e.target.value as T))}>
        <option value="">{w.all}</option>
        {options.map((o) => (
          <option key={o.id} value={o.id}>
            {o.label}
          </option>
        ))}
      </select>
    </label>
  )
}

/**
 * Whose belief to show: a row of pills while there are few peoples, else a drop-down, with every people beyond
 * the first six under its region (J100). A page gives the peoples its entries have, never a list of its own.
 */
export function OriginPicker({ label, options, names, value, onChange, pills, icon }: { label: string; options: readonly OriginId[]; names: Record<OriginId, string>; value: CultureFilter<OriginId>; onChange: (v: CultureFilter<OriginId>) => void; /** Pills while there are at most seven. */ pills?: boolean; /** A picture before each name on a pill. */ icon?: (id: OriginId) => string }) {
  const w = useWords(SHELF_WORDS)
  const [lang] = useLang()
  const mine = mineOption(lang)
  if (pills && options.length <= 7) return <Pills<OriginId | 'mine'> label={label} options={[...mine, ...options.map((id) => ({ id, label: icon ? `${icon(id)} ${names[id]}` : names[id] }))]} value={value} onChange={onChange} />
  const option = (id: OriginId | 'mine', name: string) => (
    <option key={id} value={id}>
      {name}
    </option>
  )
  return (
    <label className="shelf-filter shelf-picker">
      <span className="small muted">{label}</span>
      <select value={value ?? ''} onChange={(e) => onChange(e.target.value === '' ? null : (e.target.value as OriginId | 'mine'))}>
        <option value="">{w.all}</option>
        {mine.map((o) => option(o.id, o.label))}
        {options.filter((id) => FIRST_SIX.includes(id)).map((id) => option(id, names[id]))}
        {regionsWith(options.filter((id) => !FIRST_SIX.includes(id))).map(({ region, origins }) => (
          <optgroup key={region.id} label={tr(region.name, lang)}>
            {origins.map((id) => option(id, names[id]))}
          </optgroup>
        ))}
      </select>
    </label>
  )
}

/**
 * A list's filters behind one "Adjust" button (ROADMAP J20): the line beside it says how many
 * entries show and which filters are on; the panel holds the filters and a button to clear them.
 */
export function ShelfAdjust({ shown, total, on, onClear, children }: { shown: number; total: number; on: string[]; onClear?: () => void; children: ReactNode }) {
  const w = useWords(SHELF_WORDS)
  const a = useWords(ANSWER_WORDS)
  const count = shown === total ? a.showingAll(total) : a.showingSome(shown, total)
  return (
    <AdjustRow className="shelf-adjust" title={w.filterTitle} summary={[count, ...on].join(' · ')}>
      {children}
      {onClear && on.length > 0 && (
        <button type="button" className="btn secondary shelf-clear" onClick={onClear}>
          {a.clearFilters}
        </button>
      )}
    </AdjustRow>
  )
}

/** The search box over a list (ROADMAP J31): always in view, with an example in it. */
export function ShelfSearch({ label, hint, value, onChange }: { label: string; hint: string; value: string; onChange: (v: string) => void }) {
  return (
    <label className="shelf-filter shelf-search">
      <span className="small muted">{label}</span>
      <input type="search" enterKeyHint="search" autoComplete="off" value={value} placeholder={hint} onChange={(e) => onChange(e.target.value)} />
    </label>
  )
}

/** A line over the results that a screen reader speaks: "Did you mean ...?" */
export const ShelfNote = ({ children }: { children: ReactNode }) => (
  <p className="shelf-note" role="status">
    {children}
  </p>
)

/** A search that found nothing: says so, says what to try, and offers entries on a close subject or the common ones. */
export function ShelfNotFound({ query, near, tip, offers, onOpen, onReset }: { query: string; near: boolean; /** What to try here, when the shared tip does not suit the list. */ tip?: string; offers: { id: string; label: string }[]; onOpen: (id: string) => void; onReset: () => void }) {
  const w = useWords(SHELF_WORDS)
  return (
    <section className="shelf-notfound card">
      <p role="status">
        <strong>{w.notFound(query.trim())}</strong>
      </p>
      {!near && <p>{tip ?? w.notFoundTip}</p>}
      <h3>{near ? w.closest : w.common}</h3>
      <div className="btn-row shelf-offers">
        {offers.map((o) => (
          <button key={o.id} type="button" className="btn secondary" onClick={() => onOpen(o.id)}>
            {o.label}
          </button>
        ))}
      </div>
      <button type="button" className="btn" onClick={onReset}>
        {w.showAll}
      </button>
    </section>
  )
}

/** A list of cards, or "nothing matches" with a way back to everything. */
export function ShelfList({ shown, onReset, children }: { shown: number; onReset: () => void; children: ReactNode }) {
  const w = useWords(SHELF_WORDS)
  // How many there are is said once, on the Adjust line over the list.
  return shown ? (
    <div className="shelf-cards">{children}</div>
  ) : (
    <p className="shelf-none">
      {w.noMatch}{' '}
      <button className="btn secondary" onClick={onReset}>
        {w.showAll}
      </button>
    </p>
  )
}

/** A word on a card. One that calls something bad, or neither good nor bad, isn't in the green of the rest. */
export type ShelfTag = string | { label: string; tone: 'bad' | 'even' }

/** One card in a list: a button that opens the entry. */
export function ShelfCard({ title, sub, text, tags, onOpen }: { title: string; sub?: string; text: string; tags: readonly ShelfTag[]; onOpen: () => void }) {
  return (
    <button className="shelf-card card" onClick={onOpen}>
      <strong>{title}</strong>
      {sub && <span className="small muted">{sub}</span>}
      <span className="shelf-card-text">{text}</span>
      {tags.length > 0 && (
        <span className="shelf-tags">
          {tags.map((t) => {
            const { label, tone } = typeof t === 'string' ? { label: t, tone: undefined } : t
            return (
              <span key={label} className={`shelf-tag small${tone ? ` ${tone}` : ''}`}>
                {label}
              </span>
            )
          })}
        </span>
      )}
    </button>
  )
}

/** Back in the list: the focus goes to what opened the entry. A list that is worked out in steps gets a second for its cards to come. */
function focusCard(title: string, tries = 10) {
  // Another entry has taken its place, or the focus is somewhere else, such as in a panel.
  if (document.querySelector('.shelf-detail') || document.activeElement !== document.body) return
  // A card, an offer and a "next up" line all hold the entry's title.
  const cards = [...document.querySelectorAll<HTMLElement>('.shelf-page button')]
  const card = cards.find((b) => (b.querySelector('strong') ?? b).textContent === title) ?? cards.find((b) => b.textContent.includes(title))
  card?.focus()
  if (card && document.activeElement === card) return
  const top = document.querySelector<HTMLElement>('.shelf-page h2')
  if (!top) return
  if (tries) setTimeout(() => globalThis.document && focusCard(title, tries - 1), 100)
  else focusOn(top)
}

/** The focus goes to the entry's heading when it opens, and back to its card after it, so a list of a hundred is read on from there. */
function useEntryFocus(title: string) {
  const heading = useRef<HTMLHeadingElement>(null)
  useEffect(() => {
    if (heading.current) focusOn(heading.current)
    return () => focusCard(title)
  }, [title])
  return heading
}

/** The frame of one entry's page: back, the title and the parts. With `origins`, the end of the page has "Always show … customs" for its peoples (J100). With `ask`, "Ask AI" about the entry, which is about nobody in particular. */
export function ShelfDetail({ title, sub, back, onBack, ask, origins, stacked, children }: { /** The page counts its open screens itself for Back (Dreams). */ stacked?: boolean; title: string; sub?: string; origins?: readonly OriginId[]; /** What the back button says, when it does not go to the list. */ back?: string; onBack: () => void; ask?: boolean; children: ReactNode }) {
  const w = useWords(SHELF_WORDS)
  // Back goes to the list, not to the page before it.
  useBackCloses(!stacked, onBack)
  const heading = useEntryFocus(title)
  return (
    <article className="shelf-detail" data-ask={ask ? '' : undefined}>
      <button className="btn secondary" onClick={onBack}>
        ← {back ?? w.back}
      </button>
      <header className="card">
        <h2 ref={heading}>{title}</h2>
        {sub && <p className="small muted">{sub}</p>}
        {ask && <AskAi title={title} people={[]} />}
      </header>
      {children}
      {origins && <FollowPeople origins={origins} />}
    </article>
  )
}

/**
 * One part of an entry's page, with a heading. A part with nothing in it is left out. With `ask`,
 * "Ask AI" about this part: 'person' when it is about the person in the header, 'nobody' when not.
 */
export function Part({ title, tone, ask, askIn, children }: { title: string; tone?: 'care'; ask?: 'person' | 'nobody'; /** A choice the text itself does not say, for the copied text. */ askIn?: string; children: ReactNode }) {
  return (
    <section className={`shelf-part card${tone === 'care' ? ' shelf-care' : ''}`} data-ask={ask && ''} data-ask-in={askIn}>
      <h3>{title}</h3>
      {children}
      {ask && <AskAi title={title} people={ask === 'nobody' ? NOBODY : undefined} />}
    </section>
  )
}

/** A plain list of lines. */
export const Lines = ({ items }: { items: string[] }) =>
  items.length === 1 ? (
    <p>{items[0]}</p>
  ) : (
    <ul>
      {items.map((t) => (
        <li key={t}>{t}</li>
      ))}
    </ul>
  )

/** A source's title, as a link when it is on the web. */
export const SourceLink = ({ source: { title, url } }: { source: Source }) =>
  url ? (
    <a className="source-link" href={url} target="_blank" rel="noreferrer">
      {title}
    </a>
  ) : (
    title
  )

/** The sources of an entry. */
export function Sources({ sources }: { sources: readonly Source[] }) {
  const w = useWords(SHELF_WORDS)
  return (
    <Part title={w.sources}>
      <ul className="small">
        {sources.map((s) => (
          <li key={s.title + (s.by ?? '')}>
            <SourceLink source={s} />
            {(s.by || s.year) && <span className="source-by">{[s.by, s.year && `(${s.year})`].filter(Boolean).join(' ')}</span>}
          </li>
        ))}
      </ul>
    </Part>
  )
}

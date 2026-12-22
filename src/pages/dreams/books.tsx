// The traditions a dream can be read by: their flags, their culture in the header's "What to see",
// and the order they show in.
import { Fragment, type ReactNode } from 'react'
import { getLensState, isWide, shownOrigins } from '../../shared/lens/lens.ts'
import { LENS_WORDS } from '../../shared/lens/words.ts'
import { pick, tr, type Lang } from '../../i18n/lang.ts'
import type { Source } from '../../sections/content.types.ts'
import { COUNTRY_READINGS } from '../../sections/dreams/countries.ts'
import { DREAM_CHOICES } from '../../sections/dreams/choices/index.ts'
import { BAD_DREAM_CUSTOMS } from '../../sections/dreams/after.ts'
import type { Dream } from '../../sections/dreams/types.ts'
import { Part } from '../shelf/Shelf.tsx'
import { getFollowed } from '../../shared/lens/customs.ts'
import { FIRST_SIX, ORIGINS, REGIONS, originRank, originsIn, shownWith, type OriginId } from '../../systems/regions.ts'

/** The three main books, which each dream has a field for, then the first three of the others. */
const FIRST_BOOKS: readonly OriginId[] = ['thai', 'chinese', 'western', 'korean', 'japanese', 'indian']
/** The order with nothing chosen in the header: those six as they have always stood, then any other people in the table's order. */
export const BOOK_ORDER: readonly OriginId[] = [...new Set([...FIRST_BOOKS, ...originsIn([...Object.values(COUNTRY_READINGS).flat(), ...BAD_DREAM_CUSTOMS].flatMap((c) => c?.tradition ?? []))])]
/** National flags for the first books only: many peoples have none, so a new one goes by its name alone. */
const FLAG: Partial<Record<OriginId, string>> = { thai: '🇹🇭', chinese: '🇨🇳', western: '📖', korean: '🇰🇷', japanese: '🇯🇵', indian: '🇮🇳' }
/** A book's name with its flag, if it has one. */
export const flagged = (id: OriginId, name: string): string => [FLAG[id], name].filter(Boolean).join(' ')

/** One book's reading of a dream. `line` is its short form, for the fold: with it, a region's readings share one card there (J104). */
export interface DreamBook {
  id: OriginId
  key: string
  node: ReactNode
  line?: ReactNode
}

/**
 * The books of the cultures chosen in the header come first; the others fold away
 * under "What other traditions say" (ROADMAP J16), `shared` first, and the rest of the world's by region and `after` last.
 * With no book from the choice, all show.
 */
export function sortBooks(books: DreamBook[], lang: Lang, shared?: ReactNode, after?: ReactNode): ReactNode {
  const wide = isWide(getLensState().lens)
  const chosen = shownOrigins()
  const show = (list: typeof books) => list.map((b) => <Fragment key={b.key}>{b.node}</Fragment>)
  // A dream with ten western peoples' readings would be a long page, so those a culture only brings along open when it has no book of its own.
  let mine = books.filter((b) => chosen.includes(b.id))
  if (!mine.length) mine = books.filter((b) => shownWith({ origins: [b.id] }).some((o) => chosen.includes(o)))
  // With everything chosen, or no book from the choice, the first six stand open and the rest of the world folds (J100).
  if (wide || !mine.length) mine = books.filter((b) => FIRST_SIX.includes(b.id) || getFollowed().includes(b.id))
  if (!mine.length || mine.length === books.length) return after ? <>{show(books)}{after}</> : show(books)
  const rest = books.filter((b) => !mine.includes(b))
  const lines = rest.filter((b) => b.line).sort((a, b) => originRank(a.id) - originRank(b.id))
  return (
    <>
      {show(mine)}
      <details className="dream-others">
        <summary>{pick(LENS_WORDS, lang).otherTraditions}</summary>
        {shared}
        {show(rest.filter((b) => !b.line))}
        {REGIONS.map((r) => ({ r, of: lines.filter((b) => ORIGINS[b.id].region === r.id) })).filter((x) => x.of.length).map(({ r, of }) => (
          <Part key={r.id} title={tr(r.name, lang)}>
            <ul className="dream-peoples">{of.map((b) => <li key={b.key}>{b.line}</li>)}</ul>
          </Part>
        ))}
        {after}
      </details>
    </>
  )
}

/** Every page behind a dream's reading, its choices and its other countries (`more`: those of the rest of the world), each once. */
export function allSources(d: Dream, more: readonly { sources: Source[] }[] = []): Source[] {
  const all = [...d.sources, ...(DREAM_CHOICES[d.id]?.sources ?? []), ...(COUNTRY_READINGS[d.id]?.flatMap((c) => c.sources) ?? []), ...more.flatMap((c) => c.sources)]
  return all.filter((s, i) => all.findIndex((x) => (x.url ?? x.title) === (s.url ?? s.title)) === i)
}

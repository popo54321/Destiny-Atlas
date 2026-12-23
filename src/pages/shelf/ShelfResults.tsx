// What a list with a search box shows under its filters (ROADMAP J31, J100): the notes over the
// results, the list, and the rest of the world in its fold; or, when a search finds nothing, what to
// try. Signs, Places to pray, Dreams, and the charms and the stones share it.
import type { ReactNode } from 'react'
import { useWords } from '../../core/text/t.ts'
import type { OriginId } from '../../systems/regions.ts'
import { ShelfList, ShelfNote, ShelfNotFound } from './Shelf.tsx'
import type { Folds } from './useFolds.ts'
import { WorldFold } from './WorldFold.tsx'
import { SHELF_WORDS } from './words.ts'

interface Props<T> {
  query: string
  /** The words the search took a misspelt one for. */
  meant?: string[]
  /** One more line over the results. */
  note?: string
  /** What shows matches the search and not the filter (`keepTyped`). */
  outside: boolean
  shown: readonly T[]
  /** What waits in the "rest of the world" fold. */
  rest: readonly T[]
  peopleOf: (x: T) => readonly OriginId[]
  folds: Folds
  foldId?: string
  /** Draws entries as cards; `frame` puts cards in the list. */
  cards: (entries: readonly T[], frame: (cards: ReactNode) => ReactNode) => ReactNode
  /** Offered when a search finds nothing; `near` says that they are close to what was typed. */
  offers: { id: string; label: string }[]
  near?: boolean
  /** What to try here, when the shared tip does not suit the list. */
  tip?: string
  onOpen: (id: string) => void
  onReset: () => void
  /** Over the results, and enough of an answer when nothing is found: the way to another list, a word of care. */
  other?: ReactNode
}

export function ShelfResults<T>({ query, meant, note, outside, shown, rest, peopleOf, folds, foldId, cards, offers, near = false, tip, onOpen, onReset, other }: Props<T>) {
  const w = useWords(SHELF_WORDS)
  const searching = !!query.trim()
  return (
    <>
      {meant && <ShelfNote>{w.didYouMean(meant.join(' '))}</ShelfNote>}
      {note && <ShelfNote>{note}</ShelfNote>}
      {outside && <ShelfNote>{w.outsideFilter}</ShelfNote>}
      {other}
      {searching && !shown.length && !rest.length ? (
        !other && <ShelfNotFound query={query} near={near} tip={tip} offers={offers} onOpen={onOpen} onReset={onReset} />
      ) : (
        <>
          {/* A search that found something only in the rest of the world opens the fold and leaves out the empty list. */}
          {(shown.length > 0 || !rest.length || !searching) &&
            cards(shown, (list) => (
              <ShelfList shown={shown.length} onReset={onReset}>
                {list}
              </ShelfList>
            ))}
          <WorldFold id={foldId} entries={rest} peopleOf={peopleOf} folds={folds} startOpen={searching && !shown.length}>
            {(l) => cards(l, (list) => <div className="shelf-cards">{list}</div>)}
          </WorldFold>
        </>
      )}
    </>
  )
}

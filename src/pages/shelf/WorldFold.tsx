// The closed line at the end of a list, "From the rest of the world" (J100): one row per region, then the
// entries. Nothing shows when there is nothing in it. The page keeps `folds` in its state (useFolds), so
// that coming back from an entry finds the fold as it was.
import type { ReactNode } from 'react'
import { pick, tr, useLang } from '../../i18n/lang.ts'
import { CUSTOMS_WORDS } from '../../shared/lens/customsWords.ts'
import { useLens } from '../../shared/lens/lens.ts'
import { cultureName } from '../../shared/lens/lensLabel.ts'
import { ORIGINS, REGIONS, originRank, originsIn, type OriginId } from '../../systems/regions.ts'
import type { Folds } from './useFolds.ts'

function Row({ title, note, open, onToggle, className, children }: { title: string; note?: string; open: boolean; onToggle: (open: boolean) => void; className?: string; children: ReactNode }) {
  return (
    <details className={`fold ${className ?? ''}`} open={open} onToggle={(e) => {
      e.stopPropagation()
      // Not the event a fold drawn open sends of itself.
      if (e.currentTarget.open !== open) onToggle(e.currentTarget.open)
    }}>
      <summary className="fold-summary">
        <span className="fold-title">{title}</span>
        {note && <span className="fold-note">{note}</span>}
      </summary>
      {open && <div className="fold-body">{children}</div>}
    </details>
  )
}

export interface WorldFoldProps<T> {
  entries: readonly T[]
  peopleOf: (x: T) => readonly OriginId[]
  folds: Folds
  /** Draws a region's entries: cards inside `shelf-cards`, or a list. */
  children: (entries: T[]) => ReactNode
  /** Open until somebody closes it: a search found something only here. */
  startOpen?: boolean
  /** Tells two folds on one page apart. */
  id?: string
}

export function WorldFold<T>({ entries, peopleOf, folds: [folds, set], children, startOpen, id = 'world' }: WorldFoldProps<T>) {
  const [lang] = useLang()
  const { lens } = useLens()
  const w = pick(CUSTOMS_WORDS, lang)
  if (!entries.length) return null
  // An entry of several peoples stands once, under the first of them: its home.
  const home = (x: T) => peopleOf(x)[0]
  const regions = REGIONS.map((region) => ({ region, of: entries.filter((x) => ORIGINS[home(x)]?.region === region.id).sort((a, b) => originRank(home(a)) - originRank(home(b))) })).filter((r) => r.of.length)
  return (
    <Row className="world-fold" title={w.restOfWorld(entries.length)} open={folds[id] ?? !!startOpen} onToggle={(o) => set(id, o)}>
      {regions.length === 1
        ? children(regions[0].of)
        : regions.map(({ region, of }) => {
            const key = `${id}/${region.id}`
            const names = originsIn(of.flatMap(peopleOf)).filter((o) => ORIGINS[o].region === region.id)
            return (
              // Somebody who asked for every new art sees every region open.
              <Row key={key} title={`${tr(region.name, lang)} (${of.length})`} note={names.map((o) => cultureName(o, lang)).join(lang === 'th' ? ' ' : ', ')} open={folds[key] ?? lens === 'world'} onToggle={(o) => set(key, o)}>
                {children(of)}
              </Row>
            )
          })}
    </Row>
  )
}

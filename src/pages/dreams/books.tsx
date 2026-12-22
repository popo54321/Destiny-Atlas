// The traditions a dream can be read by: their flags, their culture in the header's "What to see",
// and the order they show in.
import { Fragment, type ReactNode } from 'react'
import { getLensState, isWide, lensCultures } from '../../shared/lens/lens.ts'
import { LENS_WORDS } from '../../shared/lens/words.ts'
import { pick, type Lang } from '../../i18n/lang.ts'
import type { Source } from '../../sections/content.types.ts'
import { COUNTRY_READINGS } from '../../sections/dreams/countries.ts'
import { DREAM_CHOICES } from '../../sections/dreams/choices/index.ts'
import { BAD_DREAM_CUSTOMS } from '../../sections/dreams/after.ts'
import type { Dream } from '../../sections/dreams/types.ts'
import { originsIn, type OriginId } from '../../systems/regions.ts'

/** The three main books, which each dream has a field for, then the first three of the others. */
const FIRST_BOOKS: readonly OriginId[] = ['thai', 'chinese', 'western', 'korean', 'japanese', 'indian']
/** The order with nothing chosen in the header: those six as they have always stood, then any other people in the table's order. */
export const BOOK_ORDER: readonly OriginId[] = [...new Set([...FIRST_BOOKS, ...originsIn([...Object.values(COUNTRY_READINGS).flat(), ...BAD_DREAM_CUSTOMS].flatMap((c) => c?.tradition ?? []))])]
/** National flags for the first books only: many peoples have none, so a new one goes by its name alone. */
const FLAG: Partial<Record<OriginId, string>> = { thai: '🇹🇭', chinese: '🇨🇳', western: '📖', korean: '🇰🇷', japanese: '🇯🇵', indian: '🇮🇳' }
/** A book's name with its flag, if it has one. */
export const flagged = (id: OriginId, name: string): string => [FLAG[id], name].filter(Boolean).join(' ')

/**
 * The books of the cultures chosen in the header come first; the others fold away
 * under "What other traditions say" (ROADMAP J16). With no book from the choice, all show.
 */
export function sortBooks(books: { id: OriginId; key: string; node: ReactNode }[], lang: Lang): ReactNode {
  const cultures = lensCultures(getLensState().lens)
  const show = (list: typeof books) => list.map((b) => <Fragment key={b.key}>{b.node}</Fragment>)
  const mine = books.filter((b) => {
    return (cultures as readonly OriginId[]).includes(b.id)
  })
  if (isWide(getLensState().lens) || !mine.length || mine.length === books.length) return show(books)
  return (
    <>
      {show(mine)}
      <details className="dream-others">
        <summary>{pick(LENS_WORDS, lang).otherTraditions}</summary>
        {show(books.filter((b) => !mine.includes(b)))}
      </details>
    </>
  )
}

/** Every page behind a dream's reading, its choices and its other countries, each once. */
export function allSources(d: Dream): Source[] {
  const all = [...d.sources, ...(DREAM_CHOICES[d.id]?.sources ?? []), ...(COUNTRY_READINGS[d.id]?.flatMap((c) => c.sources) ?? [])]
  return all.filter((s, i) => all.findIndex((x) => (x.url ?? x.title) === (s.url ?? s.title)) === i)
}

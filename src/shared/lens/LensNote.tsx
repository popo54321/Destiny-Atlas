// The line above a list that follows the choice of what to see: whose entries show, with a "Show
// all" button; or, when the page has nothing for the choice, that everything is shown (ROADMAP J22).
import { pick, useLang, type Lang } from '../../i18n/lang.ts'
import { useFollowed } from './customs.ts'
import { isWide, lensCulture, shownOrigins, startFilter, useLens, type CultureFilter } from './lens.ts'
import { cultureName, mineLabel } from './lensLabel.ts'
import { LENS_WORDS } from './words.ts'

export default function LensNote<T extends string>({ options, filter, names, onAll, none, lang }: { options: readonly T[]; filter: CultureFilter<T>; names: Record<T, string>; onAll: () => void; /** What to say when the page has nothing for the choice, where it doesn't then show everything. */ none?: (name: string) => string; lang: Lang }) {
  const { lens } = useLens()
  useFollowed()
  const w = pick(LENS_WORDS, lang)
  if (filter && filter === startFilter(options, lens))
    return (
      <p className="small lens-only">
        {w.onlyFrom(filter === 'mine' ? mineLabel(lang, lens) : names[filter as T])}{' '}
        <button type="button" className="btn secondary" onClick={onAll}>
          {w.showAll}
        </button>
      </p>
    )
  const one = lensCulture(lens)
  if (!filter && one && !isWide(lens) && !(options as readonly string[]).includes(one)) return <p className="small muted lens-only">{(none ?? w.noneYet)(cultureName(one, lang))}</p>
  return null
}

/** On a page that is all done the Thai way: a line saying so for someone who didn't choose Thai (J99). */
export function ThaiWay({ text }: { /** The page's own words for it, when it also has other peoples' entries. */ text?: string }) {
  const [lang] = useLang()
  const { lens } = useLens()
  useFollowed()
  return shownOrigins(lens).includes('thai') ? null : <p className="small muted lens-only">{text ?? pick(LENS_WORDS, lang).thaiWay}</p>
}

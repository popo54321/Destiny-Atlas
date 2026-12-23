// The two tabs, Java and Bali, of the same size. Everything under them belongs to one island. The choice
// itself is kept in useIsland.ts.
import { pick, useLang } from '../../i18n/lang.ts'
import type { Island } from './birth.ts'
import { JAVABALI_WORDS } from './words.ts'

export default function IslandTabs({ island, onPick }: { island: Island; onPick: (i: Island) => void }) {
  const [lang] = useLang()
  const w = pick(JAVABALI_WORDS, lang)
  return (
    <div className="jb-tabs" role="group" aria-label={w.reading.two} data-no-ask>
      {(['java', 'bali'] as const).map((i) => (
        <button key={i} type="button" className={i === island ? 'on' : ''} aria-pressed={i === island} onClick={() => onPick(i)}>
          {w.island[i]}
        </button>
      ))}
    </div>
  )
}

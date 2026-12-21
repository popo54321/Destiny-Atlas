// The bar fixed to the bottom of the screen (ROADMAP J17): Today, Me, Calendar, Together
// and More. Each button opens its place's first tab; the place of the open tab is marked.
import { pick, useLang } from '../i18n/lang.ts'
import { PLACES, placeOf } from './places.ts'
import { APP_WORDS } from './words.ts'

export default function BottomBar({ tab, go }: { tab: string; go: (tab: string) => void }) {
  const [lang] = useLang()
  const w = pick(APP_WORDS, lang)
  const here = placeOf(tab)?.id
  return (
    <nav className="bottom-bar" aria-label={w.mainSections}>
      <ul>
        {PLACES.map((p) => (
          <li key={p.id}>
            <button type="button" aria-current={here === p.id ? 'page' : undefined} onClick={() => go(p.tabs[0])}>
              <span className="bottom-bar-icon" aria-hidden="true">
                {p.icon}
              </span>
              <span>{w[p.label] as string}</span>
            </button>
          </li>
        ))}
      </ul>
    </nav>
  )
}

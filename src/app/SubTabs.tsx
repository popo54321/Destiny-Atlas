// The tabs at the top of a place that holds more than one page (ROADMAP J17): Me has
// Readings and Year ahead, Calendar has the calendars and "Find a good day for…" (Good
// days). The pages themselves are drawn as they are, under these tabs.
import { pick, tr, useLang } from '../i18n/lang.ts'
import { useLens } from '../shared/lens/lens.ts'
import type { TabEntry } from '../sections/types.ts'
import { SUB_LABELS, placeOf } from './places.ts'
import { APP_WORDS } from './words.ts'

export default function SubTabs({ tab, tabs, go }: { tab: string; tabs: readonly TabEntry[]; go: (tab: string) => void }) {
  const [lang] = useLang()
  const w = pick(APP_WORDS, lang)
  const lens = useLens()
  const place = placeOf(tab)
  if (!place || place.id === 'more' || place.tabs.length < 2) return null
  // The month's list is by Thai rules alone, so its tab is there while Thai is in "What to see" (ROADMAP J80).
  const entries = place.tabs.filter((id) => id !== 'monthdays' || id === tab || lens.has('thai')).map((id) => tabs.find((t) => t.id === id)).filter((t): t is TabEntry => !!t)
  return (
    <nav className="sub-tabs" aria-label={w[place.label] as string}>
      {entries.map((t) => (
        <button key={t.id} type="button" aria-current={t.id === tab ? 'page' : undefined} onClick={() => go(t.id)}>
          {SUB_LABELS[t.id] ? (w[SUB_LABELS[t.id]] as string) : tr(t.label, lang)}
        </button>
      ))}
    </nav>
  )
}

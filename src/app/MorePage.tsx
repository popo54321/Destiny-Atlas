// The More page (ROADMAP J17): every section and tool that has no button of its own in the
// bottom bar, one row each, in MORE_ORDER. A new section lands here by itself.
import { pick, tr, useLang } from '../i18n/lang.ts'
import type { TabProps } from '../sections/types.ts'
import { moreTabs } from './places.ts'
import { APP_WORDS } from './words.ts'

export default function MorePage({ go, tabs }: TabProps) {
  const [lang] = useLang()
  const w = pick(APP_WORDS, lang)
  const ids = moreTabs(tabs.map((t) => t.id))
  return (
    <div className="more-page">
      <h2>{w.more}</h2>
      <ul className="more-list">
        {ids.map((id) => {
          const t = tabs.find((x) => x.id === id)!
          return (
            <li key={id}>
              <button type="button" className="more-row card" onClick={() => go(id)}>
                <span className="more-icon" aria-hidden="true">
                  {t.icon}
                </span>
                <span className="more-text">
                  <b>{tr(t.label, lang)}</b>
                  <span className="small muted">{tr(t.note, lang)}</span>
                </span>
                <span className="more-arrow" aria-hidden="true">
                  ›
                </span>
              </button>
            </li>
          )
        })}
      </ul>
    </div>
  )
}

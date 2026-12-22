// "Always show Turkish customs" on an entry's page (J100): one button for each people it belongs to, when
// nothing in the choice of what to see brings the entry already.
import { useLang, pick } from '../../i18n/lang.ts'
import type { OriginId } from '../../systems/regions.ts'
import { toggleFollow, useFollowed } from './customs.ts'
import { CUSTOMS_WORDS } from './customsWords.ts'
import { lensCultures, useLens } from './lens.ts'
import { cultureName } from './lensLabel.ts'
import './lens.css'

export function FollowPeople({ origins }: { origins: readonly OriginId[] }) {
  const [lang] = useLang()
  const { lens } = useLens()
  const followed = useFollowed()
  const w = pick(CUSTOMS_WORDS, lang)
  const chosen = lensCultures(lens) as readonly OriginId[]
  if (!origins.length || origins.some((o) => chosen.includes(o))) return null
  return (
    <div className="lens-follow" data-no-ask>
      <div>
        {origins.map((o) => (
          <button key={o} type="button" className={`person-chip${followed.includes(o) ? ' active' : ''}`} aria-pressed={followed.includes(o)} onClick={() => toggleFollow(o)}>
            {followed.includes(o) && <span aria-hidden="true">✓ </span>}
            {w.always(cultureName(o, lang))}
          </button>
        ))}
      </div>
      <p className="small muted">{w.alwaysNote}</p>
    </div>
  )
}

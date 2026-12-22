// "This direction in other traditions" (J106): under the feng shui answer, one closed line for each people's
// custom, with what it says of the side the front faces. The whole table is inside. Nothing is scored.
import { useWords } from '../../core/text/t.ts'
import { todayYmd } from '../../core/time/today.ts'
import { pick, useLang } from '../../i18n/lang.ts'
import { OTHER_DIRECTIONS, SIDES, sideOf } from '../../sections/compass/elsewhere.ts'
import type { DirectionCustom } from '../../sections/compass/elsewhereTypes.ts'
import { COMPASS_WORLD } from '../../sections/compass/handle.ts'
import { palaceName } from '../../sections/compass/reading.ts'
import { useSplit, useWorld } from '../../shared/lens/useWorld.ts'
import { CustomFold } from '../shelf/CustomFold.tsx'
import { COMPASS_WORDS } from './words.ts'

const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1)

export function Elsewhere({ facing }: { facing: number }) {
  const [lang] = useLang()
  const w = useWords(COMPASS_WORDS)
  const { directions } = useWorld(COMPASS_WORLD)
  const { near, rest } = useSplit<DirectionCustom>([...OTHER_DIRECTIONS, ...directions], (x) => x.origins)
  const side = sideOf(facing)
  const dir = palaceName(side, lang)
  const today = todayYmd()
  const all = [...near, ...rest].map((x) => {
    const moves = typeof x.at === 'function'
    const at = typeof x.at === 'function' ? x.at(today) : x.at
    // A custom with one side a year or a day names that side, wherever the front faces.
    const shown = at[side] || !moves ? side : (SIDES.find((p) => at[p]) ?? side)
    return { x, at, note: at[shown] ? `${cap(palaceName(shown, lang))}: ${pick(at[shown], lang)}` : cap(w.elsewhereNone(dir)) }
  })
  return (
    <>
      <p>{w.elsewhereIntro(dir)}</p>
      {all.map(({ x, at, note }) => (
        <CustomFold key={x.id} title={pick(x.names, lang)} note={note} local={x.names.local} origins={x.origins} sources={x.sources}>
          <p>{pick(x.says, lang)}</p>
          <dl className="compass-sides">
            {SIDES.filter((p) => at[p]).map((p) => (
              <div key={p} className={p === side ? 'here' : undefined}>
                <dt>{cap(palaceName(p, lang))}</dt>
                <dd>{pick(at[p]!, lang)}</dd>
              </div>
            ))}
          </dl>
          {x.note && <p className="small">{pick(x.note, lang)}</p>}
        </CustomFold>
      ))}
    </>
  )
}

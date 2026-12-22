// What numbers and weekday colours mean to other peoples (J106): two closed lines at the end of Lucky
// numbers. A typed number that one of them speaks of comes first, and never changes the Thai result.
import { useWords } from '../../core/text/t.ts'
import { pick, useLang } from '../../i18n/lang.ts'
import { OTHER_NUMBERS, noteFor } from '../../sections/names/elsewhere.ts'
import type { NumberElsewhere, WeekColours } from '../../sections/names/elsewhereTypes.ts'
import { NAMES_WORLD } from '../../sections/names/handle.ts'
import { Fold } from '../../shared/answer/Fold.tsx'
import { cultureName } from '../../shared/lens/lensLabel.ts'
import { useSplit, useWorld } from '../../shared/lens/useWorld.ts'
import type { OriginId } from '../../systems/regions.ts'
import { Sources } from '../shelf/Shelf.tsx'
import type { PartId } from './handoff.ts'
import { NAMES_WORDS } from './words.ts'

const originsOf = (x: { origins: OriginId[] }) => x.origins

function Note({ x, heading }: { x: NumberElsewhere; heading?: string }) {
  const [lang] = useLang()
  return (
    <div className="names-else">
      <h4>{heading ?? x.numbers}</h4>
      <p className="small muted">{x.origins.map((o) => cultureName(o, lang)).join(' · ')}</p>
      <p>{pick(x.text, lang)}</p>
    </div>
  )
}

function Week({ x }: { x: WeekColours }) {
  const [lang] = useLang()
  const w = useWords(NAMES_WORDS)
  return (
    <div className="names-else">
      <h4>{pick(x.names, lang)}</h4>
      <p>{pick(x.note, lang)}</p>
      <dl className="names-week">
        {x.days.map((d, i) => (
          <div key={i}>
            <dt>{w.weekdays[i]}</dt>
            <dd>
              <span className="names-dot" style={{ background: d.hex }} aria-hidden="true" /> {pick(d.name, lang)}
            </dd>
          </div>
        ))}
      </dl>
    </div>
  )
}

export function Elsewhere({ part, typed }: { part: PartId; typed: string }) {
  const w = useWords(NAMES_WORDS)
  const { numbers, weekColours } = useWorld(NAMES_WORLD)
  const { near, rest } = useSplit([...OTHER_NUMBERS, ...numbers], originsOf)
  const weeks = useSplit(weekColours, originsOf)
  const hit = noteFor(part, typed, near, rest)
  const others = [...near, ...rest].filter((x) => x !== hit)
  return (
    <>
      <Fold title={w.elsewhereTitle}>
        <div className="card">
          {hit && (
            <>
              <Note x={hit} heading={w.yourNumber(typed.trim())} />
              <p className="small">
                <b>{w.elsewhereSame}</b>
              </p>
            </>
          )}
          {others.map((x) => (
            <Note key={x.id} x={x} />
          ))}
        </div>
        <Sources sources={[...(hit ? [hit] : []), ...others].flatMap((x) => x.sources)} />
      </Fold>
      {weekColours.length > 0 && (
        <Fold title={w.weekTitle}>
          <div className="card">
            <p className="small">{w.weekIntro}</p>
            {[...weeks.near, ...weeks.rest].map((x) => (
              <Week key={x.id} x={x} />
            ))}
          </div>
          <Sources sources={weekColours.flatMap((x) => x.sources)} />
        </Fold>
      )}
    </>
  )
}

// The buttons for the regional Thai customs, and what they mean: in Settings and in a fold on Good days
// (ROADMAP J66). Only regions the app has rules for are offered.
import { pick, type Lang } from '../../i18n/lang.ts'
import { Fold } from '../answer/Fold.tsx'
import { REGIONS, useThaiRegion } from './thaiRegion.ts'
import { REGION_WORDS } from './words.ts'

export function RegionButtons({ lang }: { lang: Lang }) {
  const [region, set] = useThaiRegion()
  const w = pick(REGION_WORDS, lang)
  return (
    <div className="settings-langs region-choice" role="group" aria-label={w.title} data-no-ask>
      {[null, ...REGIONS].map((r) => (
        <button key={r ?? 'off'} type="button" className={`person-chip${region === r ? ' active' : ''}`} aria-pressed={region === r} onClick={() => set(r)}>
          {r ? w.regions[r] : w.off}
        </button>
      ))}
    </div>
  )
}

/** The chosen region's days in full. With none chosen, the first lines of each, to choose by. */
function About({ lang }: { lang: Lang }) {
  const [region] = useThaiRegion()
  const { about } = pick(REGION_WORDS, lang)
  return (
    <>
      {(region ? about[region] : REGIONS.map((r) => about[r][0])).map((x) => (
        <p key={x} className="small">
          {x}
        </p>
      ))}
    </>
  )
}

/** The card in Settings. */
export function RegionCard({ lang }: { lang: Lang }) {
  const w = pick(REGION_WORDS, lang)
  return (
    <section className="card" aria-labelledby="settings-region">
      <h3 id="settings-region">{w.title}</h3>
      <p className="small muted">{w.help}</p>
      <RegionButtons lang={lang} />
      <About lang={lang} />
    </section>
  )
}

/** The fold under the best days. Its title says when a region is counted, so a grade that differs from a friend's can be explained. */
export function RegionFold({ lang }: { lang: Lang }) {
  const [region] = useThaiRegion()
  const w = pick(REGION_WORDS, lang)
  return (
    <Fold title={region ? w.counted[region] : w.ask}>
      <p className="small">{w.help}</p>
      <RegionButtons lang={lang} />
      <About lang={lang} />
    </Fold>
  )
}

// On a place in Places to pray: the chants said there, and a way to write down a vow made there.
import type { Place } from '../../sections/pray/types.ts'
import { chantsForPlace } from '../../sections/chants/data.ts'
import { useWords } from '../../core/text/t.ts'
import { pick, useLang } from '../../i18n/lang.ts'
import { Part } from '../shelf/Shelf.tsx'
import { openChant, openVow } from './handoff.ts'
import { CHANT_WORDS } from './words.ts'
import './chants.css'

export function PlaceChants({ place, go }: { place: Place; go: (tab: string) => void }) {
  const [lang] = useLang()
  const w = useWords(CHANT_WORDS)
  const { chants, linked } = chantsForPlace(place)
  const vows = place.country === 'thailand'
  if (!chants.length && !linked.length && !vows) return null
  return (
    <>
      {(chants.length > 0 || linked.length > 0) && (
        <Part title={w.atPlaceTitle}>
          <div className="chant-links">
            {chants.map((c) => (
              <button key={c.id} type="button" className="chant-link" aria-label={w.open(pick(c.names, lang))} onClick={() => openChant(go, c.id)}>
                <strong>
                  <span aria-hidden="true">{c.icon}</span> {pick(c.names, lang)}
                </strong>
                <span className="small muted">{pick(c.about, lang)}</span>
              </button>
            ))}
            {linked.map((c) => (
              <a key={c.id} className="chant-link" href={c.source.url} target="_blank" rel="noreferrer">
                <strong>{pick(c.names, lang)}</strong>
                <span className="small">{w.readAt(c.source.by)} ↗</span>
              </a>
            ))}
          </div>
        </Part>
      )}
      {vows && (
        <p>
          <button type="button" className="btn secondary chant-btn" onClick={() => openVow(go, { where: pick(place.names, lang) })}>
            {w.addVowHere}
          </button>
        </p>
      )}
    </>
  )
}

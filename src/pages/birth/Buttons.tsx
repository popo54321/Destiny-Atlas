// The buttons the clash-year page and the birthday page share: the twelve animals, and a link to
// a place in Places to pray.
import { BRANCHES, type Branch } from '../../core/ganzhi/index.ts'
import { pick, useLang } from '../../i18n/lang.ts'
import { openPlace } from '../pray/handoff.ts'
import { animalName } from './helpers.ts'
import { placeById } from './place.ts'
import { BIRTH_WORDS } from './words.ts'
import './birth.css'

/** The twelve animals as buttons. */
export function AnimalButtons({ value, onPick }: { value: Branch | null; onPick: (b: Branch) => void }) {
  const [lang] = useLang()
  return (
    <div className="birth-choices" role="group" aria-label={pick(BIRTH_WORDS, lang).animalPick}>
      {BRANCHES.map((b) => (
        <button key={b} type="button" className={`person-chip${value === b ? ' active' : ''}`} aria-pressed={value === b} onClick={() => onPick(b)}>
          {animalName(b, lang)}
        </button>
      ))}
    </div>
  )
}

/** A place's name and where it is, as a button that opens it in Places to pray. */
export function PlaceButton({ id, go, lead, hint }: { id: string; go: (tab: string) => void; lead?: string; /** What a tap does, over the name. */ hint?: string }) {
  const [lang] = useLang()
  const p = placeById(id)
  return (
    <button type="button" className="birth-place" data-ask-keep onClick={() => openPlace(go, id)}>
      {lead && <span className="small muted">{lead}</span>}
      {hint && <span className="small muted" data-no-ask>{hint}</span>}
      <strong>{pick(p.names, lang)}</strong>
      <span className="small muted">{pick(p.region, lang)}</span>
    </button>
  )
}

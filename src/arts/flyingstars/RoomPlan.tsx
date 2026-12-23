// Your rooms on the plan (J42): choose a room, press the square it is in, read what to do there.
// Two presses and no dragging, so it works the same by finger, mouse and keyboard.
import { useState, type ReactNode } from 'react'
import { pick, useLang } from '../../i18n/lang.ts'
import { lensCultures, useLens } from '../../shared/lens/lens.ts'
import { ROWS, type KuaProfile, type NatalChart, type Palace } from './flyingstars.ts'
import type { Home } from './home.ts'
import { ROOM_KINDS, type BedMate, type RoomKind } from './home.types.ts'
import { PLACE_WORDS } from './placeWords.ts'
import { PLAIN_FS_VIEW } from './plainView.ts'
import { kimonView, roomFacts, toggleRoom, vastuView, type RoomFacts } from './rooms.ts'
import { ROOM_WORDS } from './roomWords.ts'
import { FLYINGSTARS_WORDS } from './words.ts'
import { AskAi } from '../../shared/askai/AskAi.tsx'
import { cap } from '../../core/text/index.ts'

const ICON: Record<RoomKind, string> = { door: '🚪', bedroom: '🛏️', kitchen: '🍳', toilet: '🚽', desk: '💻', living: '🛋️', shelf: '🙏', storage: '📦' }

export function RoomPlan({ home, chart, kua, today, others = [], onChange, onBed }: { home: Home; chart: NatalChart; kua: KuaProfile; today: Date; others?: BedMate[]; onChange: (rooms: Home['rooms']) => void; onBed?: (at: Palace, mate: BedMate | undefined) => void }) {
  const [lang] = useLang()
  const w = ROOM_WORDS[lang]
  const pv = PLAIN_FS_VIEW[lang]
  const palace = pick(FLYINGSTARS_WORDS, lang).palace
  const [kind, setKind] = useState<RoomKind>('bedroom')
  const [said, setSaid] = useState('')
  const place = (p: Palace) => {
    const side = p === chart.facing.palace ? pv.front : p === chart.sitting.palace ? pv.back : ''
    const name = p === 'C' ? pv.centre : palace[p]
    return `${cap(name)}${side ? ` · ${side}` : ''}`
  }
  const toggle = (p: Palace, k: RoomKind) => {
    const has = home.rooms?.[p]?.includes(k)
    onChange(toggleRoom(home.rooms, p, k))
    setSaid((has ? w.removed : w.added)(k, place(p)))
  }
  const facts = roomFacts(home, kua, today)
  return (
    <section className="fs-rooms" aria-label={w.title} data-ask>
      <h4>{w.title}</h4>
      <p className="small" data-no-ask>{w.how}</p>
      <div className="fs-room-picks" role="group" aria-label={w.pick}>
        {ROOM_KINDS.map((k) => (
          <button key={k} type="button" className={`person-chip${k === kind ? ' active' : ''}`} aria-pressed={k === kind} onClick={() => setKind(k)}>
            <span aria-hidden="true">{ICON[k]}</span> {w.room[k]}
          </button>
        ))}
      </div>
      <div className="fs-plan" role="group" aria-label={w.grid}>
        {ROWS.flat().map((p) => {
          const here = home.rooms?.[p] ?? []
          const has = here.includes(kind)
          return (
            <button key={p} type="button" className={`fs-plan-part${has ? ' has' : ''}`} aria-label={w.square({ place: place(p), rooms: here.map((k) => w.room[k]), kind, has })} onClick={() => toggle(p, kind)}>
              <span className="fs-plan-dir">{place(p)}</span>
              {here.map((k) => (
                <span key={k} className="fs-plan-room">
                  <span aria-hidden="true">{ICON[k]}</span> {w.room[k]}
                </span>
              ))}
            </button>
          )
        })}
      </div>
      <p className="small fs-said" role="status" data-no-ask>{said}</p>
      <p className="small muted" data-no-ask>{w.where}</p>
      {facts.length === 0 ? (
        <p className="small">{w.empty}</p>
      ) : (
        <>
          <h4>{w.adviceTitle}</h4>
          <ul className="fs-room-list">
            {facts.map((f) => (
              <RoomCard key={`${f.kind}-${f.at}`} f={f} onRemove={() => toggle(f.at, f.kind)} place={place(f.at)}>
                {f.kind === 'bedroom' && onBed && <WhoSleeps mate={home.beds?.[f.at]} others={others} onPick={(m) => onBed(f.at, m)} />}
              </RoomCard>
            ))}
          </ul>
          <OtherNote facts={facts} />
          <AskAi title={w.title} />
        </>
      )}
    </section>
  )
}

/** Whether the choice of what to see holds Thai, Indian and Japanese traditions. */
function useOthers() {
  const cultures = lensCultures(useLens().lens)
  return { thai: cultures.includes('thai'), indian: cultures.includes('indian'), japanese: cultures.includes('japanese') }
}

function OtherNote({ facts }: { facts: RoomFacts[] }) {
  const [lang] = useLang()
  const { indian, japanese } = useOthers()
  const shown = indian || (japanese && facts.some((f) => kimonView(f.kind, f.at)))
  return shown ? <p className="small muted">{ROOM_WORDS[lang].otherNote}</p> : null
}

/** Who else sleeps in the bed: one of the saved people, or a line on how to save them. */
function WhoSleeps({ mate, others, onPick }: { mate: BedMate | undefined; others: BedMate[]; onPick: (m: BedMate | undefined) => void }) {
  const [lang] = useLang()
  const w = PLACE_WORDS[lang]
  if (!others.length) return <p className="muted" data-no-ask>{w.bedNobody}</p>
  return (
    <label className="fs-bed" data-no-ask>
      <span>{w.bedWho}</span>
      <select value={mate?.id ?? ''} onChange={(e) => onPick(others.find((o) => o.id === e.target.value))}>
        <option value="">{w.bedAlone}</option>
        {others.map((o) => (
          <option key={o.id} value={o.id}>{o.name}</option>
        ))}
      </select>
    </label>
  )
}

function RoomCard({ f, place, onRemove, children }: { f: RoomFacts; place: string; onRemove: () => void; children?: ReactNode }) {
  const [lang] = useLang()
  const w = ROOM_WORDS[lang]
  const { thai, indian, japanese } = useOthers()
  const year = w.year(f)
  const kimon = japanese ? kimonView(f.kind, f.at) : null
  return (
    <li className="fs-room small">
      <div className="fs-room-head">
        <h5>
          <span aria-hidden="true">{ICON[f.kind]}</span> {w.roomAt(f.kind, f.at)}
        </h5>
        <span className={`fs-room-grade ${f.grade}`}>{w.grade[f.grade]}</span>
      </div>
      {w.says(f) && <p>{w.says(f)}</p>}
      <ul>
        {w.todo(f, thai).map((x) => (
          <li key={x}>{x}</li>
        ))}
      </ul>
      {f.stove && (
        <p className="muted">
          {PLACE_WORDS[lang].stoveNote} <span className="cn">(坐凶向吉)</span>
        </p>
      )}
      {children}
      {year && <p>{year}</p>}
      {f.metal && <p className="muted">{w.metal}</p>}
      {indian && (
        <p>
          <b>{w.vastuName}:</b> {w.vastu(f.kind, vastuView(f.kind, f.at))}
        </p>
      )}
      {kimon && (
        <p>
          <b>{w.kimonName}:</b> {w.kimon(f.kind, f.at, kimon)} <span className="cn muted">({w.kimonTerm[f.at as 'NE' | 'SW']})</span>
        </p>
      )}
      <button type="button" className="link" aria-label={w.removeRoom(f.kind, place)} onClick={onRemove}>
        {w.remove}
      </button>
    </li>
  )
}

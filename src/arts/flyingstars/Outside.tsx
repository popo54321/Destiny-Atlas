// What stands outside each side of the home (J86): choose what you see, press the side, read what it
// means for this home. Works like the rooms plan: two presses, nothing to drag.
import { useState } from 'react'
import { pick, useLang } from '../../i18n/lang.ts'
import { ROWS, periodAt, periodStart, type NatalChart, type Palace } from './flyingstars.ts'
import type { Home } from './home.ts'
import { OUTSIDE_KINDS, type OutsideKind } from './home.types.ts'
import { outsideFacts, outsideWish, toggleOutside } from './place.ts'
import { PLACE_WORDS } from './placeWords.ts'
import { FLYINGSTARS_WORDS } from './words.ts'
import { AskAi } from '../../shared/askai/AskAi.tsx'
import { cap } from '../../core/text/index.ts'

const ICON: Record<OutsideKind, string> = { open: '🌤️', water: '🌊', high: '🏢' }

export function Outside({ home, chart, today, onChange }: { home: Home; chart: NatalChart; today: Date; onChange: (outside: Home['outside']) => void }) {
  const [lang] = useLang()
  const w = PLACE_WORDS[lang]
  const palace = pick(FLYINGSTARS_WORDS, lang).palace
  const [kind, setKind] = useState<OutsideKind>('open')
  const [said, setSaid] = useState('')
  const now = periodAt(today)
  const until = periodStart(now, today.getFullYear()) + 19
  const name = (p: Palace) => cap(palace[p])
  const toggle = (p: Palace) => {
    setSaid((home.outside?.[p] === kind ? w.outsideRemoved : w.outsideAdded)(kind, name(p)))
    onChange(toggleOutside(home.outside, p, kind))
  }
  const facts = outsideFacts(chart, home.outside, now)
  return (
    <details className="fs-brings" data-ask>
      <summary>{w.outsideTitle}</summary>
      <p>{w.outsideWish(outsideWish(chart, now))}</p>
      <p className="small" data-no-ask>{w.outsideHow}</p>
      <div className="fs-room-picks" role="group" aria-label={w.outsidePick}>
        {OUTSIDE_KINDS.map((k) => (
          <button key={k} type="button" className={`person-chip${k === kind ? ' active' : ''}`} aria-pressed={k === kind} onClick={() => setKind(k)}>
            <span aria-hidden="true">{ICON[k]}</span> {w.outside[k]}
          </button>
        ))}
      </div>
      <div className="fs-around" role="group" aria-label={w.outsideGrid}>
        {ROWS.flat().map((p) => {
          const here = home.outside?.[p]
          if (p === 'C') return <span key={p} className="fs-plan-part" aria-hidden="true">🏠</span>
          return (
            <button key={p} type="button" className={`fs-plan-part${here === kind ? ' has' : ''}`} aria-label={w.outsideSquare({ place: name(p), here: here ? w.outside[here] : null, kind, has: here === kind })} onClick={() => toggle(p)}>
              <span className="fs-plan-dir">{name(p)}</span>
              {here && (
                <span className="fs-plan-room">
                  <span aria-hidden="true">{ICON[here]}</span> {w.outside[here]}
                </span>
              )}
            </button>
          )
        })}
      </div>
      <p className="small fs-said" role="status" data-no-ask>{said}</p>
      {facts.length > 0 && (
        <ul className="small fs-visits">
          {facts.map((f) => (
            <li key={f.at}>
              <b>{w.sideHas(f)}</b>
              <br />
              {w.says(f, until).join(' ')}
            </li>
          ))}
        </ul>
      )}
      <p className="small muted">{w.outsideNote}</p>
      <AskAi title={w.outsideTitle} />
    </details>
  )
}

// On the Setsubun page (ROADMAP J91): the year's lucky direction as an arrow, which turns with the
// phone when its compass is on. Without a compass the arrow stands on a dial with north at the top.
import { pick, useLang } from '../../i18n/lang.ts'
import { yearIn } from '../../i18n/years.ts'
import { useWords } from '../../core/text/t.ts'
import { ON_TARGET, luckyDirection, turnTo } from '../../sections/festivals/luckyDirection.ts'
import { useCompass } from '../compass/useCompass.ts'
import { Part } from '../shelf/Shelf.tsx'
import { LUCKY_DIRECTION_WORDS } from './luckyDirectionWords.ts'
import './luckyDirection.css'

/** `heading`: the way the top of the phone points, at the top of the dial. */
function Dial({ degrees, heading, label, on }: { degrees: number; heading: number; label: string; on: boolean }) {
  const w = useWords(LUCKY_DIRECTION_WORDS)
  return (
    <svg className={`eho-dial${on ? ' on' : ''}`} viewBox="0 0 200 200" role="img" aria-label={label}>
      <circle className="eho-ring" cx="100" cy="100" r="96" />
      {w.sides.map((s, i) => {
        const a = ((i * 90 - heading) * Math.PI) / 180
        return (
          <text key={s} className={i ? 'eho-side' : 'eho-side eho-north'} x={100 + 78 * Math.sin(a)} y={100 - 78 * Math.cos(a)} textAnchor="middle" dominantBaseline="central">
            {s}
          </text>
        )
      })}
      <g transform={`rotate(${degrees - heading} 100 100)`}>
        <path className="eho-arrow" d="M100 38 L122 82 L108 82 L108 150 L92 150 L92 82 L78 82 Z" />
      </g>
    </svg>
  )
}

export function LuckyDirection({ year }: { year: number }) {
  const [lang] = useLang()
  const w = useWords(LUCKY_DIRECTION_WORDS)
  const c = useCompass()
  const d = luckyDirection(year)
  const name = pick(d.name, lang)
  const live = c.status === 'live' && c.heading !== null
  const turn = live ? turnTo(c.heading!, d.degrees) : 0
  const there = live && Math.abs(turn) <= ON_TARGET
  const status = c.status === 'asking' ? w.asking : c.status === 'waiting' ? w.waiting : c.status === 'denied' ? w.denied : c.status === 'none' || c.status === 'relative' ? w.none : null
  return (
    <Part title={w.title(String(yearIn(year, lang)))}>
      <p className="eho-answer">
        <strong>{lang === 'th' ? name : name.charAt(0).toUpperCase() + name.slice(1)}</strong>
      </p>
      <p>{pick(d.plain, lang)}</p>
      <Dial degrees={d.degrees} heading={live ? c.heading! : 0} label={w.dial(name)} on={there} />
      <div data-no-ask>
        {live ? (
          <>
            <p className="eho-turn" role="status">
              {there ? w.there : turn > 0 ? w.right : w.left}
            </p>
            <p className="small">{w.hold}</p>
            {c.calibrate && <p className="small">{w.calibrate}</p>}
          </>
        ) : (
          <>
            <p className="eho-go">
              <button type="button" className="btn" onClick={c.start}>
                {w.start}
              </button>
            </p>
            <p className="small muted" role="status">
              {status ?? w.startNote}
            </p>
          </>
        )}
      </div>
      <p>{w.how}</p>
      <p className="small muted">{w.term(d.local, d.degrees)}</p>
    </Part>
  )
}

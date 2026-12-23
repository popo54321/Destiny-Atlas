// Moles as a lookup (ROADMAP J44): tap the drawing or choose the place, and read the Thai belief and
// the old Chinese book apart, the chosen tradition first or alone. One calm line says when a mole
// is a doctor's business. The data is in src/sections/signs/moles.ts.
import { useEffect, useRef, useState, type MouseEvent } from 'react'
import { pick, useLang } from '../../i18n/lang.ts'
import { useWords } from '../../core/text/t.ts'
import { MOLES, MOLE_BOOKS, MOLE_DOCTOR, MOLE_SOURCES, moleById, nearestMole, type MolePlace, type MoleReading } from '../../sections/signs/moles.ts'
import { inFilter } from '../../shared/lens/lens.ts'
import { useCultureFilter } from '../../shared/lens/useCultureFilter.ts'
import { useFollowed } from '../../shared/lens/customs.ts'
import { useWorld } from '../../shared/lens/useWorld.ts'
import { SIGNS_WORLD } from '../../sections/world.ts'
import { useFolds } from '../shelf/useFolds.ts'
import { WorldFold } from '../shelf/WorldFold.tsx'
import LensNote from '../../shared/lens/LensNote.tsx'
import { Fold } from '../../shared/answer/Fold.tsx'
import { Part, Sources } from '../shelf/Shelf.tsx'
import { SHELF_WORDS } from '../shelf/words.ts'
import { SIGNS_WORDS } from './words.ts'

const HEIGHT = { face: 280, body: 420 } as const

function Outline({ part }: { part: MolePlace['part'] }) {
  if (part === 'face')
    return (
      <g className="mole-lines">
        <path d="M46 120 C40 40 200 40 194 120 C196 200 168 266 120 266 C72 266 44 200 46 120 Z" />
        <path d="M46 118 C44 60 80 30 120 30 C160 30 196 60 194 118 C180 84 158 60 120 58 C82 60 60 84 46 118 Z" className="mole-hair" />
        <path d="M46 122 C22 116 24 164 50 164 M194 122 C218 116 216 164 190 164" />
        <path d="M62 106 Q80 94 100 106 M140 106 Q160 94 178 106" />
        <path d="M64 132 Q82 118 100 132 Q82 142 64 132 Z M140 132 Q158 118 176 132 Q158 142 140 132 Z" />
        <path d="M112 128 L106 170 Q120 180 134 170" />
        <path d="M92 208 Q106 196 120 202 Q134 196 148 208 Q120 224 92 208 Z M92 208 Q120 212 148 208" />
      </g>
    )
  return (
    <g className="mole-lines">
      <ellipse cx="120" cy="40" rx="26" ry="32" />
      <path d="M110 70 L110 88 Q74 90 66 108 L44 180 L28 236 Q30 250 44 246 L66 184 L82 140 L84 200 L82 300 L86 384 Q80 400 90 408 L110 408 L112 300 L120 222 L128 300 L130 408 L152 408 Q160 400 154 384 L158 300 L156 200 L158 140 L174 184 L196 246 Q210 250 212 236 L196 180 L174 108 Q166 90 130 88 L130 70" />
    </g>
  )
}

function Reading({ title, r, id }: { title: string; r?: MoleReading | 'harsh'; id: string }) {
  const [lang] = useLang()
  const w = useWords(SIGNS_WORDS).mole
  const said = r && r !== 'harsh' ? r : null
  const tone = said ? (said.tone === 'care' ? 'bad' : said.tone) : 'neutral'
  return (
    <li className={`sign-reading tone-${tone}`} data-tradition={id}>
      <div className="sign-reading-head">
        <strong>{title}</strong>
        {said && <span className={`sign-tone small tone-${tone}`}>{w.tone[said.tone]}</span>}
      </div>
      <p>{said ? pick(said.text, lang) : r === 'harsh' ? w.harsh : w.silent}</p>
      {said?.quote && (
        <p className="small muted">
          {w.oldText}: <span lang="zh-Hans">{said.quote}</span>
        </p>
      )}
    </li>
  )
}

export function Moles() {
  const [lang] = useLang()
  const words = useWords(SIGNS_WORDS)
  const w = words.mole
  const { sources } = useWords(SHELF_WORDS)
  const [part, setPart] = useState<MolePlace['part']>('face')
  const [id, setId] = useState<string | null>(null)
  const [tradition, setTradition] = useCultureFilter(MOLE_BOOKS)
  const place = id ? moleById(id) : undefined
  const shown = MOLE_BOOKS.filter((t) => inFilter(tradition, t))
  // The rest of the world's readings (J104): open for the peoples a person follows, folded for everybody else.
  const world = useWorld(SIGNS_WORLD).moles
  const followed = useFollowed()
  const folds = useFolds()
  const more = world.filter((m) => m.place === id)

  // The answer sits between the drawing and the buttons, so a tap on either brings it into view.
  const answer = useRef<HTMLDivElement>(null)
  useEffect(() => {
    if (id) answer.current?.scrollIntoView?.({ block: 'center' })
  }, [id])

  const onDrawing = (e: MouseEvent<SVGSVGElement>) => {
    const box = e.currentTarget.getBoundingClientRect()
    if (!box.width || !box.height) return
    setId(nearestMole(part, ((e.clientX - box.left) / box.width) * 240, ((e.clientY - box.top) / box.height) * HEIGHT[part]).id)
  }

  return (
    <div className="moles">
      <p>{w.intro}</p>
      <LensNote options={MOLE_BOOKS} filter={tradition} names={words.traditions} onAll={() => setTradition(null)} lang={lang} />
      <div className="btn-row shelf-switch" role="group" aria-label={w.pick}>
        {(['face', 'body'] as const).map((p) => (
          <button key={p} type="button" className={`person-chip${part === p ? ' active' : ''}`} aria-pressed={part === p} onClick={() => { setPart(p); setId(null) }}>
            {w[p]}
          </button>
        ))}
      </div>
      <div className="mole-pick card">
        <figure>
          <svg viewBox={`0 0 240 ${HEIGHT[part]}`} className="mole-drawing" role="img" aria-label={w.drawing(w[part])} onClick={onDrawing}>
            <Outline part={part} />
            {MOLES.filter((m) => m.part === part).map((m) => (
              <circle key={m.id} cx={m.at[0]} cy={m.at[1]} r={m.id === id ? 9 : 5} className={m.id === id ? 'mole-dot on' : 'mole-dot'} />
            ))}
          </svg>
          <figcaption className="small muted">{w.tap}</figcaption>
        </figure>
      </div>
      <div aria-live="polite" ref={answer}>
        {place && (
          <Part title={w.head(pick(place.names, lang))} ask="nobody">
            <ul className="sign-readings">
              {shown.map((t) => (
                <Reading key={t} id={t} title={w[t]} r={place[t]} />
              ))}
              {more.filter((m) => followed.includes(m.tradition)).map((m) => (
                <Reading key={m.tradition} id={m.tradition} title={words.traditions[m.tradition]} r={m} />
              ))}
            </ul>
            <WorldFold entries={more.filter((m) => !followed.includes(m.tradition))} peopleOf={(m) => [m.tradition]} folds={folds}>
              {(l) => <ul className="sign-readings">{l.map((m) => <Reading key={m.tradition} id={m.tradition} title={words.traditions[m.tradition]} r={m} />)}</ul>}
            </WorldFold>
          </Part>
        )}
      </div>
      <div className="mole-places" role="group" aria-label={w.pick}>
        {MOLES.filter((m) => m.part === part).map((m) => (
          <button key={m.id} type="button" className={`person-chip${m.id === id ? ' active' : ''}`} aria-pressed={m.id === id} onClick={() => setId(m.id)}>
            {pick(m.names, lang)}
          </button>
        ))}
      </div>
      <Part title={w.doctorTitle} tone="care">
        <p>{pick(MOLE_DOCTOR, lang)}</p>
      </Part>
      <p className="small muted">{w.apart}</p>
      <Fold title={sources}>
        <Sources sources={[...MOLE_SOURCES, ...new Set(world.flatMap((m) => m.sources))]} />
      </Fold>
    </div>
  )
}

// The chants Thai people really use (ROADMAP J35): a list in groups, and one chant at a time in
// large letters to read aloud. The words are in src/sections/chants/.
import { useEffect, useState } from 'react'
import { useWords } from '../../core/text/t.ts'
import { pick, useLang } from '../../i18n/lang.ts'
import { CHANTS, LINKED_CHANTS, chantById } from '../../sections/chants/data.ts'
import { NAMO } from '../../sections/chants/everyday.ts'
import { CHANT_GROUPS, type Chant, type ChantPart } from '../../sections/chants/types.ts'
import type { Both } from '../../sections/content.types.ts'
import type { TabProps } from '../../sections/types.ts'
import { Fold } from '../../shared/answer/Fold.tsx'
import { ThaiWay } from '../../shared/lens/LensNote.tsx'
import { usePageArt } from '../../systems/pageTheme.ts'
import { PlaceButton } from '../birth/Buttons.tsx'
import { Lines, Part, ShelfCard, ShelfDetail, ShelfIntro, Sources } from '../shelf/Shelf.tsx'
import { ChantSizeButtons, ChantText } from './ChantText.tsx'
import { clearChantAsk, peekChantAsk } from './handoff.ts'
import { CHANT_WORDS } from './words.ts'
import './chants.css'

/** With more parts than this, the meanings go in a fold, so the chant can be read through without a stop. */
const FEW_PARTS = 3

function ChantDetail({ c, go, onBack }: { c: Chant; go: TabProps['go']; onBack: () => void }) {
  const [lang] = useLang()
  const w = useWords(CHANT_WORDS)
  const t = (x: Both) => pick(x, lang)
  const long = c.parts.length > FEW_PARTS
  const heading = (p: ChantPart) => [p.title && t(p.title), p.times && t(p.times)].filter(Boolean).join(' · ')
  const means = (x: Both) => (
    <p className="chant-means">
      <strong>{w.means}</strong>: {t(x)}
    </p>
  )
  return (
    <ShelfDetail title={`${c.icon} ${t(c.names)}`} sub={t(c.about)} onBack={onBack}>
      <Part title={w.before}>
        <dl className="chant-facts">
          <dt>{w.rounds}</dt>
          <dd>{t(c.rounds)}</dd>
          <dt>{w.when}</dt>
          <dd>{t(c.when)}</dd>
          {c.prepare && (
            <>
              <dt>{w.prepare}</dt>
              <dd>
                <Lines items={c.prepare.map(t)} />
              </dd>
            </>
          )}
          {c.how && (
            <>
              <dt>{w.steps}</dt>
              <dd>
                <ol>
                  {c.how.map((s) => (
                    <li key={s.en}>{t(s)}</li>
                  ))}
                </ol>
              </dd>
            </>
          )}
        </dl>
      </Part>
      <Part title={w.theChant}>
        <ChantSizeButtons />
        {c.namo && (
          <>
            <h4>{w.first}</h4>
            <ChantText text={NAMO.text} />
          </>
        )}
        {c.parts.map((p, i) => (
          <div key={i} className="chant-part">
            {(heading(p) || (c.namo && i === 0)) && <h4>{heading(p) || w.then}</h4>}
            <ChantText text={p.text} sound={p.sound} />
            {!long && means(p.means)}
          </div>
        ))}
        {w.soundKey && <p className="small muted">{w.soundKey}</p>}
        {long && (
          <Fold title={w.meansEach}>
            <dl className="chant-meanings">
              {c.parts.map((p, i) => (
                <div key={i}>
                  <dt>{p.title && t(p.title)}</dt>
                  <dd>{t(p.means)}</dd>
                </div>
              ))}
            </dl>
          </Fold>
        )}
      </Part>
      {c.notes && (
        <Part title={w.notes}>
          <Lines items={c.notes.map(t)} />
        </Part>
      )}
      {c.places.length > 0 && (
        <Part title={w.where}>
          <div className="birth-places">
            {c.places.map((id) => (
              <PlaceButton key={id} id={id} go={go} />
            ))}
          </div>
        </Part>
      )}
      <Sources sources={c.sources} />
    </ShelfDetail>
  )
}

export default function ChantsPage({ go }: TabProps) {
  usePageArt(null)
  const [lang] = useLang()
  const w = useWords(CHANT_WORDS)
  const t = (x: Both) => pick(x, lang)
  // Places to pray, Your birthday and the vows page can ask for one chant to be open.
  const [open, setOpen] = useState<string | null>(peekChantAsk)
  useEffect(clearChantAsk, [])
  const show = (id: string | null) => {
    setOpen(id)
    window.scrollTo({ top: 0 })
  }
  const chant = open ? chantById(open) : undefined
  if (chant)
    return (
      <div className="shelf-page chants-page">
        <ChantDetail c={chant} go={go} onBack={() => show(null)} />
      </div>
    )
  return (
    <div className="shelf-page chants-page">
      <ShelfIntro pose="book" cowAlt={w.cowAlt} title={w.title} notice={w.notice}>
        <p>{w.intro}</p>
        <ThaiWay />
      </ShelfIntro>
      {CHANT_GROUPS.map((g) => (
        <section key={g} className="chant-group">
          <h3>{w.group[g]}</h3>
          <div className="shelf-cards">
            {CHANTS.filter((c) => c.group === g).map((c) => (
              <ShelfCard key={c.id} title={`${c.icon} ${t(c.names)}`} text={t(c.about)} tags={[]} onOpen={() => show(c.id)} />
            ))}
            {g === 'everyday' && <ShelfCard title={`🎂 ${w.birthdayTitle}`} text={w.birthdayText} tags={[]} onOpen={() => go('birthday')} />}
          </div>
        </section>
      ))}
      <Part title={w.otherTitle}>
        <p>{w.otherText}</p>
        <div className="chant-links">
          {LINKED_CHANTS.map((c) => (
            <a key={c.id} className="chant-link" href={c.source.url} target="_blank" rel="noreferrer">
              <strong>{t(c.names)}</strong>
              <span className="small">{w.readAt(c.source.by)} ↗</span>
            </a>
          ))}
        </div>
      </Part>
      <p>
        <button type="button" className="btn secondary chant-btn" onClick={() => go('vows')}>
          {w.toVows}
        </button>
      </p>
    </div>
  )
}

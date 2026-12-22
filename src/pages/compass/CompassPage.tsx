// Feng shui compass (羅盤, J9). Answer first (J18, J20): one card that finds the direction (the
// phone's compass, or a direction typed in) and then turns into the house reading; where the
// reading is taken from and when the home was built sit behind Adjust; the star chart and the full
// reading are behind "Why?", and how to hold the phone, front and back, the 24 directions and when
// the compass reads wrong each fold up. Every reading comes from the Flying Stars art's own code
// (src/sections/compass/reading.ts).
import { typedYear } from '../../i18n/years.ts'
import { useId, useMemo, useState } from 'react'
import { useLang, type Lang } from '../../i18n/lang.ts'
import { useWords } from '../../core/text/t.ts'
import { usePageArt } from '../../systems/pageTheme.ts'
import { usePersonChart } from '../../people/usePerson.ts'
import { useLens } from '../../shared/lens/lens.ts'
import { lensLabel } from '../../shared/lens/lensLabel.ts'
import { AdjustRow, ChoiceList } from '../../shared/answer/AdjustRow.tsx'
import { Fold } from '../../shared/answer/Fold.tsx'
import NumberInput from '../../shared/NumberInput.tsx'
import ReadingView from '../../reading/ReadingView.tsx'
import type { TabProps } from '../../sections/types.ts'
import { ShelfIntro } from '../shelf/Shelf.tsx'
import { openHouseChart } from '../house/links.ts'
import { facingFrom, roundHalf, sittingFrom, type Stance } from '../../sections/compass/heading.ts'
import { MountainRing, NatalGrid } from '../../sections/compass/chart.tsx'
import { allMountains, houseAnswer, houseSections, mansionWords, measureNote, mountainOf, palaceName, periodFor, saveHouse, sectorWords, type HouseAnswer, type Palace } from '../../sections/compass/reading.ts'
import type { CompassWindow } from '../../sections/compass/sensor.ts'
import { Elsewhere } from './Elsewhere.tsx'
import { useCompass } from './useCompass.ts'
import { COMPASS_WORDS } from './words.ts'
import type { CompassWords } from './words.types.ts'
import './compass.css'
import { AskAi } from '../../shared/askai/AskAi.tsx'

/** A bearing as people read it: "180°", "172.5°". */
const deg = (n: number) => `${Math.round(n * 10) / 10}°`
const STANCES: Stance[] = ['front', 'back']
/** "south-east" as a heading: "South-east". Thai has no capitals, so it is unchanged. */
const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1)

/** The compass face: the luopan ring turned so that it lines up with the world, and a fixed mark for where the top of the phone points. */
function Dial({ heading }: { heading: number }) {
  return (
    <div className="compass-dial">
      <span className="compass-pointer" aria-hidden="true" />
      <div className="compass-rose" style={{ transform: `rotate(${180 - heading}deg)` }}>
        <MountainRing facing={heading} size={240} />
      </div>
    </div>
  )
}

function FindCard({ stance, setStance, onUse, win, condo }: { condo: boolean; stance: Stance; setStance: (s: Stance) => void; onUse: (facing: number) => void; win?: CompassWindow }) {
  const [lang] = useLang()
  const w = useWords(COMPASS_WORDS)
  const c = useCompass(win)
  const [typing, setTyping] = useState(false)
  const [typed, setTyped] = useState(180)
  const titleId = useId()
  const failed = c.status === 'none' || c.status === 'denied' || c.status === 'relative'
  const showTyping = typing || failed
  const mountains = useMemo(() => allMountains(lang), [lang])
  const typedFacing = facingFrom(typed, stance)
  const typedM = mountainOf(typed, lang)
  const line = (h: number) => {
    const m = mountainOf(h, lang)
    const front = mountainOf(facingFrom(h, stance), lang)
    const back = mountainOf(sittingFrom(facingFrom(h, stance)), lang)
    return { m, front, back }
  }
  const live = c.status === 'live' && c.heading !== null ? line(c.heading) : null
  const status = c.status === 'asking' ? w.asking : c.status === 'waiting' ? w.waiting : c.status === 'denied' ? w.denied : c.status === 'none' ? w.none : c.status === 'relative' ? w.relative : null
  return (
    <section className="card compass-card" aria-labelledby={titleId}>
      <h3 id={titleId}>🧭 {condo ? w.findTitleCondo : w.findTitle}</h3>
      <p className="small">{(condo ? w.holdShortCondo : w.holdShort)[stance]}</p>
      {live && c.heading !== null ? (
        <div className="compass-live">
          <Dial heading={c.heading} />
          <div className="compass-read">
            <p className="compass-big">{w.pointing(live.m.dir, live.m.slice, deg(c.heading))}</p>
            <p className="compass-term">
              <span className="cn">{live.m.zh}</span> {live.m.pinyin} · {live.m.code}
            </p>
            <p>{w.gives(live.front.dir, live.back.dir)}</p>
            {!c.flat && <p className="compass-warn small" role="status">{w.tilt}</p>}
            {c.calibrate && <p className="compass-warn small" role="status">{w.calibrate}</p>}
            <p className="compass-actions">
              <button
                type="button"
                className="btn"
                onClick={() => {
                  const h = c.heading
                  if (h === null) return
                  c.stop()
                  onUse(roundHalf(facingFrom(h, stance)))
                }}
              >
                {w.useThis}
              </button>
            </p>
          </div>
        </div>
      ) : (
        <>
          {status && (
            <p className={`small${failed ? ' compass-warn' : ''}`} role="status">
              {status}
            </p>
          )}
          <p className="compass-actions">
            {c.status !== 'asking' && c.status !== 'waiting' && (
              <button type="button" className={failed ? 'btn secondary' : 'btn'} onClick={c.start}>
                {c.status === 'idle' ? w.start : w.startAgain}
              </button>
            )}
            {!showTyping && (
              <button type="button" className="btn secondary" onClick={() => setTyping(true)}>
                {w.typeInstead}
              </button>
            )}
          </p>
        </>
      )}
      {showTyping && (
        <div className="compass-typed">
          <h4>{w.typeTitle}</h4>
          <ChoiceList label={w.typedIsLabel} options={STANCES.map((id) => ({ id, label: w.typedIs[id] }))} value={stance} onChange={setStance} />
          <label className="compass-field">
            <span>{w.degreesLabel}</span>
            <NumberInput min={0} max={359.5} step={0.5} size={7} value={typed} onValue={setTyped} />
            <span className="small muted">{w.degreesHelp}</span>
          </label>
          <label className="compass-field">
            <span>{w.pickLabel}</span>
            <select value={typedM.index} onChange={(e) => setTyped(mountains[Number(e.target.value)].centre)}>
              {mountains.map((m) => (
                <option key={m.index} value={m.index}>
                  {w.mountainOption(m.dir, m.slice, m.zh, deg(m.from), deg(m.to))}
                </option>
              ))}
            </select>
          </label>
          <p>{w.typedGives(mountainOf(typedFacing, lang).dir, deg(typedFacing), mountainOf(sittingFrom(typedFacing), lang).dir)}</p>
          <p className="compass-actions">
            <button type="button" className={failed || c.status === 'idle' ? 'btn' : 'btn secondary'} onClick={() => onUse(roundHalf(typedFacing))}>
              {w.useThis}
            </button>
          </p>
        </div>
      )}
    </section>
  )
}

function AnswerCard({ a, condo, w, lang, name, onAgain, onSave, saved, go }: { a: HouseAnswer; condo: boolean; w: CompassWords; lang: Lang; name: string; onAgain: () => void; onSave: () => void; saved: string | null; go: (tab: string) => void }) {
  const titleId = useId()
  const places = (ps: Palace[]) => w.places(ps.map((p) => palaceName(p, lang)))
  const title = (condo ? w.answerTitleCondo : w.answerTitle)(a.facing.dir, deg(a.facingDeg))
  const busy = a.money.filter((p) => !a.touchy.includes(p))
  return (
    <section className="card compass-answer" aria-labelledby={titleId} data-ask>
      <h3 id={titleId}>🧭 {title}</h3>
      <p>
        {w.answerBack(a.sitting.dir)}{' '}
        <span className="compass-term">
          <span className="cn">{a.sitting.zh}山{a.facing.zh}向</span> · {a.facing.code}
        </span>
      </p>
      <ul className="compass-lines">
        {busy.length > 0 && <li>{w.moneyLine(places(busy))}</li>}
        {a.touchy.length > 0 && <li>{w.touchyLine(places(a.touchy))}</li>}
        {a.money.length === 0 && <li>{w.moneyNone(places([a.work]))}</li>}
        <li>{w.restLine(places(a.rest))}</li>
        {a.quiet.length > 0 && <li>{w.quietLine(places(a.quiet))}</li>}
        {a.resting.map((x) => (
          <li key={x}>{x}</li>
        ))}
      </ul>
      {a.formations.length > 0 && (
        <p>
          <b>{w.layout}:</b>{' '}
          {a.formations.map((f, i) => (
            <span key={f.id}>
              {i > 0 && ' '}
              {f.name} <span className="compass-term cn">{f.zh}</span>
              {lang === 'th' ? ` ${f.text}` : `. ${f.text}`}
            </span>
          ))}
        </p>
      )}
      {a.fit ? (
        <p>
          {w.fit({ name, fits: a.fit.fits, group: a.fit.personGroup })} {w.fitFront(mansionWords(a.fit.front, lang))}
        </p>
      ) : (
        <p className="small" data-no-ask>
          {w.noPerson}{' '}
          <button type="button" className="btn secondary" onClick={() => go('people')}>
            {w.addDetails}
          </button>
        </p>
      )}
      {condo && <p className="small">{w.condoNote}</p>}
      {a.onLine && <p className="small compass-warn">{a.onLine}</p>}
      {saved && (
        <p className="small" role="status">
          {w.saved(saved)}
        </p>
      )}
      <p className="compass-actions">
        <button type="button" className="btn secondary" onClick={onAgain}>
          {w.measureAgain}
        </button>
        {saved ? (
          <button type="button" className="btn secondary" onClick={() => openHouseChart(go)}>
            {w.openChart}
          </button>
        ) : (
          <button type="button" className="btn secondary" onClick={onSave}>
            {w.saveHome}
          </button>
        )}
      </p>
      <AskAi title={title} people={a.fit ? undefined : []} />
    </section>
  )
}

function Why({ a, w, lang, sections }: { a: HouseAnswer; w: CompassWords; lang: Lang; sections: ReturnType<typeof houseSections> }) {
  const [sel, setSel] = useState<Palace>(a.facing.palace)
  const s = sectorWords(a, sel, lang)
  return (
    <>
      <p className="small">{w.gridHelp}</p>
      <div className="compass-why">
        <NatalGrid chart={a.chart} sectors={a.sectors} selected={sel} onPick={setSel} />
        <div className="compass-sector small" aria-live="polite" data-ask>
          <h4>{cap(palaceName(sel, lang))}</h4>
          <p>
            <b>{s.sentence}</b>
          </p>
          {s.suits.length > 0 && (
            <p>
              <b>{w.suits}:</b> {s.suits.join(lang === 'th' ? ' ' : '; ')}
            </p>
          )}
          {s.cures.map((x) => (
            <p key={x}>
              <b>{w.balance}:</b> {x}
            </p>
          ))}
          <AskAi title={cap(palaceName(sel, lang))} people={[]} />
        </div>
      </div>
      <p className="small">
        {a.method}
        <span className="compass-term"> {a.term}</span>
      </p>
      <ReadingView reading={{ system: 'flyingstars', headline: w.answerTitle(a.facing.dir, deg(a.facingDeg)), sections }} title={w.fullReading} />
    </>
  )
}

/** `win` lets the tests hand in a fake window with a made-up compass. */
export default function CompassPage({ go, win }: TabProps & { win?: CompassWindow }) {
  usePageArt(null)
  const [lang] = useLang()
  const w = useWords(COMPASS_WORDS)
  const lens = useLens()
  const { chart, name, person } = usePersonChart()
  const [stance, setStance] = useState<Stance>('front')
  const [yearText, setYearText] = useState('')
  const [condo, setCondo] = useState(false)
  const [facing, setFacing] = useState<number | null>(null)
  const [saved, setSaved] = useState<string | null>(null)
  const year = typedYear(yearText)
  const per = periodFor(year)
  const summary = w.summary({ condo, stance, year, from: per.from, to: per.to })
  const answer = useMemo(() => (facing === null ? null : houseAnswer(facing, per.period, lang, chart ?? null, year)), [facing, per.period, lang, chart, year])
  const sections = useMemo(() => (answer ? houseSections(answer, w.homeName, lang, chart ?? null) : []), [answer, w.homeName, lang, chart])
  return (
    <div className="shelf-page compass-page" data-ask-in={answer ? `${(condo ? w.answerTitleCondo : w.answerTitle)(answer.facing.dir, deg(answer.facingDeg))} · ${summary}` : undefined}>
      <ShelfIntro pose="compass" cowAlt={w.cowAlt} title={w.title} notice={w.notice}>
        <p>{w.intro}</p>
        {!lens.has('flyingstars') && <p className="small">{w.lensNote(lensLabel(lens.lens, lang))}</p>}
      </ShelfIntro>
      <AdjustRow summary={summary} title={w.adjustTitle}>
        <ChoiceList label={w.homeType} options={[{ id: 'house', label: w.house }, { id: 'condo', label: w.condo }]} value={condo ? 'condo' : 'house'} onChange={(v) => { setCondo(v === 'condo'); setSaved(null) }} />
        <ChoiceList label={w.stanceLabel} options={STANCES.map((id) => ({ id, label: (condo ? w.stanceCondo : w.stance)[id] }))} value={stance} onChange={setStance} />
        <label>
          {w.yearLabel}
          <input type="text" inputMode="numeric" placeholder={w.yearExample} value={yearText} onChange={(e) => setYearText(e.target.value.replace(/\D/g, '').slice(0, 4))} />
        </label>
        <p className="small">{year ? w.periodLine(per.from, per.to, per.period) : w.yearHelp(per.from, per.to)}</p>
      </AdjustRow>
      {answer ? (
        <AnswerCard
          a={answer}
          condo={condo}
          w={w}
          lang={lang}
          name={name}
          saved={saved}
          go={go}
          onAgain={() => {
            setFacing(null)
            setSaved(null)
          }}
          onSave={() => setSaved(saveHouse(person.id, answer, w.homeName, year, condo))}
        />
      ) : (
        <FindCard condo={condo} stance={stance} setStance={setStance} onUse={setFacing} win={win} />
      )}
      {answer && (
        <Fold main title={w.why} openTitle={w.whyOpen}>
          <Why key={`${answer.facingDeg}-${answer.period}`} a={answer} w={w} lang={lang} sections={sections} />
        </Fold>
      )}
      {answer && (
        <Fold key={answer.facingDeg} title={w.elsewhereTitle} className="world-fold">
          <Elsewhere facing={answer.facingDeg} />
        </Fold>
      )}
      <Fold title={w.howHoldTitle}>
        {w.howHold.map((p) => (
          <p key={p}>{p}</p>
        ))}
        <p className="small muted">{measureNote(lang, condo)}</p>
      </Fold>
      <Fold title={w.frontBackTitle}>
        {w.frontBack.map((p) => (
          <p key={p}>{p}</p>
        ))}
        <p className="compass-term">{w.frontBackTerm}</p>
      </Fold>
      <Fold title={w.mountainsTitle}>
        <p>{w.mountains}</p>
      </Fold>
      <Fold title={w.wrongTitle}>
        {w.wrong.map((p) => (
          <p key={p}>{p}</p>
        ))}
      </Fold>
    </div>
  )
}

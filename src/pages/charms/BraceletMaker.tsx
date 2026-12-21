// Make your own lucky bracelet (ROADMAP J2), answer first (J20): one card with the bracelet for the
// person chosen in the header (the stones, a picture of the bead ring, the bead count and length,
// and which wrist), with its choices behind Adjust and the rest folded: how to make it, which wrist
// and when in each tradition, and why these stones. The colours come only from the traditions in
// the choice of what to see (J16).
import { useMemo, useState } from 'react'
import { pick, useLang, type Lang } from '../../i18n/lang.ts'
import { useWords } from '../../core/text/t.ts'
import { ARTS, ORDER } from '../../arts/registry.ts'
import type { ArtId, CultureId } from '../../arts/ids.ts'
import type { ArtLuck } from '../../lucky/lucky.ts'
import { usePersonChart } from '../../people/usePerson.ts'
import { useLens, lensCultures } from '../../shared/lens/lens.ts'
import { cultureName } from '../../shared/lens/lensLabel.ts'
import { groupOfArt } from '../../systems/groups.ts'
import { STONES } from '../../sections/charms/data.ts'
import { CHARM_WISHES, type CharmWish, type StoneColour } from '../../sections/charms/types.ts'
import { BEAD_SIZES, FITS, MAKING_SOURCES, SPARE_BEADS, WRIST_MAX, WRIST_MIN, WRIST_START, WRIST_WAYS, type BeadSize, type Fit, type WristWay } from '../../sections/charms/braceletGuide.ts'
import type { Both, Source } from '../../sections/content.types.ts'
import { AdjustRow, ChoiceList } from '../../shared/answer/AdjustRow.tsx'
import { Fold } from '../../shared/answer/Fold.tsx'
import NumberInput from '../../shared/NumberInput.tsx'
import { Lines, Part, Pills, Sources } from '../shelf/Shelf.tsx'
import { BEAD_HEX, beadCounts, beadRing, braceletSize, leftOut, palette, pickStones, swatchColours, type StonePick } from './bracelet.ts'
import { CHARMS_WORDS } from './words.ts'
import './charms.css'

/** The lucky colours each chosen art gives the person. */
function useLucks(arts: readonly ArtId[]) {
  const result = usePersonChart()
  const view = result.view
  const lucks = useMemo(() => {
    if (!view) return null
    return ORDER.lucky.filter((a) => arts.includes(a)).map((a) => ARTS[a].lucky?.person?.(view.views) ?? null).filter((x): x is ArtLuck => !!x)
  }, [view, arts])
  return { lucks, name: result.name }
}

/** The cultures of a list of arts, each once, in the arts' order. */
const culturesOf = (arts: readonly ArtId[]): CultureId[] => [...new Set(arts.map((a) => groupOfArt(a)))]

/** The ring of beads, drawn as circles round a circle. */
function BeadRing({ picks, beads, label }: { picks: StonePick[]; beads: number; label: string }) {
  const ring = beadRing(beads, picks.length)
  const r = 80
  const bead = Math.min(13, ((Math.PI * r) / beads) * 0.92)
  return (
    <svg className="bead-ring" viewBox="0 0 200 200" role="img" aria-label={label}>
      <circle className="bead-cord" cx="100" cy="100" r={r} fill="none" />
      {ring.map((s, i) => {
        const a = (2 * Math.PI * i) / beads - Math.PI / 2
        return <circle key={i} className="bead" cx={100 + r * Math.cos(a)} cy={100 + r * Math.sin(a)} r={bead} fill={BEAD_HEX[picks[s].colour]} />
      })}
    </svg>
  )
}

/** What one tradition says about the wrist and when. */
function WristWayView({ way, lang }: { way: WristWay; lang: Lang }) {
  const w = useWords(CHARMS_WORDS)
  const t = (x: Both) => pick(x, lang)
  return (
    <Part title={`${cultureName(way.culture, lang)}: ${t(way.wrist)}`}>
      <Lines items={way.detail.map(t)} />
      {way.when.length > 0 && (
        <>
          <h4>{w.whenHead}</h4>
          <Lines items={way.when.map(t)} />
        </>
      )}
    </Part>
  )
}

export function BraceletMaker({ onOpen }: { onOpen: (id: string) => void }) {
  const [lang] = useLang()
  const w = useWords(CHARMS_WORDS)
  const t = (b: Both) => pick(b, lang)
  const lens = useLens()
  const [wish, setWish] = useState<CharmWish | null>(null)
  const [wrist, setWrist] = useState<number>(WRIST_START)
  const [beadMm, setBeadMm] = useState<BeadSize>(8)
  const [fit, setFit] = useState<Fit>('close')

  const arts = useMemo(() => lens.arts.filter((a) => (ORDER.lucky as readonly ArtId[]).includes(a)), [lens.arts])
  const { lucks, name } = useLucks(arts)
  const pal = useMemo(() => palette(lucks ?? [], wish), [lucks, wish])
  const picks = useMemo(() => pickStones(STONES, pal, wish), [pal, wish])
  const out = useMemo(() => leftOut(STONES, pal), [pal])
  const size = braceletSize(wrist, beadMm, fit)
  const counts = beadCounts(size.beads, picks.length)

  // Which wrist: the traditions in the choice of what to see, or all of them when none has a source.
  const lensWays = WRIST_WAYS.filter((x) => lensCultures(lens.lens).includes(x.culture))
  const ways = lensWays.length ? lensWays : WRIST_WAYS
  const colourName = (c: StoneColour) => w.colours[c]
  const traditions = (list: readonly ArtId[]) => w.list(culturesOf(list).map((c) => cultureName(c, lang)))
  const sources: Source[] = [...MAKING_SOURCES, ...ways.flatMap((x) => x.sources)]
  const parts = picks.map((p, i) => w.beadsOf(counts[i], t(p.stone.names), colourName(p.colour)))

  return (
    <>
      <p>{w.makerIntro}</p>
      <AdjustRow className="shelf-adjust" title={w.maker} summary={w.makerSummary(wish && w.wish[wish], size.wristCm, beadMm)}>
        <div className="shelf-filters">
          <Pills label={w.forWhat} options={CHARM_WISHES.map((id) => ({ id, label: w.wish[id] }))} value={wish} onChange={setWish} />
          <label className="bracelet-field">
            {w.wristLabel}
            <NumberInput value={wrist} min={WRIST_MIN} max={WRIST_MAX} step={0.5} onValue={setWrist} />
            <span className="small muted">{w.wristHelp}</span>
          </label>
          <ChoiceList label={w.beadLabel} options={BEAD_SIZES.map((mm) => ({ id: String(mm), label: w.mm(mm) }))} value={String(beadMm)} onChange={(v) => setBeadMm(Number(v) as BeadSize)} />
          <ChoiceList label={w.fitLabel} options={(Object.keys(FITS) as Fit[]).map((id) => ({ id, label: w.fit[id] }))} value={fit} onChange={setFit} />
        </div>
      </AdjustRow>

      <section className="card bracelet-card">
        <h3>{w.braceletFor(name)}</h3>
        <p className="small muted">{lucks === null ? w.noChart : lucks.length ? w.fromArts(traditions(lucks.map((l) => l.art))) : w.noArts}</p>
        {picks.length ? (
          <div className="bracelet-answer">
            <BeadRing picks={picks} beads={size.beads} label={w.ringAlt(size.beads, w.list(parts))} />
            <div className="bracelet-stones">
              <ul>
                {picks.map((p, i) => (
                  <li key={p.stone.id}>
                    <span className="bead-dot" style={{ background: BEAD_HEX[p.colour] }} aria-hidden="true" />
                    <button type="button" className="bracelet-stone" onClick={() => onOpen(p.stone.id)}>
                      {parts[i]}
                    </button>
                    <span className="small muted bracelet-why">{[p.arts.length > 0 && w.luckyIn(traditions(p.arts)), p.fitsWish && w.fitsWish].filter(Boolean).join(' · ')}</span>
                  </li>
                ))}
              </ul>
              <p>{w.sizeLine(size)}</p>
              <p>
                <strong>{w.wristHead}:</strong> {w.wristAnswer(cultureName(ways[0].culture, lang), t(ways[0].wrist))}
                {ways.length > 1 && <span className="small muted"> {w.moreWays(ways.length - 1)}</span>}
              </p>
              {!lensWays.length && <p className="small muted">{w.noWristWay}</p>}
            </div>
          </div>
        ) : (
          <p className="muted">{w.noStone}</p>
        )}
        <p className="small muted">{w.belief}</p>
      </section>

      <Fold title={w.makeTitle}>
        <ol className="bracelet-steps">
          {w.makeSteps(size, SPARE_BEADS).map((s) => (
            <li key={s}>{s}</li>
          ))}
        </ol>
      </Fold>
      <Fold title={w.wristTitle}>
        {!lensWays.length && <p className="small muted">{w.noWristWay}</p>}
        {ways.map((x) => (
          <WristWayView key={x.culture} way={x} lang={lang} />
        ))}
      </Fold>
      {lucks && lucks.length > 0 && (
        <Fold title={w.whyTitle}>
          <p className="small muted">{w.whyIntro}</p>
          {lucks.map((l) => (
            <Part key={l.art} title={pick(l.title, lang)}>
              <Lines items={[
                `${w.luckyColours}: ${w.list(uniqueColours(l, false).map(colourName)) || w.noColours}`,
                `${w.avoidColours}: ${w.list(uniqueColours(l, true).map(colourName)) || w.noColours}`,
              ]} />
            </Part>
          ))}
          {out.length > 0 && (
            <Part title={w.stonesLeftOut}>
              <p>{w.list(out.map((s) => t(s.names)))}</p>
            </Part>
          )}
        </Fold>
      )}
      <Sources sources={dedupe(sources)} />
    </>
  )
}

/** The bead colours of one art's lucky (or avoided) rows, each once. */
function uniqueColours(l: ArtLuck, avoid: boolean): StoneColour[] {
  return [...new Set(l.rows.filter((r) => !!r.avoid === avoid).flatMap((r) => r.colours.flatMap((s) => swatchColours(s.name.en))))]
}

const dedupe = (list: Source[]): Source[] => list.filter((s, i) => list.findIndex((x) => x.url === s.url && x.title === s.title) === i)

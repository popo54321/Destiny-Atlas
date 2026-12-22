// Make your own lucky bracelet (ROADMAP J2), answer first (J20): one card with the bracelet for the
// person chosen in the header (the stones, a picture of the bead ring, the bead count and length,
// and which wrist), with its choices behind Adjust and the rest folded: how to make it, which wrist
// and when in each tradition, and why these stones. The colours come only from the traditions in
// the choice of what to see (J16). Each stone can be swapped (J33). The choices are kept by the page
// (CharmsPage.tsx), so opening a stone and coming back loses none of them.
import { useMemo, useState } from 'react'
import { pick, useLang, type Lang } from '../../i18n/lang.ts'
import { useWords } from '../../core/text/t.ts'
import { ARTS, ORDER } from '../../arts/registry.ts'
import type { ArtId, CultureId } from '../../arts/ids.ts'
import type { ArtLuck } from '../../lucky/lucky.ts'
import { usePersonChart } from '../../people/usePerson.ts'
import { useLens, lensCultures } from '../../shared/lens/lens.ts'
import { cultureName } from '../../shared/lens/lensLabel.ts'
import { Sheet } from '../../shared/sheet/Sheet.tsx'
import { ANSWER_WORDS } from '../../shared/answer/words.ts'
import { groupOfArt } from '../../systems/groups.ts'
import { STONES } from '../../sections/charms/data.ts'
import { CHARM_WISHES, type StoneColour } from '../../sections/charms/types.ts'
import { PRECIOUS, RULE_LINES, RULE_SOURCES, SOFT } from '../../sections/charms/braceletRules.ts'
import { BEAD_SIZES, FITS, MAKING_SOURCES, SPARE_BEADS, WRIST_MAX, WRIST_MIN, WRIST_WAYS, type BeadSize, type Fit, type WristWay } from '../../sections/charms/braceletGuide.ts'
import type { Both, Source } from '../../sections/content.types.ts'
import { AdjustRow, ChoiceList } from '../../shared/answer/AdjustRow.tsx'
import { Fold } from '../../shared/answer/Fold.tsx'
import NumberInput from '../../shared/NumberInput.tsx'
import { Lines, Part, Pills, Sources } from '../shelf/Shelf.tsx'
import { BEAD_HEX, alternatives, beadCounts, beadRing, birthPick, braceletSize, leftOut, palette, pickStones, swatchColours, withSwaps, wristWay, type Palette, type StonePick } from './bracelet.ts'
import type { MakerChoices } from './makerChoices.ts'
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
  return { lucks, name: result.name, personId: result.person.id, birth: view?.views.thaiPlanet ?? null }
}

const NO_SWAPS: Record<number, string> = {}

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

export function BraceletMaker({ choices, onChoices, onOpen }: { choices: MakerChoices; onChoices: (c: MakerChoices) => void; onOpen: (id: string) => void }) {
  const [lang] = useLang()
  const w = useWords(CHARMS_WORDS)
  const a = useWords(ANSWER_WORDS)
  const t = (b: Both) => pick(b, lang)
  const lens = useLens()
  const { wish, wrist, beadMm, fit } = choices
  const set = (c: Partial<MakerChoices>) => onChoices({ ...choices, ...c })
  const [swapping, setSwapping] = useState<number | null>(null)

  const arts = useMemo(() => lens.arts.filter((x) => (ORDER.lucky as readonly ArtId[]).includes(x)), [lens.arts])
  const { lucks, name, personId, birth } = useLucks(arts)
  const cultures = lensCultures(lens.lens)
  const thai = cultures.includes('thai')
  const indian = cultures.includes('indian')
  const rules = { birth: thai ? birth : null, indian }
  const pal = useMemo(() => palette(lucks ?? [], wish), [lucks, wish])
  const swapKey = [personId, lens.lens, wish].join('|')
  const swaps = choices.swaps.key === swapKey ? choices.swaps.by : NO_SWAPS
  const picks = withSwaps(STONES, pal, wish, pickStones(STONES, pal, wish, rules), swaps, rules)
  const swap = (by: Record<number, string>) => {
    set({ swaps: { key: swapKey, by } })
    setSwapping(null)
  }
  const options = swapping === null ? [] : alternatives(STONES, pal, wish, picks, swapping, rules)
  // The birth weekday's stone, when another chosen tradition avoids its colour.
  const skipped = rules.birth && !birthPick(STONES, pal, wish, rules.birth) ? birthPick(STONES, palette([], null), wish, rules.birth) : null
  const out = useMemo(() => leftOut(STONES, pal), [pal])
  const size = braceletSize(wrist, beadMm, fit)
  const counts = beadCounts(size.beads, picks.length)

  // Which wrist: the traditions in the choice of what to see, or all of them when none has a source.
  const lensWays = WRIST_WAYS.filter((x) => cultures.includes(x.culture))
  const ways = lensWays.length ? lensWays : WRIST_WAYS
  const { way, fits } = wristWay(ways, wish)
  const colourName = (c: StoneColour) => w.colours[c]
  const traditions = (list: readonly ArtId[]) => w.list(culturesOf(list).map((c) => cultureName(c, lang)))
  const stoneName = (id: string) => t(STONES.find((s) => s.id === id)!.names)
  const greyBlack = !!pal.avoid.get('grey')?.includes('thai')
  const sources: Source[] = [
    ...(rules.birth ? RULE_SOURCES.birth : []),
    ...(greyBlack ? [RULE_SOURCES.grey] : []),
    RULE_SOURCES.standIns,
    ...(indian ? [RULE_SOURCES.pairs] : []),
    ...MAKING_SOURCES,
    ...ways.flatMap((x) => x.sources),
  ]
  /** Why this stone, in one line. */
  const why = (p: StonePick) =>
    [
      p.role === 'swapped' && swapping === null && w.yourChoice,
      p.role === 'birth' && rules.birth && w.birthStone(rules.birth),
      p.role !== 'birth' && p.wishArts.length > 0 && wish ? w.wishColour(w.wish[wish], traditions(p.wishArts)) : p.role !== 'birth' && p.arts.length > 0 && w.luckyIn(traditions(p.arts)),
      p.fitsWish && wish && w.helpsWith(w.wish[wish]),
    ]
      .filter(Boolean)
      .join(' · ')
  const parts = picks.map((p, i) => w.beadsOf(counts[i], t(p.stone.names), colourName(p.colour)))

  return (
    <>
      <p>{w.makerIntro}</p>
      <AdjustRow className="shelf-adjust" title={w.maker} summary={w.makerSummary(wish && w.wish[wish], size.wristCm, beadMm)}>
        <div className="shelf-filters">
          <Pills label={w.forWhat} options={CHARM_WISHES.map((id) => ({ id, label: w.wish[id] }))} value={wish} onChange={(v) => set({ wish: v })} />
          <label className="bracelet-field">
            {w.wristLabel}
            <NumberInput value={wrist} min={WRIST_MIN} max={WRIST_MAX} step={0.5} onValue={(v) => set({ wrist: v })} />
            <span className="small muted">{w.wristHelp}</span>
          </label>
          <ChoiceList label={w.beadLabel} options={BEAD_SIZES.map((mm) => ({ id: String(mm), label: w.mm(mm) }))} value={String(beadMm)} onChange={(v) => set({ beadMm: Number(v) as BeadSize })} />
          <ChoiceList label={w.fitLabel} options={(Object.keys(FITS) as Fit[]).map((id) => ({ id, label: w.fit[id] }))} value={fit} onChange={(v) => set({ fit: v })} />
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
                    <button type="button" className="btn secondary bracelet-swap" aria-haspopup="dialog" aria-label={w.swapOf(t(p.stone.names))} onClick={() => setSwapping(i)}>
                      {w.swap}
                    </button>
                    <span className="small muted bracelet-why">{why(p)}</span>
                  </li>
                ))}
              </ul>
              {Object.keys(swaps).length > 0 && (
                <button type="button" className="btn secondary bracelet-back" onClick={() => swap({})}>
                  {w.swapBack}
                </button>
              )}
              {skipped && <p className="small muted">{w.birthSkipped(t(skipped.stone.names), colourName(skipped.colour), traditions(pal.avoid.get(skipped.colour) ?? []))}</p>}
              <p>{w.sizeLine(size)}</p>
              <p>
                <strong>{w.wristHead}:</strong> {fits || !way.onlyNote ? w.wristAnswer(cultureName(way.culture, lang), t(way.wrist)) : t(way.onlyNote)}
                {ways.length > 1 && <span className="small muted"> {w.moreWays(ways.length - 1)}</span>}
              </p>
              {!lensWays.length && <p className="small muted">{w.noWristWay}</p>}
            </div>
          </div>
        ) : (
          <p className="muted">{w.noStone}</p>
        )}
      </section>

      <Sheet open={swapping !== null && !!picks[swapping]} onClose={() => setSwapping(null)} title={swapping !== null && picks[swapping] ? w.swapTitle(t(picks[swapping].stone.names)) : ''} done={a.done} className="adjust-sheet">
        {options.length ? (
          <ul className="swap-options">
            {options.map((p) => (
              <li key={p.stone.id}>
                <button type="button" className="btn secondary" onClick={() => swap({ ...swaps, [swapping!]: p.stone.id })}>
                  <span className="bead-dot" style={{ background: BEAD_HEX[p.colour] }} aria-hidden="true" />
                  <span>
                    <strong>{t(p.stone.names)}</strong>
                    <span className="small muted">{[colourName(p.colour), why(p)].filter(Boolean).join(' · ')}</span>
                  </span>
                </button>
              </li>
            ))}
          </ul>
        ) : (
          <p>{w.swapNone}</p>
        )}
      </Sheet>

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
      <Fold title={w.whyTitle}>
        {lucks && lucks.length > 0 && (
          <>
            <p className="small muted">{w.whyIntro}</p>
            {lucks.map((l) => (
              <Part key={l.art} title={pick(l.title, lang)}>
                <Lines items={[...luckyLines(l, pal, lang), `${w.avoidColours}: ${w.list(avoidNames(l, lang)) || w.noColours}`, ...(l.art === 'thai' && greyBlack ? [t(RULE_LINES.greyBlack)] : [])]} />
              </Part>
            ))}
          </>
        )}
        {out.length > 0 && (
          <Part title={w.stonesLeftOut}>
            <p>{w.list(out.map((s) => t(s.names)))}</p>
          </Part>
        )}
        <Part title={w.notUsed}>
          <Lines items={[t(RULE_LINES.precious), t(RULE_LINES.soft), ...(indian ? [t(RULE_LINES.pairs)] : [])]} />
          <h4>{w.standInsTitle}</h4>
          <Lines items={Object.entries({ ...PRECIOUS, ...SOFT }).filter(([, x]) => x.length).map(([id, x]) => w.standIn(w.list(x.map(stoneName)), stoneName(id)))} />
        </Part>
      </Fold>
      <Sources sources={dedupe(sources)} />
    </>
  )
}

/** One line for each thing an art gives a colour for ("Money, luck and charm: pink"). A colour a chosen art avoids is not repeated here. */
function luckyLines(l: ArtLuck, pal: Palette, lang: Lang): string[] {
  return l.rows
    .filter((r) => !r.avoid)
    .map((r) => ({ r, names: r.colours.filter((c) => !swatchColours(c.name.en).every((x) => pal.avoid.has(x))).map((c) => pick(c.name, lang)) }))
    .filter((x) => x.names.length)
    .map(({ r, names }) => `${pick(r.occasion, lang)}: ${pick(CHARMS_WORDS, lang).list([...new Set(names)])}`)
}

/** The names of the colours an art says to avoid, each once. */
const avoidNames = (l: ArtLuck, lang: Lang): string[] => [...new Set(l.rows.filter((r) => r.avoid).flatMap((r) => r.colours.map((c) => pick(c.name, lang))))]

const dedupe = (list: Source[]): Source[] => list.filter((s, i) => list.findIndex((x) => x.url === s.url && x.title === s.title) === i)

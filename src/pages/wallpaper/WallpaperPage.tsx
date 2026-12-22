// The lucky wallpaper (ROADMAP J40): a phone background in the person's lucky colours, drawn on the
// device. Follows "What to see": only the chosen arts' colours are offered.
import { useCallback, useRef, useState } from 'react'
import { artNameIn } from '../../calendar/gooddays/types.ts'
import { useWords } from '../../core/text/t.ts'
import { tr, useLang } from '../../i18n/lang.ts'
import { thaiList } from '../../i18n/thai.ts'
import { Cow } from '../../mascot/Cow.tsx'
import { personLabel } from '../../people/people.ts'
import { usePersonChart } from '../../people/usePerson.ts'
import { useLens } from '../../shared/lens/lens.ts'
import { PictureBox } from '../../shared/picture/PictureBox.tsx'
import { usePageArt } from '../../systems/pageTheme.ts'
import { colourChoices, paintOf } from './colours.ts'
import { PATTERNS, drawWallpaper, wallpaperSize, type Pattern } from './draw.ts'
import { WALLPAPER_WORDS } from './words.ts'
import './wallpaper.css'

/** A phone is held in the hand: touch, and a narrow side under 600 points. */
const isPhone = () => Math.min(screen.width, screen.height) < 600 && matchMedia('(pointer: coarse)').matches

interface WallpaperProps {
  /** The colours, in one string, so the same ones never draw it again. */
  hexes: string
  pattern: Pattern
  seed: number
  withCow: boolean
  width: number
  height: number
  alt: string
}

/** The picture itself, drawn afresh when a choice changes. */
function Wallpaper({ hexes, pattern, seed, withCow, width, height, alt }: WallpaperProps) {
  const cow = useRef<HTMLDivElement>(null)
  const make = useCallback(async () => {
    const { imageOf, pngOf } = await import('../../shared/picture/draw.ts')
    const svg = withCow ? cow.current?.querySelector('svg') : null
    return pngOf(drawWallpaper({ size: { width, height }, paint: paintOf(hexes.split(' ')), pattern, seed, cow: svg ? await imageOf(svg).catch(() => null) : null }))
  }, [hexes, pattern, seed, withCow, width, height])
  return (
    <>
      <div ref={cow} hidden>
        <Cow />
      </div>
      <PictureBox make={make} name="holy-moo-wallpaper.png" alt={alt} />
    </>
  )
}

export default function WallpaperPage() {
  usePageArt(null)
  const [lang] = useLang()
  const w = useWords(WALLPAPER_WORDS)
  const who = usePersonChart()
  const { arts } = useLens()
  const { chart: anyChart, unfilled } = who
  const chart = unfilled ? undefined : anyChart
  const choices = chart ? colourChoices(chart, arts) : []
  const [chosen, setChosen] = useState('')
  const [pattern, setPattern] = useState<Pattern>('clouds')
  const [withCow, setWithCow] = useState(true)
  const [seed, setSeed] = useState(1)
  const pickOne = choices.find((c) => c.id === chosen) ?? choices[0]
  const phone = isPhone()
  const { width, height } = wallpaperSize(screen, devicePixelRatio, phone)

  const head = (
    <>
      <h2>🖼️ {w.title}</h2>
      <p>{w.intro}</p>
    </>
  )
  if (!chart || !pickOne)
    return (
      <div className="wallpaper-page">
        {head}
        <section className="card">
          <p>{chart ? w.noColours : w.needsDetails}</p>
          {!chart && <a className="btn" href="#people">{w.toDetails}</a>}
        </section>
      </div>
    )

  const names = pickOne.colours.map((c) => tr(c.name, lang))
  const groups = [...new Set(choices.map((c) => c.art))]
  return (
    <div className="wallpaper-page">
      {head}
      <p className="small muted">{w.workedOutFor(personLabel(who.person, who.index, lang))}</p>
      <section className="card wall-choices">
        <label className="wall-field">
          <b>{w.colours}</b>
          <select value={pickOne.id} onChange={(e) => setChosen(e.target.value)}>
            {groups.map((a) => (
              <optgroup key={a} label={artNameIn(a, lang)}>
                {choices.filter((c) => c.art === a).map((c) => (
                  <option key={c.id} value={c.id}>{tr(c.occasion, lang)}</option>
                ))}
              </optgroup>
            ))}
          </select>
        </label>
        <p className="small wall-swatches">
          {pickOne.colours.map((c) => (
            <span key={c.hex}>
              <span className="wall-dot" style={{ background: c.hex }} aria-hidden="true" /> {tr(c.name, lang)}
            </span>
          ))}
        </p>
        <p className="small muted">{w.coloursHelp}</p>
        <fieldset>
          <legend>{w.pattern}</legend>
          {PATTERNS.map((p) => (
            <button key={p} type="button" className={`person-chip${pattern === p ? ' active' : ''}`} aria-pressed={pattern === p} onClick={() => setPattern(p)}>
              {w.patterns[p]}
            </button>
          ))}
        </fieldset>
        <label className="wall-cow">
          <input type="checkbox" checked={withCow} onChange={(e) => setWithCow(e.target.checked)} /> {w.cow}
        </label>
        <button type="button" className="btn secondary" onClick={() => setSeed((n) => n + 1)}>{w.another}</button>
      </section>
      <section className="card">
        <Wallpaper hexes={pickOne.colours.map((c) => c.hex).join(' ')} pattern={pattern} seed={seed} withCow={withCow} width={width} height={height} alt={w.alt(w.patterns[pattern], lang === 'th' ? thaiList(names) : names.join(', '))} />
        <p className="small muted">{w.size(width, height, phone)}</p>
      </section>
      <details className="card">
        <summary>
          <h3>{w.howTitle}</h3>
        </summary>
        <ul>
          {w.how.map((x) => (
            <li key={x}>{x}</li>
          ))}
        </ul>
      </details>
      <p className="small muted">{w.belief}</p>
    </div>
  )
}

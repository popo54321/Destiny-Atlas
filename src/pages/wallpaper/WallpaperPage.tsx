// The lucky wallpaper (ROADMAP J40): a phone background in the person's lucky colours, drawn on the
// device. The person's own follow "What to see". The colours of festivals and
// of the days of the week (sets.ts, J107) stand apart from them and need no birth date.
import { useCallback, useRef, useState } from 'react'
import { artNameIn } from '../../calendar/gooddays/types.ts'
import { useWords } from '../../core/text/t.ts'
import { todayYmd } from '../../core/time/today.ts'
import { tr, useLang } from '../../i18n/lang.ts'
import { thaiList } from '../../i18n/thai.ts'
import { Cow } from '../../mascot/Cow.tsx'
import { personLuck } from '../../lucky/forPerson.ts'
import { personLabel } from '../../people/people.ts'
import { usePersonChart } from '../../people/usePerson.ts'
import { useFollowed } from '../../shared/lens/customs.ts'
import { shownOrigins, useLens } from '../../shared/lens/lens.ts'
import { PictureBox } from '../../shared/picture/PictureBox.tsx'
import { usePageArt } from '../../systems/pageTheme.ts'
import { Sources } from '../shelf/Shelf.tsx'
import { colourChoices, paintOf } from './colours.ts'
import { PATTERNS, drawWallpaper, wallpaperSize, type Pattern } from './draw.ts'
import { clashes, setsOn } from './sets.ts'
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
  const { arts, lens } = useLens()
  useFollowed()
  const { chart: anyChart, unfilled } = who
  const chart = unfilled ? undefined : anyChart
  const choices = chart ? colourChoices(chart, arts) : []
  const [chosen, setChosen] = useState('')
  const [tab, setTab] = useState<'mine' | 'sets' | null>(null)
  const [setId, setSetId] = useState('')
  const [day, setDay] = useState<number | null>(null)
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
  const now = todayYmd()
  const weekday = new Date(Date.UTC(now.year, now.month - 1, now.day)).getUTCDay()
  const sets = setsOn(now, shownOrigins(lens))
  const set = sets.find((x) => x.id === setId) ?? sets[0]
  // Someone without lucky colours of their own starts on the ones that need none.
  const view = tab ?? (pickOne ? 'mine' : 'sets')
  const colours = view === 'mine' ? pickOne?.colours : set.kind === 'week' ? [set.week[day ?? weekday]] : set.colours
  const thaiAvoid = chart && view === 'sets' && arts.includes('thai') ? personLuck(chart, ['thai'])[0]?.rows.find((r) => r.avoid) : undefined
  const clash = thaiAvoid && colours && clashes(colours, thaiAvoid.numbers![0]) ? tr(thaiAvoid.colours[0].name, lang) : null
  const names = colours?.map((c) => tr(c.name, lang)) ?? []
  const groups = [...new Set(choices.map((c) => c.art))]
  return (
    <div className="wallpaper-page">
      {head}
      <section className="card wall-choices">
        <fieldset>
          <legend>{w.whose}</legend>
          {(['mine', 'sets'] as const).map((v) => (
            <button key={v} type="button" className={`person-chip${view === v ? ' active' : ''}`} aria-pressed={view === v} onClick={() => setTab(v)}>
              {w[v]}
            </button>
          ))}
        </fieldset>
        {view === 'mine' && !pickOne && (
          <>
            <p>{chart ? w.noColours : w.needsDetails}</p>
            {!chart && <a className="btn" href="#people">{w.toDetails}</a>}
          </>
        )}
        {view === 'mine' && pickOne && (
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
        )}
        {view === 'sets' && (
          <label className="wall-field">
            <b>{w.setsLabel}</b>
            <select value={set.id} onChange={(e) => setSetId(e.target.value)}>
              {(['festival', 'week'] as const).map((kind) => (
                <optgroup key={kind} label={kind === 'festival' ? w.festivals : w.week}>
                  {sets.filter((s) => s.kind === kind).map((s) => (
                    <option key={s.id} value={s.id}>{tr(s.names, lang)}</option>
                  ))}
                </optgroup>
              ))}
            </select>
          </label>
        )}
        {view === 'sets' && set.kind === 'week' && (
          <label className="wall-field">
            <b>{w.day}</b>
            <select value={day ?? weekday} onChange={(e) => setDay(Number(e.target.value))}>
              {w.days.map((d, i) => (
                <option key={d} value={i}>{i === weekday ? w.today(d) : d}</option>
              ))}
            </select>
          </label>
        )}
        {colours && (
          <p className="small wall-swatches">
            {colours.map((c) => (
              <span key={c.hex}>
                <span className="wall-dot" style={{ background: c.hex }} aria-hidden="true" /> {tr(c.name, lang)}
              </span>
            ))}
          </p>
        )}
        {view === 'mine' && pickOne && <p className="small muted">{w.workedOutFor(personLabel(who.person, who.index, lang))} {w.coloursHelp}</p>}
        {view === 'sets' && <p className="small muted">{tr(set.note, lang)}</p>}
        {clash && <p className="small">{w.clash(clash)}</p>}
        <fieldset>
          <legend>{w.pattern}</legend>
          {PATTERNS.map((p) => (
            <button key={p} type="button" className={`person-chip${pattern === p ? ' active' : ''}`} aria-pressed={pattern === p} onClick={() => setPattern(p)}>
              {w.patterns[p]}
            </button>
          ))}
        </fieldset>
        {w.patternNotes[pattern] && <p className="small muted">{w.patternNotes[pattern]}</p>}
        <label className="wall-cow">
          <input type="checkbox" checked={withCow} onChange={(e) => setWithCow(e.target.checked)} /> {w.cow}
        </label>
        <button type="button" className="btn secondary" onClick={() => setSeed((n) => n + 1)}>{w.another}</button>
      </section>
      {colours && (
        <section className="card">
          <Wallpaper hexes={colours.map((c) => c.hex).join(' ')} pattern={pattern} seed={seed} withCow={withCow} width={width} height={height} alt={w.alt(w.patterns[pattern], lang === 'th' ? thaiList(names) : names.join(', '))} />
          <p className="small muted">{w.size(width, height, phone)}</p>
        </section>
      )}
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
      {view === 'sets' && <Sources sources={set.sources} />}
      <p className="small muted">{w.belief}</p>
    </div>
  )
}

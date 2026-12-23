// One culture's readings, answer first (ROADMAP J20): the culture's name, then one card with each
// art's main results side by side (TogetherCard), then one closed row per art that opens its full
// reading. The art views are drawn only when opened, so a long page costs nothing until wanted.
import { useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import type { ChartResult } from '../../chart/engine/chart.ts'
import { ART_VIEWS } from '../../arts/views.ts'
import { isLate } from '../../arts/load.ts'
import { groupText, readyArts, type GroupInfo } from '../../systems/groups.ts'
import { useLang, pick } from '../../i18n/lang.ts'
import { useNameEntry } from '../../arts/personData.ts'
import { systemText } from '../../systems/systems.ts'
import { GROUP_THEME, groupThemeStyle, themeStyle } from '../../systems/themes.ts'
import { groupHeadId } from '../../reading/headIds.ts'
import TogetherCard from './TogetherCard.tsx'
import { readTogether } from '../../systems/together.ts'
import type { ArtId } from '../../arts/types.ts'
import '../../systems/themes.css'
import './readings.css'
import { READINGS_PAGE_WORDS as W } from './words.ts'
import { Native } from '../../shared/Native.tsx'

/** One art's full existing view. */
function ArtView({ id, chart, name, personId }: { id: ArtId; chart: ChartResult; name?: string; personId: string }): ReactNode {
  const View = ART_VIEWS[id]
  return <View chart={chart} name={name} personId={personId} />
}

export default function GroupPage({
  group,
  chart,
  name,
  personId,
  focus,
  onFocused,
  only,
  extra,
  bare,
  elements,
}: {
  group: GroupInfo
  chart: ChartResult
  name?: string
  personId: string
  /** An art to open and scroll to once. */
  focus?: ArtId | null
  onFocused?: () => void
  /** Show only these of the culture's arts (the app-wide choice of what to see, ROADMAP J16). */
  only?: readonly ArtId[]
  /** Arts read in this culture's way too, though they sit with another (numerology under Thai). */
  extra?: readonly ArtId[]
  /** Leave out the culture's header and the card of main results. */
  bare?: boolean
  /** What to do with your elements: under the card that names them, for the culture that has Bazi. */
  elements?: ReactNode
}) {
  const [lang] = useLang()
  const g = groupText(group, lang)
  const onlyKey = only?.join(',')
  const extraKey = extra?.join(',') ?? ''
  const arts = useMemo(() => {
    const own = readyArts(group).filter((a) => !onlyKey || onlyKey.split(',').includes(a))
    return [...own, ...(extraKey ? (extraKey.split(',') as ArtId[]).filter((a) => !own.includes(a)) : [])]
  }, [group, onlyKey, extraKey])
  const [today] = useState(() => new Date())
  // The numerology names, as the numerology section reads them (the saved birth name, or the person's name).
  const entry = useNameEntry(personId)
  const birthName = entry.birth ?? name
  const { current, thai, y } = entry
  const together = useMemo(
    () => (bare ? null : readTogether(group.id, arts, chart, { today, personId, names: { birth: birthName, current, thai, y } }, lang)),
    [bare, group.id, arts, chart, today, personId, birthName, current, thai, y, lang],
  )

  // Every art starts closed; the one asked for (from the All systems page) starts open.
  const [opened, setOpened] = useState<ArtId[]>(() => (focus && arts.includes(focus) ? [focus] : []))
  const [seenFocus, setSeenFocus] = useState(focus)
  if (focus !== seenFocus) {
    setSeenFocus(focus)
    if (focus && arts.includes(focus) && !opened.includes(focus)) setOpened([...opened, focus])
  }
  const setOpen = (id: ArtId, open: boolean) => setOpened((prev) => (open ? (prev.includes(id) ? prev : [...prev, id]) : prev.filter((x) => x !== id)))
  // An art to scroll to once it is drawn open: the one asked for, or one tapped on the card above.
  const scrollTo = useRef<ArtId | null>(focus && arts.includes(focus) ? focus : null)
  const jump = (id: ArtId) => {
    scrollTo.current = id
    setOpen(id, true)
  }
  useEffect(() => {
    const id = scrollTo.current
    if (!id) return
    scrollTo.current = null
    document.getElementById(`art-${id}`)?.scrollIntoView?.({ behavior: 'smooth', block: 'start' })
  })
  // Forget the ask once it is shown.
  useEffect(() => {
    if (!focus) return
    if (arts.includes(focus)) scrollTo.current = focus
    onFocused?.()
  }, [focus, arts, onFocused])

  // A single art chosen in the header has no culture to compare with, so its notes are left out.
  const notes = !(only && arts.length === 1)

  return (
    <div className="group-page">
      {!bare && (
        <header id={groupHeadId(group.id)} tabIndex={-1} className="card group-head art-theme" style={groupThemeStyle(group.id)} data-art={GROUP_THEME[group.id]}>
          <h2>
            {pick(W).tradition(g.name)} <Native of={group.native} name={g.name} className="native" />
          </h2>
          <details className="read-origin small">
            <summary>{pick(W).whereFrom}</summary>
            {/* The culture's text is about its first arts; an art that came later brings its own. */}
            {!arts.every(isLate) && <p>{g.origin}</p>}
            {arts.filter(isLate).map((id) => (
              <p key={id}>{systemText(id, lang).origin}</p>
            ))}
          </details>
        </header>
      )}

      {together && together.arts.length > 0 && <TogetherCard group={g} together={notes ? together : { ...together, notes: [] }} onJump={(id) => jump(id as ArtId)} />}
      {arts.includes('bazi') && elements}

      {arts.map((id) => {
        const s = systemText(id, lang)
        const open = opened.includes(id)
        return (
          <section key={id} id={`art-${id}`} className={`art-section art-theme${open ? '' : ' closed'}`} style={themeStyle(id)} data-art={id} data-ask-in={s.name}>
            <div className="art-head">
              <h2>
                {s.name} <Native of={s.native.split(' · ')[0]} name={s.name} className="native" />
              </h2>
              <button className="btn secondary art-toggle" aria-expanded={open} aria-controls={`art-body-${id}`} onClick={() => setOpen(id, !open)}>
                {open ? pick(W).hide : pick(W).readFull}
              </button>
            </div>
            {open && (
              <div className="art-body" id={`art-body-${id}`}>
                <ArtView id={id} chart={chart} name={name} personId={personId} />
              </div>
            )}
          </section>
        )
      })}
    </div>
  )
}

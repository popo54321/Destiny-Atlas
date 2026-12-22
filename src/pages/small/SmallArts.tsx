// A small art as every page shows it (ROADMAP J98): a fold that says whose art it is, then the card,
// fetched on its own. SmallArtsBeside is the short row on Readings and Year ahead.
import { createElement, useEffect, useState } from 'react'
import type { CultureId } from '../../arts/ids.ts'
import { pick } from '../../i18n/lang.ts'
import { smallArtsBeside, type SmallArt, type SmallCard, type SmallCardProps, type SmallQuestion } from '../../sections/small/registry.ts'
import { Fold } from '../../shared/answer/Fold.tsx'
import { ORIGINS } from '../../systems/regions.ts'
import { SHORT_WORDS } from './shortWords.ts'
import './small.css'

/** The cards fetched on this visit, so one opens at once the second time. */
const loaded = new WeakMap<SmallArt['load'], SmallCard>()
async function fetchCard(load: SmallArt['load']): Promise<SmallCard> {
  const Card = await load()
  loaded.set(load, Card)
  return Card
}

/** The card itself. If its file can't be fetched, a line says so in its place and the page stays as it is. */
function Card({ load, me }: { load: SmallArt['load']; me: SmallCardProps | null }) {
  const w = pick(SHORT_WORDS)
  const [card, setCard] = useState(() => ({ Shown: loaded.get(load) ?? null }))
  const [failed, setFailed] = useState(false)
  const [tries, setTries] = useState(0)
  const waiting = !card.Shown
  useEffect(() => {
    if (!waiting) return
    let gone = false
    fetchCard(load).then(
      (Shown) => !gone && setCard({ Shown }),
      (why: unknown) => {
        if (!gone) setFailed(true)
        // A download that arrived broken: fetch good files, as ArtsReady does. Offline there is nothing to fetch.
        if (navigator.onLine) void import('../../install/androidUpdate.ts').then((m) => (m.isMissingFileError(why) ? m.repairMissingFiles() : false))
      },
    )
    return () => {
      gone = true
    }
  }, [load, waiting, tries])
  if (card.Shown) return createElement(card.Shown, me ?? ({} as SmallCardProps)) // no birth details: a card that needs none
  if (!failed) return <p className="small muted">…</p>
  return (
    <div role="alert">
      <p>{w.notLoaded}</p>
      <button
        type="button"
        className="btn secondary"
        onClick={() => {
          setFailed(false)
          setTries(tries + 1)
        }}
      >
        {w.tryAgain}
      </button>
    </div>
  )
}

/** One small art, folded. `me` is null while nobody's birth details give a chart. */
export function SmallArtFold({ art, me, className, startOpen }: { art: SmallArt; me: SmallCardProps | null; className?: string; startOpen?: boolean }) {
  const w = pick(SHORT_WORDS)
  const { load, needs } = art
  const ready = !needs.length || (me && (me.chart.input.time || !needs.includes('time')))
  // Fetched as soon as the page is up, so the fold opens at once and still opens later with no internet.
  useEffect(() => {
    void fetchCard(load).catch(() => {})
  }, [load])
  return (
    <Fold title={pick(art.name)} note={pick(art.note)} className={className} startOpen={startOpen}>
      <p className="small muted small-from">{w.from(pick(ORIGINS[art.origin].name), needs)}</p>
      {ready ? (
        <Card load={load} me={me} />
      ) : (
        <p>
          {w.missing(needs)} <a href="#people">{w.addBirth}</a>
        </p>
      )}
    </Fold>
  )
}

interface BesideProps {
  question: SmallQuestion
  /** The cultures the page shows. */
  cultures: readonly CultureId[]
  /** The page shows everything, so any people's small arts can stand here. */
  everything: boolean
  me: SmallCardProps
  /** Each fold is named `${prefix}-${art.id}`. */
  prefix: string
  /** Already open when its own culture is all that is chosen. */
  openAlone?: boolean
}

/** On Readings and Year ahead: at most two small arts for the question, and the way to the rest. */
export function SmallArtsBeside({ question, cultures, everything, me, prefix, openAlone = false }: BesideProps) {
  const w = pick(SHORT_WORDS)
  const alone = openAlone && cultures.length === 1
  return (
    <>
      {smallArtsBeside(question, cultures, everything).map((a) => (
        <SmallArtFold key={`${a.id}${alone}`} art={a} me={me} className={`${prefix}-${a.id}`} startOpen={alone} />
      ))}
      <p className="small-all" data-no-ask>
        <a href="#short">{w.seeAll}</a>
      </p>
    </>
  )
}

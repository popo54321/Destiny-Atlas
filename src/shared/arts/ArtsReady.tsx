// Holds a page back until the arts it needs are loaded (arts/loadParts.ts). While they come, the page
// shows its usual loading cow (the Suspense in App.tsx), so nothing half-empty is ever drawn. With only
// the first nine arts there is nothing to wait for and the page draws at once. If an art's files can't
// be fetched, a card says so above the page, and the page goes on with the other arts.
import { use, useEffect, type ReactNode } from 'react'
import type { ArtId } from '../../arts/ids.ts'
import { artsToWaitFor, isMissing, tryAgain, whyMissing } from '../../arts/loadParts.ts'
import { andList } from '../../core/text/index.ts'
import { pick, useLang } from '../../i18n/lang.ts'
import { thaiList } from '../../i18n/thai.ts'
import { systemText } from '../../systems/systems.ts'
import { ARTS_READY_WORDS } from './words.ts'

/**
 * The last wait for each set of arts, kept after it is over: React draws a page again when its wait
 * ends, and then wants the same promise asked for. Asked for a promise that is over, it goes straight on.
 */
const waited = new Map<string, Promise<void>>()

export default function ArtsReady({ arts, children }: { arts: readonly ArtId[]; children: ReactNode }) {
  const wait = artsToWaitFor(arts)
  const key = arts.join()
  if (wait) waited.set(key, wait)
  const last = waited.get(key)
  if (last) use(last)
  const missing = arts.filter(isMissing)
  return (
    <>
      {missing.length > 0 && <Missing arts={missing} />}
      {children}
    </>
  )
}

function Missing({ arts }: { arts: ArtId[] }) {
  const [lang] = useLang()
  const w = pick(ARTS_READY_WORDS, lang)
  const names = arts.map((a) => systemText(a, lang).name)
  const why = whyMissing(arts[0])
  useEffect(() => {
    // A download that arrived broken, or a new version since the page was opened: fetch good files.
    // Offline there is nothing to fetch.
    if (navigator.onLine) void import('../../install/androidUpdate.ts').then((m) => (m.isMissingFileError(why) ? m.repairMissingFiles() : false))
  }, [why])
  return (
    <div className="card arts-missing" role="alert">
      <p>{w.missing(lang === 'th' ? thaiList(names) : andList(names))}</p>
      <button type="button" className="btn secondary" onClick={() => tryAgain(arts)}>
        {w.tryAgain}
      </button>
    </div>
  )
}

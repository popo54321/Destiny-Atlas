// "App and updates" (at the foot of Settings, on every device; Home has a line that opens it): which version this is, a
// check for a new one, the update history, and the Android and iPhone downloads with the
// steps for each. Built like the same card in Po's Money Tracking and Tally apps.
import { useEffect, useState } from 'react'
import { pick, useLang } from '../i18n/lang.ts'
import { ANDROID_RELEASES_PAGE, LIVE_WEB_APP, ANDROID_APK_URL, showAndroidDownload } from './android.ts'
import type { ChangeEntry } from './changelog.ts'
import { applyUpdate, BUILD, buildDate, checkForUpdate, currentAppKind, type AppKind, type UpdateCheck } from './updates.ts'
import { INSTALL_WORDS as W } from './words.ts'
import { isNative, isStandalone } from './native.ts'
import { repairIfMissing } from './missingFile.ts'
import { downloadPeople } from '../people/people.ts'
import { savingData, storeApp, useOffline } from './offline.ts'
import { useNativeUpdate } from './useNativeUpdate.ts'

/** The card's id, for the line on Home that opens it. */
export const APP_CARD_ID = 'app-and-updates'

function onAndroidBrowser(): boolean {
  if (typeof window === 'undefined') return false
  return showAndroidDownload({
    userAgent: navigator.userAgent,
    standalone: isStandalone(),
    referrer: document.referrer,
  })
}

/** Whether every page is on this device, or how far that is. Nothing until the offline worker has answered. */
function OfflineLine() {
  const [lang] = useLang()
  const w = pick(W, lang)
  const s = useOffline()
  if (isNative() || s?.all) return <p className="small">✅ {w.offlineReady}</p>
  if (!s) return null
  const percent = s.percent ?? 0
  if (!s.resting) return <p className="small" role="status">{w.offlineStoring(percent)}</p>
  if (!savingData()) return <p className="small">{w.offlinePaused(percent)}</p>
  return (
    <p className="small">
      {w.offlineAsk(s.size ? Math.max(1, Math.round((s.size * (1 - percent / 100)) / 1e6)) : 0)}{' '}
      <button className="btn secondary" onClick={() => void storeApp(true)}>
        {w.offlineGet}
      </button>
    </p>
  )
}

interface Props {
  /** For tests: how the page is running, and whether it is an Android browser. */
  kind?: AppKind
  androidBrowser?: boolean
}

/** Whether the Android app has just updated itself: told once. */
function useJustUpdated(): boolean {
  const [updated, setUpdated] = useState(false)
  useEffect(() => {
    if (isNative()) void import('./androidUpdate.ts').then((m) => m.takeUpdatedNote() && setUpdated(true))
  }, [])
  return updated
}

export default function AppCard({ kind = currentAppKind(), androidBrowser = onAndroidBrowser() }: Props) {
  const [lang] = useLang()
  const w = pick(W, lang)
  const [check, setCheck] = useState<UpdateCheck | 'busy' | null>(null)
  const [history, setHistory] = useState(false)
  const [changes, setChanges] = useState<ChangeEntry[]>([])
  const kindText = kind === 'android' ? w.kindAndroid : kind === 'homeScreen' ? w.kindHomeScreen : w.kindWebsite
  const native = useNativeUpdate()
  const justUpdated = useJustUpdated()
  const runCheck = async () => {
    setCheck('busy')
    if (isNative()) {
      const m = await import('./androidUpdate.ts')
      const s = await m.checkNativeUpdate(true)
      setCheck(s === 'none' ? 'latest' : s === 'error' ? 'failed' : null)
      return
    }
    setCheck(await checkForUpdate())
  }

  /** The history is long, so it loads when first opened. */
  const toggleHistory = () => {
    setHistory(!history)
    if (!changes.length) import('./changelog.ts').then((m) => setChanges(m.CHANGELOG), repairIfMissing)
  }

  return (
    <section id={APP_CARD_ID} className="card app-card">
      <div>
      <h2>📲 {w.appAndUpdates}</h2>
      <p className="small">{w.youHave(buildDate(BUILD, lang), kindText)}</p>
      <p className="small muted">{w.updatesArriveByThemselves}</p>
      <OfflineLine />
      <div className="btn-row">
        <button className="btn" onClick={() => void runCheck()} disabled={check === 'busy'}>
          🔍 {check === 'busy' ? w.checking : w.checkForNewVersion}
        </button>
        <button className="btn secondary" onClick={toggleHistory} aria-expanded={history}>
          📜 {history ? w.hideUpdateHistory : w.updateHistory}
        </button>
      </div>
      {check === 'new' && (
        <p className="small app-card-status">
          {w.newVersionReady}{' '}
          <button className="btn" onClick={() => void applyUpdate()}>
            ✨ {w.updateNow}
          </button>
        </p>
      )}
      {justUpdated && <p className="small app-card-status">✨ {w.justUpdated}</p>}
      {native.state === 'downloading' && (
        <p className="small app-card-status" role="status">
          {w.downloadingUpdate(native.percent)}
        </p>
      )}
      {native.state === 'ready' && (
        <p className="small app-card-status">
          {w.newVersionReady}{' '}
          <button className="btn" onClick={() => void import('./androidUpdate.ts').then((m) => m.tryApplyNative(true))}>
            ✨ {w.updateNow}
          </button>
        </p>
      )}
      {native.state === 'needsApk' && (
        <p className="small app-card-status">
          {w.newAndroidAppNeeded}{' '}
          <button className="btn secondary" onClick={downloadPeople}>
            {w.savePeopleFirst}
          </button>
        </p>
      )}
      {check === 'latest' && <p className="small app-card-status">✅ {w.youHaveTheNewest}</p>}
      {check === 'failed' && <p className="small app-card-status">{w.couldNotCheck}</p>}
      {history && (
        <ol className="app-card-history">
          {changes.map((c, i) => {
            const t = c[lang]
            return (
              <li key={i}>
                <strong>{t.title}</strong> <span className="small muted">{buildDate({ time: `${c.date}T12:00:00+07:00`, commit: '' }, lang)}</span>
                <ul className="small">
                  {t.notes.map((n) => (
                    <li key={n}>{n}</li>
                  ))}
                </ul>
              </li>
            )
          })}
        </ol>
      )}
      </div>

      <div>
      <h3>{w.getTheApp}</h3>
      <div className="btn-row">
        <a className={`btn${androidBrowser ? '' : ' secondary'}`} href={ANDROID_APK_URL} download>
          🤖 {w.downloadForAndroid}
        </a>
        <a className="btn secondary" href={ANDROID_RELEASES_PAGE} target="_blank" rel="noreferrer">
          {w.androidPage} ↗
        </a>
        <a className="btn secondary" href={LIVE_WEB_APP} target="_blank" rel="noreferrer">
          {w.iphoneWebApp} ↗
        </a>
      </div>
      <p className="small muted">{w.androidSteps}</p>
      {!isNative() && <p className="small muted">{w.movingFromOldApp}</p>}
      <p className="small muted">{w.iphoneSteps}</p>
      </div>
    </section>
  )
}

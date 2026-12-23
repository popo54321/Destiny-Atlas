// At the top of Home and of the welcome screen, in the Android app only: this version can't update itself any further, so the new app
// has to be installed by hand, once. "Later" hides it for three days, never for good.
import { useState } from 'react'
import { KEYS, readJson, writeJson } from '../core/store/index.ts'
import { pick, useLang } from '../i18n/lang.ts'
import { downloadPeople } from '../people/people.ts'
import { ANDROID_APK_URL } from './android.ts'
import { isNative } from './native.ts'
import { useNativeUpdate } from './useNativeUpdate.ts'
import { INSTALL_WORDS } from './words.ts'

const THREE_DAYS = 3 * 86_400_000
/** Put off less than three days ago. A time still to come means the phone's clock was wrong, so it doesn't count. */
function putOff(): boolean {
  const since = Date.now() - Number(readJson<unknown>(KEYS.newApkLater, 0))
  return since >= 0 && since < THREE_DAYS
}

export default function NewApkCard() {
  const [lang] = useLang()
  const w = pick(INSTALL_WORDS, lang)
  const [later, setLater] = useState(putOff)
  const { state } = useNativeUpdate()
  if (!isNative() || state !== 'needsApk' || later) return null
  return (
    <section className="card" aria-labelledby="new-apk-title">
      <h2 id="new-apk-title">
        <span aria-hidden="true">📲 </span>
        {w.newApkTitle}
      </h2>
      <p>{w.newApkText}</p>
      <div className="btn-row">
        <button type="button" className="btn secondary" onClick={downloadPeople}>
          {w.savePeopleFirst}
        </button>
        <a className="btn" href={ANDROID_APK_URL} download>
          {w.newApkGet}
        </a>
        <button
          type="button"
          className="btn secondary"
          onClick={() => {
            writeJson(KEYS.newApkLater, Date.now()) // storage blocked: hidden for this visit
            setLater(true)
          }}
        >
          {w.newApkLater}
        </button>
      </div>
    </section>
  )
}

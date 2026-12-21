// The Settings page (ROADMAP J17): the language (moved here from the header), what to see
// (the same choices as the header's pill) and the "App and updates" card.
import { LANGS, pick, useLang } from '../i18n/lang.ts'
import { LensChoices } from '../shared/lens/LensSwitch.tsx'
import { LENS_WORDS } from '../shared/lens/words.ts'
import AppCard from '../install/AppCard.tsx'
import { APP_WORDS } from './words.ts'

export default function SettingsPage() {
  const [lang, setLang] = useLang()
  const w = pick(APP_WORDS, lang)
  const lw = pick(LENS_WORDS, lang)
  return (
    <div className="settings-page">
      <h2>{w.settings}</h2>
      <section className="card" aria-labelledby="settings-language">
        {/* Both names, so someone who can't read the language on screen still finds it. */}
        <h3 id="settings-language">Language · ภาษา</h3>
        <p className="small muted">{w.languageHelp}</p>
        <div className="settings-langs" role="group" aria-labelledby="settings-language">
          {LANGS.map((l) => (
            <button key={l.id} type="button" lang={l.id} className={`person-chip${lang === l.id ? ' active' : ''}`} aria-pressed={lang === l.id} onClick={() => setLang(l.id)}>
              {l.label}
            </button>
          ))}
        </div>
      </section>
      <section className="card" aria-labelledby="settings-lens">
        <h3 id="settings-lens">{lw.whatToSee}</h3>
        <p className="small muted">{lw.panelHelp}</p>
        <LensChoices lang={lang} />
      </section>
      <AppCard />
    </div>
  )
}

// The Settings page (ROADMAP J17): the language (moved here from the header), the years (พ.ศ. or ค.ศ.), what to see
// (the same choices as the header's pill) and the "App and updates" card.
import { LANGS, pick, useLang } from '../i18n/lang.ts'
import { eraYear, useYears } from '../i18n/years.ts'
import { useLens } from '../shared/lens/lens.ts'
import { RegionCard } from '../shared/thaiRegion/RegionChoice.tsx'
import { LensChoices } from '../shared/lens/LensSwitch.tsx'
import { LENS_WORDS } from '../shared/lens/words.ts'
import AppCard from '../install/AppCard.tsx'
import { APP_WORDS } from './words.ts'

export default function SettingsPage() {
  const [lang, setLang] = useLang()
  const lens = useLens()
  const [years, setYears] = useYears()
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
      <section className="card" aria-labelledby="settings-years">
        <h3 id="settings-years">{w.years}</h3>
        <p className="small muted">{w.yearsHelp}</p>
        <div className="settings-langs" role="group" aria-labelledby="settings-years">
          {(['be', 'ad'] as const).map((y) => (
            <button key={y} type="button" className={`person-chip${years === y ? ' active' : ''}`} aria-pressed={years === y} onClick={() => setYears(y)}>
              {eraYear(new Date().getFullYear(), lang, y)}
            </button>
          ))}
        </div>
      </section>
      <section className="card" aria-labelledby="settings-lens">
        <h3 id="settings-lens">{lw.whatToSee}</h3>
        <p className="small muted">{lw.panelHelp}</p>
        <LensChoices lang={lang} />
      </section>
      {lens.has('thai') && <RegionCard lang={lang} />}
      <AppCard />
    </div>
  )
}

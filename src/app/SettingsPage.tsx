// The Settings page (ROADMAP J17): the language (moved here from the header), the years (พ.ศ. or ค.ศ.), what to see
// (the same choices as the header's pill) and the "App and updates" card.
import { useEffect } from 'react'
import { Chips } from '../shared/answer/Chips.tsx'
import { pick, useLang } from '../i18n/lang.ts'
import { eraYear, useYears } from '../i18n/years.ts'
import { useLens } from '../shared/lens/lens.ts'
import { RegionCard } from '../shared/thaiRegion/RegionChoice.tsx'
import { LensChoices } from '../shared/lens/LensPanel.tsx'
import { LENS_WORDS } from '../shared/lens/words.ts'
import AppCard, { APP_CARD_ID } from '../install/AppCard.tsx'
import { clearAppCard, peekAppCard } from '../install/appCardAsk.ts'
import { goTo } from '../core/ui/goTo.ts'
import LangButtons from './LangButtons.tsx'
import { APP_WORDS } from './words.ts'

export default function SettingsPage() {
  const [lang] = useLang()
  const lens = useLens()
  const [years, setYears] = useYears()
  const w = pick(APP_WORDS, lang)
  const lw = pick(LENS_WORDS, lang)
  useEffect(() => {
    if (!peekAppCard()) return
    // After Arrived has given the focus to the page's own heading.
    const wait = setTimeout(() => {
      clearAppCard()
      goTo(APP_CARD_ID)
    })
    return () => clearTimeout(wait)
  }, [])
  return (
    <div className="settings-page">
      <h2>{w.settings}</h2>
      <section className="card" aria-labelledby="settings-language">
        {/* Both names, so someone who can't read the language on screen still finds it. */}
        <h3 id="settings-language">Language · ภาษา</h3>
        <p className="small muted">{w.languageHelp}</p>
        <LangButtons labelledBy="settings-language" />
      </section>
      <section className="card" aria-labelledby="settings-years">
        <h3 id="settings-years">{w.years}</h3>
        <p className="small muted">{w.yearsHelp}</p>
        <div className="settings-langs" role="group" aria-labelledby="settings-years">
          <Chips options={(['be', 'ad'] as const).map((id) => ({ id, label: eraYear(new Date().getFullYear(), lang, id) }))} value={years} onChange={setYears} />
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

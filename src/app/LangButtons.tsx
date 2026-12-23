// The two languages as buttons, on Settings and on the welcome screen.
import { LANGS, useLang } from '../i18n/lang.ts'

/** `labelledBy`: the id of the heading over them. */
export default function LangButtons({ labelledBy }: { labelledBy: string }) {
  const [lang, setLang] = useLang()
  return (
    <div className="settings-langs" role="group" aria-labelledby={labelledBy}>
      {LANGS.map((l) => (
        <button key={l.id} type="button" lang={l.id} className={`person-chip${lang === l.id ? ' active' : ''}`} aria-pressed={lang === l.id} onClick={() => setLang(l.id)}>
          {l.label}
        </button>
      ))}
    </div>
  )
}

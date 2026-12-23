// A tradition's or an art's name in its own script, small beside its name in the page's language.
// Nothing when it only repeats that name ("ไทย ไทย"), or when a Thai reader would get English letters
// ("ตะวันตก Western", "weton · dewasa").
import { useLang } from '../i18n/lang.ts'
import { termLang } from '../i18n/termLang.ts'

export function Native({ of, name, className = 'small' }: { of: string; /** The name it stands beside. */ name: string; className?: string }) {
  const [lang] = useLang()
  if (of === name || (lang === 'th' && /[A-Za-z]/.test(of))) return null
  return <span className={className} lang={termLang(of, lang)}>{of}</span>
}

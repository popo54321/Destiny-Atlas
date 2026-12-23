// The walking cow while a page, or a part of it, is on its way.
import { APP_WORDS } from '../app/words.ts'
import { pick, useLang } from '../i18n/lang.ts'
import { Cow } from '../mascot/Cow.tsx'

export function Loading() {
  const [lang] = useLang()
  return (
    <p className="moo-loading small">
      <Cow size={56} /> {pick(APP_WORDS, lang).loading}
    </p>
  )
}

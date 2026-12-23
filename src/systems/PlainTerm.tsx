// Small pieces for "everyday words first, the art's term after in small grey
// type", used by the Thai, Vedic and Western chart cards on the Readings page.
import type { ReactNode } from 'react'
import { useLang } from '../i18n/lang.ts'
import { termLang } from '../i18n/termLang.ts'

/** A heading or label: the plain words, with the term on its own line underneath. */
export function Head({ l }: { l: [string, string] }) {
  const [lang] = useLang()
  return (
    <>
      {l[0]}
      {l[1] ? <span className="small muted plain-term" lang={termLang(l[1], lang)}>{l[1]}</span> : null}
    </>
  )
}

/** The art's term after plain words, in small grey type. */
export function Note({ children }: { children: ReactNode }) {
  const [lang] = useLang()
  return <span className="small muted" lang={termLang(children, lang)}> {children}</span>
}

// The language the app is shown in: English or Thai, one choice kept in this
// browser. Thai is the default for anyone who has not chosen (Po, 16 December
// 2026); a saved choice always wins. Tests run in English, so their saved
// output stays the same. Any text with no Thai falls back to English.
import { KEYS, createStore, read, useStore, write } from '../core/store/index.ts'

export type Lang = 'en' | 'th'
export const LANGS: { id: Lang; label: string }[] = [
  { id: 'en', label: 'English' },
  { id: 'th', label: 'ไทย' },
]

/** The language before anyone chooses: Thai in the app, English under the tests. */
const DEFAULT_LANG: Lang = import.meta.env?.MODE === 'test' ? 'en' : 'th'

export function getLang(): Lang {
  const saved = read(KEYS.lang)
  return saved === 'th' || saved === 'en' ? saved : DEFAULT_LANG
}

/** Tells the page itself, for the browser and screen readers. */
const showLang = () => { if (globalThis.document) document.documentElement.lang = getLang() }
const store = createStore(getLang, KEYS.lang, showLang)

export function setLang(l: Lang): void {
  write(KEYS.lang, l) // if storage is blocked, the choice holds until reload
  showLang()
  store.notify()
}

export function useLang(): [Lang, (l: Lang) => void] {
  return [useStore(store, () => 'en'), setLang]
}

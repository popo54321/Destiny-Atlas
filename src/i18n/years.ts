// The years the app is shown in: พ.ศ. (BE in English) or ค.ศ. (AD), a choice of its own in
// Settings, apart from the language (Po, 22 December 2026). Until someone chooses, Thai shows
// พ.ศ. and English shows AD. In English the labels are AD, BC and BE, never CE or BCE (Po, the
// same day). Only what is shown changes: dates are kept and worked out in Western years.
import { KEYS, createStore, read, useStore, write } from '../core/store/index.ts'
import { getLang, useLang, type Lang } from './langChoice.ts'

export type Years = 'be' | 'ad'

/** How far ahead พ.ศ. counts: 2026 is 2569. */
const AHEAD = 543

const saved = (): Years | null => {
  const y = read(KEYS.years)
  return y === 'be' || y === 'ad' ? y : null
}
const store = createStore(saved)

export const getYears = (lang: Lang = getLang()): Years => saved() ?? (lang === 'th' ? 'be' : 'ad')

export function setYears(y: Years): void {
  write(KEYS.years, y)
  store.notify()
}

export function useYears(): [Years, (y: Years) => void] {
  const [lang] = useLang()
  const y = useStore(store, () => null)
  return [y ?? (lang === 'th' ? 'be' : 'ad'), setYears]
}

/** A Western year as the reader counts it: 2026, or 2569. */
export const yearIn = (year: number, lang: Lang = getLang()): number => (getYears(lang) === 'be' ? year + AHEAD : year)

/** "ค.ศ." and "พ.ศ.", "AD" and "BE". */
export const eraName = (years: Years, lang: Lang = getLang()): string => (lang === 'th' ? { be: 'พ.ศ.', ad: 'ค.ศ.' } : { be: 'BE', ad: 'AD' })[years]

/** A Western year with its label, in the years asked for: "พ.ศ. 2569", "AD 2026". Before AD 1: "3114 BC". */
export function eraYear(year: number, lang: Lang = getLang(), years: Years = getYears(lang)): string {
  const n = years === 'be' ? year + AHEAD : year
  if (n > 0) return `${eraName(years, lang)} ${n}`
  const before = 1 - year
  return lang === 'th' ? `${before} ปีก่อน ค.ศ.` : `${before} BC`
}

/**
 * A four-figure year as typed, in either count (2558 and 2015 are the same), or null while it is
 * not one yet. The app goes from 1800 to 2200, which is พ.ศ. 2343 to 2743, so the two never meet.
 */
export function typedYear(text: string): number | null {
  const y = Number(text)
  if (text.length !== 4 || !(y > 1000 && y < 3000)) return null
  return y >= 1800 + AHEAD ? y - AHEAD : y
}

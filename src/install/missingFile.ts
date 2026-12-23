// A part of the app that failed to load: how to know it, and fetching good files. The errors are the
// browser's own, so the words differ by browser (Chrome, Firefox, Safari, and Vite's for style sheets).
import { isNative } from './native.ts'

/** True for the browser's "could not load that part of the app" errors. */
export function isMissingFileError(e: unknown): boolean {
  return /dynamically imported module|Importing a module script failed|Unable to preload CSS|ChunkLoadError|Loading chunk/i.test(String((e as Error)?.message ?? e))
}

const KEY = 'holy-moo.update.repairedAt'
/** True once a minute, so a file that stays missing doesn't start repairs without end. */
function mayRepair(): boolean {
  try {
    if (Date.now() - Number(localStorage.getItem(KEY) ?? '0') < 60_000) return false
    localStorage.setItem(KEY, String(Date.now()))
    return true
  } catch {
    return false // no note can be kept, so it could go on for ever
  }
}

/**
 * After such an error: on the web, reload for the newest version, unless there is no internet to
 * fetch it with; in the Android app, go back to the files inside the APK. Any other error does nothing.
 */
export function repairIfMissing(e: unknown): void {
  if (!isMissingFileError(e) || (!isNative() && !navigator.onLine) || !mayRepair()) return
  if (isNative()) void import('./androidUpdate.ts').then((m) => m.repairMissingFiles()).catch(() => {})
  else location.reload()
}

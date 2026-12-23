// Installing Holy Moo as a phone or computer app.
// Chrome, Edge and Samsung Internet offer an install prompt (the
// beforeinstallprompt event); Safari on iPhone and iPad does not, so there the
// app shows the Share, then Add to Home Screen steps instead.
import { createStore, useStore } from '../core/store/index.ts'
import { isNative } from './native.ts'

interface InstallPromptEvent extends Event {
  prompt: () => Promise<void>
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>
}

let deferred: InstallPromptEvent | null = null
let installed = false

/** Called once at start-up: keeps the browser's install prompt for the button, and registers the offline worker. */
export function setUpInstall(win: Window = window): void {
  win.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault()
    deferred = e as InstallPromptEvent
    store.notify()
  })
  win.addEventListener('appinstalled', () => {
    installed = true
    deferred = null
    store.notify()
  })
  if (import.meta.env.PROD && 'serviceWorker' in navigator) {
    win.addEventListener('load', () => {
      navigator.serviceWorker.register('./sw.js').catch(() => {
        // No offline copy, but the app still works online.
      })
    })
  }
}

export type InstallState = 'installed' | 'prompt' | 'ios' | 'manual'

/** Which kind of help to show, from what the browser says about itself. */
export function installState(opts: { standalone: boolean; hasPrompt: boolean; userAgent: string; touchMac: boolean; installed?: boolean }): InstallState {
  if (opts.standalone || opts.installed) return 'installed'
  if (opts.hasPrompt) return 'prompt'
  if (/iPhone|iPad|iPod/.test(opts.userAgent) || opts.touchMac) return 'ios'
  return 'manual'
}

/** Opened from the home screen, not in a browser tab. iPhones say it in their own way. */
export const isStandalone = (): boolean => window.matchMedia?.('(display-mode: standalone)').matches || (navigator as Navigator & { standalone?: boolean }).standalone === true

function current(): InstallState {
  if (typeof window === 'undefined') return 'manual'
  if (isNative()) return 'installed'
  return installState({
    standalone: isStandalone(),
    hasPrompt: !!deferred,
    userAgent: navigator.userAgent,
    touchMac: /Macintosh/.test(navigator.userAgent) && navigator.maxTouchPoints > 1,
    installed,
  })
}

const store = createStore(current)

export function useInstallState(): InstallState {
  return useStore(store, () => 'manual')
}

/** Shows the browser's own install prompt. */
export async function promptInstall(): Promise<boolean> {
  if (!deferred) return false
  const e = deferred
  deferred = null
  await e.prompt()
  const { outcome } = await e.userChoice
  store.notify()
  return outcome === 'accepted'
}

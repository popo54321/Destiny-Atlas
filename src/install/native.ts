// The Android app (Capacitor, HANDOVER "Android app"): what differs from the web app, set up once
// at start-up. Outside links open in the phone's browser, files are handed to Android's share
// sheet, and printing uses Android's print window (android/.../PrinterPlugin.java).
import { Capacitor, registerPlugin } from '@capacitor/core'

/** True inside the Android app; false in a browser and on an iPhone home screen. */
export const isNative = (): boolean => Capacitor.isNativePlatform()

const Printer = registerPlugin<{ print: (o: { title: string }) => Promise<void> }>('Printer')

/** Opens an address in the phone's browser (the app itself shows only Holy Moo's own pages). */
export async function openOutside(url: string): Promise<void> {
  const { Browser } = await import('@capacitor/browser')
  await Browser.open({ url })
}

/** True for a link that leaves the app: http or https, on another host than the app's own. */
export function leavesApp(href: string, appOrigin: string): boolean {
  try {
    const u = new URL(href, appOrigin)
    return (u.protocol === 'http:' || u.protocol === 'https:') && u.origin !== appOrigin
  } catch {
    return false
  }
}

/** Saves a text file and offers it through Android's share sheet (Files, Drive, email…). */
export async function shareTextFile(filename: string, text: string): Promise<void> {
  const { Filesystem, Directory, Encoding } = await import('@capacitor/filesystem')
  const { Share } = await import('@capacitor/share')
  const { uri } = await Filesystem.writeFile({ path: filename, data: text, directory: Directory.Cache, encoding: Encoding.UTF8 })
  await Share.share({ title: filename, files: [uri] }).catch(() => {
    // The person closed the share sheet.
  })
}

/** Offers a text through Android's share sheet, so it can go straight into a chat app. */
export async function shareText(text: string): Promise<void> {
  const { Share } = await import('@capacitor/share')
  await Share.share({ text }).catch(() => {
    // The person closed the share sheet.
  })
}

/** The same for a file that isn't text, such as a picture. */
export async function shareFile(filename: string, blob: Blob): Promise<void> {
  const { Filesystem, Directory } = await import('@capacitor/filesystem')
  const { Share } = await import('@capacitor/share')
  const data = await new Promise<string>((resolve, reject) => {
    const r = new FileReader()
    r.onload = () => resolve(String(r.result).split(',')[1] ?? '')
    r.onerror = () => reject(r.error)
    r.readAsDataURL(blob)
  })
  const { uri } = await Filesystem.writeFile({ path: filename, data, directory: Directory.Cache })
  await Share.share({ title: filename, files: [uri] }).catch(() => {
    // The person closed the share sheet.
  })
}

/** Called once from main.tsx in the Android app. */
export function setUpNative(): void {
  document.documentElement.classList.add('native-app')
  // Links to other sites: the phone's browser, not inside the app.
  document.addEventListener(
    'click',
    (e) => {
      const a = (e.target as Element | null)?.closest?.('a[href]') as HTMLAnchorElement | null
      if (!a || !leavesApp(a.href, location.origin)) return
      e.preventDefault()
      void openOutside(a.href)
    },
    true,
  )
  window.print = () => {
    void Printer.print({ title: document.title || 'Holy Moo' }).catch(() => {
      // No print window on this phone.
    })
  }
}

/** Opened from the home screen, not in a browser tab. iPhones say it in their own way. */
export const isStandalone = (): boolean => window.matchMedia?.('(display-mode: standalone)').matches || (navigator as Navigator & { standalone?: boolean }).standalone === true

// The "Download for Android" link: the APK that .github/workflows/android.yml builds
// and puts on a GitHub release (HANDOVER.md, "Android app").

/** The Android app's package id. Never change it: phones treat a new id as a different app. */
export const ANDROID_PACKAGE = 'io.github.popo54321.destinyatlas'

const RELEASES = 'https://github.com/popo54321/Destiny-Atlas/releases'

/** Always the newest release's APK. */
export const ANDROID_APK_URL = `${RELEASES}/latest/download/destiny-atlas.apk`

/** The page that lists every Android release. */
export const ANDROID_RELEASES_PAGE = `${RELEASES}/latest`

/** The live web app, which iPhones add to the home screen. */
export const LIVE_WEB_APP = 'https://popo54321.github.io/Destiny-Atlas/'

/**
 * True in a browser on an Android phone or tablet, and not inside the installed app (opened
 * from the home screen, or by the Android app, which tells the page it came from
 * "android-app://" plus its package id). There the APK download is the main button in App
 * and updates.
 */
export function showAndroidDownload(opts: { userAgent: string; standalone: boolean; referrer: string }): boolean {
  if (!/Android/i.test(opts.userAgent)) return false
  if (opts.standalone) return false
  return !opts.referrer.startsWith(`android-app://${ANDROID_PACKAGE}`)
}

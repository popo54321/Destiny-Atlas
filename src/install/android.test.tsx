import { renderToString } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import AppCard from './AppCard.tsx'
import { ANDROID_PACKAGE, ANDROID_RELEASES_PAGE, ANDROID_APK_URL, LIVE_WEB_APP, showAndroidDownload } from './android.ts'
import capText from '../../capacitor.config.ts?raw'
import gradleText from '../../android/app/build.gradle?raw'
import stringsText from '../../android/app/src/main/res/values/strings.xml?raw'
import androidManifest from '../../android/app/src/main/AndroidManifest.xml?raw'
import extractionRules from '../../android/app/src/main/res/xml/data_extraction_rules.xml?raw'
import webManifestText from '../../public/manifest.webmanifest?raw'

const android = 'Mozilla/5.0 (Linux; Android 15) AppleWebKit/537.36 Chrome/131.0 Mobile Safari/537.36'
const iphone = 'Mozilla/5.0 (iPhone; CPU iPhone OS 18_1 like Mac OS X) AppleWebKit/605.1.15 Version/18.1 Mobile/15E148 Safari/604.1'
const desktop = 'Mozilla/5.0 (X11; Linux x86_64) Chrome/131.0 Safari/537.36'

describe('Download for Android', () => {
  it('is the main button only in an Android browser, not in the installed app', () => {
    expect(showAndroidDownload({ userAgent: android, standalone: false, referrer: '' })).toBe(true)
    expect(showAndroidDownload({ userAgent: android, standalone: false, referrer: 'https://www.google.com/' })).toBe(true)
    expect(showAndroidDownload({ userAgent: android, standalone: true, referrer: '' })).toBe(false)
    expect(showAndroidDownload({ userAgent: android, standalone: false, referrer: `android-app://${ANDROID_PACKAGE}/` })).toBe(false)
    expect(showAndroidDownload({ userAgent: iphone, standalone: false, referrer: '' })).toBe(false)
    expect(showAndroidDownload({ userAgent: desktop, standalone: false, referrer: '' })).toBe(false)
  })

  it('the App and updates card shows every download on every device, with the steps', () => {
    for (const kind of ['android', 'homeScreen', 'website'] as const) {
      const html = renderToString(<AppCard kind={kind} androidBrowser={false} />)
      expect(html).toContain('App and updates')
      expect(html).toContain('Download for Android')
      expect(html).toContain(ANDROID_APK_URL)
      expect(html).toContain(ANDROID_RELEASES_PAGE)
      expect(html).toContain(LIVE_WEB_APP)
      expect(html).toContain('install unknown apps')
      expect(html).toContain('Add to Home Screen')
      expect(html).toContain('Check for a new version')
      expect(html).toContain('Update history')
    }
    expect(renderToString(<AppCard kind="android" androidBrowser={false} />)).toContain('as the Android app')
  })

  it('makes the Android download the main button in an Android browser', () => {
    const main = /<a class="btn" href="[^"]*destiny-atlas\.apk"/
    expect(renderToString(<AppCard kind="website" androidBrowser />)).toMatch(main)
    expect(renderToString(<AppCard kind="website" androidBrowser={false} />)).not.toMatch(main)
  })

  it('uses the same package id as the Android build', () => {
    expect(capText).toContain(`appId: '${ANDROID_PACKAGE}'`)
    expect(gradleText).toContain(`applicationId "${ANDROID_PACKAGE}"`)
    expect(stringsText).toContain(`<string name="package_name">${ANDROID_PACKAGE}</string>`)
  })

  it('gives the Android app the same name as the web app, and its version from package.json', () => {
    const web = JSON.parse(webManifestText)
    expect(capText).toContain(`appName: '${web.name}'`)
    expect(stringsText).toContain(`<string name="app_name">${web.name}</string>`)
    expect(capText).toContain(`backgroundColor: '${web.background_color}'`)
    expect(gradleText).toContain('versionCode appVersionCode')
    expect(gradleText).toContain("keyAlias 'destiny-atlas'")
  })

  it('never lets Android copy the app’s data to Google’s cloud', () => {
    // Android 11 and older, and the cloud on every version.
    expect(androidManifest.match(/android:allowBackup="\w+"/g)).toEqual(['android:allowBackup="false"'])
    expect(androidManifest).not.toMatch(/fullBackupContent|backupAgent/)
    // Android 12 and newer: every place an app keeps data is left out, and nothing is put back in.
    expect(androidManifest).toContain('android:dataExtractionRules="@xml/data_extraction_rules"')
    const cloud = extractionRules.match(/<cloud-backup>([\s\S]*)<\/cloud-backup>/)![1]
    expect(cloud).not.toContain('<include')
    const places = ['root', 'file', 'database', 'sharedpref', 'external']
    for (const p of [...places, ...places.filter((x) => x !== 'external').map((x) => `device_${x}`)]) expect(cloud).toContain(`<exclude domain="${p}" path="." />`)
  })
})

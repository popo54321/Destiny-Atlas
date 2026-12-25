# Web app, Android app, offline and updates

## What it does

One set of web files runs as a website, as an iPhone or Android home-screen app, and inside the Android app. Everything works with no internet after the first visit (Po, 23 December 2026). Only updates, links to other sites and the full town search ask for it.

## Rules

- Every change must work in, and reach, both the web app and the Android app (Po, 17 December 2026).
- Never change the Android package id, `io.github.popo54321.destinyatlas`: Android treats a new id as a different app. `android.test.tsx` checks its three places.
- A new APK is needed only when `android/`, `capacitor.config.ts` or a Capacitor plugin changes. Then raise `version` and `config.minNativeVersion` in `package.json` together. (2.2.1 raised `version` alone: only the web address inside it changed.) Everyone has to install it by hand once.
- No Google or Apple registration and no app store (Po). What Google plans for 2027: `docs/phone-widget.md`.
- Nothing may ask an address on the internet but the town search and the app's own updates. `src/outside.test.ts` holds this. Fonts come from the app.
- Every change people notice gets an entry at the top of `src/install/changelog.ts`, in both languages (`updates.test.ts`).
- The store's name `destiny-atlas-v1` and `version.json`'s place outside it stay.

## The web app

- `public/manifest.webmanifest`: `start_url`, `scope` and `id` are `./`, so it works at any address. Icons come from `node scripts/make-icons.ts` (the cow's face); run it again after changing the cow.
- `src/install/InstallButton.tsx` uses the browser's own install question where there is one, and shows the steps on iPhone. On iPhone the home-screen app has a storage of its own, so people saved in Safari are moved once by file.
- **Desktop-site mode** (`src/install/phoneFix.ts`, first in `main.tsx`). A phone set to "Desktop site" lays the page out about 980 px wide. The app then sets the viewport to the phone's width, or zooms `<html>` and adds the class `phone-fix`. The build copies every top-level `@media (max-width: …px)` rule under that class (`scripts/phoneFixRules.ts`), so a new phone rule needs nothing extra. Tablets are left alone.

**The address.** The repository was renamed from Destiny-Atlas to holy-moo in December 2026. GitHub passes on old links to the repository and its releases, but not the web address: popo54321.github.io/Destiny-Atlas gives "not found". Never make a new repository with the old name, or those links and the APK download in old versions break. Android 2.2.0 and older ask the old address for updates (`LIVE_WEB_APP` is inside them), so they get none until 2.2.1 is installed by hand. A home-screen app from the old address keeps working with what it stored.

## Being found

- **Search and shared links.** Title, description and `og:` tags are in `index.html`, in Thai, the same for everyone, because chat apps don't run the page's script. Never put anything about the reader there (`found.test.ts`).

## Install as an app, offline

`public/sw.js` and `src/install/offline.ts`. The page is fetched fresh when there is internet and comes from the store when there isn't.

- Three seconds after a start the page tells the worker which build it is and which files it opened. The worker stores every file in `version.json`, two at a time at low priority, each checked by fingerprint: first what this phone already had or just opened, then the stored page, then the rest. The stored page changes only once the files it needs are in, so a cut-off update leaves the old copy whole. A cut-off store goes on by itself after 20 seconds, then 40 and so on, and at the next start, when the app is looked at again, or when the internet returns. The page also asks a new worker that is still waiting for its turn: once in about twelve runs the old worker kept it waiting, and the phone did not move over on that visit. `stored.json` in the store says which build and whether all of it is in. Older files go only when the single page open runs the stored build. The store is still called `destiny-atlas-v1`.
- Size: 359 files, 5.2 MB to download, 14.7 MB on the phone, the export worker, fonts and world towns included. A new file needs nothing: whatever the build writes is stored.
- With the browser's data saving on, only what was opened is stored. "App and updates" (Home and Settings) says how much the rest takes and has a button; after that, new versions come whole. iPhones don't tell a page about their data saving, so there all of it is fetched.
- "App and updates" says "Every page is on this device", or how far it is.
- It answers a page request only for the app's own page (`isAppPage`); any other address under it goes to the browser.
- `npm run offline` checks all of it before a release: one visit, then every page and art with no internet.

**The old test version.** `public/next/index.html` stands where /next/ was. It brings along people saved only there and opens the app. Keep it until the end of 2027. A phone may still hold `next:` keys and the cache `holy-moo-next-v1`; they are left alone.

## Fonts

`src/fonts/`, written by `scripts/fonts.py` (Python, by hand, with internet): Google's own files for Thai and Latin, and Noto Serif SC cut to the 1,829 Chinese and Japanese characters it has of those the app uses, in three parts. If `fonts.test.ts` fails, a text has a new character: run the script. `OFL.txt` is the licence. Korean letters come from the phone's own font, as before: Noto Serif SC has none.

## Start page, missing files, builds

- **`index.html`.** `#late` shows in both languages when the main file fails, or after 20 seconds without the app. In the Android app a downloaded version whose main file breaks is noted as bad and the app goes back to the APK's files by itself. The storage names in that script are `androidUpdate.ts`'s: change both.
- **Missing files (`src/install/missingFile.ts`).** One place knows the browsers' errors and repairs. For such an error `PageGuard` shows plain words, and "Try again" reloads, because React keeps a failed page.
- A page can also fail for its own reasons. `src/shared/PageGuard.tsx` then keeps the rest of the app working and offers "Reset this page's view", which clears that page's saved choices and nothing a person typed. `src/core/ui/lazyPage.ts` reloads once for a page file that is gone after a deploy; with session storage blocked it never reloads by itself.
- **Builds (`vite.config.ts`).** The stamp is a script in `index.html`, not in the code. `chunkImportMap` puts an import map in `index.html`, so a changed file no longer renames the files that import it. Safari before 16.4 has no import maps, but could not start the app before either (it stops at the code's lookbehind patterns). The libraries are one file, `libs`.
- In an effect, never return what `scrollIntoView` gives: newer Chromium returns a promise and React crashes on it.

## Android app

A Capacitor app: the built web app is inside the APK, so it opens full screen and works offline from the first launch.

- **Version.** `package.json`'s `version` gives the APK's `versionName`, and `versionCode` = major × 10000 + minor × 100 + patch (2.0.0 = 20000). The old Chrome-shell app had codes 1 and 2, so 2.0.0 installs over it. `config.minNativeVersion` is the oldest APK the current web files run in.
- **Signing.** The same key as before, from the secrets `ANDROID_KEYSTORE_BASE64` (a PKCS12 `.p12` file as base64) and `ANDROID_KEYSTORE_PASSWORD`, with the alias `destiny-atlas` and the key password the same as the keystore's. Its SHA-256 fingerprint is `0B:B7:3B:8D:A7:E4:19:46:D7:6F:2A:CB:24:0A:CD:32:D1:F6:4B:D4:D2:36:0E:C7:26:54:49:2C:85:2C:D5:9B`; the workflow prints it, and a phone only installs over the old app if it matches. **Keep a backup of the `.p12` and its password outside GitHub.** If it is lost, no update can install over the app. To make a new key (only if it is ever lost): `keytool -genkeypair -keystore destiny-atlas.p12 -storetype PKCS12 -alias destiny-atlas -keyalg RSA -keysize 2048 -validity 10000 -dname "CN=Destiny Atlas"`, then `base64 -w0 destiny-atlas.p12 | gh secret set ANDROID_KEYSTORE_BASE64` and `gh secret set ANDROID_KEYSTORE_PASSWORD`.
- **`android/`** is the Capacitor project (made with `npx cap add android`). Kept in git: the Gradle files, `AndroidManifest.xml`, `MainActivity.java`, `PrinterPlugin.java`, and the icons and splash screens in `res/` (drawn from `public/icons/`; the adaptive icon's background is the maskable icon's pink, `#FDE3EA`). Not kept: `app/src/main/assets/public` and the other files `npx cap sync android` writes.
- **`.github/workflows/android.yml`** builds a signed APK on pull requests that touch `android/`, `capacitor.config.ts`, `package.json`, the lock file or the workflow. On `main` it builds only a version that has no release yet, runs the tests, and publishes `android-v<version>` with `destiny-atlas.apk` and the notes in `.github/android-release-notes.md`. `npm run android` builds and copies the app into `android/` on a computer with Android Studio.
- **Its own updates** (`src/install/androidUpdate.ts`). At start and when the app comes back (at most every 30 minutes) it reads the live `version.json`. A later build that runs in this APK is downloaded to `web/<build>/`, six files at a time; files that didn't change are copied. It switches when the app is in the background or was opened in the last 15 seconds, or at once from "Update now".
- Every downloaded or copied file is checked by size and fingerprint before a version is started. A version that starts but draws nothing in 20 seconds is given up at once. One that merely never confirmed (the app was closed in that moment) still gets a second try, or good versions would be thrown away. Unfinished downloads of other versions are removed.
- **What differs inside the app (`src/install/native.ts`, set up in `main.tsx`).** No service worker and no install button (the app is installed). Links to other sites open in the phone's browser (`@capacitor/browser`). `download()` in `src/core/text/download.ts` hands the file to Android's share sheet (`@capacitor/filesystem`, `@capacitor/share`), because a WebView can't download a file made in the page. `window.print()` calls `PrinterPlugin.java`, which opens Android's print window for the page (with "Save as PDF"). Use `isNative()` for any other difference.
- **When a new APK is needed**, `NewApkCard.tsx` says so at the very top of Home in the Android app: install by hand once, saved people stay, save them to a file first, "Later" for three days (`holy-moo.newApkLater`, not in the people file). It stands above the welcome screen too.
- `ANDROID_APK_URL` (`src/install/android.ts`) always gives the newest release.

**No cloud backup** (Po, 23 December 2026; version 2.2.0).
`allowBackup="false"` stops the cloud on every version and phone-to-phone moves on 11 and older. `dataExtractionRules` leaves everything out of the cloud on 12 and newer; there is no device-transfer part, which Android reads as allowed, so a direct move still works where the phone's maker allows it. A test fails if either changes.
- A phone with 2.1.0: works on with the version it has, keeps its people, gets no more updates, and says in "App and updates" that a new app has to be installed by hand.
- **Copies Google already has from 2.1.0.** Android's page on Auto Backup (developer.android.com/identity/data/autobackup) says only the newest copy is kept, up to 25 MB, that people see the list in the Drive app, and that copies of a set-up no longer used "are automatically deleted after a period of inactivity". It does not say that switching backup off deletes a copy. Google's help page (support.google.com/android/answer/2819582) offers a person "Delete all data", which removes the device backup of every app. So don't promise that old copies are gone.

## App and updates

`src/install/AppCard.tsx`, on Home and in Settings. It says which version runs and how, checks for a new one, shows the update history and holds the download links and steps. The build's stamp is in `index.html` and in `version.json`, with the version, `minNative` and every file's size and fingerprint. `sw.js` never answers for `version.json`.

## Limits: only a real phone can show

Installing the APK over an older one, the reminders, the printer window, the share sheet, a direct move between two phones, and an iPhone's home-screen app. The list to go through is in `docs/last-check.md`.

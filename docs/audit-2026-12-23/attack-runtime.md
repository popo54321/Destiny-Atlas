# Attack: updates and offline, races and strain, privacy

Tried on copies of `dist` (commit 2288435) on port 4400, set up like GitHub Pages (`/Destiny-Atlas/`, `max-age=600`, 404 page), with three made-up later versions. The Android updater is the real `androidUpdate.ts` run in Node against a stand-in phone (files, disk size, network, app start); no real phone was used. Scripts: `audit/attack-runtime/` (`mk.py` makes later versions, `serve.cjs` serves them, `nat.mjs` is the phone).

**Can a person be left with a white page? Yes, in these cases:** the main file doesn't arrive (A3), a new version cut off half way and then offline (A4), a damaged file on the web (A5, needs a wrong file served as good) and a damaged download on Android (A6, A7). An ordinary deploy in the middle of a visit does not do it: that recovers with one reload.

## A. Updates and offline

| id | severity | where | what (seen) | fix | risk | size |
|---|---|---|---|---|---|---|
| A1 | bug-high | `public/sw.js:22-41`; words `src/install/words.th.ts:6`, HANDOVER 284 | "Works with no connection after the first visit" is not true. The worker stores only the files `index.html` names, not the page files that load later. Visit Home once, lose the connection, open Today, Calendar or Birth details: all three show "This page hit an error". Only pages opened before work. | After start-up, store the rest of the files from `version.json` in the background (14 MB, 3.9 MB of it the export worker: leave that out, or do it only once installed). Until then, a kind "needs the internet the first time" message. | medium: data use on mobile | 30-40 lines |
| A2 | bug-high | `src/shared/PageGuard.tsx:73`, `src/core/ui/lazyPage.ts` | After A1, "Try again" never works, even when back online, and leaving and coming back doesn't help. React keeps the failed load for the visit. Every page tried while offline stays broken until the whole page is reloaded, and an installed app has no reload button. The text also tells the person to send the error to whoever looks after the app. | For a failed load, "Try again" reloads the page; when offline say so in plain words. | low | 10-15 lines, 2 words in each language |
| A3 | bug-high | `index.html:33` | If the main file fails (404 or cut off), the page is white with no word on it: `#root` is empty and nothing watches it. | A short bilingual "loading / please reload" text inside `#root` (React replaces it), shown after some seconds, with a reload button. | low | 5-10 lines |
| A4 | bug-high | `public/sw.js:34-39` | A new `sw.js` whose main file is cut off: `cache.add` failures are swallowed, the new page is stored anyway and the old version's files are thrown away. Then offline: white page, though a good old copy was there before. | Store the script and style first and let it fail; put `./` and tidy up only when all needed files are in. | low | 5 lines |
| A5 | bug-low | `public/sw.js:82-96` | A wrong file served with status 200 is stored for good (stored copy first). Main file: white on every later visit, even with a healthy server. Page file: error box on every visit. Heals only with a build that changes that file's name. Needs a server fault, so rare. | Let a repair delete the stored built files before it reloads (see A8). | low | 5 lines |
| A6 | bug-high | `src/install/androidUpdate.ts:193,204` | The fingerprint in `version.json` is never checked on what was downloaded, only the size. `index.html` often keeps its size from build to build, because the hashed names are equally long. A same-size wrong `index.html`: two starts with a white page, then the build is skipped. A same-size wrong page file: accepted, stays on the phone. | Compare SHA-256 (`crypto.subtle`) before "ready"; delete and fetch again if wrong. | low | 10-15 lines |
| A7 | bug-low | `androidUpdate.ts:122-151` | If the main file of the version in use is damaged later, every start is white for good: the check for a bad start is itself inside that file. Only clearing the app's data helps, and that deletes the saved people. Rare. | A few lines in `MainActivity`: if the page hasn't said "started" in the last two starts, forget the saved path. Needs a new APK. | medium | 20 lines Java |
| A8 | bug-low | `androidUpdate.ts:262` | `isMissingFileError` misses the most common failure here. Pages have their own style files, and Vite then says "Unable to preload CSS for …". A damaged file ("SyntaxError") is missed too. So on Android the way back to the APK's files doesn't start, and on the web (from the code, not tried) the parts outside `lazyPage` (YourDay, SeasonCard, small arts) don't reload. | Add both messages, with a test. | low | 2 lines |
| A9 | bug-high | `public/sw.js:68` | The stored page is never refreshed. `res.clone()` runs after the browser has begun to read the answer, so it throws "Response body is already used", unseen. After three visits on a new version the stored page was still the first one, so offline the app **goes back to the old version**. | Copy before `caches.open`: `const copy = res.clone()`, as line 91 already does. | low, but do A4 with it | 1 line |
| A10 | bug-low | `public/sw.js:35-39,100-102` | Old files are never tidied. Tidying runs only when `sw.js` itself changes (last: 17 December, 67 merges ago) or on the message `refresh`, which nothing sends. Three pages opened in three versions: 5.7, 11.4, 17 MB. | Send `refresh` after a new version has started, once A4 is fixed. | low | 3 lines |
| A11 | bug-low | `androidUpdate.ts:59,145` | Full disk: the app stays on its old version (good), but each later version leaves its own part-filled folder, never removed while the app stays old. Four versions, four folders. | On a failed download, or before a new one, remove folders other than the one in use and the wanted one. | low | 4 lines |

Fix together: A9 alone would make A4's white page more likely, since the stored page would then be newer than its stored files.

Held up: deploy in the middle of a visit (one reload, right page), two tabs on two versions, site going back to an older version (web follows, Android stays), web storage full, Android update cut off and taken up again, offline after an update, version 2.0.0 (keeps working, told to get the new APK), `repairMissingFiles` on Android.

## B. Races and strain

| id | severity | where | what (seen) | fix | risk | size |
|---|---|---|---|---|---|---|
| B1 | bug-low (privacy) | `src/shared/picture/PictureBox.tsx:16-37` | Tick "name", wait, untick, press Save at once: the saved picture **still has the name**. The old picture stays, with live buttons, until the new one is drawn (about 0.4 s at 6x slower). | Clear the picture when `make` changes, or tie it to the `make` it came from. | low: a short flicker | 2-3 lines |
| B2 | bug-low | `src/chart/PlaceSearch.tsx:24-37,66-70` | Type more letters, then pick a town from the list before the answer comes: 1 s later a list opens again under the empty box. Clearing the box does the same (from the code). | Abort the running search in the effect's clean-up. | low | 2 lines |
| B3 | bug-low | see below | Taps that freeze a slow phone for over half a second. | Do the work in steps (`useInSteps`), as Home does. | medium | per page |

B3 is the processor time of the longest single piece of work, times six (this machine was busy, so clock time would mislead). Runs vary by about a third.

| tap | ms |
|---|---|
| Open Year ahead; change its start month | 2,000-2,550; 2,090 |
| Calendar: next month; open; choose a year | 2,120; 640-990; 570 |
| Festivals: open; each year back or forward | 1,700; 880-1,760 |
| Good days: pick an art; Calendar button | 1,420-1,610; 1,230 |
| Readings: Everything, Western, By subject; open | 1,860, 1,110, 850; 640-1,170 |
| Ask AI (export): "This month"; first open | 2,240; up to 1,580 |
| Very first open of the app | 260-1,380 |

Good days took 3,800 ms once and under 110 ms twice, so treat its opening as unsettled. Today, Match and the other pages stayed under 500 ms.

Held up: 87 page changes 40-160 ms apart on a slow server, 15 fast Backs, about 1,000 random taps in three runs (pages, languages, people, choices) with no error. Export: 12 fast taps leave one worker, leaving the page stops it, changing the language or the second person midway did no harm. Memory over 200 page changes: 12.5 MB at the start, 24.5 at 100, 26.9 at 200, page elements steady at 689: no leak seen.

## C. Privacy

What leaves the phone in a tour of all 29 pages: Google Fonts (`fonts.googleapis.com`, `fonts.gstatic.com`; address and browser of the phone, no personal data), `version.json`, and **the town search**. Outside links carry `noreferrer`, except the APK download, which gives GitHub only the site's address. No link held a name or birthday.

| id | severity | where | what | fix | risk | size |
|---|---|---|---|---|---|---|
| C1 | bug-high | `src/chart/engine/places.ts:42`, against `src/people/profileWords.ts:16`, `profileWords.th.ts:15`, `src/app/words.th.ts:11`, `src/pages/home/quickWords*.ts` | The birth town typed on Birth details goes to `geocoding-api.open-meteo.com` at each pause, letters so far included. The same page says "nothing is sent anywhere", and the Thai footer says ไม่ส่งข้อมูลไปไหน on every page. The name and date are not sent. | Say it by the box ("the town you type is looked up at Open-Meteo") and correct the promises. Or ship a town list. | low | words only |
| C2 | bug-high | `android/app/src/main/AndroidManifest.xml:5` | `allowBackup="true"` with no rules: Android's own backup may copy the app's storage (people, dream diary, promises) to the person's Google account. The app says these "stay on this phone and are never sent anywhere". Read from the manifest, not tried on a phone. | Po's choice: turn backup off, or keep it (it helps with a new phone) and say so. If kept, leave out `files/web/`: one version is 14 MB and Android's limit is 25 MB. | medium: off means no automatic copy | 1 line, or a small rules file; new APK |
| C3 | bug-low | `src/pages/export/ExportPage.tsx:151` | The big file always holds the name (15 times in a one-year file) and its **file name does too**, with no tick for it. The short "one question" text above it leaves the name off by default. | Take the name out of the file name; perhaps the same tick. | low | 1 line |

Pictures: every one opened (Today, Good days, Good days by month, Match) had no name or birth detail with nothing ticked, and none in the file name.

Android permissions: internet, notifications, start after restart. All three are used, and the two the plugin adds needlessly are already removed.

Packages: `npm audit --omit=dev` finds 0. Seven findings (6 high, 1 moderate), all under `@capacitor/cli`, a build tool that never reaches a phone. `npm audit fix` updates `tar`; don't use `--force`, which would put in a 0.0.x `@capacitor/cli`.

## D. Can shrink

| id | severity | where | what | lines |
|---|---|---|---|---|
| D1 | debt-medium | `public/sw.js:6-21,32,62`, `install.ts:39-45`, `core/channel/`, `core/store/storage.ts`, `vite.config.ts` (`testVersionNames`), `build:next`, `App.tsx`, `SideBar.tsx`, `AppCard.tsx`, `android.ts` | The test version `next` was retired on 17 December; its code and tests are still in the worker and nine other places. Keep the live cache name and storage keys exactly as they are. | roughly 80-120 with tests (estimate) |
| D2 | debt-low | `src/install/android.ts:8-19,27`, `AppCard.tsx:144` | `REAL_APK_RELEASED` is always true, so the test APK address and its words are dead. | about 10 |

## Leave alone

- Trying a build twice before skipping it, and never saving the new path until it has started: this is what limits A6 to two bad starts.
- Not removing downloads newer than the running build at start-up: it lets a cut-off update go on. A11 should clear only the other leftovers.
- `lazyPage`'s single reload: it handles the usual deploy well.
- `version.json` kept out of the worker's cache.
- After a deploy the web page may be up to 10 minutes old (GitHub's `max-age=600`). A reload gets the new one.

## Not checked

- A real Android phone or iPhone, Android's backup in practice, the share sheet and printing.
- Pictures from the small arts, dreams and wallpaper: their code was read (names go through the same ticks), not opened.
- The full reading in the big export, two people in one export, and spans over a year.
- Other browsers than Chromium.

# Audit: flows (used like a person, Playwright, Chromium, http://localhost:4391/)

Commit 2288435. Every bug below was reproduced at least twice. (F15 was dropped: it did not come back on a second try.) Scripts are in `audit/flows/*.cjs` (`h.cjs` is the shared helper; `node <file>` runs one). File lines are in `wt/audit`.

## 1. Offline and loading (web app only; the Android app has its files inside)

| id | severity | where | what happens / should happen | fix | risk | size |
|---|---|---|---|---|---|---|
| F1 | bug-high | `public/sw.js:26` (precache), `install.ts:31` | Open the app once, go offline, open it again: Home itself shows "This page hit an error". The worker stores only index.html and the files it links to. HomePage and the other lazy files were fetched before the worker had control, so they are not stored. After a second visit Home works, but every page not opened before still fails. `install/words.ts:7,9` (en, th) and HANDOVER "Install as an app, offline" promise "works with no connection" after the first visit. Script `sw5.cjs`, with GitHub Pages' own `Vary` header. | In precache, also store the files listed in `version.json` (already lists every file with its hash). About 4.1 MB gzipped for all JS and CSS; the Home and place pages could go first and the rest after. | Medium: download size on a phone. Do it after load, a few at a time, and never fail the install for one file. | S-M |
| F2 | bug-high | `public/sw.js:68` | The stored page is never renewed. `caches.open().then(c => c.put('./', res.clone()))` clones after the browser has begun reading the response, so the clone throws and nothing says so. Test: put an "OLD BUILD" page in the cache, reload online twice, it is still "OLD BUILD". `sw.js` does not change between releases, so precache does not run again either: offline, a person gets the version from the day the worker was installed, and old `/assets/` files are never cleaned out. | Clone before the `caches.open` (`const copy = res.clone()`, as line 91 onwards already does) and `e.waitUntil` the put. Then run precache when the page's build has changed (the 'refresh' message at line 100 exists but nobody sends it). `sw.test.ts` uses a stand-in cache, so add a test that reads what was stored. | Low | S |
| F3 | bug-high | `core/ui/lazyPage.ts:28-32`, `shared/PageGuard.tsx` ("Try again"), `install/androidUpdate.ts:262` | If a page's file fails to load twice (weak signal), "Try again" can never work, and neither does leaving and coming back once online: `React.lazy` keeps the failure until the whole app is reloaded. `isMissingFileError` also misses Vite's "Unable to preload CSS for ..." message, so the repair does not start for it. When offline the import of `androidUpdate.ts` in PageGuard and ArtsReady fails too, as an uncaught error. Script `sw2.cjs`. | Make "Try again" reload when the error is a missing file; add "Unable to preload CSS" to the pattern; `.catch` the import. Consider plain words for "no connection" here (a words change, needs the writing skills). | Low | S |

## 2. Saved data

| id | severity | where | what happens / should happen | fix | risk | size |
|---|---|---|---|---|---|---|
| F4 | bug-high | `core/ui/lazyPage.ts:16,20,21` | Browser set to block all site data: every page is the error box ("denied"). `sessionStorage` is used without try/catch, also on the success path. With only `localStorage` blocked, everything works. Script `a.cjs`. | Wrap the three calls (the store's `storage.ts` way). | None | XS |
| F5 | bug-high | `core/store/createStore.ts`, and the caches in `people.ts`, `vows.ts`, `dreamDiary.ts`, `lens.ts`, `customs.ts`, `newArts.ts`, `reminders/settings.ts` | Two tabs (or the installed app and a browser tab): each keeps its own copy and writes the whole list back. Add a person in tab 1, only SWITCH person in tab 2: the new person is gone. The same with promises (ONE in tab 1, TWO in tab 2: only TWO is left) and with diary entries. No `storage` listener exists anywhere. | One `storage` listener in the store layer that drops the cache of the changed key and notifies. The stores need a shared "forget the cache" (they each have a `_reset...` for tests already). | Medium: a form being typed in the other tab redraws; test it. | M |
| F6 | bug-low | `people.ts:35` normaliseForm, `:205` importPeople | A people file (or saved data) with `name: null` makes the app a blank white page for good, on every reload, because the crash is above PageGuard. `date: null` crashes only Birth details. Needs a damaged or hand-edited file. | Make every form field the right type in `normaliseForm` (as `cleanVows` and `cleanEntries` do); it covers load and import. | Low | S |
| F7 | bug-low | `people.ts:227-228` | New phone: "Open people from a file" adds the saved people beside the empty example, and the app stays on the example, marked "me", with "the date is only an example". This is the way HANDOVER tells people to move to the iPhone or Android app. | When the only person is unfilled and unlocked, replace them and take the file's `activeId` and `meId`. | Low | S |
| F8 | bug-low | `people.ts:227` | Opening an older file puts older details over newer ones without a word (time 10:10 changed on 20 Dec went back to 09:31). Promises and diary entries keep the newer copy; people do not look at `updated`. | Same rule for people: the later `updated` wins. | Low; some may open a file to go back on purpose. | XS |
| F9 | bug-low | `core/store/storage.ts:73,99` | Storage full: people and promises look saved, then are gone after a reload, with no warning. The diary does warn (`dreamDiary.ts` save returns false). | Let `writeJson` return whether it was kept, and show one line on Birth details and Promises. New words needed. | Low | S |

## 3. Births, dates, midnight

| id | severity | where | what happens / should happen | fix | risk | size |
|---|---|---|---|---|---|---|
| F10 | bug-high | `chart/ChartForm.tsx:47` (no `max`), `arts/thai/thai.ts:248`, `arts/thai/moves.ts:94`, `arts/thai/export.ts:53` | Birth details takes a birth date after today without a warning (a slip such as 2570, or a baby on the way). Then Today (Thai choice, the default for Thai readers) and Planet moves (any choice) are the error box, and Export throws an uncaught "on is before birth". Home's own box already has `max`. | Give the field the same `max` as `QuickStart.tsx`; for dates already saved, guard `runningAge` with the app's own `core/time/age.ts` or `safe`. | Low | S |
| F11 | bug-low | same field, `min` | Birth years from 1800 are accepted, but 1800 and 1850 break Today, Clash year, Your birthday, Planet moves and Export (Thai lunar table starts at จ.ศ. 1250, about 1888). 1900 is fine. | `min` of 1900 or the table's first year for a birth. | None | XS |
| F12 | bug-low | Festivals, Calendar month, Good days, Best days by month, Year ahead, Readings, Ask AI on Export, Settings' year buttons | Page left open past midnight keeps the old day: on 1 January Festivals still says "Today: Omisoka". Home, Today and Planet moves do move on (`pages/today/useClock.ts`). Breaks the J74 rule for an installed app left open overnight. Found by running all 29 pages (`mid.cjs`), then these again. | One shared "today" hook beside `useClock`, that looks again when the page comes back into view, used by these pages. Do NOT remount `main`: half-typed forms would be lost. | Low | M |
| F13 | bug-low | `pages/chants/VowsPage.tsx:62` | Promise with only day and month chosen (no year): saved with "No date set" and what was picked is thrown away, no message. | Tell the form when the boxes are part-filled and stop the save. | Low | S |

## 4. Panels, back, keyboard, small things

| id | severity | where | what happens / should happen | fix | risk | size |
|---|---|---|---|---|---|---|
| F14 | bug-low | `App.tsx:63`, `app/back.ts` | Browser Back (Android Chrome, iPhone swipe) with "What to see" or the person panel open: the page behind changes and the panel stays open. With a day open on the Calendar, Back leaves the Calendar. In the Android app Back closes the panel first. | In `onMove`, close the newest panel and go forward again. | Medium: test both ways, and Forward. | S |
| F16 | bug-low | `lens/LensPanel.tsx`, `app/PersonAvatar.tsx` | Tab walks out of the open "What to see" panel into the page behind it; focus does not enter it on opening. Taking off a chip or "Keep only Thai" drops focus to the body. The person panel is the same. | Use what `Sheet.tsx` does for focus; add a small trap there for all. | Low | S |
| F17 | bug-low | `ProfilePage.tsx:39` | With several unnamed people the list says "Person 4", "Person 5", but the buttons and the delete question say "Remove Person" / "ลบ ไม่มีชื่อ": you cannot tell who goes. | Pass the index to `personLabel` when there is more than one. | None | XS |
| F18 | bug-low | `ProfilePage.tsx:49`, `people.ts:212` | A file that is not JSON shows the browser's own English ("Expected property name or '}' in JSON..."), in Thai too. | Catch the parse and use the "not a people file" words. | None | XS |
| F19 | bug-low | `VowsPage.tsx:177` | Half-written promise: gone if you leave the page. If you switch person while writing, it is saved under the new person. The diary keeps a draft per person. | Key the page by person; keep a draft as the diary does. | Low | S |
| F20 | bug-low | `pages/export/ExportPage.tsx:191`, `export/worker/client.ts` | Thai export: the progress line is English ("Bazi 八字 with the Chinese almanac 通勝: notes", "Header"). | Thai labels for the progress only, not the file. | Low | S |

## 5. Debt seen on the way

| id | severity | where | what | fix | risk | size |
|---|---|---|---|---|---|---|
| D1 | debt-medium | `public/sw.js`, `core/channel/channel.ts`, `core/store/storage.ts:19-64`, `install.ts` serviceWorkerUrl, `App.tsx` IS_NEXT, `SideBar.tsx`, `AppCard.tsx`, `vite.config.ts` testVersionNames, `.env.next`, `build:next` | The test version `next` was retired on 17 December, but its code runs through the store, the worker, the build and two test files. It makes the two riskiest files (storage, worker) harder to follow. | Take it out in one change. | Medium: keep the cache name `destiny-atlas-v1` and all key names. If a phone still has the old /next/ worker, that is a separate copy. | M |
| D2 | debt-low | `public/sw.js:100` | 'refresh' message: nothing sends it. | Use it for F2 or delete it. | None | XS |
| D3 | debt-low | `people.ts`, `vows.ts:41`, `dreamDiary.ts:22` | Same `newId` in three files; `now` in two. | One helper. | None | XS |

## Healthy (tried, no fault)

- First visit in both languages; date on Home, then the time; the note for a date-only person goes when the time comes in.
- Add, rename, lock, remove, save and open people. A locked person is never overwritten.
- Switching person live gives the same text as a fresh load on 26 pages (Everything, English); Readings was still loading when compared. The same for changing Thai to Thai + Japanese on 27 pages. No console errors.
- Language and years, all four pairs, on 11 pages: no year in the wrong count (Export in English with BE keeps one AD year).
- What to see: ticking all nine cultures, Everything, narrowing, Keep only, last one stays, customs with untick all and undo, new-art card add and not now.
- Addresses: old ones, wrong ones, odd characters and capitals all open Home; #chart opens Readings.
- Births 1900, 2049 (but for F10), 29 February, no time, Tromso, Svalbard, Kiribati, no longitude, a wrong time zone: 20 pages each, no NaN or undefined.
- Junk in every saved key except people, language and What to see, four kinds, 28 pages each: no crash.
- Files and copies: share picture (Today), wallpaper, Good days .ics (timed and whole day; lines folded, CRLF, right UTC times), reminders .ics, Ask AI copy, the week export.
- Reminders on and off, promise shown on Today, "Find a good day", diary draft kept and private to each person, compass typed by hand (400, -5 and letters go back to the last good value), check for a new version.

## Leave alone

- `App.tsx:74` scrolls to the top on Back, yet the browser puts the place back afterwards on Home. Looks like a bug, is not one.
- On localhost only, going offline after one visit gives a wholly blank page: the preview server sends `Vary: Origin`. GitHub Pages sends `Vary: Accept-Encoding`, so the live site does not do this. `ignoreVary: true` would be harmless, but this is not a live bug.
- `localStorage` errors swallowed in `storage.ts`: right; only the missing notice (F9) is a gap.
- `bazi-calendar-settings`, `bazi-iching-people`, `bazi-people-*.json`, `@destiny-atlas` in .ics ids: old names that saved data and calendars rely on.
- Ticking all nine cultures by hand saves a mix, not 'world': on purpose, so nobody is signed up for later arts.
- `ArtsReady`'s kept promises and `lazyPage`'s reload-once: odd, but needed (the reasons are in the comments).
- `useMonthState` does not check what it reads: junk did not crash any calendar.

## Not checked

- The Android app, iPhone Safari, real notifications, real compass sensor, the browser's own share sheet, printing.
- Computer layout (all runs were 390 px wide) and Thai for the live person and choice comparisons.
- Share pictures on Good days and Compatibility, exports longer than a week, an export with two people.
- Clock midnight with a half-typed form, or in another time zone.
- Which files an update leaves behind on a real deploy (F2 was shown by placing an old page in the cache, not by two real builds).

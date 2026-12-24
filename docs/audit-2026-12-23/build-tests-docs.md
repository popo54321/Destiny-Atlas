# Audit: build, tests, documents

Checked at `2288435`. "Measured" means built, run or opened here; the scripts are in `audit/build-tests-docs/`. The working copy was not changed (trial builds were made in a copy). Sizes are KB = 1,024 bytes; "gz" is gzip, close to what GitHub Pages sends.

## 1. Bugs

| Id | Severity | Where | What | Fix | Risk | Size |
|---|---|---|---|---|---|---|
| B1 | bug-high | `public/sw.js:69` | **Offline, the web app opens the build that was first installed, not the newest.** `res.clone()` runs inside `caches.open().then(…)`, after the page has begun reading `res`. It throws "Response body is already used" (caught in the worker) and the stored page is never replaced. Reproduced: put a marker page in the cache, reload online 4 times, the marker stays, and offline the marker opens. | Clone first: `const copy = res.clone()`, then `e.waitUntil(caches.open(CACHE).then((c) => c.put('./', copy)))`. A version that clones first stored the new page in the same test. Add a case to `sw.test.ts` whose response is read straight away. | Low. The web app only; the Android app has no worker | 3 lines + test |
| B2 | bug-low | `public/sw.js:22-37, 99-102` | **Old files are never removed from the phone.** `precache()` tidies up only when `sw.js` itself changes or on a `refresh` message, and nothing in `src` sends that message. A dead file put in the cache survived 4 reloads. Home alone is about 5 MB unpacked and most of its file names change with each deploy (B3), so the store grows with every update. | After storing a new page, delete `/assets/` files that are not in the new `version.json`. **Do not reuse the present keep list:** it holds only what `index.html` links to, so it would delete every page opened so far and break them offline. Drop the unused `message` listener. | Medium: do it after B1, with tests | ~20 lines |
| B3 | bug-low | `vite.config.ts:114`, `src/install/updates.ts:20-22` | **Every deploy makes people download files that did not change.** The build time is written into a script; its name changes, so does every file that imports it. Measured: building the same code twice renames 200 of 309 files, 7.1 of 12.9 MB. This also defeats "copy unchanged files" in the Android updater. | Put the stamp in `index.html` (a one-line inline script from `transformIndexHtml`) and read it in `updates.ts`. Measured: building twice then renames 0 files. A real change still renames the files that import what changed. | Low to medium: keep the `typeof` fallback for workers and tests; check App and updates and an Android update | ~10 lines |
| B4 | bug-low | `src/core/ui/lazyPage.ts:16-21` | With browser storage blocked, no page opens: `sessionStorage` throws after the page file has loaded. Reproduced on Festivals ("This page could not open", SecurityError). `core/store/storage.ts` promises that blocked storage never breaks the app. | try/catch round the three calls, as `updates.ts` does | Low | 6 lines + test |
| B5 | bug-high (for deploys) | `src/pages/world.test.tsx:114` | **`npm test` starts failing between 10 and 13 March 2027, which stops every deploy.** The test's pretend festival is no longer within 12 months. Passes with the clock at 9 March, fails at 13 March, July 2027 and January 2028. Line 334 already works round the same thing. | Fix the clock at 22 December 2026 in that file, and remove the `if` on line 334 | None | 4 lines |

## 2. What a phone downloads

A first visit to Home: 80 files, 5,142 KB unpacked, **1,493 KB gz**, the same with or without a person saved. Other pages: 1,272 to 1,424 KB gz.

| File | Holds (unpacked) |
|---|---|
| `index` 1,306 KB, 399 gz | `lunar-typescript` 303, all Vedic words, texts and rules 259, `react-dom` 202, `astronomy-engine` 60, `suriyayatra` 44, All systems text 51 |
| `registry` 1,413 KB, 419 gz | the first nine arts, English and Thai. **About 484 KB of it is the articles that only About the arts shows** |
| `export.worker` 3,779 KB, 1,080 gz | its own copy of all arts, festivals and libraries. Fetched only for Export and good-day reminders. The same 484 KB of articles is in it, never used |

| Id | Severity | Where | What | Fix | Saves | Risk, size |
|---|---|---|---|---|---|---|
| D1 | debt-high | `src/pages/birth/helpers.ts:12, 57` | Home downloads all of Places to pray (447 KB, 118 gz). `SeasonCard` → `MoveSeason` → `birth/helpers` needs only `useBirthPerson`, but `placeById` in the same file imports every place | Move `placeById` to its own file (used by `Buttons.tsx` and `BirthdayPage.tsx`) | with D2: 594 KB, **158 KB gz** per first visit (measured in a trial build) | Low, ~6 lines |
| D2 | debt-medium | `src/install/AppCard.tsx:8` | The whole update history (128 KB, 82 entries) loads with Home, though it shows only after a tap | `import()` it when the history opens | in D1 (about 32 KB gz) | Low, ~8 lines |
| D3 | debt-medium | `src/arts/*/index.ts` (13), `arts/types.ts:113`, `learn/articles/index.ts` | Articles sit in every art's registry entry, so they load on every page | Make `article` a loader; About the arts waits for it | 484 KB, **132 KB gz** per first visit, and the same from the worker | Medium: `ARTICLES` is read at import, and 6 test files read `.article` |
| | | | **D1 to D3 together** | | **Home 1,493 → 1,203 KB gz (19% less), measured** | |
| D4 | debt-low | `vite.config.ts` | After B3: put the four big libraries (about 610 KB unpacked) in a file of their own, so updates don't fetch them again | `codeSplitting` group | Nothing on a first visit; helps updates only | Low; optional |

## 3. Build and project leftovers

| Id | Severity | Where | What | Fix | Saves | Risk |
|---|---|---|---|---|---|---|
| L1 | debt-high | `.env.next`, `package.json:9`, `vite.config.ts:10-35, 107-117`, `core/channel/`, `core/store/storage.ts:6-60`, `public/sw.js:6-20, 61-62`, `install/install.ts:33-41`, `install/android.ts:28-37`, `App.tsx:20, 179`, `app/SideBar.tsx:8, 32`, `testVersion` in `app/words*`, `.test-badge` in `index.css:147` and `wide.css:45`, `scripts/contrast.ts --next`, `sw.test.ts`, `android.test.tsx:24` | The retired test version still runs through storage, the worker, the build and the header. Every storage call passes through it, and 11 places point to a HANDOVER part that says it is retired | Remove. **Keep:** every storage key as it is; the cache name `destiny-atlas-`; from `channel.test.ts` the check that there are 55 keys with unchanged names (move it to `store.test.ts`) | about 300 lines | Medium: touches storage and the worker. One pull request of its own, after B1 |
| L2 | debt-low | `install/android.ts:8-24`, `AppCard.tsx:144`, `testVersionForNow` in 3 word files | `REAL_APK_RELEASED` has been true since the first release, so the other branch is dead | Keep only the real address | ~20 lines | Low |
| L3 | debt-medium | `.github/workflows/android.yml:12, 14` | An APK is built and thrown away for update-history text: 27 of 37 commits that touch the watched paths changed only `src/install/changelog.ts` there. Each merge does it twice (pull request and `main`), 1.5 to 2 minutes a run | Add `'!src/install/changelog.ts'` after `'src/install/**'` in both lists | most Android runs | Low |
| L4 | debt-low | `android.yml` | On `main` the APK is published without waiting for lint and tests, which run in the other workflow. Safe only while pull requests always wait for "build" | Run `npm test` before the release step when the version is new | | Low |
| L5 | debt-low | both workflows | GitHub warns that `actions/checkout@v4` and `setup-node@v4` target the retired Node 20 | Move to the current major versions | | Low |
| L6 | debt-low | `package.json` | `postcss` is imported (types only) by `scripts/phoneFixRules.ts` and `phoneFix.test.ts` but is there only through Vite. No package is unused or doubled | Add it to `devDependencies` | | None |
| L7 | debt-low | `public/manifest.webmanifest:4` | Says "nine arts"; there are thirteen | Say it without a number | | None |
| L8 | debt-low | `android/app/src/test`, `androidTest`, `res/layout/activity_main.xml` | Capacitor's sample tests (one expects the wrong package name and never runs) and a layout nothing uses | Delete **together with the next real Android change**, because a change in `android/` asks for a new APK (CLAUDE.md) | 3 files, ~60 lines | None then |

## 4. Tests

309 files, 3,472 tests. In CI the test step takes 6 min 5 s of a 9-minute build, and the colour check 2 minutes. Every test file has an `expect`; none is skipped or left on `only`.

| Id | Severity | Where | What | Fix | Risk, size |
|---|---|---|---|---|---|
| T1 | debt-medium | 20 files, such as `pages/today/*.test.tsx`, `pages/small/j108` and `j109`, `pages/monthdays`, `reading/snapshot.test.ts` | The suite passes in UTC and Bangkok but 40 tests fail with the computer's zone set to Los Angeles (05:00 UTC is still the day before there). The app is right; the tests assume a zone. 12 files set `TZ` to UTC themselves with a long line | Set `TZ` to UTC once for the whole suite and drop those lines. Keep the zones chosen in `today.test.ts`, `month.test.ts` and other tests about zones | Low, ~15 lines |
| T2 | debt-low | `core/javabali/cycle.test.ts:90` | Fails on purpose from 1 January 2029 as a reminder, but a reminder should not stop a deploy on a day nobody chose | Keep the reminder, but in ROADMAP or as a warning | Low |
| T3 | debt-low | `western/westernDays.test.ts:6-12` | Fails if a month takes over 3 seconds of real time, so a busy machine can break it | Remove the timing line | None |
| T4 | debt-medium | about 75 page tests | Copied set-up: the React `act` flag in 72 files (74 lines), a stand-in `localStorage` in 25 files (18 written out in full, 191 lines), an unmounting `afterEach` in 67 (448 lines), a `show()`/`open()` helper in 56 (590 lines). They already differ slightly | Flag into `src/testSetup.ts`; one `src/testing/page.tsx` (show, press, clean up) and one `storage.ts`. Move files over in groups, no change to any `expect` | Medium: `vi.hoisted` blocks run before imports, so files with a hoisted storage or clock keep theirs. Saves roughly 900 to 1,100 lines (estimate) |
| T5 | debt-low | 113 files | The test person's birth details typed again (154 lines) with small differences (sun time on or off, with or without gender) | Share `PEOPLE` from `golden/fixtures.ts` **only** where the input is identical. The differences are often the point of the test | Low gain |

**Slowest files (CI, seconds of work, 835 in all):** `systems/subjectMarks` 82, `golden/gooddays-together` 57, `export/worker` 44, `gooddays/plainWords` 35, `gooddays/thai` 34, `bazi/contradictions` 29, `reminders` 25, `vedic/thai` 20, `vedic/personal` 20, `western/thai` 20. Nine of the ten really read hundreds or thousands of charts or days, and cutting them would check less. No wasted work was found that is worth the risk.

**Gaps:** the offline worker's stored page and tidying (B1, B2: `sw.test.ts` only checks which addresses it answers); a blocked `sessionStorage` (B4); that nothing heavy slips into Home's download (D1 came in unseen: a small script after the build that fails above, say, 1,300 KB gz would have caught it).

## 5. Compact: what can go or shrink

`src` is 29.2 MB of files; the 34 MB is the disk rounding up 1,988 small files.

| Part of `src` | Size |
|---|---|
| Saved outputs (56 files in `golden/` and `reading/`, `shown.txt`) | 16.1 MB, 55% |
| Code, words and data | about 11.6 MB, 150,000 lines |
| Tests | 1.8 MB, 34,000 lines |

| What | Saves | For the user | Advice |
|---|---|---|---|
| Saved outputs: write each long text once with a short mark, and the mark wherever it repeats in the same file (text between " \| " counted separately). More than half of the bytes are repeats, such as the same hour notes on 31 days | 16.1 → 8.2 MB (simulated over all files; Good days alone 8.6 → 3.1 MB). Zipped, as Git stores it, only 2.0 → 1.5 MB | none | Checks exactly the same. Cost: a reviewer must look up a mark to read a repeated line. Do it for `gooddays-*`, `today` and `page-*`, which give 6.6 of the 7.7 MB. Make the marks from the text itself, not a running number, or one new line changes the whole file. A pull request of its own, with a check that expanding the new files gives the old ones |
| Test version (L1) and L2 | about 320 lines | none | Yes |
| Test set-up (T1, T4) | about 1,000 lines | none | Yes, in groups |
| Unused exports (`knip.txt`, 86) | few lines | none | The other areas' call; most are read by tests |
| ROADMAP.md | 153 → about 30 KB in the file every session reads; the rest moves | none | Yes (part 7) |
| HANDOVER.md | 465 → about 40 KB in the file every session reads; about 40 KB of pure history leaves the rules | none | Yes (part 6) |
| Phone download (D1 to D3) | 1,078 KB unpacked, 290 KB gz per first visit; 484 KB from the export worker | faster first visit | Yes |
| Update downloads (B3) | up to 7.1 MB per deploy | faster updates | Yes |

**Not worth it, or would check less:** pictures (856 KB, 13 KB to gain without loss); `docs/world-2026/` (2.9 MB, code comments and HANDOVER point into most of it, and it holds the sources); zipping the saved outputs (no readable diffs); fewer days, people or languages in them; rewriting Git history.

## 6. HANDOVER.md: a new structure

**Problem.** 2,164 lines and 465 KB, about 125 sections in the order the jobs were done. CLAUDE.md tells every session to read it all. One rule can sit in four places, with later parts correcting earlier ones: 12 places say "this replaces" or "Changes to earlier HANDOVER text". Line 539 alone is 28 KB of pull request history.

**Wrong or contradictory now**

| Line | Says | True |
|---|---|---|
| 425, and `docs/decisions.md` rows 1 and 2 | Korean Saju counts by the sun at the birth place | Not since J68 (line 1417): its own Korean clock |
| 479 | Calendar files stay English | They follow the app's language since J38 (line 1211) |
| the table from 25, 44, 115, 214, 261 | nine arts | thirteen, four of which load on their own |
| 74, 511 | six cultures; "a new art must be added to one group" | later cultures and regions since J97 and J99 |
| 102 | 2,373 tests | 3,472 (better: no number) |
| 119-126 | jobs J1 to J21 are done, J22 to J45 on the board; the Maya sign "not started" | all done |
| 287 | the worker drops files the new page no longer uses | it doesn't (B2) |
| 538 | golden files are about 12 MB | 16 MB |
| 542 | 42 storage keys | 55 |
| 139-166 | how to work on `next`, in the present tense | retired |
| 543 | "ask Po once the rebuild is done" | it was done on 16 December |
| 684-699, 911-932, 1230-1245 | the name check and name finder | taken out (line 1303) |
| 702-718 | "What to see" by family, `family:east` saved | regions (1537), `group:`/`family:` no longer written (1451), one Everything row (1978) |
| 868-886 | the first bracelet maker | rebuilt (1086) |
| 1477, 1483, 1498, 1535, 1553, 1797, 1890, 1978, 2017, 2110, 2162 | corrections of other parts | to be worked into the part they correct |
| code | 2 references name parts that don't exist: "Faster long exports (J10)" (3 places), "Short readings (J98)" | the titles carry a date after the job number |

**Three layers**

1. `HANDOVER.md`, about 400 lines: read in full by every session.
2. `docs/handover/<topic>.md`: rules in force now, by topic. Read the one for your job.
3. `docs/history/handover-2026-12.md`: **today's HANDOVER.md, copied whole and unchanged, first of all.** Nothing can be lost, and an old line number still finds its text.

**`HANDOVER.md`, in this order** (numbers are today's lines)

1. What the app is, addresses, name, owner (1-21)
2. **Where to find the rule for…**: one table, topic → file → code folder. It also lists the old part names that code comments use
3. Rules that hold everywhere, one line each with a link: never rename or drop a storage key or a removed id; never change the Android package id; no Abrahamic religions (1388); the entertainment notice (517); one rule for "today" (1380); years only through `yearIn` and `yearsFor` (1311); AD and BC; no jargon; names not "you" for two people; readable colours (580); golden files only change on purpose
4. Folder map and who may import whom (42-57, brought up to thirteen arts)
5. Run, test, publish (97-109), both apps, when a new APK is needed (the rule from 291)
6. How to add: an art (1451, 1515), a section (545), a festival, a storage key, a page test
7. Known limits that are still open (110-117), and what only a real phone can show

**`docs/handover/`**

| File | Merges |
|---|---|
| `platform.md` | install and offline 282, Android 291, App and updates 306, desktop-site mode 676, being found 1360 (first half) |
| `look.md` | looks 513, readable colours 580, mascot 603, bottom bar 719, computer layout 803, back to the top 676, tab order 557, design fixes 1324 |
| `what-to-see.md` | 505, 509, 700, 969, 1451 (choices), 1537, 1656, and the Everything rule from 1978 |
| `language.md` | 458, plain words 561, year setting 1311, "today" 1380 and 1341 |
| `today-home.md` | 270, 482, 736 (Today), 1158, 1369, 1589, the hours strip 1575 |
| `calendar-gooddays.md` | 212, 440, 592 (month), 758, 1014, 1203 (days for two), 2031 |
| `combine.md` | 350 (rules and tables; the calibration story goes to history) |
| `year-match-readings.md` | 70, 315, 333, 552, 736 (Year ahead), 779, 1173, 1185, 1203 (Compatibility) |
| `export-ai.md` | 257, 842, 1347, 1360 (second half) |
| `reminders-pictures.md` | 1277, 1930 |
| `sections.md` | 616, 625, 641, 655, 667, 684, 827, 868, 911, 933, 949, 1068, 1086, 1098, 1109, 1134, 1246, 1253, 1259, 1268, 1303, 1515, 1705, 1750, 1768, 1799, 1813, 1825, 1849, 1865, 1904, 1980, 2065. If it passes about 600 lines, split off `small-arts.md` |
| `birth-time.md` | 421 rewritten with 1415, border births 1731, not sure of the time 2002 |
| `arts/bazi.md` | 81 (Bazi), 1048, 1555, 1780, 2002, 2044 |
| `arts/saju.md` | 60, 1494, 1636, 1837, 2019 |
| `arts/ziwei.md` | 203, 1555, 1602, 1731 |
| `arts/flyingstars.md` | 190, 991, 1134 (the plan's rules), 1555, 1619 |
| `arts/japanese.md` | 887, 1406, 1503, 1647, Sukuyō 1946 |
| `arts/thai.md` | 1439, 1481, 1717, 1888, 1917, 2031 |
| `arts/vedic.md` | 88, 1397, 1575, 1692, 1876 |
| `arts/western.md`, `arts/numerology.md` | 1426; 182 |
| `arts/later.md` | Mahabote 2078, Tibetan 2119, Java and Bali 2140 |

Parts named twice are split between the two files. The general parts (1014, 1048, 1173, 212) also hold one paragraph per art: that paragraph goes to the art, the shared rule stays with the topic.

**The same five headings in every topic file:** What it does · Rules (with the reason, and Po's words where there are any) · Where the code is · Sources and school choices · Limits. No job number in a title; a rule may end with "(J68)".

**History only:** 122-177, 446-457, 521-544 except the storage-key and golden-file rules, every "Checks" and "Screens on a phone" line about one pull request, "Merged with", "Done in later jobs" and "Changes to earlier HANDOVER text" once worked in.

**How, without losing anything:** (1) copy the file to history; (2) one topic per commit, going down the old part line by line and ticking each paragraph as moved, merged or history; (3) where two parts disagree the later one wins, **after checking the code**; (4) fix the references in 36 code files, and add a small test that every `HANDOVER "…"` in `src` and `scripts` names a heading or a row of the table; (5) CLAUDE.md: "read `HANDOVER.md`, then the topic file for your job", and "a job changes the rule where it stands and adds no part of its own". Without (5) it grows back.

Medium risk, large (465 KB to read). Documents only.

## 7. The other documents

| Id | Severity | Where | What | Fix |
|---|---|---|---|---|
| O1 | debt-medium | `ROADMAP.md` | 153 KB for an empty board. "Start here" (5 KB) is good and current. Then come finished job texts (37 KB), a log (64 KB) and steps 1 to 13 (28 KB). Line 3 says to take the first unticked step; the only one is a lasting aim (621). Lines 301-305 "Waiting on Po" list three finished jobs. Line 188 names `src/sections/planned/`, which is gone. The title still says Destiny Atlas | Keep Start here, how to take a job, open jobs, Po's decisions and the last ten or so log lines. Move the rest, unchanged, to `docs/history/roadmap-2026-12.md` |
| O2 | debt-medium | `README.md:3, 7, 46, 47` and the folder list | Nine arts, seven sections and an old folder list. Thirteen arts, ten sections beside the charts, and four arts missing from the folder list. The lines on day and hour pillars (46) and "This one setting is shared" (47) describe a choice that is gone | Rewrite the first half; link to HANDOVER for the folder map so there is one copy |
| O3 | debt-low | `docs/decisions.md` | Rows 1 and 2, see above | Correct, and note the date |
| O4 | debt-low | `docs/architecture.md` (50 KB), `docs/world-expansion.md`, `docs/audit-2026-12/` | Finished plans beside current guides. `world-expansion.md` still says "nothing has been built yet", but it also holds Po's rule on religions | Move the rule's words to `HANDOVER.md`, then a line at the top saying "done, kept as a record". Moving `architecture.md` means editing 21 code comments; a note is enough |
| O5 | none | `CLAUDE.md`, `docs/thai-style.md`, `claude-export.md`, `last-check.md`, `phone-widget.md` | Right and useful | Only the reading instruction in CLAUDE.md changes (part 6) |

## Order

B5 first (4 lines). Then B1, B4 · D1, D2 · L3 · B3 · L1 with B2 · D3 · T1, T4 · documents · saved outputs last, so they stay plain while code moves.

## Leave alone

- `version.json` never kept by the worker, `base: './'`, `worker.format: 'es'`, the 30-second test limit, `scripts/phoneFixRules.ts`: each has a reason, written beside it.
- The export worker's own copy of the arts. A worker can't share the page's files, and only people who export or plan good-day reminders fetch it.
- Vedic in `index`: Home needs it anyway, so moving it saves nothing.
- `bazi.*` storage keys, the unused fortune keys, `bazi-iching-people`, the `destiny-atlas-` cache name, the `names` tab id.
- `scripts/summer-time.py`, `years.ts`, `new-art-effect.ts`, `make-icons.ts`: run by hand, documented, still useful.
- `isolate: false` in Vitest: about a minute faster, but many tests mock modules or keep state in them.
- Capacitor's template lines in Gradle, and the splash screens in each size.
- `src/arts/lateArts.ts` and `pretend.test.tsx`: they look like test scaffolding but guard how later arts load.

## Not checked

- Nothing on a real phone, no Gradle build, no Android update run. B3's effect there comes from reading `androidUpdate.ts`.
- Clock test: the 284 quicker files with the clock at August 2028 in Los Angeles, their failures again with only one of the two changed, and most slow files at August 2028 in UTC. Not run that way: the golden files, `subjectMarks`, `contradictions`, `export/worker`.
- Fonts come from Google and there is no worker in the Android app, so its fonts may fall back on a first start with no connection. Not tried.
- `HANDOVER.md` was read by heading and by the start of each paragraph, not every word. The table of wrong lines is what turned up, not a promise that there is no more.
- Whether each `knip.txt` export can go.

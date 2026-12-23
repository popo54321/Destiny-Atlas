# Audit: core (core, chart, calendar, astro, yearahead, match, planner, lucky, lifeperiods, reading, export, learn, golden)

Read-only audit of commit 2288435. "Reproduced" = I ran it (scripts in `audit/core/`). Otherwise confirmed by reading.
Line savings are estimates. State of the area: healthy. No bug-high found, no `any`, no import cycle, no storage key written by hand outside `core/store` (golden fixtures aside).

## Bugs

| id | sev | where | what | fix | risk | size |
|---|---|---|---|---|---|---|
| B1 | bug-low (wrong text sent to the AI in every all-arts Good days export) | export/calendar/document.ts:191 | The document says the overall grade "counts the arts that say Good or Excellent less those that say Avoid (Excellent when two-thirds agree with at most one against)". That rule was replaced on 16 Dec 2026 by the combining by tradition (core/agree). The golden file shows the contradiction: 2026-12-19, nine arts, "Excellent (2 for, 0 against)". | Describe the present rule: averaged by tradition, then graded. English text, so it goes through the English skill. Update 3-4 export snapshots. | none for numbers | 1 line + snapshots |
| B2 | bug-low, reproduced in the browser | chart/PlaceSearch.tsx:24-37 | A slow town search still lands after the box was cleared or a town was picked. (a) Type "Lond", clear the box: 1.5 s later the list appears under an empty box. (b) Pick a town while a newer search is running: the list opens again. A cancelled search's `finally` can also switch off "Searching" for the one that replaced it (read, not run). | Abort in the effect's cleanup (each query owns its controller) and skip all three setters when `ac.signal.aborted`. Drops the ref. | low | ~8 lines, 1 test |
| B3 | bug-low, reproduced | chart/engine/toExport.ts:63 | When luck pillars start on 29 February, "Copy for Claude" and the export write dates that don't exist: born 1963-11-09 09:00 Bangkok, male, gives 1974-02-29, 1994-02-29, 2014-02-29. | Use `birthdayIn` (core/time/age.ts), which already has the rule (1 March). | none | 2 lines, 1 test |
| B4 | bug-low, reproduced | lifeperiods/scale.ts:5-7 | Two year scales on one timeline: `decYmd` (month/12) and `decMs` (days/365.2422) differ by up to 2.3 days. "Now" uses `decMs`; the Bazi, Saju and Thai stretches use `decYmd`, so "now" can change stretch up to 2 days early or late. Also `floor(decMs)` gives the year before on 54 of the 160 New Year's Days 1940-2099 (Indian stretches print floored years). | One scale: `decMs = (ms) => decYmd(date of ms)`. | snapshots may move by a pixel | 3 lines |
| B5 | bug-low, reproduced | calendar/gooddays/agree.ts:79 | The key of the kept readings has latitude and zone but not longitude. Same zone and latitude, longitude 97.5 instead of 100.5: the kept answer for the first place comes back, though sunrise and the hours differ (12 minutes). Needs two places with exactly the same latitude, so rare. The memo keys in pages/today/dayAnswer.ts:61,82 and nextGoodDay.ts:23 have the same gap but include the name. | Add longitude to the key. | none | 1 line |
| B6 | bug-low, reproduced | chart/engine/time.ts:48 | The comment says an hour that happens twice (clocks going back) takes the earlier reading. True for New York (05:30Z), false for zones ahead of Greenwich: Berlin, London and Shanghai 1988-09-11 01:30 take the later one. | Correct the comment. Changing the rule would change some people's charts, so leave the behaviour unless Po wants it. | comment: none | 1 line |
| B7 | bug-low (spelling) | lifeperiods/words.th.ts:9-12 vs core/text/thaiSigns.ts | Gemini is เมถุน in Life periods and in Western (words.th.ts:16, lucky.ts:29, goodDaysWords.th.ts:8) but มิถุน in the Thai and Indian pages (core `SIGN_TH`). Both spellings exist in Thai; one app should use one. Caused by private copies of the list. | One list, one spelling. Pick the spelling with the Thai skill. | visible word | -8 lines |

## Rules and constants in two places

| id | sev | where | what | fix | risk | size |
|---|---|---|---|---|---|---|
| D1 | debt-medium | calendar/gooddays/finder.ts:12 `artDay` and agree.ts:76 `run` | Two functions run an art for a day with the same try/catch; only `run` keeps the result. `findDays` uses the one that doesn't, so asking twice for a day works all nine arts out again (reproduced: 9 of 58 readings repeated). CalendarPage.tsx:183-186 also calls `findDays`, throws away its combined answer and calls `dayAgree` again. | `findDays` calls `run`; tests use `run` too; `artDay` goes. CalendarPage maps `run` over the arts. | results are now shared objects: nothing in the audited files changes them, check pages | -10 |
| D2 | debt-medium | core/agree/types.ts:42 | `WEIGHT.half` is never used; 0.5 is written by hand in agree.ts:23,24, yearAhead.ts:49 and match.ts:57. | Use `WEIGHT.half`. | none | 0 |
| D3 | debt-low | agree/words.ts:55, words.th.ts `artSays`, engine.ts:25 | 1.5/0.5 for a single art written in three places while `CUT` is shared. | `SOLO_CUT` in types.ts. | none | 0 |
| D4 | debt-medium | month and weekday names | Outside tests, the same twelve or seven names are written out in full: Thai months 16 times, short Thai months 10, English months 17, short English months 8, weekdays about 67 (five forms). Already drifted: NumerologyCalendar uses อา/จ without the full stop the others have. In this area: calendar/words.th.ts:4-5, planner/words.ts:61-62, planner/words.th.ts:60-61, planner/month.ts:56, export/calendar/range.ts:13, document.ts:102, core/almanac/days.ts:46, gooddays/weekdays.ts, yearahead/words.ts:26. | Keep `i18n/dates.ts` as the one source; add the short English months and the short and full weekdays. Compare each list before removing it. | low, snapshots cover | about -80 app-wide, -12 here |
| D5 | debt-low | 12 animals in Thai | calendar/gooddays/hours.th.ts:6, match/words.th.ts:22, people/thaiNames.ts:8, arts/bazi/words.th.ts:49 (by branch) and 4 lists by index. | One `ANIMAL_TH` by branch, in core beside `BRANCH_INFO`. | none | about -20 |
| D6 | debt-low | `andList` copies | core/agree/words.ts:7, plus arts/bazi/notSureWords.ts:7, dayPageWords.ts:17, plainLuck.ts:84, pages/compass/words.ts:6, pages/charms/words.ts:106, pages/birth/words.ts:6, pages/small/words.ts:16. | Import `andList`. | none | -8 |
| D7 | debt-low | date as a number | `year*10000+month*100+day` nine times: core/time/age.ts:4, calendar/month/festivals.ts:23, reminders/notify.ts:28, sections (4), flyingstars/goodDays.ts:144, ninestar/trip/plan.ts:164. | Export `ymdNumber` from core/time. | none | -8 |
| D8 | debt-low | date sums | `mod` is copied in core/tibetan/calendar.ts:29, tibetan/seat.ts:3, burmese:20, javabali/cycle.ts:8 (and 4 more outside core). Day numbers: lunisolar `dayNumber`, luoshu/days.ts:6 `jdn`, export range.ts:14-18. Steps of 86,400,000 ms in finder.ts:84 and agree.ts:193 where `addDays` exists. DateField.tsx:17-18 has its own `pad` and `daysIn`. | `mod`, `dayNumber`, `fromDayNumber` in core/time; use `addDays`, `daysInMonth`. | low (years under 100 are never used) | -25 |
| D9 | debt-low | ISO dates by hand | core/almanac/almanac.ts:153, match/match.ts:134, document.ts:70 and about 10 in arts use `padStart` where `isoOf`, `pad2`, `hhmm` exist. | Use them. Not core/almanac/time.ts `formatDate`: it pads the year to four on purpose. | none | -10 |
| D10 | debt-low | month sums | `shiftMonth` (monthShift.ts), `addMonths` (yearAhead.ts:23), `YearMonth` in monthShift.ts:4 and core/store/hooks.ts:13. export/range.ts `addMonths` also keeps the day, so it stays, built on the shared one. | `YearMonth` and `shiftMonth` in core/time. | none | -8 |
| D11 | debt-low | `OFFICER_ORDER` | planner/month.ts:23 (only a test uses it) and DayPage.tsx:60 hold the same string. | Move to core/almanac, use in both. | none | -2 |
| D12 | debt-low | tone/words.ts:49-54 | `GOOD_DAYS_IN_GROUP` and `TODAY_IN_GROUP` are now identical; the comment says their Thai differs. | One `BAZI_IN_GROUP`. | none | -5 |
| D13 | debt-low | planner/month.ts:60 `deviceOffset` and shared/settings.ts:14 `browserUtcOffset` | Same sum. | One function in core/time with an optional date (the calendar needs mid-month). | none | -4 |
| D14 | debt-low | chart/engine/chart.ts:271, core/ganzhi/tables.ts:157, core/luoshu/solar.ts:6 | `BRANCH_ORDER`, `STEM_LIST` and a string repeat `BRANCHES` and `STEMS`. | Use the originals. | none | -4 |
| D15 | debt-low | planner/MonthGrid.tsx:29-41 and calendar/month/ChineseDay.tsx:39-51 | Thirteen identical lines (the day's theme and its links). | A small `DayBrings` in planner. | none | -10 |

## Layers and structure

| id | sev | where | what | fix | risk | size |
|---|---|---|---|---|---|---|
| L1 | debt-medium | calendar/gooddays/words.ts, words.th.ts, words.plain.ts, words.plain.th.ts, words.types.ts, wordSet.ts (220 lines) | A hub from before arts had folders: it gathers nine arts' words only so each scorer can take its own back (`gdWords(...).western`). The four newer arts don't use it. Any scorer pulls in every art's words. | Each art picks from its own four sets with a small `pickWordSet(sets, lang, plain)`; keep `comma` and `semi` in one file. | low, 13 Good days snapshots | about -150 |
| L2 | debt-medium | yearahead/words*.ts, match/words*.ts, match/plainView*.ts | Eight of the first nine arts keep these words in their own folder; Western's are still inline in the shared files. | Move to arts/western/matchWords.ts and yearAheadWords.ts, like the others. | none | 0 |
| L3 | debt-low | yearahead/yearAhead.ts:78-90 | Thai is the one art read by name, because its window is worked out once. | Keep the window in a WeakMap by person inside arts/thai/yearAhead.ts and register `month` like every art. Removes `MONTH`, `thai` and the import. | low | -12 |
| L4 | debt-medium | core/almanac/days.ts:4, almanac/export.ts:13 | core takes `ZiHourRule` from shared/settings.ts and writes it out again beside it. `chart.ts:30-31` imports and re-exports it in the middle of the file. | Move the type to core/ganzhi. shared/settings.ts then holds one function (D13) and can go. | none | -14 |
| L5 | debt-low | core/text/download.ts:3 | core reaches into install/native.ts. The guard test (structure.test.ts) only bars pages, arts and sections. | Move `download` to install/, or accept it and say so in the test. | none | 0 |
| L6 | debt-low | re-export chains | `todayIso` through calendar/monthShift.ts (6 pages), `BANGKOK` through arts/vedic/panchang.ts (calendar/month/dates.ts, golden, 8 other test files), `YMD` and `Place` through gooddays/types.ts (about 20 files), `birthPlace` through export/calendar/context.ts. | Import from core/time (and people/personChart). | none | -6 |
| L7 | debt-low | export/calendar/arts/types.ts | A folder with one file, left when each art's exporter moved out. | Move to export/calendar/artExport.ts. | none | 0 |
| L8 | debt-low | Old comments | engine.ts:4 and :27, types.ts:94 (four traditions, ±0.5; now eight, and +0.1/-0.35), chart.ts:248, relations.ts:4 (shared/analysis.ts is gone), toExport.ts:1-3 ("so the two can land in either order"), dates.ts:72 (comment with nothing under it), fixtures.ts:129, context.ts:89 (comment on the wrong function), "docs/architecture.md, PR n" 21 times in src. core/almanac/README.md says 23:00 follows a shared setting that no longer exists. | Correct or remove. | none | -25 |

## Dead code

| id | sev | where | what | fix | risk | size |
|---|---|---|---|---|---|---|
| X1 | debt-high | The test version "next" | The branch, its workflow and address went on 17 Dec 2026, but the code stays: core/channel (19 + 140 of tests), storage.ts:6-56, install.ts:39-44, android.ts:33, AppCard.tsx:24, App.tsx:179, SideBar.tsx:32, `testVersion` words, 2 CSS rules, sw.js channel parts, vite.config.ts test names, .env.next, `build:next`. Every storage call goes through it. | Remove. Keep: storage names as they are, the service worker's cache name `destiny-atlas-v1`, and the storage tests that aren't about next. `testVersionForNow` in install/words is about the APK, not this: check separately. | low; check the service worker's update in a browser | about -300 |
| X2 | debt-low | Words nobody shows | core/agree `onlyOne`, `pickerNote`, `rowFor`, `splitBadge`, `tapHint`; calendar/plainDay.ts `badDirection`, `clashWho`, `goodHour`, `weakHour`; planner `intro`, `keyBadge`; match/advice `seenIn`. No use in src, tests included. | Remove from EN, TH and types. | none | -38 |
| X3 | debt-low | chartForArt's `'ziwei'` branch (artTime.ts:35-38) | Every chart is made with `ziHourRule: 'next-day'` (BIRTH_TIME), so it always returns the chart it was given. Only notSure.ts:161 and tests use 'same-day'. | Make it `sajuChartOf(base)`; ziwei/chart.ts and borders.ts use the chart as it is. | low: ziwei.test.ts:137 builds a same-day chart | -8 |

## Unused exports (knip.txt)

| export | verdict |
|---|---|
| gooddays/types.ts GRADE_POINTS | **Remove**: no use at all |
| core/agree/purposes.ts PURPOSE_TABLES (and in index.ts) | **Remove**: "for the HANDOVER checks", but no test reads it |
| core/agree/words.ts AGREE_EN | **Remove** the export line |
| gooddays/agree.ts isBanned, topicRow, rowOn, NEAREST_DAYS | Stop exporting |
| gooddays/agree.ts purposeRow | Stop exporting (tests only read the field of that name) |
| gooddays/finder.ts GRADE_OF, month/dates.ts MOON_ICONS, border.ts NEAR_MINUTES | Stop exporting |
| core/agree/engine.ts soloVerdict, capsOf | Stop exporting |
| core/agree onSide, resultOf (engine and index) | Stop exporting, drop from index |
| core/agree/index.ts DAY_TOPIC_PURPOSE | Drop from index; keep in purposes.ts (nine arts' topics.ts import it there) |
| core/store/index.ts storageKey | Goes with X1 |
| match ROLE_ARTS, matchTogether, topicsOf; planner elementUse, planDay; yearahead monthTogether | Stop exporting |
| types ZiHourRule (in chart.ts), LpTone (in lifeperiods/words.ts) | Drop the re-export |
| types SunTerm, ExportPart, ExportResultParts, GoodDirection, PlanLink, SunBack | Stop exporting |
| type planner Officer | **Remove** |

Used by tests only (knip counts tests as use): `nearestAgreed` (engine.ts:118) and `hourPillars` with `HourPillar` (days.ts:18-24, 54-70): **remove with their tests**, no page or script uses them. `EXPORT_ARTS`, `ARTICLES`, `fitOf`, `overallTone`, `monthTone`, `planJobs`, `memoryStorage`, `installStorage`, `MOON_FROM/TO`, `SOLAR_TERMS`, `traditionViews`: keep, the tests are worth it.

## Smaller with no change for the person using the app

| what | ids | lines |
|---|---|---|
| Test version "next" | X1 | ~300 |
| Good days word hub | L1 | ~150 |
| Month, weekday and animal lists, app-wide | D4, D5 | ~100 |
| `hourPillars`, `nearestAgreed`, `GRADE_POINTS`, `PURPOSE_TABLES`, `Officer` and their tests | exports | ~50 |
| Unused words | X2 | ~38 |
| Date helpers | D7-D10, D13 | ~55 |
| Old comments | L8 | ~25 |
| chart/placeWords, three files (21 lines) for one word, "Searching…" | | ~17, 3 files |
| shared/settings.ts, artTime branch, Thai special case | L4, X3, L3 | ~34 |
| Small repeats | B7, D1, D6, D11, D12, D14, D15, L6 | ~53 |
| **Total** | | **~820** |

Not worth it: merging every small x.ts / x.th.ts / x.types.ts set. 39 type files of 25 lines or fewer hold 625 lines, but the three-file form is the rule in HANDOVER line 462 and keeps the cycle rule quiet. If wanted, decide it once for the whole app.

## Leave alone

- `core/store/keys.ts`: the fortune keys, `oldChartForm`, `oldFlyingStarsGender`, `system`. Phones still hold this data, and the names must not be used again.
- The nine `*Calendar` storage keys with no `.v1`, and `bazi-calendar-settings`: never rename.
- `luoshu/days.ts` `dayStar` and `japaneseDayStar`, and `lunisolar` beside lunar-typescript: different rules on purpose (China, Japan, UTC+9).
- burmese, tibetan and javabali calendars: different counts. Bali's moon stops on 4 March 2030, and a test says when to look again.
- `soloVerdict` beside `verdictOf`: different scales on purpose (J22).
- `summerTimeData.ts`: made by scripts/summer-time.py.
- `borderPick.ts`, `advice.types.ts`, `kinds.ts`, `weekdays.ts`, `hours.th.ts`: tiny files that break import loops.
- `core/almanac/index.ts` handing on ganzhi, and imports ending in `.ts`: scripts/calendar.ts runs in plain Node.
- `TONE_OF` and `VERDICT_OF` in match and yearahead: they look alike but map different scales.
- The export's in-page fallback and its 20-second limit: needed where workers can't start.
- calendar/month/dates.ts reaching into nine arts: it is the one place that turns their calendars into cells.
- reading/snapshot.test.ts beside golden: English there, Thai in golden, so not a repeat.
- Kept results: each is by key or by object, and those that can grow are cleared (`run` 20,000, `tradMonth` 60, Tibetan 4,000). `sunDay` is not, but its entries are tiny.

## Not checked

- Whether the arts' rules match their sources; the wording itself.
- A real Android phone; the workers in a browser (read only).
- The arts' own folders, beyond counting copies.
- Unused words were found by searching for `.key`, then each one listed was searched for in all of src.

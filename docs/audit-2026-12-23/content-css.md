# Audit: content-css (sections, reminders, install; every style sheet; words across the app)

Paths are under `src/` unless said. Checked on commit 2288435. Scripts and raw lists: `audit/content-css/` (`classes.cjs`, `dups.cjs`, `conflicts.txt`, `order.txt`, `refs.mjs`, `pray.mjs`, `dupstrings.txt`, `rules.txt`).

**State of the area.** Healthy at the core. Every id that one content entry uses for another (stones, charms, places, dreams, signs, festivals, chants, Good days purposes) exists. A word search outside the update history found no CE or BCE, no em dash and no slang. Of 1,392 class names in the CSS, 26 are used nowhere. 86 unused exports in knip: 20 values and 23 types are in this area.

## 1. Bugs

| Id | Severity | Where | What | Fix | Risk | Size |
|---|---|---|---|---|---|---|
| B1 | bug-low | `shared/picture/picture.css:2` and `pages/small/small.css:3` | The gap above "Share" on the Short readings page (three cards) is 11 px when the page is opened first and 0 px when it is opened after other pages. Both rules have the same strength and both sheets load lazily, so the last to arrive wins. Measured in the built app, Thai, 390 px. | S1 below fixes the order. Then `.small-art > .pic-open { margin-top: 0.7rem }` to keep the gap. | low | 1 line |
| B2 | bug-low | `shared/lens/words.ts:37`, `words.th.ts:36` (`welcomeBody`) | First-launch question says "six cultures" and "6 ตำรา". There are nine since Mahabote, Tibetan and Java and Bali. | Leave the number out. | none | 2 lines |
| B3 | bug-low | `sections/charts/words.th.ts:6` (`destinyNote`) | Home tile in Thai says "ดวงของคุณจาก 9 ศาสตร์"; there are 13 arts, and the English line has no number. Close to what Po asked to have removed ("9 ศาสตร์แรก"). | Say it without a number, as English does. | none | 1 line |
| B4 | bug-low | `shared/lens/words.ts` (`artNote.tibetan`) | "Your birth year’s elements against this year’": the last word is cut off. | "this year’s" | none | 1 line |
| B5 | bug-low | `pages/festivals/words.ts:9`, `words.th.ts:8`, `sections/festivals/index.ts:12` | "six traditions" and "6 ตำรา"; the page has also had the rest of the world's festivals since J101. | Leave the number out. | a snapshot may move | 4 lines |
| B6 | bug-low | `public/manifest.webmanifest:4`, `README.md:3,7,34,39` | "nine arts"; README also says "seven sections" (there are ten besides the charts) and lists nine art folders. | Update, or drop the numbers. | none | 5 lines |
| B7 | bug-low | `sections/dreams/data.ts` (Amarin 66146, Thairath 1964380 and 2045885, PPTV, Amarin 66301) | The same web page is cited under different titles on different dreams, because the title is retyped each time (see D2). | One named source per page. | sources on screen change slightly | part of D2 |
| B8 | bug-low | `people/ProfilePage.tsx:98-99` | Class `cjk` does not exist; the class for the Chinese font is `cn`. The pillars on Birth details use the body font. | `cn`, or delete the class if today's look is right. | tiny change of look: compare first | 2 lines |

## 2. Style sheets

| Id | Severity | Where | What | Fix | Risk | Size |
|---|---|---|---|---|---|---|
| S1 | debt-high | `styles.ts:1-6` | The comment says every sheet is here so a rule never depends on which tab opened first. 39 of 71 sheets are missing (one more comes in through `themes.css`). Ten pairs of rules in lazy sheets hit the same element with equal strength and different values (B1 is one that shows). Others: `.agree-picker label` (flex) and `.adjust-sheet label` (grid); `.mg-sheet-part h4` and `.agree-rows h4`; `.fold` against `.read-systems`, `.read-elements`, `.moles > *`, `.jp-lucky`, `.small-art > *`. | Add the nine sheets of `shared/` (21 KB raw) to `styles.ts`, after the arts and before the pages. Page and art sheets stay lazy and then always come after them. Correct the comment. | medium: fixing the order picks one winner for each pair. Compare those spots in screenshots. | +9 lines |
| S2 | debt-medium | see the list under "Dead CSS" | 26 class names no element has, and rules replaced later in the same file. | Delete. | low | -45 lines |
| S3 | debt-medium | `app/wide.css:88-131` | The two-column rules repeat one wrapper selector 64 times: 8.5 KB, the hardest CSS in the app to read. | Give the wrappers a class or `data-` mark in the page components, or use CSS nesting. | medium: it lays out Readings and Compatibility on computers; compare every width | about -6 KB |
| S4 | debt-medium | `app/shell.css:55-61`, `shared/lens/lens.css:8-9`, `shared/sheet/sheet.css:3-12`, `pages/calendar/month.css:71-79` | Four panels over a dimmed page, each with its own backdrop, z-index (40/41 or 60/61), shade and maximum height. | Share one backdrop and one set of `--z-…` values now. Moving all four to `Sheet.tsx` is a job of its own: lens and person panels sit in the middle on wide screens. | low for the first step, high for the second | -8 lines |
| S5 | debt-medium | `arts/thai/thai.css:13-14`, `arts/vedic/vedic.css:24-25`, `arts/western/western.css:5-28` | Shared classes live in one art's file: `.good-text`, `.bad-text` (twice), `.planet-table`, `.plain-term`, `.now-hour`, `details.tech` (also in `chart.css:82-83`). They work only because all arts load at start. Thai and Vedic import `western.css` for this. | Move to `index.css` or `chart/chart.css`; delete the second copies. | low: keep the winning value (western's `details.tech` comes last) | -6 lines |
| S6 | debt-low | `pages/{signs,dreams,house,festivals}/*.css` | The three-line clamp on `.shelf-card-text` is written four times. | One rule in `shelf.css` for those pages. | none | -3 lines |
| S7 | debt-low | `pages/today/today.css:14-15,36-41`, `pages/yearahead/yearahead.css:38-39,49-53` | The Adjust row, its choices and its filter are written twice, and a third time in `shared/answer/answer.css` (AdjustRow). | Use `AdjustRow` and `adjust-*` on both pages. | medium: tests look for the old class names | -12 lines CSS |
| S8 | debt-low | `lifeperiods`, `flyingstars`, `saju`, `ninestar`, `numerology`, `numbers`, `vedic`, `themes.css` | Good, mixed and bad colours typed by hand: `#e3f1df` 9 times, `#f4e2a6` with `#5a4300` 6, `#6d1f14` 5, `#f8e1dd` 5, `#665846` 9, `#fbf3e4` 10, `#fff5f8` 6. Near twins: `#5a4100`/`#5a4300`, `#1f5a37`/`#1f5a33`. | A few tone variables in `:root`, same values. Do not merge near twins without a look. | low: `readableColours.test.ts` reads six-figure colours from `:root` | about 0 lines |
| S9 | debt-low | `shared/agree/agree.css:33` | `var(--line, #d9cfbf)`: no `--line` exists, so the fallback always shows. | Write the colour itself. Not `--border`: that would change the look. | none | 1 line |
| S10 | debt-low | `pages/calendar/month.css:61` (699) and the rest (700) | At exactly 700 px the month's phone rules are off while other phone rules are on. `layout.ts` starts the tablet at 700, so 699 is the right one. | Use 699 for phone rules that pair with the layout. | low | 4 lines |

**Dead CSS (S2), each checked against the code:** `index.css:68,135-139` (`.seal*`); `themes.css:19-21` (`.jump-*`) and the stray comment at line 8; `people.css:15` (`.read-bar`); `reading.css:15-16` (`.system-picker`); `thai.css:19` (`.art-pills`); `calendar.css:52` (`.my-chart-bar`); `chart.css:8` (second copy of `.error`), `:88` (`.form-intro`); `shelf.css:52-55` (`.planned-*`), `:9` (first half, undone by `:61`); `saju.css:30-31`; `ninestar.css:15-16`; `flyingstars.css:70-71`; `numerology.css:45-46`; `numbers.css:16`; `vedic.css:28` (`.vd-nak`); `ziwei.css:33,35`; `install.css:4`. With D1: `index.css:147`, `wide.css:45`. With D4: `home.css:88-93`.

## 3. Content, reminders, install

| Id | Severity | Where | What | Fix | Risk | Size |
|---|---|---|---|---|---|---|
| D1 | debt-high | `core/channel/` (159 lines with its test), `core/store/storage.ts:6-56`, `App.tsx:179`, `SideBar.tsx:32`, `install/{install,android,AppCard}`, `vite.config.ts:10-37,110-115`, `.env.next`, `package.json` (`build:next`), `scripts/contrast.ts` (`--next`), `public/sw.js:6-19` | The test version `next` was removed on 17 December, but its code, words, styles and tests are still here. | Delete it all. | medium. The live cache name must keep its `destiny-atlas-` start, and storage keys must not change. `sw.js` is the one part to test offline and after an update. | about -300 lines |
| D2 | debt-medium | `sections/dreams/data.ts` | 80 sources typed in place, 12.6 KB; seven pages make up 47 of them. `thaiPages.ts` already names four of the seven. | Use the named sources. | low, see B7 | about -6 KB |
| D3 | debt-medium | `sections/pray/more.ts` | A patch file: 73 entries laid over the places by id. In 67 places it replaces text (73 fields) that is still written, translated and downloaded but never shown; 55 lines exist only to say `visitNote: undefined`. The last lines also filter out repeats at run time. | Move each field into its place, delete the hidden text, `MORE` and `fuller`. Do it with a script and compare `PLACES` before and after: it must be identical. | low with that comparison | about -140 lines |
| D4 | debt-medium | `sections/types.ts` (`placeholder`, `ready`), `app/tabs.tsx:25,69`, `pages/home/HomePage.tsx:43,79,84,189-210`, home words and `home.css:88-93` | "Coming later" tiles. No section uses them, and a test insists none does. | Delete. | none for readers | about -50 lines |
| D5 | debt-medium | `install/AppCard.tsx:7` | The whole update history (1,549 lines, 82 entries, both languages) downloads with Home: the AppCard file is 142 KB. It grows with every pull request. | `import()` it when "Update history" is tapped. | low: offline, the worker must already hold the file; show nothing until it comes | +5 lines, about -130 KB on Home |
| D6 | debt-medium | `reminders/input.ts:5`, `reminders/calendar.ts:3`, `sections/small/registry.ts:12` | Lower layers import from `pages/` (Good days choices, the calendar file writer, the small arts' words). | Move `ics.ts` and `choices.ts` to `calendar/gooddays/`; keep the small arts' names in `sections/small/`. Then add the rule to `structure.test.ts`. | low; `ics.ts` itself imports `today/today.ts` | moves only |
| D7 | debt-medium | `sections/pray/{thailand,thailandCentral,thailandEast,thailandRegions,birthYear,asia,asiaMore,asiaNew}.ts` | The same dress, manners and incense sentences are written again at the top of each file, 30 lines. They have drifted: `birthYear.ts:13` has แต่งตัวสุภาพ where the others have แต่งกายสุภาพ, and "and offer flowers" is แล้วถวาย in two files and และถวาย in two. `BASIC_SET` means different things in different files. | One `common.ts`, one name for each sentence. | low; two Thai lines change by a word | -20 lines |
| D8 | debt-low | 14 files in `arts/*/words*.ts` | 27 keys of the reading word sets that no code reads, only tests or nothing: Flying Stars `hourWhy elementCure plainKua`; numerology `yearTextBrief thaiPair`; Saju `shinsalText relationText elementHealth bodyPlain partnerPlain yearTip chapterTip colourPlain`; Thai `signFull lagnaLower directionPlain plainReuk`; Vedic `rashi signEn themeBrief nakText grahaText placementTone partnerStyle tithiGroup tithiGroupText sadeSatiText`. The tables behind most of them are used directly. | Delete the keys; point the tests at the tables. | low | about -80 lines |
| D9 | debt-low | `sections/charms/data.ts:13`, `types.ts` (`CharmRecipe`), `sections/content.test.ts` | `CHARM_RECIPES` has been an empty list since J2. | Delete with its type and tests. | none | -15 lines |
| D10 | debt-low | `install/android.ts:12-24`, `AppCard.tsx:144`, `testVersionForNow` | `REAL_APK_RELEASED` is always true, so the test download and its words can't show. | Delete the flag and that branch. | none | -10 lines |
| D11 | debt-low | `reminders/vows.ts` | `VOWS` may be null and is called with `?.`, from before My vows existed. | A plain function. | none | -4 lines |
| D12 | debt-low | `install/{updates.ts:75,install.ts:62,AppCard.tsx:22}` | "Is this opened from the home screen" is written three times. | One `isStandalone()`. | none | -4 lines |
| D13 | debt-low | `sections/small/lifeGraphText.ts:121-124,147-150` and `pages/small/words*.ts` | Three sentences (born before dawn, no birth time, picture title) are the same in both. Likewise the phone's motion question in `pages/compass` and `pages/festivals/luckyDirectionWords.ts`, and the disclaimer เป็นความเชื่อส่วนบุคคล in eight word files. | Share the first two. Leave the disclaimer: the pages word their notices differently in English. | none | -8 lines |
| D14 | debt-low | `shared/lens/words*.ts` (`everythingNote`), `lens.ts:34-36`, `LensPanel.tsx:124` | `HAS_LATER_ARTS` is always true now, so "All six traditions and all nine arts" can never show. | Delete the constant and the words. `'all'` must stay: it is saved on people's devices. | low | -6 lines |
| D15 | debt-low | `sections/oldBooks.ts` (`wales`), `sections/charms/charmSources.ts:31` (`wgbhFanta`) | Sources nobody cites. | Delete. | none | -2 lines |
| D16 | debt-low | 36 files | The same one-line helper `b(en, th)` under the names `b`, `both`, `m`, `t`. | Export once from a small file beside `content.types.ts`. | none; saves no lines, so only when a file is open anyway | 0 |

**knip.txt, this area.** Remove: `PLACES` in `names/check.ts:30` (nothing reads it) and, not in knip's list because a test uses it, `CHARM_RECIPES` (D9). Stop exporting, they are used in their own file: `openOutside turns EVENING minuteOf DEFAULTS songkranDay CHINESE_CLASHES RULE_SRC gemPlanet TAEMONG HATSUYUME birthPlanet BEST_PLACES placesFor digitOf BOOKS SMALL_MOST GMT`, the re-export of `birthdayIn` in `birth/ages.ts`, and the 23 types.

## 4. What can go, with no change for the reader

| Item | Lines saved | Risk |
|---|---|---|
| D1 test version | about 300 | medium (service worker) |
| D3 places patch file | about 140 | low |
| D8 unread word keys | about 80 | low |
| D4 "Coming later" tiles | about 50 | none |
| S2 dead CSS | about 45 | low |
| D7 repeated sentences | about 20 | low |
| D9, D10, D11, D12, D13, D14, D15 | about 50 | none |
| S5, S6, S7 | about 21 | low to medium |
| **Total** | **about 700 lines** | |

Line counts are estimates from the listed places, not from a finished change. Separately by size: D2 about 6 KB, S3 about 6 KB, D5 about 130 KB less on the first visit to Home.

## Leave alone

- `sections/*/world/*.ts` and `gatherWorld.ts`: many small files on purpose. They load after the page and need no list.
- Two homes for search words and first-time tips (`searchWords.ts`, `firstTime.ts`, and a field on world entries): odd, but world entries must bring their own.
- `'all'` beside `'world'` in the lens, `MOVED_FESTIVALS`, old tab aliases, storage keys starting with `bazi.`: saved on devices or in links.
- `festivals/published.ts`: only tests use it, and it says so.
- `.shelf-page.shelf-page > *`: doubled to win over page sheets. S1 does not replace it.
- `grid-template-columns … !important` in `chart.css:49`: beats an inline style.
- Letters such as BTS, MRT, JR, PPTV, .ics, UTC, D9 and book titles inside Thai text: signs, names and terms as Thai people see them. `(Allow)` is the word on the phone's own button.
- Class names in code that no CSS uses (about 80): many are hooks for tests, and golden files hold them.
- Same page cited in two topics (23 addresses in all): each topic loads on its own.
- `changelog.ts` mentions of old names and counts: history.

## Not checked

- Selectors made of several live classes that never meet. 2,152 of 2,846 selectors were seen on screen; the rest need states the walk did not reach (several arts' calendars, the compass, unsure birth times), so none of them is called dead here.
- B1 was measured in Thai at 390 px only. The other nine pairs in S1 come from comparing rules on elements seen, not from seeing a difference.
- The near-twin colours in S8 were not looked at by eye.
- Jargon on its own: the existing plain-words tests cover it; I did not read all 3.4 MB of content.
- Whether facts in the content are true.

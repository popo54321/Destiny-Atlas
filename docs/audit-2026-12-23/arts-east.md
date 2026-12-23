# arts-east: bazi, ziwei, flyingstars, ninestar, saju, sukuyo, and the shared files in src/arts

Overall: healthy. The sums agree with each other and with the published cases in the tests. The debt is mostly copying: the calendar page thirteen times over, small helpers and year/branch tables several times over, and word tables nobody reads.
My scripts and their output are in `audit/arts-east/`: `dead2.cjs` (members no code reads, by types), `testonly.cjs` (exports only tests use), `slots.test.ts`, `gua.test.ts`, `range.test.ts`. "Lines" are net and estimated by reading, unless marked measured.

## 1. Bugs

| id | severity | where | what | fix | risk | size |
|---|---|---|---|---|---|---|
| B1 | bug-low | `src/arts/saju/goodDays.ts` `koreanSlots`, the `hs` line | **Wrong hour name where the Korean hour boundary is moved by more than 60 minutes** (much of western Europe in summer, western China). REPRODUCED for 10 July 2026, day 乙酉: Paris (shift 110) gives 己亥時 for the 22:50 piece and 丁亥時 for 00:00–00:50. Expected 丁亥 at night, 乙亥 (the evening before) after midnight. Berlin (65) and Urumqi (130) the same; Seoul (30) and New York (55) are right. The code adds a day for every piece that runs past midnight, meant for 子 only; when the shift passes 60 minutes 亥 is the hour that crosses. | Next day's stem only when `branch === '子' && part === 1`; the previous day's when `branch !== '子' && part === -1`. Add Paris to a test. Decide at the same time whether the early 亥 piece should also use the day before for its hour god and clash (it uses today's now). | Low; Korean and Thai places don't change | 3 lines + test |
| B2 | bug-low | `src/arts/bazi/daily.ts` (`bring('love', …)` and the month loop) | **Bazi speaks of a partner to a child.** REPRODUCED with a girl born 5 May 2018, 1–12 December 2026: "The day brings the sign of a partner, which helps you." on 3 days and the month's version on all 12. HANDOVER J83 reads love for 18 and over in "when", the people and couples; Saju's daily already leaves its partner star out under 18. | Guard the partner-star lines (day and month) with `isAdult`, as `saju/daily.ts` does. The Love row itself stays: every art shows it. | Low; daily goldens for adults don't change | 3 lines + test |
| B3 | bug-low, visible | the calendars | **Today is not marked in 8 of 13 calendars.** Sukuyo, Mahabote, Tibetan and JavaBali put the class `today` on the cell, but no style sheet has a rule for it there (only numerology, saju, vedic and ziwei have one; feng shui uses `fs-today`). Bazi, Thai, Western and Nine Star set no class at all. Read from the code and CSS, not checked in a browser. | One `.calendar .day.today` rule in `calendar.css`, set by the shared grid (C1). It changes the look a little, so it is a choice for the coordinator; the four with a dead class are the clear mistake. | Low; HTML goldens change for Bazi, Thai, Western, Nine Star | ~5 lines |

Checked and right (so nobody re-checks): `dayGanzhi` = `dayPillar` for 73,000 days from 1900 (0 differences), and = lunar-typescript on every 50th; `mingGua` = `kuaNumber` in number and group for 1800–2199, both sexes, and in both directions for 1950–1959; `yearGanZhi` = `pillarOfYear` for years 1–2999; both `SOLAR_MONTH_START` lists are equal. Good days and daily of all six arts gave no error on 10 June of 1850, 1899, 1901, 2099, 2101 and 2150. The arts' published cases are in tests the brief reports as passing; I did not run them again.

## 2. The calendars (all 13 arts)

**C1, debt-high.** Every `*Calendar.tsx` holds its own copy of: the month state and "clear the selection", the Year box and Month list (14 lines), the weekday row, the blank cells, the day button with its class string, `onPick`, `mark` and `panel`. Six keep their own month names although `i18n/dates.ts` exports `MONTHS_EN`/`MONTHS_TH`. Nine arts also carry `year` and `month` in three words files each. The copies have already drifted: three ways to know today (`todayIso()`, `new Date()` by hand, a string key), Thai weekdays "อา." in some and "อา" in others, and B3.

Proposed shape, one file `src/calendar/MonthCalendar.tsx`, as small parts and not a frame with options:

```tsx
/** The month shown and the day tapped. Changing the month clears the tapped day. */
export function useCalendarMonth(key: StorageKey): { ym; setMonth; selected: string | undefined; select(iso) }

/** Previous/next, the Year box and the Month list; its own words. `children`: extra fields (Bazi's zone and chart, Vedic's place). */
export function MonthControls(p: { ym: YearMonth; onChange: (p: Partial<YearMonth>) => void; min?: number; max?: number; children?: ReactNode })

/** Weekday row, blanks and day buttons. Knows selected, today and the hook's mark; the art gives the class and the inside of a cell. */
export function MonthGrid<D>(p: { ym; days: D[]; iso: (d: D) => string; selected?: string; onSelect: (iso: string) => void; hook?: CalendarDayHook
  weekday?: (i: number) => ReactNode      // Saju's 일, Tibetan's stars
  cellClass?: (d: D) => string | false | undefined
  cell: (d: D) => ReactNode })
```

The art keeps its title, help, legend, `useMe`, `DayDetail` and anything under the grid. Bazi uses `MonthControls` and `MonthGrid` but not the hook (its settings hold more than a month). Java and Bali keep the island tabs.

- Saving: about 25–30 lines × 13, plus month and week constants and the `year`/`month` words, less ~90 for the new file: **about 300 lines**.
- Risk: medium-low. `page-calendar-*.html.txt` goldens hold the exact HTML of the first nine, so class order and spaces will change them. Do it art by art and accept only class-order, today and weekday-dot differences. Later arts have no HTML golden: compare screenshots.
- Keep: Vedic's days run by place and sunrise, Thai's `selected` survives a month change (harmless, since it is looked up by date). Java and Bali stop at 2199.

**C2, debt-low.** Six arts have both `plainCalendar.ts` and `calendarWords*.ts`, two word sets for one page. In ziwei both export an interface named `ZiweiCalendarWords` with different members. Fold the first into the second when C1 touches the file (~30 lines).

## 3. The same rule or table twice

| id | severity | where | what | fix | risk | lines saved |
|---|---|---|---|---|---|---|
| D1 | debt-medium | `bazi/mingGua.ts`, `flyingstars/flyingstars.ts` `kuaNumber`/`mansions` | The Ming Gua formula, the East/West groups and the best direction, twice. Equal today. | Move `kuaNumber` and the Eight Mansions table to `core/luoshu/kua.ts`; Bazi keeps the trigram names | Low (equality tested above) | 15 |
| D2 | debt-medium | year → branch or pillar: `flow.yearGanZhi`, `yearClash.pillarOfYear`, `flyingstars.yearBranchOf`, `ninestar.yearBranch`, `koreanYear.yearSign`, `saju/reading.everydayAnimal`, `mingGua.yearOfPillar`, `claude/derive.baziYearFor`, `thai/birthYears.animalOfYear`, `sections/small/turkic.ts` | The `(year − 4) % 12` sum in ten places | `yearPillar(year)` in `core/ganzhi/tables.ts` | Low | 12 |
| D3 | debt-medium | `flyingstars/calendarDays.ts` `dayGanzhi` + `STEMS`; `BRANCHES` strings in flyingstars, ninestar, `core/luoshu/solar.ts`; `GEN`/`CTRL` in flyingstars and ninestar | Own day count, own branch list, own element cycle | `dayPillar`; `BRANCHES` from core/ganzhi; `GEN`/`CTRL` once in `core/luoshu/board.ts` (its elements are lower case, so not `GENERATES`) | Low; `BRANCHES.indexOf` and `[i]` work the same on the array, but its type is narrower | 12 |
| D4 | debt-medium | `saju/sinsal.ts` `NOBLE`, `MUNCHANG`, `YANGIN`, `HONGYEOM`; `saju/goodDays.ts` `GWIIN`; `bazi/stars.ts` | The star tables again: 천을귀인 three times, the other three twice. Same content. | Export the four from `bazi/stars.ts` (`saju/chart.ts` already imports from that file) and use them | Low. 壬癸 is written 巳卯 in one and 卯巳 in the other, and Saju prints that order in its detail lines: sort there or accept a golden change | 9 |
| D5 | debt-medium | `bazi/rateDay.ts` `rateDay` (English reasons and warnings) and `bazi/goodDays.ts` `dayFacts` + the words' `day()` | The almanac's verdict is worked out twice, once as English sentences and once as facts. `BAZI_GD_EN.day` returns null so the first is still used, and `chineseDay` then finds the bans by a regular expression over the English sentences, so rewording one breaks the ban list silently. | `BAZI_GD_EN.day` words the facts like the other three sets; `rateDay` returns score, grade and rules only | Medium: English goldens must stay letter for letter. Do it alone. | 45 |
| D6 | debt-low | `rateDay.ts` and `goodDays.ts`, `role(t)` | A regular expression on the Ten God's name; `STRUCTURE_OF` is the same map | Use `STRUCTURE_OF` | None | 3 |
| D7 | debt-low | `SOLAR_MONTH_START` (flyingstars/texts, ninestar), `MONTH_FULL` (flyingstars/words, ninestar/plainTexts), month names in `flyingstars/texts`, `flyingstars/words.th`, `saju/texts`, `saju/words.th`, `saju/dayWords.th`, `ziwei/words`, `ziwei/words.th` | Copies of `i18n/dates.ts` and of each other | One start list in core/luoshu; months from i18n/dates | None | 18 |
| D8 | debt-low | the four pillars as `{key, stem, branch}` | The same map written 12 times in src (measured) | `simplePillars(chart)` beside `SimplePillar` | None | 8 |
| D9 | debt-low | `isAdult` in bazi/when and saju/when, `ageOn` in bazi/when and numerology | The age sum in 3 places | `ageOn` in core/time, `ADULT = 18` with it | None | 6 |
| D10 | debt-low | `clashes` in saju/goodDays, saju/export, SajuCalendar, bazi/goodDays, bazi/rateDay, and 7 inline uses | `SIX_CLASH.has(pairKey(a, b))` | `clashes(a, b)` in core/ganzhi | None | 10 |
| D11 | debt-low | `saju/chart.ts` `generatorOf`, `controllerOf`, `GROUP_PLAIN` (has `GROUP_KO` inside); `saju/reading.ts` `mainQi`, `STRUCTURES` | Copies of what `bazi/strength.ts` and `saju/korean.ts` hold | Import them (`STRUCTURES` needs an export) | None | 7 |
| D12 | debt-low | `cap` and near-copies: 37 "first letter up" in src, 19 "first letter down"; English lists by hand in `bazi/notSureWords`, `bazi/plainLuck`, `flyingstars/roomWords`, `flyingstars/yearAheadWords` and 6 files outside my area | One helper each | `cap`, `lowerFirst`, and `andList(xs, word = 'and')` in core/text | Low; Thai files keep `thaiList` | 25 (src) |
| D13 | debt-low | `const wd = (d: DayRef) => …` | In 9 files (measured) | Export `dayLabel` from `export/calendar/range.ts` | None | 14 |
| D14 | debt-low | verdict → tone in `bazi/yearAhead`, `saju/yearAhead`, `ninestar/yearAhead`; the seven topics in `bazi/yearAhead`, `ziwei/yearAhead` ×2, `thai/yearAhead` | `VERDICT_TONE` (lifeperiods/scale) and `DAY_TOPICS` (core/agree) exist | Use them | None | 5 |
| D15 | debt-low | `ziPart` in the bazi, ziwei and flyingstars Good-days words (6 files), `ziPart` text differs only by language | Three copies per language | Put both in `calendar/gooddays/term.ts` | None | 5 |
| D16 | debt-low | `bazi/claude/derive.ts` `lifeStageOf` | The twelve life stages written again beside the engine's `lifeStage` | Import `lifeStage` | Low; run `contradictions` and the Claude export tests | 9 |

## 4. Dead code and dead words

Checked with a type-aware script, then by grep. "TESTONLY" ones are noted.

| id | severity | where | what | saving |
|---|---|---|---|---|
| X1 | debt-medium | `bazi/rateDay.ts` | `findGoodDays` is used by one test. With it go `GoodDay.date/weekday/almanac/personal`, `FindOptions.from/days/weekdaysOnly/weekendsOnly`, `WEEKDAYS`, and the made-up `from: {year: 0…}` in `dayPage.ts`. Point the test at `rateDay`. | 35 lines |
| X2 | debt-low | flyingstars `STAR_FS.person/body`, `MANSION.use`, `KUA.nature`, both languages | No reader. 52 texts. | 6.1 KB (measured), 5 lines |
| X3 | debt-low | `bazi/texts` `ELEMENT_LIFE.season`; ziwei `HUA_TEXT/HUA_TH.text`; `saju/korean` `STAGE_KO.power`; `saju/chart` `PILLAR_KO.palace`; `StarFlight.ruler`; `ChartAnalysis.scheme`; `NineStarChart.gender`; ninestar `DayInfo.monthBranch`; `ZiweiPalace.order`, `decade.index`, `ZiweiChart.tianfu` (test only) | Fields nobody reads. `monthBranch` is in the calendar goldens, so they change. The Claude export's JSON leaves the analysis out, but `formatForClaude.ts` promises to only add fields for a future connector, so `scheme` is the one to ask about. | ~15 lines |
| X4 | debt-low | words members no code reads: ziwei `palaceGloss`, `ZiweiTogetherWords.stars`, `ZiweiWords.list`; saju `cap`, `colourPlain`, `groupName`, `thisMonth`; flyingstars `solarStartFull`; sukuyo `spell.short`; bazi `PlainAnalysisWords.and` | Remove the member in the type and both languages (the local helper stays where the file uses it) | ~28 lines |
| X5 | debt-low | saju `godText`, `stageName`, `shinsalText`, `relationText`, `elementHealth`, `bodyPlain`, `partnerPlain`, `yearTip`, `chapterTip`; flyingstars `elementCure`, `plainKua` | On the words interface only so `thai.test.ts` can check them; each words file uses its own table directly. `stageName` alone has no reader at all. Take them off the interface. Every key is already forced by the types except the string-keyed ones (`shinsalText`, `relationText`, `stageName`); give those real key types. | ~40 lines |
| X6 | debt-low | `ninestar/almanac.published.ts` | Test data in a file named like code. Rename `almanac.fixture.ts`, as `queries.fixture.ts` is. | 0 |

**Unused exports (knip), one by one**

- Remove: `bazi/togetherWords.th VERDICT` (same words as `STRETCH`), `ziwei/togetherWords zwPalace`, `ziwei/togetherWords.th tam` (also fix the two header comments that say other notes use them), the re-exports `CHOKU`, `MARKS` in `ninestar/ninestar.ts`, `dayNumber` in `saju/almanac.ts`, `setNameEntry` in `personData.ts`, `thaiClock` in the export line of `planetMoves.ts`, type `SukuyoWords` in `sukuyo/words.ts`.
- Stop exporting (used in their own file): `DAY_PAGE_EN`; `isWedding`, `weddingWarnings`; `SETTLED`, `NEAR_TERM`; `STRETCH_EN`; `WHEN_SUBJECTS`, `ageOn` (or D9); `MARKS`, `CHOKU` in `ninestar/almanac`; `NEXT_YEAR_LEAD`; `luckyDay`; `trip/words EN`; `PALACE_TOPICS`; `DAY_EN`; `saju/when` `SUBJECTS`, `starsOf`, `starPoints`, `OPEN`, `openYears`; `WHEN_EN`, `WHEN_TH`; `characterLine`, `watchLine`; `mod27`; `ziwei` `reaches`, `areaLine`, `ziweiMonthTopics`. Types the same way: `PillarChange`, `MoneyRank`, `FsEra`, `OutsideView`, `AreaView`, `YearNote`, `FrontKind`, `FsYearFacts`, `LuckyDaysWords`, `StarWords`, `SoundLink`, `CoupleYear` (saju), `SubjectWindows`, `Station`, `FlowFeel`.
- Keep: none of the list needs its `export`.

## 5. Shape

| id | severity | where | what | fix | lines |
|---|---|---|---|---|---|
| S1 | debt-low | small word sets split over three files (`x.ts`, `x.th.ts`, `x.types.ts`): `viewWords` in ninestar, saju, thai, vedic, western (24–30 lines for two or three words), `hitWords`, `borderWords` | Newer sets (`coupleWords`, `whenWords`, `luckyDaysWords`) hold both languages in one file. The split exists only because `x.ts` imports the Thai, which the import-cycle rule forbids the other way. | One file for a set under about 60 lines; leave big ones split | 60, and ~14 files |
| S2 | debt-low | 13 `matchNames.ts` (14 lines each) | Read by the art's own `match.ts` and `index.ts` only | Could move into `match.ts`; saves 13 files and ~40 lines. Do it only if file count matters. | 40 |
| S3 | debt-low | `FlyingStarsView.tsx` (466), `saju/reading.ts` `sajuReading` (about 360 lines in one function), `bazi/reading.ts`, `ziweiDay` | `sajuReading` is one function of sixteen sections, each a `sections.push`. It reads in order, so the cost is the shared locals. | Split into one function per section only when next changed; no lines saved | 0 |
| S4 | debt-low | `bazi/export.ts` (`as never` ×4), `bazi/flow.ts:38` | Casts that switch the type check off. In export the callers already pass `Stem` and `Branch`; so the parameters should be typed that way. | Type the two helpers and drop the casts; `flow.ts` needs `chart: NatalChart`. | 0 |
| S5 | debt-low | `saju` takes `STRUCTURE_OF`, `Verdict`, `stretchNow`, `SimplePillar`, `assessPillar` from inside `bazi/` | One direction and documented in the file heads, except `BaziView` → `saju/twin.ts` and `DayPage` → `saju/almanac` | Leave; don't build a third folder for it | 0 |

## What can go with no change for the person using the app

| what | lines |
|---|---|
| C1 shared calendar parts (the look changes only by B3 and the weekday dots) | ~300 |
| C2 one word set per calendar | ~30 |
| D1–D16 second copies | ~200 |
| X1 `findGoodDays` | ~35 |
| X2–X5 dead words and fields | ~88, and 6.1 KB of text for X2 |
| S1 small word sets in one file | ~60 |
| **Total** | **~710** (S2 would add ~40) |

Suggested order: B1, B2; X and the export list; D2, D3, D8–D16; D1, D4, D7; C1 with B3; D5 alone.

## Leave alone

- `bazi/daily.ts` and `saju/daily.ts`, `bazi/when.ts` and `saju/when.ts`: same file names and frame, different rules and sources (12 years by signs against 10 years by points, months only in Saju). Only `isAdult` is shared. Merging them would mix two arts.
- `assessPillar` beside `meetPillar` in `bazi/flow.ts`: Saju's older sum and Bazi's own. Both are used.
- `dayMasterStrength` beside `helpingElement`: Saju starts from points alone on purpose.
- `dayStar` and `japaneseDayStar`: two countries' rules. Korean dates from core/lunisolar and Chinese dates from lunar-typescript: the midnight differs by an hour.
- Saju's `BAEKHO`/`GOEGANG` against Bazi's 魁罡 (壬戌 in one only): the sources differ, noted in the file.
- Saju's late 자시 keeps the day's own hour gods while the stem moves on: the 야자시 rule.
- The three getters `get yearRange()` in calendar words: the year setting can change while the app runs.
- `bazi/notSure.ts` and `ziwei/borders.ts`: they share `border.ts`; Zi Wei lets the person choose and Bazi only shows. The two-column block in the two views is alike for ~20 lines, not worth a component yet.
- `base.ts`, `registry.ts`, `views.ts`, `calendars.ts`, `answers.ts`, `lateArts.ts`, `lateParts.ts`, `load.ts`, `loadParts.ts`: they look like five lists of the same arts, but each keeps code off some page. `thaiRules.ts`, `koreanRules.ts`, `japaneseDays.tsx`, `personData.ts` are the doors `structure.test.ts` asks for.
- `ArtTheme.look` and `ArtTopics.why`: read by people, not code, and say so.
- `_resetMyChartCache`, `_resetHelpChange` and exports used by tests (`homeDay`, `hourStar`, `sajuVerdict`, `buildZiwei` …).

## Not checked

- No browser: B3 is from the code and the CSS.
- The books behind the tables; only that the copies agree and that tests hold published cases.
- `ninestar/trip/`, `flyingstars/RoomPlan` and `CondoFronts` beyond the scripts; article texts; the Thai wording.
- Line counts are estimates by reading, except where marked measured.
- `vedic`, `western`, `thai`, `numerology`, `tibetan`, `mahabote`, `javabali` only for their calendars and for copies my searches met.

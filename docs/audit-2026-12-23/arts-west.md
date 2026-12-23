# Audit: arts-west (thai, vedic, western, numerology, mahabote, tibetan, javabali)

Paths are under `src/arts/` unless they start with `src/`. "Lines" = lines saved (tests not counted). Scripts and their raw output: `audit/arts-west/run/`.
**Reproduced** = I ran the app's code or the built app and saw it. **Read** = confirmed by reading only.

Overall: the sums are healthy. The bugs sit at the edges (births abroad, 29 February, clock changes, year setting). The debt is mostly second copies of small tables and words that no code reads.

## 1. Bugs

| id | sev | where | what happens / what should | fix | risk | size |
|---|---|---|---|---|---|---|
| B1 | bug-high | mahabote/mahabote.ts:51, 76 | **Reproduced.** `S.sunriseMinute` answers on Thailand's old clock (UTC+06:42; its own doc says so) and is compared with the birth place's clock. New York, June 1990, births at 9:00, 12:00 and 15:00: 84 of 84 are told "You were born after midnight and before sunrise" and get a second house. London: 28 of 84. Bangkok is 18 minutes out the other way (6 July 1995, 05:40: sunrise is 05:55, no note). | Take the sunrise at the place in its own time (`sunTimes`/`localToUtc`, as javabali/birth.ts does) and compare moments with `utcMillis`. Add New York, London and Auckland to the test; the plan (docs .../mahabote/fit.md:458) asked for that and the sunrise test has only Bangkok. | low | 8 |
| B2 | bug-low | thai/yearAhead.ts:97 | **Reproduced.** Born on 29 February: in a year without one, `S.runningAge` throws on "29 February 2027". `safeOr` in src/yearahead/yearAhead.ts hides it, so ALL of Thai's dates (birthday and change of life chapter) vanish from Year ahead. | `birthdayIn` from src/core/time/age.ts, plus a test. The same rule is written a second time by hand in thai/moves.ts (`yearRole`): use `birthdayIn` there too. Western gives 1 March correctly, because `Date.UTC` rolls over. | none | 3 |
| B3 | bug-low | vedic/goodDays.ts:139-140, 453 (`localMid + minutes`, `toMin`) | **Reproduced.** On the day the clocks change, the Indian hour slots are an hour out in Good days. New York, 14 March 2027: best time 10:07-13:05, but the slots give the lucky midday stretch as 11:41-12:05 (it is 12:41). 1 November 2026: 12:18-12:39 (it is 11:18). | Western already does it right (western/goodDays.ts:364-367). Move that `toMin` to src/calendar/gooddays/sun.ts for both. dayHours.ts turns slots back into moments with `midnight + minutes`, so change both sides together. | medium | 15 |
| B4 | bug-low | western/WesternCalendar.tsx:125, 147; vedic/VedicCalendar.tsx:222 | **Reproduced in the built app.** Year setting ignored. Thai: year box 2569 and "ช่วงดาวเดินถอยหลังในปี 2569", but the day says "10 ธันวาคม 2026" and the list "26 กุมภาพันธ์ 2026". English with BE: the Western and Indian day headings say 2026 beside 2569. English "Retrograde periods in 2026" too (calendarWords.ts:14). | `yearIn` / `longDate` from src/i18n/dates.ts | none | 5 |
| B5 | bug-low | western/goodDays.ts (targets, "Aspects to the natal chart at midday") | **Reproduced.** No birth time: Good days still scores links to "your natal Moon" from the noon Moon, up to 6° out with a 5° orb, on 25 of 31 days in January 2027. The reading, the match and `transits()` leave that Moon out on purpose. HANDOVER J26 left this "to J25", which never did it. | Skip the Moon when `!natal.timeKnown`. Changes grades for people with no time. | low | 1 |
| B6 | bug-low | thai/plainCalendar.ts (`kalaWhen`, both languages) | **Reproduced.** The Thai calendar says the year's weekdays count "from วันเถลิงศก, 16 April" for every year. True from 2013 to 2042; 15 April in 20 years between 1960 and 2012, 13 to 20 April over the calendar's whole range. The comment in ThaiCalendar.tsx says 16 as well. | Work the date out with `S.csOfDay` and pass it in | none | 6 |
| B7 | bug-low | vedic/panchang.ts:151, 172 | **Reproduced.** When Ekadashi, full or new moon holds two sunrises across a month end, it is marked on both days (inside a month only on the first). 7 month ends in 1950-2100: Sep/Oct 2013, Oct 2016 (Sep 30/Oct 1), Apr 2019, next Nov 2059. | Work out the sunrise of the day before the 1st too | none | 2 |
| B8 | bug-low | thai/thai.ts (`isRetrograde(b, local)`) | **Read + counted.** Planets use the Thai date of the birth, the พักร์ mark the birth place's date. An evening birth in the Americas gets the mark of the day before: about 4% of dates have one planet that differs. | Pass `t`, not `local` | none | 1 |
| B9 | bug-low | western/WesternCalendar.tsx, westernDays.ts `planetaryHours` | **Read.** Planetary hours are worked out for the BIRTH place and printed on the device's clock. Born in New York, living in Bangkok: the "day" hours start about 19:00. The Western calendar also never reads "Where I live now", which the Indian calendar and Good days use. | Use the same place rule as VedicCalendar, and `sunDay` (see D4) | low | 20 |

Inconsistent, for the coordinator to decide: the Thai and Western calendars are the only two of my seven that don't mark today.

## 2. Two copies of one rule or table

| id | sev | where | what | fix | risk | lines |
|---|---|---|---|---|---|---|
| D1 | debt-high | thai/texts.ts:102 `WEEKDAY_TEXT.hex` and thai/lucky.ts:15 `THAI_COLOUR` | The weekday colours are kept twice and have drifted: 5 of 8 differ (Monday #d9b52b / #e8c547). The colour on the reading isn't the one on the lucky page. | `WEEKDAY_TEXT` takes hex and name from one table. Slight change of shade on the reading: choose the lucky page's. | low | 0 |
| D2 | debt-medium | vedic/lucky.ts | Own copies of `Graha`, `SIGN_LORD`, the weekday planets (twice, as an inline list) and `housesRuled`, all in vedic.ts. | Import them (`SEVEN[weekday]`) | none | 5 |
| D3 | debt-medium | thai/lucky.ts:12, 43 | `ThaiPlanet` = `DayPlanet` under a name that thai.ts uses for something else; planet names a second time (`DAY_PLANET_EN/TH`). 3 casts go with it. | Use `DayPlanet` and the existing names | none | 6 |
| D4 | debt-medium | western/westernDays.ts (`CHALDEAN`, `DAY_RULER`, `planetaryHours`) and western/goodDays.ts | Planetary hours worked out twice, by two sunrise searches and two Bangkoks (13.7563 and 13.75). vedic/dayHours.ts `HORA_ORDER` is a third. | One function from `sunDay`, used by the calendar and Good days. The comment on `WESTERN_BANGKOK` says the finer place is deliberate, "so hours stay where they were": it moves them by seconds. | low | 30 |
| D5 | debt-medium | "house counted from a sign": vedic.ts `houseFrom`, vedic/goodDays.ts:332 (same name again), panchang.ts, match.ts, yearAhead.ts `fromMoon`; thai/daily.ts `houseOf`, moves.ts `houseFrom`, otherSites.ts | 8 copies, two argument orders (`houseOf(sign, rising)` and `houseFrom(rising, sign)`), easy to swap by mistake | One `houseFrom(from, sign)` in src/core or src/astro | none | 8 |
| D6 | debt-medium | thai/thaiDays.ts `taksaFeel`, chapter.ts `periodTone` (+ `HELPS`); chapter.ts `placeOf`, lucky.ts `where`, both = `S.taksaPlace` | "ศรี เดช มนตรี help, กาลกิณี harms" kept twice; "which place is this planet" three ways | `periodTone` from `taksaFeel`; `S.taksaPlace` everywhere | none | 4 |
| D7 | debt-medium | thai/yearAhead.ts `timeOf`, moves.ts `msOf` (library moment to ms, with 402 and 2_440_588); thai.ts `thaiDateOf`, moves.ts `thaiClock` | Same conversions twice | One of each, in thai.ts | none | 7 |
| D8 | debt-low | thai.ts `ANIMAL_EN` / animals.ts `ANIMAL_YEAR_EN`; `HOLY_EN` in ThaiCalendar.tsx and thai/export.ts; Moon phase names in western/export.ts, WesternCalendar.tsx and src/astro/ephemeris.ts:164; sign names in thai.ts, vedic.ts, western/reading.ts, western/words.ts and lucky.ts (`SIGNS` is in ephemeris) | Second to fifth copies | Import the first | none | 14 |
| D9 | debt-low | month and weekday names: 12 lists of months and 9 of weekdays in my arts | src/i18n/dates.ts has them; the three newest calendars already import them. (The whole app has about 40 lists of months.) Thai weekday heads are "อา." in some and "อา" in others: decide once. | Export weekday lists from dates.ts and import | none | 20 |
| D10 | debt-low | `ordinal`: 10 versions (5 in vedic alone); `cap`/`lowerFirst`: 14 in my arts, about 35 in the app; `hh:mm`, `isoOf`, `pad2` by hand in thaiDays.ts, vedic.ts, westernDays.ts, WesternCalendar.tsx, numerology/export.ts | The simple `ordinal`s say "21th", harmless today (houses only go to 12) | `ordinal`, `cap`, `lowerFirst` in src/core/text; `hhmm`, `isoOf`, `pad2` from core/time | none | 25 |
| D11 | debt-low | numerology/lucky.ts:16 `single` | Second `single`, written another way, beside the one in numerology.ts it imports from | Import | none | 1 |
| D12 | debt-low | vedic: `YEAR`/`Y`/`DASHA_YEAR_DAYS` in rarity.ts, saturn.ts, reading.ts, vedic.ts; `STRENGTH_TONE` in yearAhead.ts and lifePeriods.ts; `RIKTA` and `isVishti` in goodDays.ts and inline in panchang.ts | Repeats inside one art. (31_556_952_000 in yearAhead.ts is a different, calendar year: leave it.) | Export once | none | 6 |
| D13 | debt-low | `langOf` in mahabote/yearAhead.ts and tibetan/yearAhead.ts; `w === WESTERN_WORDS.en` 4 times in WesternCalendar.tsx | The language is guessed from which word set was passed in | `lang` in `YaWords`; pass `lang` as a prop | none | 6 |

## 3. Shape

| id | sev | where | what | fix | risk | lines |
|---|---|---|---|---|---|---|
| S1 | debt-medium | thai, vedic, western, numerology: `viewWords(.th/.types).ts` beside `plainView.ts`; `calendarWords(.th/.types).ts` beside `plainCalendar.ts` | One screen's words in four files. In Thai, Indian and Western `viewWords` is three files for 2 to 4 strings, one of them ("Your reading") already the default in src/reading/viewWords.ts. Both files export types with the SAME name (`ThaiCalendarWords`, `VedicCalendarWords`, `WesternCalendarWords`, `NumerologyCalendarWords`, `ThaiViewWords`, `VedicViewWords`, `WesternViewWords`). The three newest arts need one `words.ts`. | Fold viewWords into plainView and calendarWords into plainCalendar (keep the getters for year texts) | low | 110 |
| S2 | debt-medium | vedic/VedicCalendar.tsx:211-368 `DayDetail` and `DayDetailTh` | One day panel written out twice, 77 lines each, one per language: every change must be made twice (B4 is in one only). The only place in my arts that does it. | One component with its words in plainCalendar. Do it after S1, with the calendar page compared before and after. | medium | 55 |
| S3 | debt-medium | `bisect` in western/westernDays.ts (used by vedic/yearAhead.ts); `fmtTime` in vedic.ts (used by western/goodDays.ts) | Two general helpers live inside an art, so Indian and Western import each other | `bisect` to src/astro, `fmtTime` to src/core/time | none | 0 |
| S4 | debt-low | "find when a sign changes" by halving: vedic/yogas.ts `saturnIngresses`, western/goodDays.ts `nextIngress`, src/arts/planetMoves.ts `lahiriMoves` | Same loop as `bisect` | Use `bisect` with its step as an argument (they stop at 1 h, 1 min and 30 s: keep each, or dates near midnight can move) | low | 14 |
| S5 | debt-low | `vedicFromChart(chart)` worked out afresh by gdPerson, lucky, match, life periods, calendar and view; two private caches (yearAhead.ts `chartOf`, lucky.ts `vedicCache`) | Caches patched on per caller | One WeakMap inside `vedicFromChart`; drop the two | low | 12 |
| S6 | debt-low | src/yearahead/yearAhead.ts `MONTH`, `YaCtx.thai`, `thaiWindow` | Shared page code has one art's name in it, because the registry gives a month and not its window | Give `month` the window's `from` and `to`; Thai keeps its window in a WeakMap | medium | 12 |
| S7 | debt-low | WesternView.tsx:22 `read(...) as HouseSystem`, VedicView.tsx `as Style` | A saved value is trusted by a cast; western/export.ts:20 checks the same key | Use the export's `houseSystem()` in the view | none | 0 |

Functions that do too much: only `judge` in vedic/goodDays.ts (190 lines, about 12 rules one after another) is hard to follow; the last two blocks (hours, seasons) could be functions of their own. `thaiReading`, `vedicReading`, `numerologyReading` and `westernReading` are long but flat, one block per section: leave.

## 4. Dead code and words

Found by asking TypeScript for the readers of every property; I dropped the ones reached by a computed key.

| id | sev | what | lines |
|---|---|---|---|
| X1 | debt-medium | **Word-set keys no page reads.** The tables behind them are used inside words.ts, so only the key, its type and its Thai twin go. Thai: semi, ordinal, bodyName, dayPlanet, signFull, houseName, lunar, lagnaLower, houseText, dignityList, semiList, maha, aspect, pair, direction, directionPlain, plainReuk. Vedic: list, monthYear, rashi, signEn, pos, houseName, themeBrief, signText, nakText, gana, grahaText, houseText, placementTone, partnerStyle, dignity, tithiGroup, tithiGroupText, sadeSatiText, special, career, careerBrief, bodyDetail, nakPlain, bodyPlain, mahapurushaPlain, colourChoice, heartJoin. Western: list, modality, elementText, modalityText, dignityText, phaseText, plainMoonNeed, plainElement, plainPhase, plainLink, plainForce; YearLordWords.planet and .sign. Numerology: yearTextBrief, masterYear, lesson, bridge, thaiPair, verdict; PlainWords.list; NumerologyTogetherWords.number; NumerologyCalendarWords.art. **About 20 of them are read by the Thai coverage tests** (vedic, western, numerology `thai.test.ts`): type the tables by their real keys (`Record<ElementW, ...>`, not `Record<string, ...>`) so the compiler does that check, then drop key and test line together. | 170 |
| X2 | debt-low | **Text nobody sees.** Thai `LETTERS` (texts.ts:125 and words.th.ts:145; the live table is numerology/thaiNumbers.ts `PLANET_LETTERS`); `BRIDGE_TH`; numerology `keywords` (24 lines); Western `pointText.asks` (28 phrases) and `plainView.wheel`; Thai calendar `badMoon`; Tibetan `yearName`, `reading.sign.sheep`; Java and Bali `reading.why.both`, `match.outside`; Vedic `yoga.yogakaraka.name/gloss` | 75 |
| X3 | debt-low | **Code nobody calls:** vedic/panchang.ts `personalDay` (its own comment says so; two tests hold it up), ashtakavarga.ts `weightIn`, thaiNumbers.ts `letterGroup` | 22 |
| X4 | debt-low | **CSS nobody uses:** `.art-pills` (thai.css), `.vd-nak` (vedic.css), `.nu-pairs`, `.nu-check` (numerology.css) | 4 |
| X5 | debt-low | Fields worked out and never read: numerology `ys.index`, `CycleNumber.compound`, `ThaiName.title`, `chaldean.nameUsed`; Thai `ThaiPlanet.navamsa`, `lagna.navamsa`; Vedic `GrahaPos.speed`, `Panchang.tithiFraction`, `KaalSarp.direction` | 12 |

Leftover: thai.css defines `.good-text`, `.bad-text` and `.swatch` for the whole app, and ThaiView and VedicView import western.css for shared classes. They belong in a shared sheet; mind the order of the style sheets (views.ts says it matters).

## 5. Unused exports (knip.txt)

- **Remove:** `letterGroup`, `weightIn`.
- **Stop exporting (used in their own file only):** `norm`, `splitTitle`, `phoneDigits` (thaiNumbers.ts); `houseOf` (thai/daily.ts; goes with D5); `MOVER_PLANET`; `risingTable`; `powerOf`; `thaiMonthTopics`, `vedicMonthTopics`, `westernMonthTopics`; `kootaTopics`; `CHOG_GLOSS`; `otherCount`; `Pebbles`; `OPENING` (javabali/goodDays.ts); `ordinal` (western/yearLordWords.ts; goes with D10). Types: `OtherHouse`, `HouseWords` (mahabote), `ThaiYearFacts`, `BorderPart`, `HourPart`.
- **Keep:** none.

## 6. What makes these arts' calendars special (for the shared shape)

| art | years | special |
|---|---|---|
| Thai | 1890-2235 (box 1800-2200, so an error line is needed) | Always Thai time. Two lines of weekdays in April, when the Thai year turns in mid-month. Region days (Isan, north) change cells and panel. A second mark for Wednesday night. Holy-day list for the year. Selected by ISO date and not cleared on a month change. |
| Indian | 1800-2200, below 64° | Needs a place: home town, birth place or Bangkok, with its own picker and saved key. Days run sunrise to sunrise, so times can fall "next day". Cell colour is Good days' grade. The person's day has several parts. Legend, month list and a how-to section below. |
| Western | 1700-2200 | The device's own time zone, real `Date`s and not year-month-day. Cells list events; list of the year's retrogrades. |
| Numerology | 1-9999 | Reads the person without a chart. Selected by day number. Two numbers a cell; four "feels" where the others have two. |
| Burmese | 1900-2100 | Same for everyone; four marks, two of them for half a day; "expected" after 2027. |
| Tibetan | 1900-2049 | Personal weekdays marked on the column HEADS, not in the cells. A date can stand twice or be left out. No chart needed. |
| Java and Bali | 1800-2199 (box ends 2199) | Two tabs with different cells and panel, shared with Readings through `useIsland`. The person's day comes round every 35 or 210 days. Moon only 2010-2030. |

Common to all seven and copied: title, MonthStep, year box, month list, empty cells, day buttons with `hook.mark`/`onPick`/`panel`. About 25 lines each, **175 in my arts** (not in the total below; it belongs to the calendar proposal).

## 7. Compact: what can go with no change for the reader

| step | lines |
|---|---|
| X1 to X5 dead words, code, CSS, fields | 283 |
| S1 fold the small word files (18 to 20 files fewer) | 110 |
| D2 to D13 second copies | 132 |
| S2 one Indian day panel | 55 |
| S4 to S6 loops and caches | 38 |
| **Total (estimates, before B-fixes)** | **about 620** |

Order I'd do it in: B1-B8, then X, D, S1, S2, S3-S6. src/golden and the snapshot tests catch a changed reading. Not worth it: merging the 8 to 14 line files (`topics`, `matchNames`, `goodDaysMethod`, `parts`, `together`): each has one job, the same name in every art, and some are kept apart so Home doesn't load them.

## Leave alone

- `calendarWords.ts` in mahabote, tibetan and javabali: apart on purpose, everyone's month grid loads it.
- `parts.ts`, `*.types.ts`, `yogas.types.ts`, `reading.types.ts`: they keep loading separate and break import loops.
- The day starts differ on purpose: Thai 06:00, Indian sunrise, Burmese midnight, Tibetan 05:00, Java sunset, Bali sunrise. So do Thai and Indian planets (สุริยยาตร์ and ลาหิรี). Don't merge the two charts.
- `boxOf`/ยามอุบากอง and ยามอัฐกาล are two different tables of hours.
- vedic/panchang.ts `general` and `cautions` look like a second judge beside Good days: they are "at sunrise", the calendar shows the cautions as such, and Export says so.
- `houses` in vedic `strength` and gochar lists, `BAD_YOGA` (without 16 and 26, which are bars) against `BAD_YOGAS`: different sets for a reason.
- THAI_TOTAL and THAI_PAIR repeat the grade in Thai: totals are tested equal, and I checked the 55 pairs are equal too.
- MoonPerson cast in vedic/dayHours.ts, `noView`/`word` in the three new arts, `mahabote` reading thai/northernDays.ts (one shared vote): explained in place.
- `changes()` in panchang.ts looks four steps ahead: correct, the shortest limb lasts over nine hours.

## Checked and right

Published values against the code: 17 August 1945 Friday Legi; Losar 2024, 2025, 2026; Burmese New Year 2024 to 2026; Ekadashi 4 and 20 December 2026 (Delhi); Lahiri 23.8571° at 2000; Sun into Capricorn 21 December 2026, 20:50 UTC. The published figures are from memory, not looked up again. I ran six test files (mahabote, javabali, numerology.test, yearLord.test): 144 pass. An earlier run that also had tibetan hit my one-minute limit.

## Not checked

The Thai and English wording; articles; the astronomy inside `suriyayatra` and `astronomy-engine`; the rule tables against their books; Android; most screens (I opened only the Western and Indian calendars); polar places; line numbers in long files may be a few off.

# attack-sums: breaking the calculations

Scripts are in `audit/attack-sums/` (seeded; run `node <script>` there; `work/` is a copy of `src` in which `safe`/`safeOr` and the two swallowing `catch`es report what they hide). 23 December 2026, commit 2288435.

**Counts: 4 bug-high, 9 bug-low, 1 debt-medium.** Three were also reproduced in the built app at :4391 (S1, S2, S3: `pw.cjs`, `shots/`).

## Bugs, high

| id | where | what happens | what should | fix | risk | size |
|---|---|---|---|---|---|---|
| S1 | `src/arts/thai/yearAhead.ts:44` | **Thai disappears from Year ahead for every window that holds 29 February.** Any 12 months starting March 2027 to February 2028 give 0 Thai months, for everyone with a birth time. The page then says "โหราศาสตร์ไทยไม่มีเรื่องพิเศษในสิบสองเดือนนี้" (nothing special). Readings by subject (`SubjectView`) and the one question for AI use the same sum. Cause: 366 days / 2,629,746,000 ms rounds up to 13, plus 1 = 14 "months" × 30.4 = 426 days, and suriyayatra refuses more than 400; `safeOr` hides the error. A year of 365 days gives 395, so it works today. It starts for all on 1 March 2027, and now for anyone who picks such a start month. Repro: `bomb.mjs`, `bombpage.mjs 2027-03-05` | Twelve months | Ask for days, not months, capped at 400 (`min(400, days + 31)`); add a test over 24 start months | low | 3 lines + test |
| S2 | `src/arts/thai/thai.ts:248` (`S.runningAge` throws), let in by `src/chart/ChartForm.tsx:47` (no `max`) | **A birth date after today crashes the whole Today page and the Thai reading** ("on is before birth", in raw English on the Thai page). Year ahead and Compatibility quietly lose Thai. Numerology says "Now (age -1)", Western "at age -1", Zi Wei "อายุ -73 ปี". A mistyped year or a baby not born yet is enough; so is a newborn entered in Sydney and opened on a phone still on yesterday. The first form (`QuickStart.tsx:35`) already stops this; Birth details does not. Repro: `future.mjs 2027-06-01` | The form refuses the date; saved and imported ones don't crash | Same `max` in ChartForm; in `thaiChart` use the later of today and the birth date | low | ~5 lines |
| S3 | `src/core/ui/DateField.tsx:51` (default `min` 1800) with `S.toThaiLunar` in `thai.ts` | **A birth before about April 1888 crashes Today, the Thai reading, Your birthday and Clash year** ("Chula Sakarat year is outside 1250–1600"). The birth form accepts from 1800. Repro: `f4b.mjs`; built app with 1885-06-01 | A date the form accepts must work | `min="1900-01-01"` on both birth forms (Mahabote and Tibetan already start in 1900); a plain "outside the range" line for old saved people | low | 2 lines + guard |
| S4 | `src/chart/engine/time.ts:96`, `chart.ts:140`, `src/arts/saju/goodDays.ts:157` | **Across the date line the birth day is one day out** in Bazi, Saju and Zi Wei: Samoa since 2012, Tonga, Chatham, Kiritimati since 1995, eastern Fiji, the far east of Russia (and the other way round in the western Aleutians). Apia, 5 May 2020 10:00 is read as 4 May 9:36, "-1464 minutes from the clock", day pillar 丁未; the app's own calendar gives 戊申 for that date. The Korean Good days hours lose everything before 19:25 (`apia.mjs`). Few people live there, but every one gets a wrong chart. Repro: `dl.mjs` | Sun time stays within 12 hours of the clock | Move the longitude's offset by ±1440 until it is within 12 h of the zone's; one helper for all three places | low: nothing changes elsewhere, add Apia and Tonga tests | ~8 lines |

## Bugs, low

| id | where | what | fix | risk | size |
|---|---|---|---|---|---|
| S5 | `src/arts/mahabote/mahabote.ts:51-58, 78` | "You were born after midnight and before sunrise" is judged on the wrong clock: `S.sunriseMinute` answers on the UTC+06:42 clock, and it is compared with the birth place's clock. London 11:00, New York 16:00 and San Francisco 19:00 are told they were born before sunrise and get a second house; Tokyo 04:00 is not told. In Thailand it is 18 minutes out. Repro: `mb.mjs`. **High for anyone born outside South-East Asia who picks Burmese** | Compare moments: turn the sunrise into UTC (as `thai.ts` does) or use the astronomy-engine sunrise with the zone | low | ~6 lines + test |
| S6 | `src/arts/thai/yearAhead.ts:94` | Born on 29 February: the window's Thai dates (the new year of life and a change of ดาวเสวยอายุ) all vanish in a year without that day. It builds "29 February 2027", which throws and is hidden. Western shows 1 March for the same person. Repro: `leapya.mjs` | `birthdayIn(c.birth, year)` from `core/time/age.ts` | none | 1 line |
| S7 | `src/arts/thai/yearAhead.ts:43, 92` | Born this month: the chart is made for the 1st of the month, before the birth, so Thai drops out of all twelve months. Cured by the S2 guard. Repro: `leapya.mjs` (2026-12-15 from December 2026) | With S2 | none | 0 |
| S8 | `src/pages/match/MatchPage.tsx:105` | On the Thai Compatibility page a person with no name is "คนที่ 2" in the heading and "Person 2" in every sentence of the answer ("Person 1 กับ สมชาย"). `views.name` is English on purpose, for the AI text | `name: personLabel(person, index, lang)` for the match that is shown; keep the English one for `matchText` | low | ~4 lines |
| S9 | `src/arts/western/yearAhead.ts:98-101` | A Mercury retrograde running over New Year is listed twice in the same Year ahead (seen for 2022, 2075, 2088; the next one is 22 December 2029 to 11 January 2030). `retroPeriods(y)` gives it for both years. Repro: `f5.mjs` | Keep only those with `r.from` in year `y` | none | 1 line |
| S10 | `src/shared/agree/memo.ts:12`, `src/calendar/gooddays/agree.ts:79` | Changing "Years" (พ.ศ./ค.ศ.) in Settings leaves the old count in day texts already worked out in the same visit: Sukuyō's "It runs from 19 Feb 2573", feng shui's "ยุค 9 (2024–2043)". Repro: `years.mjs` (the cached value is shown to stay the same) | Add `getYears(lang)` to both keys, beside the Thai region | none | 2 lines |
| S11 | `src/calendar/gooddays/agree.ts:79` | The key has the place's zone and latitude but not its longitude, so two places on one latitude in one zone share hours. Beijing then a western China town at 39.9° N: Western best time 09:53–10:39 shown where 12:34–13:21 is right. No two built-in towns collide. Repro: `cache.mjs`. The page keys in `dayAnswer.ts`, `nextGoodDay.ts` and `nextGoodHours.ts` have name and latitude, also no longitude | Add `place.longitude` | none | 1 word each |
| S12 | `src/arts/vedic/goodDays.ts:453` | On the two days a year the clocks change, the Indian hours are an hour away from their own best time: New York, 14 March 2027, best 10:07–13:05 but the good strips run 09:07–12:05. Slots count minutes since midnight, the text uses the clock. London, New York, Sydney. Repro: `dst.mjs`. Western is right on the same days | Turn a moment into minutes by the zone's offset at that moment | medium: `free` and `window` turn slots back into moments, so change both ways | ~8 lines |
| S13 | `src/arts/vedic/panchang.ts:98-101`, `src/calendar/gooddays/sun.ts:21` | Near the poles the sunrise is searched for 1.5 days, so on 14 January 2027 in Tromsø the day takes the 15th's sunrise and the 15th's lunar day. With no sunrise at all it invents "Sunrise at 06:00" and unlucky hours from it. Repro: `polar.mjs` | Search 1 day; with none, give no hours and say why | low; only beyond about 66° | ~10 lines |

## One for Po or the lead to decide

A day marked Avoid still shows "Best time" on Today (`EachArtAnswer.tsx:19`, `TodayArt.tsx:17`) and in Good days' opened day (`ArtBlock.tsx:40`), in six arts (Bazi on 203 of 500 random days, Thai on 178, Western 89, Nine Star Ki 79, Zi Wei 46, Indian 16). Nine Star Ki can say "ได้ทั้งวัน (大安 ดีตลอดวัน)" on a day it tells you to avoid (`f2.mjs`, 8 October 2027). It reads as a contradiction, but it may be meant as "if you must". The code is of two minds: the Indian hours strip hides it on such a day, and `anyTime` is documented as "never on a day to avoid". Not counted above.

## Debt

| id | severity | where | what | fix |
|---|---|---|---|---|
| D1 | debt-medium | `src/core/text/safe.ts`, `finder.ts:15`, `agree.ts:85` | `safe` and `safeOr` hide every error, not only "outside the range". They hid S1, S6 and S7 from 3,472 tests | Have them log in development and collect in tests, and let one test fail when an ordinary birth makes any art throw. ~10 lines. The seeded scripts here can become that test |

## What held up

- 13 arts, each read twice and in both languages: 750 random days (250 of them beyond 60° latitude) and about 190 births gave no NaN, `undefined`, stray `${`, empty reason, score out of range, or grade that changed with the language or with plain words.
- UTC, Bangkok, Los Angeles and Kiritimati at one moment, 656 outputs each: the same, but for the device-clock parts below. Arts and people read in reverse order: the same.
- Good days, Today and the calendar's row gave one grade for 300 random questions. A month reads the same whichever month Year ahead starts from.
- Calendars, 1900 to 2100 day by day: weekday, 60-day count, Chinese, Korean, Burmese and Thai months run without a skip. Chinese dates agree with the sky in UTC+8 from 1921 to 2096. Solar terms agree within 1.7 minutes. 1,500 births within two minutes of a solar term: Bazi, Saju, Nine Star Ki and Kua always change year and month together.
- 14 exports with every art: clean, slowest 11 s on a busy machine. Slowest single reading 1.6 s (12 months, 13 arts).

## Leave alone

- Today's "When to set out" and the Western month grid follow the device's clock: meant that way.
- Indian compatibility gives 67 one way and 71 the other for two people of one sex: the tradition needs a bride and a groom side (`vedic/match.ts:203` says so).
- Chinese lunar dates that differ from the browser's `Intl` calendar (1954, 1987, 2027 …): the app is right, `Intl` is approximate. 1914, 1916 and 1920 follow the Beijing time used then; 2097 is a new moon on the stroke of midnight.
- A birth time inside a summer-time jump never existed; reading it an hour to either side is fine.
- Empty text on a numerology month: its title says it all (`thai.test.ts:33`).

## Not checked

- Homes and room plans in feng shui, the trip planner, names and number plates, the small arts and the festivals: other areas.
- Whether the arts' rules are right by their books; only that they are steady and agree with each other.
- Reminders and the export worker were read, not fuzzed.

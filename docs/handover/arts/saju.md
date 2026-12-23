# Korean Saju 사주팔자

Code: `src/arts/saju/`. Pages take its rules from `src/arts/koreanRules.ts`. Research: `docs/world-2026/core/korean.md`. How it counts the hour: `birth-time.md`.

## Where the code is

- `chart.ts` (`sajuChart`) adds the Korean layer to the shared chart: 지장간 by 월률분야 (`korean.ts`), the ruling stem at birth, 12운성, 득령/득지/득세 and 용신. `relations.ts`, `sinsal.ts` (12신살, special 신살, 삼재), `daeun.ts` (대운 and 세운).
- `almanac.ts` builds the Korean lunar calendar from new moons and solar terms at UTC+9, because lunar-typescript uses Beijing's time and some years differ (설날 2027: 7 February in Korea, 6 in China).

## Rules

- **용신:** 억부 (strength) decides, from `analysis.strength`: Saju is the only art that reads it. 조후 leads only in the winter months (Fire) or summer months (Water), when 궁통보감 lists that element and the chart holds under one full character of it (`CLIMATE_LACK`, 10 points, never a percentage: a chart has 90 points with an hour and 70 without).
- If the element that feeds the useful one is already 30% or more, it counts as harmful, and the second strength element helps instead.
- **A year** (`sajuVerdict` in `daeun.ts`). A year's stem (1) and branch (1.5) count for 용신/희신 or against 기신/구신; clashes and combinations add or take half a point at most; 2 points make it easy or hard. A 12직 officer that names the matter makes the day Good. 삼재 is a reminder with no points, since it covers three whole years.
- **A year nearly over** (`reading.ts`): `yearEnding` gives the last day of the running year (Korean time) when 입춘 is under 90 days away. `yearsPlain` then starts from the next year, for easy and hard years alike, so it speaks of five years, not six. The year's own section adds `year.ending`. The year-by-year list still includes the running year.
- **The animal of everyday Korea** (`everydayAnimal`): compares the year sign from 입춘 with `lunarDate` of the birth date as typed. It speaks only when they differ, both ways round.
- **"Partnership is a central theme"**: only when the partner star is the main sign of the day seat, or both signs of one pillar carry it.
- Plain sections allow three paragraphs of three sentences, so new lines are joined to existing ones.
- **Korean hours** (`koreanSlots` in `src/arts/saju/goodDays.ts`). Where the shift is over 60 minutes, midnight falls inside 해시. Its piece after midnight belongs to the day before: stem, hour god, 귀인 and clash. Only the late 자시 takes the next day's stem, and it keeps the day's own hour gods as before.
- **Holidays.** `substitutes(year)` in `arts/saju/almanac.ts`: article 3 of 관공서의 공휴일에 관한 규정, as in force since 1 May 2026 (Korean and English text: https://elaw.klri.re.kr/kor_service/lawViewMultiContent.do?hseq=74319). A test holds 2027 to KASI's own file and 2026 and 2028 to 2030 to kholidayz.com. There are none before 2026, when other rules held. Election days and one-off holidays are still not listed.
- Korea's day off on 25 December is "Winter holiday" (공휴일), with no religion named.

## How the reading opens

- **Portraits:** `portraits.ts` and `portraits.th.ts`, one record for each of the sixty pairs (`see`, `home`, `gift`, `watch`, `tryIt`). They are the app's own words, built from the research table: the seat's ten god, the life stage, and a star in the pair itself. The Thai is written fresh, not translated. The labels around `gift`, `watch` and `tryIt` are in `dayWords.ts` / `dayWords.th.ts`, and in Thai `see` follows "คุณเหมือน", so it must start with a noun. `portraits.test.ts` fails if two portraits share five words in a row (22 letters in Thai), or if a word of illness, death or divorce comes in.
- **Name of the day:** `dayNameEn` and `dayNameTh` spell the Korean name by its sounds ("Sinmi", "ชินมี"); where two sounds run together it is in `JOINED`.
- **Section `birthday`** (`day.ts`, `daySection`) is first. Its `note` names the day, says so when the Korean count puts the birth on another date (00:20 becomes 23:50 the evening before), and what a missing birth time means.
- **Marker stars** (`markerStars`, `starsPlain`): strong in the day pillar (or beside it, for a pair), at work in the month, light elsewhere. 천을귀인 from the year stem stays in the details. Two or three stars are told in full, the rest are named. A chart with no charm star is told nothing about charm.
- **Order:** `ORDER` in `reading.ts`. A new section must be added there.
- **Reading view:** `ReadingSection` has two optional fields for the plain view: `note` (a small line under the text) and `fold` (the card starts closed; the list of parts opens it). `ReadingView` takes `about`, a small line at the foot. `twin.ts` holds the one line shown under both the Bazi and the Saju reading; it is a file of its own so that Bazi doesn't load the portraits.

## The day, and when

- **The day** (`daily.ts`). The day pillar's top sign against the person's day stem gives one of ten subjects. `pillarMeets` says whether the day helps; when it is mixed, the top sign's element alone decides. The day's animal against the birth day's adds a line and a sign for love. A 겁재 day counts against money unless its elements help. Each kind has two "best use" lines that take turns every ten days, and one `small` line, which is also used whenever the elements don't suit the person. The best hours aren't repeated: the pages already show the Korean hour table's. It never moves the day's grade.
- **When** (`when.ts`, words in `whenWords.ts`): `starPoints` scores a year or month. From 2 points a door is open (`OPEN`), from 4 it is strong (`STRONG`). The ten-year stretch that counts for a year is the one running on 5 August, the middle of the Saju year. The best three years are shown, best first, then the best two months of the nearest of them; neighbouring months are joined. Months run from solar term to solar term (`sajuMonths`). In the last 90 days of a Saju year the list starts with the next year (`yearEnding`, now exported).
- 식신 and 상관 count for money only from 10% of 재성, the line the Money part already uses for a thin chart.
- **Under 18:** study only, and no partner's star on the day. Love goes by the person's sex, as the books do; "Show the detail" also gives the years with both stars counted. The children line there speaks of time with children only. Never let a window speak of marriage, divorce or a baby (`when.test.ts`).
- In a year that needs care, `TODO_SMALL` takes the place of `TODO`, so the advice doesn't argue with itself.
- **Couples:** `yearsPoint` in `match.ts`, a note with no weight, for love and when both are 18 or over. It says nothing when no year is shared. `sajuMatch` takes `today` as its last argument.

## Lucky days, couples, lucky things and careful years

- **Lucky days by age** (`src/arts/saju/ageDays.ts`): age by the Korean lunar year, then sex, give one of eight trigrams; changing its lines gives the kind of day. `ageDays.test.ts` holds the published table for ages 1 to 90. In `koreanDay` it is scored last (+2, -2 for 화해, -3 for 절명; our own scale), moves a day one step at most and never makes a day Avoid. Keep it last: the limit depends on the score so far. A funeral doesn't use it. The three plain kinds say nothing. Never translate 절명 or print its Chinese characters.
- **Couples** (`match.ts`): what each is to the other (십성) is a `note` with no weight, so no score or topic sees it; every one of the ten can be a good couple. 납음: +4 when one element feeds the other, either way round, -2 when one controls the other. A gap filled: under 8% against 25% or more, +4 for the helping element and +2 for another, once for each person, never for an element that works against them, and never when `yongsinPoint` already counts it. Two people with the same day sign 辰, 午, 酉 or 亥 lose 1 point, not 5; the same birth-year animal still loses 5. Nothing may tell two people to part, stay or put up with things (`match.test.ts`).
- **Lucky things** (`lucky.ts`, and `saju` in `ORDER.lucky` after `bazi`): colours from 용신, then 희신; for a day, the one of the two that the day's pillar doesn't already bring. The note about the Chinese card shows only when `p.strength.favourable[0]` is another element. The bracelet, Today and Home take it from the registry.
- **Careful years** (`koreanYear.ts`, card `src/pages/small/CarefulYears.tsx`, words `src/sections/small/carefulYearsWords.ts`): a small art, `careful-years`, so it is on Short readings and beside 토정비결 on Year ahead. That fills Korea's two places on Year ahead: another Korean card for the year would show only on Short readings. The research says a third of people are in their careful years; it is a quarter (3 animals of 12), and the card says so.
- `sidesToLeave` gives 대장군방 and 삼살방 for a year. It is told on that card only, and Good days doesn't count it.

## School choices

Mainstream 자평 school; 12신살 shown from both year and day branch; 양인 for yin stems shown with a caution; 괴강 = 경진 경술 임진 임술 무술 on the day pillar; 현침 counted when in the day pillar or twice; 천을귀인 from the day stem, with the year stem as a secondary base; 삼재 counted from 입춘.

## Sources

Sources and worked examples (in `saju.test.ts`): 설날 2027 (kholidayz.com), 지장간 days and the 12운성 장생 row (Daum cafe 2040 table), 12신살 겁살 per group and order and 삼재 groups (tools.devcomma.com), 조후 cells (窮通寶鑑 table excerpt), 윤2월 2023, 윤6월 2025, 추석 2026, 한식 2025 and 2026, 12직 against lunar-typescript for December 2026.

## Limits

- Korea used UTC+8:30 for its calendar in 1954 to 1961; the almanac uses UTC+9 throughout, so lunar dates in those years may differ by a day from KASI's. The 대운 verdicts are a rule-of-thumb score, not a master's judgement of every combination.
- The longitude rule for births abroad is our extension; the page says so.

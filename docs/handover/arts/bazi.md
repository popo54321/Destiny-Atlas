# Bazi 八字 and the Chinese almanac

Code: `src/arts/bazi/`, `src/core/almanac/` (黃曆; also run by `node scripts/calendar.ts`, so every file on that chain keeps `.ts` import endings and has no React). Rules and defaults chosen: `docs/decisions.md`. Research: `docs/world-2026/core/bazi.md`. The books give the order of the steps; the numbers are our own and stand as constants at the top of each file.

## The helping element

`helpingElement` in `src/arts/bazi/helping.ts`, kept on every chart as `analysis.help`. It has the same fields as the old `analysis.strength` and more: `roots`, `settledBy`, `chart` (`ordinary`, `follow`, `self`), `climate`, `other` (the second way to read the chart) and `before` (the first element by points alone).
- **Bazi and every shared page read `analysis.help`. Only Korean Saju reads `analysis.strength`**, which is still the points alone, and only Saju calls `assessPillar`. `helping.test.ts` fails if another file does either. So changes to Bazi can't move Saju.
- Points between 40% and 60%: roots decide. From 3 strong, under 2 weak, in between the season. A birth month that feeds the Day Master counts as a strong root. That is our addition: without it, 甲申 丙子 乙酉 丙戌 (滴天髓闡微) would be called weak and sent more Water in midwinter.
- A follow chart leads with its strongest side only when nothing supports it and the birth hour is known. One helper or a hidden root gives `other`, and the ordinary reading stays first. When money, rank and output are within 10 points, the one in season leads, or else money, then rank (從象, 從勢). Output charts take output then money, and support harms them most (順局). `self` charts go against both rank and money (從旺).
- Winter and summer: Fire or Water goes first when it is among the first two stems of `climate.ts` and has under 20 points. With 20 or more it stays helpful but doesn't lead. It is never on the list to go easy on. The helper that would put it out comes last.
- `favourable` and `unfavourable` no longer cover all five elements for a chart that follows: one can be neutral. The first two favourable elements are the colours. The other way's colours stand in the card's note, never in `rows`, because the wallpaper and the reminders take every row as the person's own.

## Rules

- Chinese dates are month.day (`src/core/lunisolar/chineseDate.ts`). `lunar.month` never holds 闰; `leap` says it.
- When the hour decides them, the card's note comes first and gives each group of hours its colours. The rows stay what the date alone gives, because the wallpaper, the bracelet and the reminders read them.
- `sidesThatHelp` in `src/arts/bazi/reading.ts` says which of the five sides (friends, output, money, rank, support) the chart's own list backs. Advice about work, money, the pattern or a partner must ask it first. `contradictions.test.ts` reads 2,000 charts and fails when a line sends someone towards an element on their "go easy on" list.
- Money and rank have four texts (`career.plainMoney`). `PATTERN_COSTS`, `WORK_COSTS` and `missingHelps` replace the usual advice where the chart says so.
- The partner star goes by `LoveStep`: none, faint (under 5%), costs or steady (5% to 20%), strong. "Settled" is only said for steady.
- `StarHit.from` is a list. A star counts once in a pillar, and the small note names every pillar it was counted from. The plain text names two good signs and one to watch, by pillar: day, month, hour, year.
- The calendar's 23:00 row must use `almanac.lateHour`, never a search by branch, because 子 comes twice a day.
- `luckNow.ts` finds the ten-year stretch by its start date; use it, never the year alone. Labels run "2021 to 2031".
- `pattern.ts` has the blade pattern for yang stems only (戊 己 in 巳 午 stay Resource). Kui Gang is 庚辰 庚戌 壬辰 戊戌, without 壬戌. Golden God is a 甲 day with the hours 乙丑 己巳 癸酉.
- `starBranches` in `stars.ts` gives the branches of a star for a birth, for any coming year or day. Use it for nobleman, 桃花, 驛馬 and the rest; don't copy the tables.
  - `arts/bazi/pillars.ts`: `simplePillars(chart)` gives the bare pillars.
- `HelpChangeNote.tsx` tells people last saved before 22 December 2026 that their first element changed. It can go in a few months; keep its key's name in the list.

## Years, months and "when"

- In `flow.ts`: `meetPillar` for a ten-year stretch or a day, `meetYear` for a year (7 parts the year, 3 parts its ten years, which count as a fifth pillar), `meetMonth` for a month (7 to 3 with its year), `nextGoodYear` for the next good one. A clash counts by what it hits, and half when a 六合 or a full frame holds either side (`eased`). `behind` says when the ten years (or, for a month, the year) moved the verdict, so that the text doesn't promise more than the badge. `turns` and `repeats` say when a year clashes with its ten years or has the same pillar. A new caller must pass `chart.luck.pillars`, or the year is read alone.
- **When** (`when.ts`). `whenAll(chart, today)` reads the next twelve years with `meetYear` (J81) and looks for the signs of each subject. Two signs in a year that isn't hard are `strong`, one is `open`, and any in a hard year is `slow`. A `slow` year is shown only when a subject has nothing better, with words for going slowly; the details list every year. Under 90 days from 立春, the count starts with the next year (`firstYear`). Money, work and study signs ask first whether that side helps the chart,so the advice can't argue with the reading. The exceptions are the lookup stars (祿, 將星, 文昌), as in the research. Under 18: study only.
- Children are left out of "when" on purpose. The research offers "a good time for family plans", but a year for it is too close to saying whether someone will have a child.

## The day

- **The Chinese day has one set of rules.** `rateDay` (`src/arts/bazi/rateDay.ts`) works out `ChineseDayFacts` once, scores from them and returns them. All four word sets say the day from those facts, English included, and the bans come from the facts, no longer from a search through the English text.
- **Chinese** (`src/arts/bazi/dayTaboos.ts`, `rateDay.ts`). 月破 is a ban unless the purpose is on the short list the 協紀辨方書 allows (`BREAK_ALLOWS`). 餘事勿取 caps everything not listed at Fair. Weddings: 歲破, 四離, 四絕 (the day before the solstice, equinox or season) and 三娘煞 take points and stop "Excellent", never ban. `judgeHour()` rates an hour for both the table and the best time. The 23:00 half of the Rat hour is `lateHour` in `core/almanac`, counted with the next day.
- **The birth year** (`yearClash.ts`). `yearClash(pillar, birthYear)` is `controls` (天剋地沖), `same` (天比地沖), `animal` or null. In `rateDay.ts` the first two block the day and are bans in "All arts"; `animal` takes 3 points and holds the day at Fair for every purpose. The clash with the birth day still blocks. An hour that clashes with the birth year is Fair at best (`judgeHour`), so it is never a best time. The clash is the first warning, since short cards show only the first. `clashYears` lists the birth years for a day; `clashByBirthYear` in `sections/birth/chong.ts` grades a ปีชง year the same way.
- **Weddings** (`dayTaboos.ts`). `marriageMansion` holds the marriage lines of 玉匣記: good +1, against -2 and never Excellent, and the eight with no line keep the almanac's mark. 往亡 and 歸忌 (`homeDay`) take 1 point and stop Excellent, like 三娘煞; they agree with the library's own list on every day of 2027. They count for weddings and engagements only. 奎 is good for building. Never show the verses. 楊公忌 is left out on purpose. 大利月 (`brideMonths.ts`) and parents' animals are told in `calendar/ChineseWedding.tsx`, under the wedding customs, and count for nothing.
- **The day page** (`DayPage.tsx`, facts in `dayPage.ts`). It is also folded in the month grid's day panel (`calendar/month/ChineseDay.tsx`). Its grade and hours come from `rateDay` and `judgeHour` for "any important matter", so it can't disagree with Good days; don't give it rules of its own. `personDay` gives the verdict for the person, and the calendar cells and the planner (`planner/month.ts`) use it too, so no page calls a clash day good. 天德, 月德, 天赦 and 驛馬 come from the library's list, and nothing shows on a 破 day. 天德 has no day in the 2nd, 5th, 8th and 11th months, as in the library; the birth-chart star in `stars.ts` still uses a branch for those. The Thai กาลโยค weekday stands beside the Chinese verdict, never merged. The 煞 direction is said of building and digging only. `CN_DAY.officerLine` and `.theme` are still used by the Korean calendar.
- **The person's day** (`daily.ts`): the sentence comes from the day's stem as a side of life that helps or costs this chart. The month's pillar only breaks a tie.

## The people in the chart, and couples

- **People** (`people.ts`). Each has a place (a pillar) and a star. Three facts: is the star there (a visible stem before a hidden one), does its element help, does the place clash or link (both together count as calm). People whose star isn't in the chart share one line that says it means nothing about them. The sentences must also hold for someone whose parent has died or who has no partner or children. `when.test.ts` reads 300 charts in both languages for words about illness, death, parting and numbers of children. Partner and children are left out under 18.
- Grandparents have a place and no star, so they have no row; the year pillar's line in the details speaks of them.
- **Couples** (`couple.ts`). For "partner or marriage" and two people of 18 or over, `baziMatch` fills `ArtMatch.now`, with a `table` for all twelve years. It moves no score. When the best year is some way off, it names a sooner one that isn't hard for either. The wedding months are `brideMonths` (J82), told as a custom. For the day and hours it points to Good days for two, whose shared hours already leave out those that clash with either person's birth day or year. 桃花 across the charts is a note with no weight.

## Sources and checks

協紀辨方書 卷三, 卷六, 卷十; 歲破 today.line.me/tw/v3/article/jMNGaL; 三娘煞 skillon.com topic 2702; ฤกษ์ komchadluek.net/amulet/518448 and atime.live/chillon/templeandmutelu/2565; กาลโยค clash horoverse.org/auspicious/2026-09/business; body parts en.wikipedia.org/wiki/Zodiac_Man; New Moon cafeastrology.com/timingwiththemoon2.html. pro360.com.tw puts 四離 and 四絕 on the day itself; we follow the classic, which puts them the day before.

協紀辨方書, 玉匣記, 窮通寶鑑 and 滴天髓闡微 on Wikisource. The test chart (15 April 1994, 09:31, Bangkok: 甲戌 戊辰 辛未 癸巳) agrees with bazi.fengshuix.com. `contradictions.test.ts` reads 2,000 charts.

## Limits

Another school reads very strong and very weak charts the other way; the card says so. Climate and helper thresholds are the app's own.

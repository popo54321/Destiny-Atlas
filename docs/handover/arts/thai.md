# Thai astrology โหราศาสตร์ไทย

Code: `src/arts/thai/`. Pages take its rules from `src/arts/thaiRules.ts` and `planetMoves.ts`. Research: `docs/world-2026/core/thai.md`, and `docs/world-2026/arts/thaimore/` and `lanna/` for the later rules. Calculations: `suriyayatra` (Po approved it).

## The chart

- `thaiOf(chart, today)` in `arts/thai/thai.ts` is the way in: worked out once a day, null for a birth before 1889 (`THAI_FROM`), when the library's lunar calendar isn't there yet. Pages then show `THAI_VIEW[lang].outside`. `thaiChart` throws for those and is for tests. Before the birth itself (a baby born this month) the chart stands as on the birthday. `momentMs`, `thaiDateOf`: a library moment as a time, and a time as a Thai date.
- Between latitudes 5.5 and 20.5 N the rising sign comes from the book table; elsewhere the time each sign takes to rise is worked out for the birth latitude, and the reading says so. Near the poles none is given.
- ตนุเศษ means the inner self. A yearly ทักษา count that ends in the middle gives Jupiter.
- **Weighing** (`weigh.ts`): standing (`dignityScore`), then house: 1 4 5 7 9 10 11 help, 2 3 are middling, 6 8 12 are houses of effort. `verdictOf` gives one of eight conclusions. ประ with อุจจาภิมุข (only Venus in เมษ) is `climbs`. The research table has no line for a weak planet in house 2 or 3; ours is "needs practice or help", without "the chances are good". Ketu and Uranus have no standings, so no conclusion.
- **Where it shows:** the rising sign's lord, the end of each planet's detail, the twelve areas, and the "In short" column of the planet table (without a birth time that column is still "How strong"). Houses 6, 8 and 12 are never listed as "well supported": a strong owner means "you handle it well". The lord's card is marked good only for `point`, hard for `practice` and `unhurried`, mixed for the rest.
- **Readings by subject** (`subjects.ts`): a strong owner standing in house 6, 8 or 12 counts as mixed, not good, so the two pages agree. Compatibility, Good days and the daily reading don't use the weighing.
- **Life chapter** (`chapter.ts`): `stretches` gives ดาวเสวยอายุ and ดาวแทรก with their place in the birth ทักษา and its tone. `periodTone` and `placeOf` serve Year ahead too. `changeSoon` counts down from 18 months before a change: the research says "from a year before" but its own example is 13 months. The number of chants is the planet's strength (`STRENGTH`), equal to its years; the link opens Your birthday, where the prayer of any day can be picked.
- **Other sites** (`otherSites.ts`, `OtherSites.tsx`): rising sign and eight planets by ลาหิรี, from the Vedic art's `siderealAscendant` and `siderealLon`. Ketu is left out because Thai Ketu has its own rule. `sixRising` is the rising sign from a fixed 06:00 sunrise on Bangkok's old clock (suriyayatra's default, as in the research), for births in Thailand only, and shown only when the sign differs. Some sites use 06:00 on today's clock, 18 minutes apart; that is not shown.
- **Said once:** why there are two ways is in `twoWays.ts`, used by the chart and by the moves page. Change it there.
- **No setting.** The research suggested one to switch the whole chart to ลาหิรี. Not built: the app's own answer stays the only one it reads from.

## Life chapter and years

- ดาวเสวยอายุ: `mahaNowNext`, from suriyayatra's 360-day years, so whole years land on the birthday.
- Year ahead: อนุทักษา, eight periods from birthday to birthday. The marks are our simple reading of the places (กาลกิณี hard; ศรี เดช มนตรี good).

## Good days

- **กาลโยค** (`kalaClash` in `thaiDays.ts`). ธงชัย or อธิบดี on the same weekday as อุบาทว์ or โลกาวินาศ counts as bad (every Monday to 15 April 2027).
- **Harsh ฤกษ์ that suit something** (`HARSH_FOR`): ทลิทโท asking for things, โจโร contests, เพชฌฆาต rulings and amulets.
- **The time comes first** (`thaiDay` in `src/arts/thai/goodDays.ts`). The best watch is picked, and the day's ฤกษ์บน is the Moon's group at that time: 2 points if it suits, 0.5 if plain, 1 off if harsh. On a day with no best watch, the group is the one at the start of `anyTime`. A harsh stretch at another hour is told as a warning worth 0 points.
- **Times are cut where the Moon changes to a worse group**, so a best time can be 07:30–08:53. The hour table (`slots`) keeps whole watches, judged at their middle.
- **Always waking hours.** The best time ignores "Waking hours only". The hour table still covers the night.
- **`moonParts` and `MoonWhen`** give the words their hours ("Until 12:30 the Moon…"). `null` means the whole waking day.
- **Lucky lunar days** (`DITHI_POINTS` in `src/arts/thai/goodDays.ts`): อำมฤตโชค 3, มหาสิทธิโชค and สิทธิโชค 2, ชัยโชค and ราชาโชค 1 (hora.in.th/reuk). They count for every purpose.
- **ทลิทโทฤกษ์ suits a car bought on instalments** (พลูหลวง, การให้ฤกษ์ฉบับง่าย, p. 6). The app can't know how the car is paid for, so the reason says it adds nothing if you pay in full.
- **More from พลูหลวง, การให้ฤกษ์ฉบับง่าย, pp. 6 and 7** (opened): ทลิทโท suits repairing a house (`renovation` by its own id), and โจโร going abroad (`emigrate`). He also gives ทลิทโท to a small food shop or grocery. "Opening a business or shop" can't tell which kind, so that isn't counted.
- **Tuesdays and Saturdays** (`weekdayNote.ts`, note kind `weekday`): for `HAPPY_EVENTS`, never counted. พลูหลวง p. 2 and hora.in.th/reuk. วันธงชัย or วันอธิบดี cancels it, as on hora.in.th. hora.in.th takes a point off; we don't.
- **When a lucky and an unlucky กาลโยค share a weekday,** the app stays on the careful side and says that some websites call the day good. hora.in.th does, in its own words "ถือวันดีเป็นหลัก".
- **The Thai calendar's colours** (`dayScore` in `thaiDays.ts`) use the same `DITHI_POINTS`, and a weekday that is อุบาทว์ or โลกาวินาศ is never "good". A test holds that no day the calendar calls good is one Good days rules out.
- Wednesday 18:00 to Thursday 06:00 is Rahu's: กาลกิณี for Friday births, ศรี for Wednesday-daytime births.
- วันเถลิงศก is worked out for each year (`eraStart`): 15, 16 or 17 April. The calendar prints both sets of กาลโยค weekdays that month.
- **A day the two disagree on**: `src/calendar/gooddays/thaiIndian.ts` gives one line when one says good and the other says avoid. Shown on Today's list of each art and in an opened day on Good days.

## When to set out, couples, the Songkran lady, the elephant rhyme

- **When to set out, ยามอุบากอง** (`src/arts/thai/ubakong.ts`, `setOutNote.ts`; `src/pages/today/SetOut.tsx`). Weekday and clock only. It never goes into a score, `slots`, `best` or `combinedSlots`: every day holds one of each mark, so a score would say nothing. "Now" is read from the phone's own clock, not the page's place. Nothing suggests leaving between 22:48 and 06:00. Where it meets ยามอัฐกาล (`bothGood`), the page says that is our own reading; keep those words.
- **Couples by birth year** (`src/arts/thai/birthYears.ts`, `src/pages/match/BirthYears.tsx`). `ArtMatch.years` is not a `MatchPoint`, so no score, topic or advice sees it. Don't add a mark or a colour. The animal comes from `thaiChart`; Chinese New Year and 13 April add a line only when they give another one. Nothing here may tell a couple to put up with things, forgive or stay.
- **Songkran lady** (`src/sections/festivals/songkranLady.ts`; `src/pages/birth/SongkranLady.tsx`). Each April, add the palace's time and pose for the new year to `NOTICES`; until then the page says "calculated". The palace's minutes are up to 37 off the sum. In 1975 the sum lands on 06:00:00, so both ladies show. She has no character in any source: never write one.
- **Elephant rhyme** (`src/arts/thai/moonRhyme.ts`). On a lucky day that another Thai rule speaks against, only the picture shows. The old words of days 2, 5, 7, 12, 14 and 15 are about ghosts and enemies and are left out.

## The north and Isan

- **Isan days and the region setting** (`src/arts/thai/isanDays.ts`, `src/shared/thaiRegion/`, key `bazi.thaiRegion.v1`). One region at a time; no key, or an unknown value, means off. Off shows nothing about วันจม on a day, because most big calendars call many of those days วันฟู. Always print the book's name beside the two words.
- **The north** (`northernDays.ts`) holds the tables, the words and `countNorth`. The setting is `src/shared/thaiRegion/` with the value `chiangmai`. The setting works as for Isan: one region at a time, no key means off.
- **Purposes:** by their own id, never through `base`. A free day is `block` for `NORTH_COUNTS`; `NORTH_TELLS` get a note only. The wedding list gives +2, or 0 when ดิถีเรียงหมอน has already given its 2. These numbers are our choice.
- **`HELD_BY_WEEKDAY` and `HELD_BY_MONTH`** are days on which Chiang Mai's calendar leaves its wedding mark off for grim reasons. They only hold a suggestion back. Never show them, their names or the reason.
- **วันพญาวัน** (the first day of a new จ.ศ.) is never a free day. It is worked out, not fixed at 16 April.
- **The cremation note** (`cremationNote`, kind `cremation`) is for the purpose `cremation` alone, with the region off or north. It has no score and gives no reason. `TodayArt` and both calendar files filter it out; any new place that draws `ArtDay.notes` must too.
- **Tai Lue and Tai Khuen count:** waits. It is one month lower than Chiang Mai's and gives entirely different days, so the setting says these days won't match theirs. Add `tailue` to `REGIONS` and pass the count to `northernDay`; the wedding list and วันเก้ากอง don't move with it.
- **`REGION_PURPOSES`** (`src/arts/thai/regionDays.ts`) decides where the fold shows. `About` in `RegionChoice.tsx` shows the chosen region in full and, when off, the first paragraph of each.
- **Once a year**, compare the free days with the new Lanna calendars of Chiang Mai University and RMUTL.

## Planets changing sign (`src/pages/moves/`)

- **Dates:** `movesBetween` in `src/arts/thai/moves.ts`, from suriyayatra. It reads one place a day and calls `ingresses` only round a change (about 50 ms for five years, against 200 ms); a test holds it equal to `ingresses` for 2000 to 2040. Times are Thai clock time; the library's own are 18 minutes behind (UTC+06:42).
- **Checked against** hora.in.th's three pages: every date from 2025 to 2030, to the minute, except 16 April 2029. Jupiter crosses the line three times that afternoon (14:14, 15:29, 16:20 Thai time); hora.in.th prints the first, the library's rule gives the last.
- **The other calendar:** `lahiriMoves` uses `siderealLon` from the Vedic art. `pairMoves` puts the two together when they are less than 60 days apart. Saturn in พ.ศ. 2570 has no Thai move and two Lahiri ones.
- **Meanings:** `MOVE_TEXT` in `src/arts/thai/movesText.ts`, 12 parts for each planet, from `docs/world-2026/core/thai.md` part 6 rule 4. The verse's lines on death, illness and fire stay out, in Details too. Some actions ("ask your boss") are our own plain advice for that part of life.
- **Counted from the rising sign only.** Never from the Sun's sign or birth month. With no birth time nothing is shown as the person's own; they can pick a rising sign. A birth within ten minutes of the next sign gets a warning and a button to see that one.
- **Year of life** (`yearRole`): when the planet is กาลกิณีจร, a good part becomes "some of each", and part 12 is eased; ศรีจร in part 12 adds that something lost may come back. `isStrong` adds a line for อุจ and มหาจักร.

## Colours

- **Thai:** ทักษา counted from the birth planet (Readings) or the day's planet (Today, the newspaper chart). Each place takes its planet's colour and number (Sun 1 to Rahu 8). The person's own กาลกิณี colour is added on Today.
- `Swatch.shades` holds the other names of a colour. `swatch(p, bad)` drops black (Saturn and Rahu both have it) when the other one is to be avoided, as hora.in.th's Thursday does. `ArtLuck.table` is the short table: `day` for everyone, `mine` for the person, `skipDay` and `skipMine` for a colour to leave. `LuckCard` draws it when somebody is chosen and folds the long table under it.

## Checks

The test chart: a Friday birth, Taurus rising, Sun in Aries, Saturn เกษตร, ขึ้น 5 ค่ำ เดือน 5, ปีจอ.

## Limits

From 30 June 2030 to 7 July 2032 the lunar dates may be a day out: two well-known sites put the extra day in another year. `ROADMAP.md`, "To look up again", says what to compare.

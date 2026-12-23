# Nine Star Ki 九星気学, the Japanese calendar and Sukuyō 宿曜

Research: `docs/world-2026/core/japanese.md`.

## The Japanese calendar

`src/arts/ninestar/almanac.ts` (`dayInfo`, `nineStarMonth`) gives the 六曜, lunar date, special days, spells and day officer (十二直) of a date. The month grid, the art's calendar, Good days, Today and the export all read it. Don't work out a 六曜 anywhere else.
`src/core/lunisolar/index.ts` holds the lunar calendar for a time zone. `UTC9` is shared by Korea (`src/arts/saju/almanac.ts`) and Japan. The month with the winter solstice is the 11th; the first month without a principal term is the leap month.

- 六曜 is (lunar month + day) mod 6; a leap month counts by its own number.
- Solar months for 天赦日, 一粒万倍日, 三隣亡 and 十二直, and the month and year boards of a day (`boardsOn`), start with the whole day the term falls on, in Japan. A birth still changes star at the exact moment (`solarYearMonth`).
- 2033: the leap month is 閏11, from 22 December 2033. The Japanese calendar industry body recommends this; no office sets it by law.
- 土用 leaves out its days off (間日).
- Tilt (傾斜宮) for matching year and month stars: `CENTRE_TILT`. Double Five stays blank because schools disagree.
- Travel: only directions clear on the day, month and year boards are offered. One that is good only on the day board is named as day-trip only.
- 十二直 counts in Good days only for building, digging and moving, as the NDL page says it is hardly used for anything else now.
- 鬼宿日 is good for almost everything, but not for weddings.
- Reasons are ordered by points: `Tally.heaviestFirst()`. Only this art calls it.
- Month grid: `ROKUYO_WORD` is the word under the kanji and `MARK_WORD` the one label, in the order they win. `gridKey` makes the list below the grid.
- 鬼宿日 is "28-day lucky day" / "วันดีรอบ 28 วัน" here, so that Sukuyō's own 鬼 day has another name.
- 仏滅 is glossed "butsumetsu" in English, never "Buddha's death".

**Sources.** NDL 日本の暦 (ndl.go.jp/koyomi/chapter3/s4 and s6), koyomi8.com (rekicyuu and doyou pages), bestcalendar.jp month pages 2025 to 2027, zatsuneta.com (天赦日), yakumoin.info (tilt; which board for which trip), zexy.net (鬼宿日 and weddings), NAO 暦Wiki (2033).

**Left out:** 八専, 十方暮, 庚申, 三伏 and the lesser 下段 days. `almanac.test.ts` checks whole years against `almanac.fixture.ts`.

## Nine Star Ki (`src/arts/ninestar/`)

- `japaneseDayStar` in `src/core/luoshu/days.ts` is for this art and the Japanese almanac; `dayStar` is feng shui's. Don't merge them.
- Japanese rule (koyomi8.com/doc/mlwa/201912170.html and curanzsounds.com/kyusei/rules agree): a solstice on 甲子 to 癸巳 switches at the 甲子 on or before it, from 甲午 on at the next one. When two switches are 240 days apart, the count turns 30 days early, on a 甲午 day, up from 7 in winter or down from 3 in summer. The next one is 20 December 2031. Teachers differ on 2019 to 2020 (we follow June 2020) and on 1939 and 1951.
- `DirectionInfo.status` can be `mild`: 月命殺, 月命的殺 or 定位対冲 with no heavier mark. It is never good, and shows as "not so good" / "ไม่ค่อยดี" in yellow. Code that looks for `bad` alone misses these. When a heavy mark is there too, `reasons` lists both kinds. If the month star equals the main star, only the main star's marks are named.
- Good days: for a trip, a direction with any mark on the month or year board, lighter ones included, is offered for a day trip only.
- **Hits:** `src/arts/ninestar/hits.ts`. `starHits(period)` says whether the person's own square is also 暗剣殺 (`outside`) or 歳破 / 月破 (`clash`); `periodEnd` gives the day it lifts; `lowerTone` drops the tone a step. Used by the reading, the boards, Year ahead and the text for AI. Month *topics* in Year ahead (`PALACE_TOPICS`) are unchanged, so only the tone and the count of good months move.
- **被同会:** `visitor(period, chart)`, for a year only. The source (uranai-laboratory.com/nine-star-ki-doukai) reads a month against the year's board, which is another sum, so don't reuse it for months. The nine meanings in `hitWords.ts` are that page's themes for each star, turned to "from other people" by its general rule. No book has been checked.
- **Planner:** `src/arts/ninestar/trip/`. `bearing.ts` (great circle, true north, 30° and 60°), `plan.ts` (which board counts, and when), `towns.ts` (places), `TripPlanner.tsx` (the card on the full reading). The board: day for out and back under 200 km, month for one to three nights or from 200 km, year for four nights or from 500 km, year and month together for a move; none is good for a move while the star is in the centre (curanzsounds.com/kyusei/rules, opened 22 December 2026).
- **Near a line between two directions** (within 3°, or more for a near town, since a home can be 15 km from the town's centre) both directions are named and a time is good only if it suits both. Chiang Mai and Ayutthaya from Bangkok are such places. The margin is our own. Under 25 km no direction is given: the reader picks it from a map.
- **States of a time:** `good`, `fine` (nothing against it) and `care`. When the year is against a direction, the page lists months the month board leaves clear and never says to cancel. From 4 February 2027 this is Japan from Bangkok, for everyone.
- **Good days is stricter on purpose:** it doesn't know how long a trip is, so it offers a direction only when year and month are clear (J71). The planner knows the length.
- **Privacy:** home starts at the birth place. The choices live in the component only: no storage key, no request. Don't use `PlaceSearch` here, as it calls Open-Meteo.
- **Towns:** from GeoNames (CC BY 4.0, credited under "How this is worked out"), rounded to a hundredth of a degree. To add one, add a line with its Thai name.
- **Lucky days:** `src/arts/ninestar/luckyDays.ts`. A day is listed when it is a 天赦日 or a 己巳の日, or when two lucky days meet (大安 counts as one). 不成就日 and 仏滅 take a day out, except a 天赦日, which stays with the disagreement said (28 February 2027 is 仏滅, 26 September 2027 is 不成就日). About two or three a month. This way of choosing is ours; that people look for dates where lucky days meet, and avoid the two bad ones, is from JRE Media 3355 and Mynavi News 20220617-2370636. `LuckyDays.tsx` is a fold under the month grid when it shows Japan's dates, and on the art's own calendar. Pages import it from `src/arts/japaneseDays.tsx`. There is no menu entry.
- **Couples:** `couple.ts` and `coupleWords.ts`. `ArtMatch.now` is a words-only section, like `years`: no score, topic or advice reads it. It shows each person's square on the year board, a line of advice by the two kinds of year (`CYCLE_KIND`; a hit from `hits.ts` turns a good year into one for care), and the directions good for both. The coming year is added when 立春 is under 60 days away. The advice lines are our own. Tilt against tilt is left out: no source was read.
- The nine-year round (`nineYearCycle`) opens with the year the person's star sits in the north.
- 恵方 (`src/sections/festivals/luckyDirection.ts`): the arrow uses the compass page's `useCompass`, so `start` must stay a direct tap handler (iPhone).
- Tilt palace is blank when both stars are 五黄: schools disagree.

## Sukuyō (`src/arts/sukuyo/`), the tenth art

`sukuyo.ts` has the sums (station of a date, 三九の秘法, the seven kinds, the spells, what each station's day is for); `words.ts` and `words.th.ts` have every word.

- **Counting.** Old Japanese date from `UTC9`, NAO's month table, one station a day. It uses the birth date as typed, with no time. `birthStation().other` is a second station when the old month turned within 20 minutes of midnight in Japan; the reading and Compatibility then name both.
- **Source.** The sutra text (T1299) was read from CBETA. Two things differ from `docs/world-2026/core/japanese.md`. It does give a line for a 栄 day (new post, meeting superiors, business, new clothes, "all lucky matters"), in its second part. And its two parts disagree about a 業 day, so the app calls that day ordinary. `DAY_LINES` comes from both parts; where they clash (a haircut on 昴, moving in on 氐) nothing is said.
- **Points are our own.** The text has words, no numbers. 命 and 胎 days are to be avoided for anything new, but are not bans: `Tally.block` is never used.
- **Harsh words.** 壊, 危 and 衰 appear only as small terms. The Chinese names of the kinds are never translated. `pages.test.ts` checks both languages for words that must not show.
- It has no view on treatment, funerals and court (`noView`). `ArtMatch.tie` names the kind of tie; its number is only for combining.
- 凌犯期間 is a `DayNote` (`kind: 'ryohan'`), never counted. On a 鬼 day its calendar says that the almanac's "28-day lucky day" falls on other dates.

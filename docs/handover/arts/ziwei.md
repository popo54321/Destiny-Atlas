# Zi Wei Dou Shu 紫微斗數

Code: `src/arts/ziwei/`. Research: `docs/world-2026/core/ziwei-fengshui.md`.

- `stars.ts` (star names, 四化 and brightness tables, `placeStars`), `chart.ts` (palaces, bureau, `ziweiChart`), `flow.ts` (periods, months, days), `patterns.ts` 格局, `layers.ts`, `areas.ts`, `couple.ts`, `borders.ts`.

## Rules

- **Always go through `ziweiChart(bazi)`**: it reads the person's choice for a birth on a border (`birth-time.md`). Never take Zi Wei's hour from `usedLocalTime`.
- `careArea(c)` is the palace of the birth-year 化忌. The care line, the life lesson and the advice all use it, and it is never offered as a strong area too. A second area can follow from `areaScore`, with a reason of its own (`palaces.strain`). The health area has a fixed line about rest instead.
- `areaScore(c, p)` now takes the chart. An empty palace borrows the main stars opposite at half weight. The half is our own rule.
- When luck (化祿) and lesson share a palace, `plainBoth` says so in one go.
- **Zi Wei** (`flow.ts` `judgeFlow`, `judgeMonth`; `goodDays.ts`; `yearAhead.ts`). One verdict for Good days, both calendars and Year ahead. An empty palace borrows the opposite palace's stars, as the reading does. Months use the month's own stem (五虎遁). An hour also counts what reaches the palace from its three partner palaces.
- 七殺朝斗 names 紫微 天府 in 寅 申 and 武曲 天府 in 子 午. The six harsh stars show ✓ or ! on the board; ▲ ▼ is for the other stars.

**Birth, ten years and year together**

- **`layers.ts`** holds the facts, with no words. `overlaps(c, per)` finds 雙祿, 雙忌, a year 化忌 on or opposite an earlier 化祿, and a later 化忌 on the birth one. `allTen` marks the last kind when only the ten years bring it; the ten-year section tells that one, so the year section leaves it out.
- **`judgeYear`** rates each layer with `judgeFlow` (above 0 good, below 0 hard, 0 takes the layer above, an even birth is good) and looks up ziwei.my's eight-line table. Our own addition: three good layers came to 49% of years, over the research's 40% limit. "Push ahead" is therefore kept for a year with 2 points or more of its own; the rest say "on the whole a good year". 吉 has its own sentence. Over 15,000 person-years the most common word covers 36%. The table's names with 凶 in them are never shown (`kindTerm`).
- **Childhood** has no ten-year layer: the birth rating stands in.
- **`yearArea`** reads the year's own box for an area. It also counts the year's 化祿 or 化忌 when it lands on the birth box of the same name (our own rule), so "go carefully with love" and "love goes well this year" can't stand on one page. The moving stars add words, never points.
- **龍德, 天德 and 小耗** always keep the same distance from the year's branch, so they stand in the same yearly box (health, children, friends) every year for everybody. They are listed against the birth boxes in the detail only.
- **`areas.ts`** reads an area with its three partner boxes: what it is like, what helps, what gets in the way, one thing to do. `readArea(…, said)` leaves out what an earlier area has said, because love, work and money share boxes. Health gets rest and habits only.
- **`areaWords.ts` / `.th.ts`** hold 72 two-star texts (24 pairs in love, work and money; the research says 23, but there are 24). `PAIR_TONE` says which of them ask for care; the marks by subject need it. Reword a text and check its tone there. The other areas still speak through their first star.
- **`YearSteps.tsx`** has the year and month buttons and the list of the year by area. The choice isn't saved. A leap month has no step of its own.
- The section `areas` comes after `palaces`, and `yearareas` after `nextyear`. `palaces` has two plain paragraphs now instead of three.


**A birth on a border**

- **`ziweiBorders`** (`borders.ts`) lists the borders with both charts, the earlier first. A pair nobody could tell apart is left out. Someone can be on two borders; the second is asked about the hour they have now.
- With the research's rule, about 35% of random Bangkok births get the fold: 17% because the sun and the clock differ, 14% within 15 minutes, 3% before midnight, 3% in a leap month. `NEAR_MINUTES` is the setting to lower if that is too many.

**Couples**

- **Shared main stars** in the Life box and the box for the bond (`bondBox`) give 3, 5 or 7 points, under the 10 that a birth 化祿 can give. An empty box borrows from the one opposite. The points and the choice of one box for each bond are our own. The older of a parent and child is taken as the parent.
- **`ArtMatch.lives`** holds the two ten-year stretches and the other school's palace flights. Like `years`, it is not a `MatchPoint`: no score, topic or advice sees it. Rule 8 would allow flights a few points, but rule 11 says they must not feed any score, so they don't.
- Nothing here may tell two people to part, stay or put up with things. `couple.test.ts` checks every bond in both languages.

## The chart and its timing

- Chart: 三合 school as used by most modern software. 命宮 and 身宮, palace stems by 五虎遁, 五行局 from the 命宮 納音, 紫微 by the 起紫微訣, all 14 main stars, 左輔 右弼 文昌 文曲 天魁 天鉞, 擎羊 陀羅 火星 鈴星 地空 地劫, 祿存 天馬, birth-year 四化, brightness (廟旺得利平不陷), 長生 and 博士 cycles, 命主 and 身主, and about 35 minor stars (紅鸞 天喜 天刑 天姚 解神 天巫 天月 陰煞 三台 八座 恩光 天貴 台輔 封誥 天官 天福 天廚 天哭 天虛 龍池 鳳閣 孤辰 寡宿 華蓋 咸池 天才 天壽 破碎 蜚廉 天德 月德 天空 截路 空亡 旬空 天傷 天使).
- Timing: 大限 from the bureau number, clockwise for yang-year men and yin-year women; 童限 before it; 小限 from 辰/戌/未/丑 by year branch, men clockwise and women anticlockwise; 流年 palace and 流年四化; 流月 by the 斗君 rule; 流日 from the month palace. Ages are nominal (虚歲) and years run from Chinese New Year.

## School choices

- School choices (stated in the app): the year starts at Chinese New Year (not 立春); days 1 to 15 of a leap month count as that month and days 16 on as the next; 庚 stem 四化 is 太陽 武曲 太陰 天同 (陽武陰同); 天魁天鉞 follow 甲戊庚牛羊; 火星鈴星 count forward by hour; brightness follows the table used by the open-source iztro library.

## Sources

- Two worked examples by TokyoCat on vocus.cc (甲 year 5/10 酉 hour; 乙 year 5th month 寅 hour) match 命宮, 身宮, 五行局, 紫微 and all 14 main stars, plus the 乙 四化; the 起紫微訣 and 火鈴 examples from iztro's documentation. Po: 命宮 乙亥 (empty, borrows 廉貞 貪狼 from 巳), 身宮 酉 in the Spouse palace, 火六局, 紫微 in 丑, 府相朝垣; 大限 26 to 35 in 福德 (丑); 2026 丙午 year palace 疾厄 (午).

## Limits

- The calendar's good and caution marks are a simple guide built on the day stem's 四化 and the 流日 palace, not a full 擇日 method. Patterns cover about 30 well-known 格局; 破格 is noted in general terms rather than pattern by pattern. 流月 uses the 斗君 rule only (some schools start the month palace elsewhere). Brightness tables differ between books.
- Needs a birth time for everything.

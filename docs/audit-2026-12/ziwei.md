# Zi Wei Dou Shu 紫微斗數: master's audit

## 1. Verdict
The chart engine is right. I compared it with iztro (the reference open-source library): 840 charts, every star, brightness, palace stem, period and birth 四化; then 1,680 days of 大限/小限/流年/流月/流日 for four people, two of them born in leap months. No calculation differed (only a name, 交友/僕役, and one minor star the app omits, 年解).
The weakness is what is done with the chart. The app explains that a palace is never read alone, then reads every palace alone. Timing is one sentence per layer, with the layers never laid over each other, and that is where a paid consultation spends most of its time. Good days and Today go permanently flat for about one chart in five, and three pages disagree about the same month.

| Page | /10 | Why |
|---|---|---|
| Chart calculation | 9.5 | matches iztro |
| Board | 7 | clear plain labels; ▲▼ wrong for harsh stars; slides sideways on a phone; no 三方四正 highlight, no year picker |
| Reading: character | 6.5 | good plain text; no star-pair text beyond the Life palace |
| Reading: twelve palaces | 5 | one line per star, no 三方四正, no gender, pairs contradict |
| Four transformations | 5 | birth year only; no palace-stem flights, 自化 or 祿忌 on one star |
| Patterns | 7 | 32 patterns, correctly found; few warning patterns, no per-pattern spoilers |
| Decade / year | 4.5 | layers not combined |
| Month / day in the reading | 2 | months only on Year ahead, days only in the calendar |
| Today | 3 for charts like the tester's, else 6 | |
| Calendar | 5 | contradicts itself |
| Good days | 5.5 | good palace choice by purpose; dead hours |
| Year ahead | 3 | 88% of months are "Good" |
| Compatibility | 4 | birth 四化 only |
| Life periods | 6 | all stretches neutral |
| Export | 7.5 | rich; misses flights and flow stars |
| About the arts | 8.5 | accurate, honest; star names differ from the reading |
| Lucky colours, charms, pray, festivals | 2 | no Zi Wei link; one natural one is missing (item 6) |

## 2. Errors and contradictions

**E1. No good hour, ever, for about one chart in five (Confirmed, reproduced).** `src/arts/ziwei/goodDays.ts:75-76, 101-121`. The target is only the purpose's own palace. If it is empty, or holds only stars that never take 化祿/權/科, no hour can reach "good". Test person over all 365 days of 2027: "any important matter", money and job give 0 good hours and no best time; travel gives 1,059. Over 240 sample charts (20 days each) 18% never get a good hour for "any", 22% for money, 20% for work, 23% for a wedding. Today shows 13 lines of "The hour's stars leave this matter alone". HANDOVER records it as a test workaround, not a fix. The reading itself says an empty palace borrows the opposite one (`words.ts:79`; also standard teaching), so the scorer contradicts the reading. Fix: borrow when empty; count 祿 reaching the 三方四正 (the day score already does this, `luNear`).

**E2. Same person, art and month: three answers (Confirmed).** December 2026, lens on Zi Wei: Calendar "For you" says "No day this month has a green dot"; the Zi Wei calendar marks 7 days "Good day" (3, 6, 12, 15, 27, 28, 31); Year ahead says "Good: 7 good days and no days to take care". The first uses `ziweiDay` for "any", the others `flowDay().feel` (`flowDay` in `flow.ts`). Use one score.

**E3. Year ahead calls nearly every month Good (Confirmed).** `yearAhead.ts:46`. `flowDay` marks 17.7% of days good and 5.8% caution, so "good ≥ 1.5 × caution" nearly always passes. 150 charts × 12 months of 2027: 88% Good, 9% Mixed, 3% Hard. The test person gets 12 out of 12, so "Best months" means nothing. The month's own stem 四化 and palace stars are not used at all, though they are what the art reads. Judge 流月 by its 四化 and stars; failing that, compare with the person's own average.

**E4. ▲/▼ on harsh stars says the opposite of the books (Confirmed).** `plainView.ts:97` with the legend "▲ means a star is strong ▼ that it is weak". The test chart shows "haste ▲" (火星 廟) and "worry ▼" (鈴星 陷), which a reader takes as strong haste and little worry. In the 全書 a harsh star that is 廟 behaves and one that is 陷 does harm: "擎羊入廟在外衣祿遂心…陷地…多不足", "火星鈴星入廟加吉無刑，陷地刑剋". `reading.ts:51` also takes one point off for any harsh star whatever its brightness, and the "Testing stars" line (`words.ts:82`) never mentions it. Use "well-behaved / harsh" for these six.

**E5. Home and Today disagree with a lens on (Confirmed; whole-app).** `src/pages/today/TodayLine.tsx:27` filters only `saved.hidden`, not the lens; Today does filter (`DayReading.tsx:87`). Same moment, lens Zi Wei: Home "Avoid. Not a day for any important matter. Put it off"; Today "Mixed. An ordinary day".

**E6. Compatibility with a lens on (Confirmed; whole-app).** `src/match/advice.ts:104-113`: "Who does what" shows Nine Star Ki and Bazi lines with only Zi Wei chosen. The banner says "Good: the arts favour this match" while the one card says "Mixed 57" and the next line says "0 of 1 arts say good" (`src/match/match.ts:59-63`, `src/match/words.ts:12`).

**E7. "At a glance" is bare jargon in plain mode (Confirmed; breaks Po's no-jargon rule).** `src/systems/together.ts:176` returns `.headline`: "亥 Life palace (empty, borrowing 廉貞 貪狼), 火六局, Body palace in 夫妻". `plainHeadline` exists and is good. Rows too ("福德 Wellbeing palace, ages 26 to 35: 紫微 破軍"). Same in Thai, which also lacks a space ("อยู่ที่疾厄").

**E8. Small: 七殺朝斗 text (Confirmed by geometry).** `patterns.ts:55` says the star is "facing 紫微 and 天府". True in 寅/申; in 子/午 the facing palace holds 武曲 天府. The pattern itself is right for all four (全書: "七殺寅申子午一生爵祿榮昌").

School differences, not errors: 庚 stem table, leap month, no 廉貞-in-未 for 雄宿朝元 (the 全書 gives 申 and 未, "加殺平常"), 石中隱玉 without requiring 祿/權/科.

## 3. What to add, ranked

**1. Layered timing: decade, year and month over the birth chart (L, 2-3 jobs).** *Sees:* "2027 is not an ordinary year for you. Your ten-year chapter and the year carry the same sign (丁), so the same luck and the same snag arrive twice: help through friends doubled, health flagged twice. Book the check-up early in the year." The app calls 2027 "a mixed year". For 2026: "The year's snag (廉貞化忌) lands on the very star that carries your birth luck, facing your own box: chances away from home come with strings." *Why:* 大限 is the stage, 流年 the event; doubled 忌 and 忌 on birth 祿 are the first things a reader looks for. *Where:* new `layers.ts` beside `flow.ts`; `reading.ts` decade/year sections; Year ahead. *Source:* 全書 論大限十年禍福, 論二限太歲吉凶 (https://zh.wikisource.org/zh-hant/紫微斗數全書/全覽). Doubling rules are modern teaching; open a source before writing them. Confidence high on the calculation, medium on wording rules.

**2. The year's own twelve boxes and moving stars (M).** *Sees:* "Love in 2027: this year's love box is 巳, your charm stars plus 紅鸞, the romance star. A lively year for meeting people." "Work in 2027 falls on your empty box: follow others' lead." Also 流祿 流羊 流陀 流昌 流曲 流魁 流鉞 流馬 流鸞 流喜 and the 歲前/將前 rounds: in 2026 流羊 sits in the year box beside 火星 (haste plus sharp edges: drive carefully). *Where:* `flow.ts`, `reading.ts`, Year ahead topics (`PALACE_TOPIC`). *Source:* 全書 (its 己丑 example gives 流祿在午, 流羊在未, 流陀在巳); iztro computes all of these, so tests are easy. High.

**3. Read each area with its 三方四正 and by topic (L).** Six proper chapters: love, money, work, children and family, health, home. Now 夫妻 prints two lines that pull apart ("Love needs softness", "marrying a little later helps") and the 23 star pairs are used for the Life palace only. *Sees:* "Love: a capable, strong-willed partner (武曲 with 七殺). Best after about 30. Your partner brings you a good name (化科); arguments are over who decides, so split the decisions." Then one "do this". Add 祿/忌 from the trines to `areaScore` (`reading.ts:47`). *Where:* `texts.ts`/`texts.th.ts` pair × key palace texts, `reading.ts`. *Source:* 全書 per-palace chapters (on Wikisource); 三方四正 already stated in the app's article. High.

**4. Interactive board: pick any age, year or month (M).** Slider from 1 to 100; decade/year/month boxes and that year's four badges move; tapping a box highlights its opposite and two trines and shows the full paragraph, not only a star list. *Sees:* drag to 2029: "Home and property chapter begins". Also a phone layout: the board has `min-width: 33rem` (`ziwei.css:2`), so at 390 px you see two and a half columns. *Where:* `Board.tsx`, `ZiweiView.tsx`; all data exist in `periodFor`. High.

**5. Birth-time helper (M).** Zi Wei vanishes without a birth hour, and many Thais do not know theirs. (a) If the time is within about 15 minutes of a two-hour boundary, or sun time would change the hour, say so and show both Life palaces side by side. (b) If unknown, ask 6-8 plain questions (character, first or later child, big move or job change in which year) and rank the twelve charts, clearly as a guess. *Sees:* "Three hours fit best: 巳, 午, 酉. Here is how each would describe you." *Where:* `src/chart/ChartForm.tsx`, `timeNotes`. Practice of trying hours against past events: https://vocus.cc/article/64d8e9bafd89780001a9fd3f (search summary only, page not opened). Medium. (a) alone is S and should come first.

**6. Your Dipper guardian star, 本命星君 (S-M).** The link from Zi Wei to temples. By birth-year animal: Rat 貪狼, Ox/Pig 巨門, Tiger/Dog 祿存, Rabbit/Rooster 文曲, Dragon/Monkey 廉貞, Snake/Goat 武曲, Horse 破軍: the same seven names as the chart's 命主 table. *Sees:* "Born in a Dog year, your guardian star is 祿存, third star of the Dipper. Pay respects on your birthday or in the Nine Emperor Gods festival (กินเจ)." *Where:* a card on Readings, linked from Places to pray and the Vegetarian Festival entry (`src/sections/festivals/chinese.ts:126`, which never mentions the Dipper). *Source:* 太上玄靈北斗本命延生真經, table at https://www.sohu.com/a/224080813_603579 (search summary; open a better text before publishing). High on the table; the festival link needs a source.

**7. How your areas of life feed each other: palace flights (M-L).** 宮干四化, 自化, 來因宮, as a second view labelled "another school". *Sees:* "Love brings you peace of mind (夫妻 癸 → 破軍祿 in 福德), but it can also tug at your freedom to go out (貪狼忌 in 遷移)." "Your money snag (文昌忌) is also in life outside: check contracts signed away from home." "Your key box is siblings and partners (來因宮, 甲戌), the same box as your birth snag, so money between peers is the thing to keep in writing." Also upgrades Compatibility. *Where:* `huaOf(c, palace.stem)` already does it. *Source:* the article already describes the school; https://vocus.cc/article/676d1a1cfd897800012fe6a8 (summary only) defines 自化. Medium.

**8. Fuller Compatibility 合盤 (M).** Add: whose Life palace falls where; whether A's Life stars match what B's Spouse palace describes; A's harsh and helpful stars on B's Life and Spouse palaces; both people's decades side by side. The test pair have both Life palaces in 亥 and both Body palaces in 夫妻, which any reader would open with ("you both grow into the relationship; one of you is the settled one"), and the page says nothing. *Where:* `match.ts`. Medium-high; needs an opened source per rule.

**9. "Your year in Zi Wei", 12 months in one page (M, after 1-2).** Month palace + month 四化 + one action per month, using the existing print page. Replaces "7 good days and no days to take care".

**10. More patterns, with their spoilers (S-M).** Warning and wealth patterns now missing: 財蔭夾印, 刑忌夾印, 祿馬佩印, 馬頭帶劍, 英星入廟, 日月同臨, 機巨同臨 in 酉, 泛水桃花, 鈴昌陀武; and 命無正曜 itself, which has a line made for the test person: 全書 "若命宮無正曜者，財官二宮有吉星拱照，富貴全美". Say for each pattern what weakens it instead of one general sentence.

**11. Life periods tone (S).** `src/lifeperiods/lifePeriods.ts:87` marks every Zi Wei decade neutral. Tone from the decade stem's 祿/忌 and the palace stars.

## 4. Improve what is there
1. **One set of star names.** Article: Clever Star, Upright Star, Greedy Wolf, Roof Beam, Army Breaker (`article.ts:52`). Reading: Strategist, Integrity, Desire, Elder, Vanguard. Pattern: "Seven Killings, Breaker and Wolf". A reader cannot connect them.
2. **Use the known sex.** "for women the chart says much about the husband, for men about a partner…" (`texts.ts`, 太陽/太陰 夫妻): pick the right half.
3. **Say something in the hour list.** Merge identical hours ("Fair all day") and give the hour's palace as a use: "09:00-11:00: good for rest and hobbies".
4. **Repetition.** The same phrase ("keep things in writing and do not let worry run the show") is used for every 忌 palace, health and children included. Write 12 specific ones.
5. **Lucky colours with a Zi Wei lens.** Readings and Today show Thai, Hindu, Western and numerology colours anyway. Say "Zi Wei has no lucky colours; these are from the Chinese element method" and filter to the same culture.
6. **Links.** Health box → Pray for health; 紅鸞/天喜 year → Pray for love; 福德 → Dreams. Year section → Good days with the right purpose filled in.
7. **Thai.** Clear, but some lines read as translation: "เรื่องดีไหลผ่าน…", "ลงเวลากับชีวิตนอกบ้าน", "จะแล่นเรืออย่างไรขึ้นอยู่กับคุณ".
8. **Year wording.** "You live by words and questions" under "colours the year" is the birth-character line reused (`reading.ts:208`); write 14 year lines.
9. **Life span.** Board boxes run to "age 116-125"; stop labels at about 95.

## 5. Needs Po's decision
- Should the flying-star school (item 7) appear at all, as a second opinion beside 三合? It can disagree with the main reading.
- Is the birth-time guess (5b) acceptable? It is a guess that then drives a whole reading.
- Dipper guardian star: a Daoist devotional belief. Show on Readings, or only in Places to pray?
- 全書 lines on early death, poverty and women's virtue: I recommend leaving them out for good.

## Not checked
Every Thai sentence; the 中州 school's own tables (from primary books); real printing, the Android app; the "Copy" text; the generated export document (only its code and page); classical conditions of each of the 32 patterns beyond those named; hour palaces beyond two dates. Web sources marked "summary only" were not opened.

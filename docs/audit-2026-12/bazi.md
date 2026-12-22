# Bazi 八字, date selection 擇日 and general Chinese culture

Test person: 甲戌 戊辰 辛未 癸巳 (Dog year, male). Checked 22 December 2026.

## 1. Verdict

The calendar engine is sound: the four pillars, solar terms, hidden stems, Ten Gods, luck-pillar start, void branches, Na Yin and most star tables are right for the test person. The reading is broad, clearly written and usable by a beginner. The judgement layer is where it falls short of a master. It uses one points total for strength, ignores climate (調候) even though the Korean page next door has it, cannot decide a Follow chart, and scores every combination as good even when it strengthens a harmful element. The largest gap for a Thai or Chinese user is ปีชง / 犯太歲: the app never tells anyone whether their animal clashes with the year.

| Page | Score /10 |
|---|---|
| Bazi reading | 7 |
| Ten-year luck and years | 6 |
| Today (Chinese) | 6 |
| Calendar almanac | 7 |
| Good days 擇日 | 6 |
| Year ahead | 5.5 |
| Compatibility 合婚 | 5.5 |
| Lucky colours, numbers, elements | 7 |
| Charms and bracelet (Chinese side) | 4 |
| Places to pray (Chinese side) | 5 (content 7, filter 2) |
| Dreams (周公解夢) | 6 |
| Signs | 7 |
| Festivals (Chinese) | 6 |
| Lucky names | Chinese part: none (Thai method only) |
| About the arts | 9 |
| Export | 8 (inherits the errors below; read in code, not run) |

## 2. Errors and contradictions

**E1. Month-breaking days (破日 / 月破) are not ruled out. Confirmed.**
`src/arts/bazi/rateDay.ts:85-87` only takes off 2 points. On 22 December 2026 (庚午 day in 子 month, officer 破) the Chinese Today page says "An ordinary day ... Everyday things are fine". The almanac data the app holds for that day reads 宜 破屋 壞垣 治病 餘事勿取 ("demolition, clearing walls, medical treatment, nothing else"), and its bad spirits list 月破 and 大耗. The app's own Korean and Feng shui scorers both ban the day ("avoided for almost everything"; "月破, avoid important starts"). It should be Avoid, except where the almanac or the custom allows the act (demolition, medical treatment).

**E2. "Nothing else" (餘事勿取) is translated but never obeyed. Confirmed.**
`src/arts/bazi/rateDay.ts:58-73` checks 諸事不宜 only. Over 2027, for the test person, 157 purpose-and-day pairs are rated Good or better although the almanac says "nothing else" and does not list that purpose. Examples: 14 October 2027 is Good for a proposal and an engagement, when its list is all funeral work (入殮 破土 啟鑽 安葬 除服 成服); 14 April 2027 is Good for a proposal, when the list is bathing, hunting, fishing and cleaning. Such days should be Fair at most, with the reason shown.

**E3. A combination into a harmful element scores as good. Behaviour confirmed; the correction is standard teaching, but I did not find one classical line to quote.**
`src/arts/bazi/flow.ts:53-55` adds points for every harmony without looking at the element formed. For the test person Fire is listed as unhelpful. 2026 (丙午) completes 巳午未 (a full Fire frame), has 午戌 half Fire and 午未, and those *add* 1.75 points, so -2.5 (demanding) becomes -0.7 (mixed). A full Fire frame should make a Fire year heavier for this chart. This reaches luck pillars, years, months, Today, Good days and the export. Weigh a frame by the element it forms (`note` is already on each relation), and keep a small plus only for the "people get on" sense of 六合 with the day branch.

**E4. "23:00-01:00" is offered as the best time on evenings when 23:00 is not good. Confirmed.**
`src/core/almanac/almanac.ts:137-153` keeps the early 子 hour (00:00) but gives it the range 23:00-01:00; `src/arts/bazi/goodDays.ts:140` prints it. On 12 January 2027 the card says "Best time ... 23:00-01:00 戊子", while its own table marks 23:00-24:00 as 庚子, a Black Path hour, only Fair. Counted over 2027 for signing a contract: 158 days name this slot and on 97 of them the 23:00 part is not good. Print 00:00-01:00, and rate the late part separately.

**E5. An hour the almanac calls bad for everything can still show as Good. Confirmed.**
`src/arts/bazi/goodDays.ts:42-45,63`. The `poor` flag loses to a score of 2 or more. 12 January 2027, 13:00-15:00: "Good ... the almanac rates this hour bad for everything". 93 such slots in 2027 for one purpose. Cap at Fair; do the same in `bestHours`.

**E6. The home page ignores "What to see". Confirmed.**
`src/pages/today/TodayLine.tsx:23-24` combines all nine arts whatever the choice. With Bazi chosen, Home says "Avoid. Put it off if you can" while Today says "Mixed. An ordinary day". Filter by the lens and use the same verdict code as Today.

**E7. Compatibility shows other arts when one art is chosen. Confirmed.**
`src/match/advice.ts:52,105`: `roleVotes` always adds Nine Star Ki and Thai. With Bazi only, the page prints "Tester takes the lead on big decisions and plans (Nine Star Ki)".

**E8. The Sword pattern (羊刃格) is given to the wrong charts. Confirmed by the app's own tables.**
`src/arts/bazi/pattern.ts:29-31` calls any month whose main stem is 劫財 a Sword pattern. A 乙 person born in a 寅 month gets 羊刃格, but `stars.ts` (and 三命通會, 論羊刃: "辰者乙之正位") puts 乙's blade in 辰, not 寅. That chart is 月劫 (a "rival month"). About 6% of 4,000 sample charts are affected. In the other direction, 戊 born in 巳 (its 祿), 戊 in 午 (its blade) and 己 in 午 (its 祿) get Resource patterns, although `stars.ts` marks 戊's blade there; this second half is Likely, as pattern schools differ on Earth. Add a 月劫格 with its own text and use the LU and YANGREN tables.

**E9. Climate is missing, and it changes the first choice. Confirmed against 窮通寶鑑; which one leads is a school choice.**
窮通寶鑑, 三月辛金: "戊土司令，辛承正氣，母旺子相，先壬後甲" (Water first, then Wood). The app gives Wood first, Water second (`strength.ts:133-138`). Both elements agree, so the reading is not wrong, but the order drives "your lucky colour". The app's own article says readers use this test (`article.ts:55`). The table already exists in `src/arts/saju/chart.ts:33`.

**E10. Lucky-colour reasons are untrue for some charts. Confirmed.**
`src/arts/bazi/lucky.ts:41-47`. For the test person: "your Influence element (Fire) is too much for your chart now, so strengthen yourself first with Wood". Fire is the *smallest* element in his chart (11%), the chart is already strong, and Wood drains it rather than strengthening it. Take the reason from `strength.reasoning`: "Fire feeds the Earth you already have plenty of, so use Wood".

**E11. The current ten-year stretch is picked by calendar year. Confirmed.**
`src/arts/bazi/reading.ts:316` and `ChartView.tsx` (the default open decade). The test person's stretch changes on 7 March 2031, but on 10 January 2031 the reading already says "From 2031 to 2040 you are in...", while the strip above marks 2021-2030 as now. This goes against decision 6 in `docs/decisions.md` and the app's own article. The reading prints "2021 to 2030" and Life periods "2021 to 2031"; use one form.

**E12. 壬戌 is listed as Kui Gang (魁罡). Confirmed.**
`src/arts/bazi/stars.ts:147`. 三命通會 (section on the six 壬 days) says "六壬日除壬辰為魁罡" and puts 壬戌 with the ordinary days and under 日德. The four are 庚辰, 庚戌, 壬辰, 戊戌.

**E13. Golden God (金神) is given too freely. Confirmed against 三命通會.**
`src/arts/bazi/stars.ts:152-154` marks it on a day or hour of 乙丑, 己巳 or 癸酉 for anyone. 三命通會: "止有三時乃癸酉己巳乙丑，此格六甲日為主" (three hours only, for 甲 days; some books add 己 days). About 3% of sample charts get it with another day stem. Some modern lists do use the day pillar, so this could be kept as a named school choice.

**E14. Follow charts get reversed advice. Confirmed as behaviour; Likely as an error.**
`src/arts/bazi/strength.ts:155-160`. For 丁卯 丙午 癸卯 甲寅 (no Metal or Water except the day stem, 11% support) the app recommends Water and Metal. 滴天髓: "日主孤弱無氣，天地人三元，絕無一毫生扶之意...乃為真從也...如從財則以財為主". The doubt is mentioned only under Details; the colours, directions, Good days and bracelet all use the unhedged answer. "Very strong" and "Very weak" cover about 5% of sample charts.

**E15. "This year" in January. Likely.**
`reading.ts:350`. On 10 January 2027 the list starts with 2027 (丁未), but the 2026 year is in force until 4 February. Say "from 4 February 2027" and include the year now running.

School differences, not errors: 羊刃 for yin stems, 福星貴人 table, 桃花 from day and year, the Life Palace (命宮) counted by 節 rather than 中氣, stem first five years and branch second five.

## 3. What to add, ranked

1. **Your animal and the year (ปีชง / 犯太歲).** *Page:* Year ahead, Today near New Year, Readings, Signs. *Shows:* "2027 is the Goat year (from 4 February by the solar count, 6 February by Chinese New Year). You are a Dog: a partly clashing year (刑 and 破). Take care with paperwork and family arguments. Many Thai-Chinese go to Wat Mangkon to make peace with the year's god around New Year." Then links to Leng Noei Yi, the offering steps and the next clash years. *Why:* the most asked Chinese question in Bangkok; the app describes the ceremony but never says who needs it. *Note:* lists differ. Taiwan and Hong Kong give Goat, Ox, Dog, Rat; PPTV's Thai list gives ฉลู, มะแม, จอ, มะโรง. Show the rule and mark the disputed animal. *Code:* new `src/arts/bazi/zodiacYear.ts` from `branches.ts` relations, an event in `bazi/yearAhead.ts`, a link in `sections/signs/undo.ts`. *Size:* M. *Sources:* https://news.tvbs.com.tw/life/4066292 , https://www.pptvhd36.com/news/%E0%B9%84%E0%B8%A5%E0%B8%9F%E0%B9%8C%E0%B8%AA%E0%B9%84%E0%B8%95%E0%B8%A5%E0%B9%8C/287008 . *Confidence:* high.
2. **A proper useful-element judgement.** Four tests shown in plain words: season, roots, support, climate; then Follow (從), one-element (專旺) and transformed (化) charts decided or offered as "two ways to read this chart". *Example:* "You were born in late spring, when Earth is thick. Water washes the metal clean and Wood loosens the soil, so Water and Wood both help; the climate book puts Water first." *Page:* Readings; feeds every lucky colour and day. *Code:* `strength.ts`, move the 調候 table from `saju/chart.ts` to `core/ganzhi`. *Size:* L (it changes many saved outputs). *Sources:* https://zh.wikisource.org/zh-hant/窮通寶鑑 , https://zh.wikisource.org/wiki/滴天髓 . *Confidence:* high on need, medium on thresholds.
3. **When will it happen? Timing by topic.** Love and marriage, money, career, study, children and moving, each with the next strong years. *Example:* "Love: 2031 (天喜, joy star), 2034 and 2035 (your partner element, Wood, returns), 2037 (紅鸞, romance star)." *Why:* this is what clients pay for; the reading covers three years with one line each. *Code:* new `bazi/timing.ts` from `flowYears`, `stars.ts` and the spouse palace; a section in `reading.ts` and a strip on Life periods. *Size:* M. *Source:* 三命通會 for the stars. *Confidence:* high that it is missing, medium on the weights.
4. **Year read inside the ten-year stretch (歲運).** Years are scored against the birth chart alone, although the article says a year is read against both. Add the year against the current luck pillar, frames made by all three, and 歲運並臨 (same pillar). *Example:* "2027 (丁未) repeats the Goat of your present ten years (辛未), so home and paperwork matters come up twice; from 2031 this eases." *Code:* extra natal pillar in `flow.ts` `assessPillar`. *Size:* M. *Source:* 三命通會 discusses 歲運並臨 and calls it good or bad by the chart. *Confidence:* high.
5. **Wedding date selection for two people.** *Shows:* choose bride and groom; days that clash either birth day or animal drop out, and the day carries plain warnings: month break, year break (歲破), 四離 and 四絕 (the day before each solstice, equinox and season start), 三娘煞 (lunar 3, 7, 13, 18, 22, 27). In 2027, 16 of the 120 general days rated good for a wedding are 三娘煞 days with no word said, and 27 June 2027, a 歲破 day, is Excellent. 21 December 2026, a 四離 day, is listed as good for weddings with no warning. *Page:* Good days. *Code:* `rateDay.ts` gets a `folkRules` list; `DayCtx` a second person. *Size:* rules S, second person M. *Source:* https://www.pro360.com.tw/guide/2025_best_wedding_dates . *Confidence:* high; mark 三娘煞 as a folk rule and warn rather than ban. The bride's 大利月 table is also traditional, but I could not open a source for it.
6. **Fuller 合婚.** Add: the two ten-year stretches side by side ("both of you have hard years in 2027; do not start a business together then"), day pillar to day pillar, the partner star and spouse palace of each chart, peach blossom crossings, Na Yin of the birth years as a small folk note, and good years to marry. *Page:* Compatibility. *Code:* `bazi/match.ts`. *Size:* M. *Confidence:* high.
7. **Chinese festivals the calendar misses.** 除夕 to 初五 day by day, 迎財神 (1/5, 10 February 2027), 天公生 (1/9, 14 February 2027), Guanyin's days (2/19, 26 March 2027; also 6/19 and 9/19), Mazu (3/23), Guan Yu (6/24), 七夕, 重陽 and 臘八. The Double Ninth is a major one and is absent. *Example:* "14 February 2027: Jade Emperor's birthday (ไหว้เทียนกง). Families offer fruit and sweets before dawn." *Code:* `sections/festivals/chinese.ts`, `dates.ts`. *Size:* M. *Source:* the lists at https://www2.kenyon.edu/Depts/Religion/Fac/Adler/Reln270/Chinese-festivals.htm for 1/9, 2/19 and 6/24; the God of Wealth day needs its own opened source. *Confidence:* high.
8. **Your zodiac animal page.** For each of the twelve: friends (三合), secret friend (六合), clash, harm, which years suit, own-year (本命年) with the red custom, and what the birth-year element adds. *Example:* "You are a Wood Dog. You get on best with the Tiger, Horse and Rabbit; the Dragon is your opposite. Your own year comes back in 2030." *Page:* Readings or About. *Code:* data from `relations.ts`. *Size:* M. *Confidence:* high.
9. **Family by person (六親).** The reading describes pillars, not people. Add mother, father, brothers and sisters, partner, children, each with the star and the pillar. *Example:* "Your mother's star (正印) is the strongest thing in your chart and sits in the parents' place: she shapes your work choices, and can also do too much for you." *Code:* `reading.ts` family section. *Size:* M. *Source:* 淵海子平, 六親 chapters (not re-read here). *Confidence:* medium-high.
10. **Bigger 周公解夢.** 53 dreams against a book of nearly 1,000 short lines in 27 groups. Missing common ones: snake variants, teeth growing back, clothes and hats, boats and cars, bridges and roads, doors and wells, knives, kitchen, food and wine, books, stars, snow, thunder, dragon, prison, being chased or killed. *Example:* 夢 "照鏡明吉暗者凶": "A clear mirror is good, a dark one asks for care." *Code:* `sections/dreams/data.ts`. *Size:* M to L. *Source:* https://zh.wikisource.org/wiki/周公解夢 . *Confidence:* high.
11. **Chinese lucky charms.** Pages exist for stones only. Add 貔貅 (now one line under Jade), red string, five-emperor coins, gourd, 平安符 temple amulet, 長命鎖, laughing Buddha, with how to wear, whom it suits and what not to do. *Page:* Charms. *Code:* new `sections/charms/chinese.ts`. *Size:* M. *Confidence:* high on demand; each needs an opened source.
12. **Birth-time helper.** Many people do not know their hour. Show how the twelve hours change the reading ("only the 09-11 and 15-17 hours change your useful element") and let them compare. *Page:* Birth details, Readings. *Size:* M. *Confidence:* medium-high.
13. **Whole-life luck line.** One picture of all ten-year stretches and years, tap for the reason. The verdict numbers already exist. *Size:* S to M.

## 4. Improve what is there

- **Places to pray, Chinese choice:** it shows 2 of 133 places, both in mainland China, because the filter goes by country. Leng Noei Yi, Chao Pho Suea, the Guanyin shrine, Wong Tai Sin, Longshan and Thian Hock Keng are all in the data but hidden. Add a tradition tag to each place. This is the best quick win for a Bangkok user (S).
- **Tai Sui entry in Signs** (`undo.ts:117-126`) says "some zodiac animals clash" without naming them or linking to a temple. Name this year's animals and link.
- **The reading is flat.** Every section has the same weight, and advice repeats ("Move carefully, look after your health and money, and build skills" for luck, 2027 and 2028). Vary it by Ten God and life area, and end each section with one thing to do.
- **Contradicting signals.** The test person's career text says "chasing money and responsibility tends to go well, so aim for the bigger role", while Fire (rank, responsibility) is on the avoid list. Wealth helps, authority does not, so split the sentence.
- **Year ahead** repeats one template ("X first, then Y. Both take extra effort"). It has no Tai Sui, no love or money highlight and one dated event. Say why a month is hard in ordinary words, and give the exact start day instead of "about the 6th".
- **Hour verdicts:** 01:00-03:00 today is "Poor" with "A lucky hour: good for most things". Lead with the personal reason: "Lucky for most people, but it clashes with your birth day".
- **Match text:** "Tester brings order..." reads as fact. Add what to do with each strength, not only each strain.
- **Export** should carry the climate and Follow doubts once added, so an AI reader does not copy a one-sided answer.
- **Festivals:** the Chinese New Year row starts on the shopping day (15 February 2026) under the title "Chinese New Year". Name the day itself, 17 February, first.

## 5. Needs Po's decision

1. **Which rule leads the useful element:** strength (now), climate, or show both. This changes lucky colours for many people.
2. **Follow charts:** let the app decide in clear cases, or always show both readings?
3. **ปีชง list:** Thai (with Dragon) or Taiwan and Hong Kong (with Rat)? I suggest showing both, Thai first on the Thai page.
4. **Folk wedding bans** (三娘煞, 四離四絕, seventh month): warn only, or rule out?
5. **Chinese names:** 姓名學 stroke counting suits Thai-Chinese users, but would need Chinese input on an English and Thai app.
6. **Temple fortune sticks (เซียมซี, 求籤):** near the removed fortune telling. The poems people bring home could be explained without casting in the app.

## What I did not check

- 子平真詮 and 協紀辨方書: no original text opened (searches found none), so no claim above rests on a quotation from them.
- Chart engine only for the test person and by spot checks; true solar time, southern births and the second person's Bazi reading were not worked by hand.
- Thai text was sampled on Today only. The iPhone and Android layouts, PDF print and the export file were not opened.
- The Bazi reading was read from the saved snapshot; my page dump did not open the full reading, so its layout is unjudged.
- Dream entries were not compared line by line with the source.

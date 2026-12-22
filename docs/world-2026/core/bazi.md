# Bazi and Chinese date choosing: what a full practitioner gives that the app doesn't yet

Written by the Bazi master for job J65, 22 December 2026. The code read was `src/arts/bazi/`, `src/calendar/`, `src/chart/engine/`, `src/core/almanac/`, `src/core/ganzhi/` and `src/sections/birth/`. Everything was run from a private copy. No app code was changed.

"Sample" means charts made by the app for Bangkok births from 1950 to 2009 at evenly spread dates and hours (6,000 charts unless a smaller number is given). It is not a survey of real people.

## 1. The short answer

The calendar is excellent. The app's lunar dates match the Hong Kong Observatory on all 33,604 days I compared, and its solar terms are within a minute on all 120 I compared. The four pillars are right too, **except for births during summer time**.

The judgement is the weak part. The app decides strength by one points total, and nearly everything else follows from that: lucky colours, good years, good days and work advice.

| Part | Now | Main reason |
|---|---|---|
| Four pillars, solar terms, start of the ten-year stretches | 9/10 | Summer time stays in the hour and day |
| Strength and helping element | 5/10 | No test of roots or season's cold and heat. Follow charts get the opposite answer |
| Ten-year stretches and years | 5/10 | Too many hard periods. The year is never read against the ten years it falls in |
| The reading | 6/10 | Clear and kind, but some lines contradict each other |
| Dates | 7/10 | Good base. The clash with a person's own birth animal is too light, and wedding days ignore the day's mansion |
| ปีชง | 8/10 | Both lists, well explained. Can say more about the birth year itself |
| Couples | 6/10 | Two charts side by side, but no timing |

## 2. Wrong results, with the birth that shows each

| # | What is wrong | Example | Should be |
|---|---|---|---|
| R1 | **Summer time is left in the hour and day pillars** on the clock setting, the default. Confirmed: see part 3 | Shanghai, 15 July 1988, 09:30: 戊辰 己未 辛未 **癸巳**. At 23:30 the same day: **壬申** day, 庚子 hour | **壬辰** hour. And **辛未** day, 己亥 hour. The second person gets another Day Master, so the whole reading changes |
| R2 | **Follow charts are advised backwards.** Ten true follow charts in 滴天髓闡微 were run. The book's first element was never the app's first, and in nine of the ten the app names neither of the book's two | Chart 戊戌 丙辰 乙未 丙戌: the app says use Wood and Water and avoid Earth and Fire. The book follows Earth, with Fire helping | Earth and Fire, or both readings shown |
| R3 | **A winter Wood person is told that Metal helps most.** | Bangkok, 24 December 1975, 23:30, female (乙卯 戊子 乙巳 丙子): Metal first, so white and silver, though the app's own details name only 丙 Fire for this month | Fire first. "寒木向陽": cold wood turns to the sun ([滴天髓闡微][dts], in chart after chart) |
| R4 | **The same star is counted twice** when the day stem and the year stem are the same, or lead to the same place | The same birth: "You have 16 helpful signs". Each Nobleman and Tai Ji star is listed twice. 35% of the sample have a repeat | Count each star once per pillar |
| R5 | **"Chasing money and responsibility tends to go well, so aim for the bigger role"** when responsibility is on the person's avoid list | Bangkok, 15 April 1994, 09:31, male: Wood (money) helps, Fire (rank) is to be avoided. 12% of the sample | Say money helps and rank costs |
| R6 | **A partner star at 1% is called "moderate"**, "a steady, settled partnership" | Bangkok, 21 June 1988, 12:15, female: 官殺 is 1% (one residual stem). 10% of the sample have a partner star above 0 and under 5% | "Faint": it needs the right years |
| R7 | **The calendar's 23:00 row shows the wrong day's luck.** `BaziCalendar.tsx` looks the hour up by branch and finds the early 子 hour | 12 January 2027, 23:00: the calendar says good hour. That row is 庚子, a Black Path hour, and Good days calls it so. Wrong on 243 days of 2027 | Use `a.lateHour` for the row marked `nextDay` |
| R8 | **"Excellent" on a day that clashes with the person's birth animal**, although the almanac and the app's own calendar say that animal should take care | Bangkok, 13 September 1984, 16:20, male (Rat, 甲子): wedding on 15 May 2027, a 甲午 day, is Excellent. Moving in on 27 May 2027, 丙午, is Excellent too | Not offered as a good day |
| R9 | **天羅地網 goes to people the rule leaves out.** 三命通會 gives the first net to Fire year-sounds and the second to Water and Earth: "金木二命無之" | 58% of the people who are given it in the sample | Check the year's 納音, or drop it |
| R10 | **An old Thai birth certificate can come out a year early.** Until 2483 the Thai year began on 1 April, so January to March belong to the next Western year | February 2480 typed as พ.ศ. becomes February 1937. The person was born in February **1938** (Tiger, not Ox) | Ask, whenever the year is 2483 or earlier and the month is January to March |

R10 is in `typedYear` in `src/i18n/years.ts`, so it touches every art. The nine-month year 2483 and the old April New Year are confirmed by [The Nation][nation].

Two things I first suspected and then cleared: the change of year at 立春 is right to the minute (Bangkok, 4 February 2026: 03:01 is 乙巳, 03:03 is 丙午; the Observatory gives 04:02 Hong Kong time), and the lucky-hour table on Good days treats 23:00 correctly.

## 3. Summer time: reproduced

The Korean expert reported this fault. **It is real, and it is in Bazi's own code**: `computeChart` in `src/chart/engine/chart.ts` sets `pillarOffset = zoneOffset`, and that offset includes the summer hour. My runs:

| Birth | Clock setting (default) | One hour taken off | Sun setting |
|---|---|---|---|
| Seoul, 15 July 1988, 09:30 | 辛未 **癸巳** | 辛未 **壬辰** | 壬辰 |
| Shanghai, 15 July 1988, 09:30 | 辛未 **癸巳** | 辛未 **壬辰** | 壬辰 |
| Shanghai, 15 July 1988, 23:30 | **壬申 庚子** | **辛未 己亥** | not run |
| Hong Kong, 10 July 1975, 13:30 | 丁巳 **丁未** | 丁巳 **丙午** | not run |

- Year pillar, month pillar and ten-year stretches are **not** affected. They use the exact instant.
- "Count by the sun" is **not** affected. It starts from the exact instant.
- Every other birth in a summer-time period gets the wrong two-hour slot (60 minutes out of 120). About one in 24 gets the wrong day.
- The form tells people the app allows for summer time by itself. For these two pillars it doesn't.
- Nine Star Ki, Thai, Hindu and Western read the instant. Zi Wei and Saju share the fault when they follow the Bazi setting.

**Thailand never had summer time.** The time-zone database has none from 1900 to 2026. The one change is 1 April 1920, from 6 h 42 min ahead of Greenwich to 7 h, and the app handles it. Myanmar, Laos, Cambodia, Vietnam and Indonesia have none either. So this touches people born abroad, and parents and grandparents born in China or Hong Kong.

| Born in | Years with some summer time |
|---|---|
| Mainland China | 1986 to 1991 (mid-April or early May to mid-September). Earlier: 1919 and 1940 to 1949 |
| Hong Kong | 1941, 1946 to 1976, 1979 |
| Macau | 1942, 1943, 1946 to 1976, 1979 |
| Taiwan | 1946 to 1961, 1974, 1975, 1979 |
| Korea | 1948 to 1951, 1955 to 1960, 1987, 1988 |
| Japan | 1948 to 1951 |
| Singapore and Malaya | 1933 to 1935, 20 minutes only |
| Philippines | 1936, 1937, 1941, 1942, 1945, 1954, 1977, 1990 |
| India | 1941 to 1945 |
| Britain | 1916 to 1968, then 1972 to now |
| Germany | 1916 to 1918, 1940 to 1949, 1980 to now |
| United States | 1918 to now, differing by state |
| Australia (Sydney) | 1917, 1942 to 1944, 1971 to now |

Source: the IANA time-zone database, read through Python's `zoneinfo`. The Chinese entry before 1949 describes Shanghai. Inland towns and Swatow may not have kept it, so ask before correcting those years.

Practitioners do take it off. A [Chinese calculator with an open page][sean] has a box for it: "時鐘撥快了1小時". The rule is in part 9, job 1.

## 4. Checking the sums

### Official tables

| Checked against | Range | Result |
|---|---|---|
| [Hong Kong Observatory lunar calendar][hko] | Every day of 1970 to 2044 and every seventh year from 1901, 33,604 days, all leap months in them included | 0 wrong |
| Same files, solar-term days | The same days | One term differs: 大寒 in 1979 is 21 January there and 20 January here, minutes from midnight. It is a mid-month term and moves no pillar |
| [Hong Kong Observatory, times of the 24 terms][hkot] | 2024 to 2028, 120 terms | Largest gap 31 seconds |

### Published charts

[True Bazi][tb] publishes charts with date, time and city. I ran 34, picked for hard dates, on the clock setting.

| Group | Births | Result |
|---|---|---|
| Days after 立春 | Ronaldo, 5 February 1985; Rihanna, 20 February 1988; Jobs, 24 February 1955 | Match |
| January, before 立春 | Hawking 1942, Murakami 1949, King 1929, Kaku 1947, Thunberg 2003 | Match |
| Close to a change of month | Marie Curie, 7 November 1867, Warsaw; Jackie Chan, 7 April 1954; Jack Ma, 10 September 1964 | Match |
| Old local time | Einstein 1879, Churchill 1874, Gandhi 1869, Curie 1867 | Match |
| Far west and south of China | Obama, Honolulu 1961; Lee 1940; Gates 1955; Blanchett, Melbourne 1969; Messi, Rosario 1987; Musk, Pretoria 1971 | Match |
| The rest | Merkel, Aung San Suu Kyi, Beyoncé, Jet Li, Kennedy, Lady Gaga, Malala, Monroe, Zuckerberg, Diana, Elizabeth II, Pichai, Swift | Match |
| Born 23:30 | Jane Goodall, 3 April 1934 | Site 甲辰, app 乙巳. The site keeps the day until midnight. The app's other setting gives 甲辰 |

So 33 of 34 match, and the last is a difference of school. Two warnings:

- Six of these births fell in summer time (Beyoncé, Hawking, Jackie Chan, Zuckerberg, Diana, Elizabeth II). The site leaves the hour in as the app does, so **those six agree without being right**.
- The site says it uses solar time, but its hours only match clock time. Its ten-year stretches run forward for women where the classical rule runs them back (Lady Gaga, 丙寅 year). The app is right there, so the site was used for pillars only.

### Time schools

| Question | App | What Thai users meet | Advice |
|---|---|---|---|
| Clock or sun | Clock | The Thai page I could open ([tiantek][tian]) divides the day at 23:00, 01:00 and so on by the clock. The search summary of myhora.com's Chinese calendar says the same; the site refused my request, so that is unverified | Keep the clock. The sun changes the hour for 16% of sample births in Bangkok, so tell those people |
| Day change | 23:00 | Chinese practice is split between 23:00 and midnight | Keep, with the choice |
| Year change | 立春 for Bazi, Chinese New Year for ปีชง | The Num Eiang (น่ำเอี๊ยง) house says its year of energy turns at 立春 ([The Momentum][mom]) | Keep both, as now |
| Unknown time | Noon is used, and the hour pillar left out | Common in Thailand. At Wat Mangkon you may write "ดี" in place of the time ([PPTV][ppt]) | See job 4 |

## 5. What a full practitioner uses

Right = in the app and right. Thin = there but weak or wrong. Missing = wanted.

| Technique | State | Note |
|---|---|---|
| Four pillars, hidden stems, Ten Gods, 納音, twelve stages | Right | |
| Strength by points and season | Thin | A teaching scheme. Roots aren't weighed apart from stems |
| Roots (通根) | Missing | "得二比肩，不如支中得一長生祿旺": two friends in the stems are worth less than one strong root ([滴天髓闡微][dts], 衰旺) |
| Climate (調候) | Thin | Named under Details only. For 39% of the sample, the table's first element is on the app's avoid list |
| Pattern (格局) | Thin | The right name, one fixed text. Never says whether the pattern holds or is broken, which 子平真詮 treats as the heart of it |
| Follow (從), one-element, transformed (化) charts | Thin | A doubt shown only at 80% and 20%. All of the book's seven follow-wealth, follow-officer and follow-trend charts score 21% to 33%, so their owners see no doubt at all |
| Combinations that dissolve a clash | Missing | "會合可以解沖" ([子平真詮][zp15]). 12% of the sample have a clash and a combination together |
| Transformation of a pair | Thin | The element is printed as if it always formed |
| Clash by what it hits | Missing | Every clash costs points, even one that removes a harmful element. In the sample such clashes are twice as common as those that hit a helpful one |
| Tomb and storage (墓庫) | Missing | Worth one plain line. 子平真詮 rejects the popular "wealth in storage needs a clash to open" ([chapter][zp32]) |
| Void branches (空亡) | Thin | Found correctly. Not said: a combination or clash fills it, and it also weakens harmful stars (三命通會) |
| Symbolic stars | Right in most tables | Repeats and 天羅地網 to fix. Old books put them below the pattern: "雖滿盤孤辰入煞，何損其貴" ([子平真詮][zp11]) |
| Nobleman, peach blossom, travelling horse in the coming years | Missing | Only read at birth |
| Ten-year stretches | Right dates, thin judgement | |
| Year against the ten years (歲運) | Missing | The article says it's done |
| Month and day against year and ten years | Missing | Each is read against the birth chart alone |
| Career and money | Thin | By Ten God share, not by what helps |
| Marriage | Thin | No timing |
| Children | Missing in Bazi's reading | The hour pillar gets one line about "later life" |
| Parents, brothers and sisters as people | Missing | Pillars are described, not people |
| Couples | Thin | No ten-year stretches side by side |
| ปีชง | Right | Add the birth year's own weight, and the thank-you visit at year end |
| Conception, Breath, Life and Body palaces | Right | |
| 建除, Yellow and Black Path, 宜忌, 沖煞, 彭祖 | Right | |
| 28 mansions | Thin | One lucky or unlucky mark for every purpose |
| Length of life, death, illness by date | Left out on purpose | Rules of the arts folder, and right |
| Number and sex of children | Left out on purpose | My advice: the old counts are guesses, and they hurt people |
| Life-long "bad wife, bad husband" lines | Left out on purpose | Same |

## 6. What a Thai-Chinese almanac prints

Four Thai pages explain the Num Eiang tear-off calendar and app: [Spacebar][space], [Lim Fu Gui][lim], [The Momentum][mom] and [The Matter][matter].

| Printed each day | In the app |
|---|---|
| Thai waxing or waning day, Chinese lunar date, four pillars of the day | Yes |
| **Animal the day clashes with** | Animal only. Birth years aren't given, and it hardly counts in Good days |
| Do and avoid | Yes, in plain words |
| 28 mansions and 12 officers, red for good and black for bad | Yes, under Details |
| **Lucky stars by name**: 天德, 月德, 天赦, 驛馬 | In Chinese only, under Details |
| Hours marked 吉, 中 or 凶 | Two grades on the calendar, three on Good days |
| Directions of the wealth and joy gods | Yes. The app doesn't say how to use them. Num Eiang does: face that way in the morning, or before a talk or a trip |
| Health direction, 生門 | No. The daily rule isn't given on any page I opened |
| Next solar term, with its hour | On the day only |
| **วันธงไชย, อุบาทว์ and กาลกิณี** beside the Chinese signs | In the Thai art, not beside the Chinese day |
| Year's good and bad directions | In Feng shui |
| Lottery number of the draw | No, and leave it out |
| Lucky and unlucky colour, reminder of holy days | Yes, elsewhere in the app |

The 胎神 (the spirit said to sit somewhere in the home during pregnancy) is on Chinese almanacs. I leave it out: I found no table I could open, and it tells pregnant women that moving furniture is dangerous.

## 7. The readings

Three births, read in Thai and English: **A** 15 April 1994, 09:31, male; **B** 21 June 1988, 12:15, female; **C** 24 December 1975, 23:30, female. All Bangkok.

What works: the opening portrait, the tone, the gentle health part, no fear anywhere.

| Weak line | Why |
|---|---|
| A: "2026 looks like a year that needs care", then the same for 2027 and 2028, then "No single decade stands out as easy, so steady effort counts most" | True to the app's sums, useless to the person. All eight stretches are hard or mixed. Nothing says 2032, 2034 and 2035 are his good years, though the app has worked it out |
| A, B and C: "Your chart suits a steady, settled partnership" / "ดวงคุณเหมาะกับชีวิตคู่ที่มั่นคงและลงตัว" | Three different charts, one sentence |
| A, B and C: "Chasing money and responsibility tends to go well for you" / "ถ้าตั้งใจหาเงินก็มักได้ผลดี มีคนชวนไปทำงานที่ใหญ่ขึ้นก็รับไว้" | Same. Wrong for A |
| B: "Money tends to come through effort and good timing rather than easily", a few lines before "Chasing money … tends to go well" | Two opposite messages |
| C: "Colours that suit you: white, silver, gold and grey" | See R3 |
| A: "Your reading splits life into 4 parts … The most supportive: childhood and later life" | About the method. It doesn't tell him about his mother, father or children |
| A: "You have 7 helpful signs and 5 to handle with care" | A count is not a reading. Name the two that matter and when they come |

Why so many hard periods:

| | Good | Mixed | Hard |
|---|---|---|---|
| Years 2020 to 2031, 3,000 people | 12% | 32% | **56%** |
| Ten-year stretches, 6,000 people | 11% | 35% | **53%** |

39% of people have **no** good ten-year stretch in their life. The audit made the same complaint about Saju at 47%, and Saju was then balanced (J25). Bazi wasn't.

## 8. Schools

| Question | App follows | Others | Offer a choice? |
|---|---|---|---|
| Helping element | Support or restrain (扶抑) | Season's cold and heat (窮通寶鑑); pattern (子平真詮) | No setting. Say which test decided, in plain words |
| Follow charts | Ordinary reading | Follow | Yes, inside the reading: "two ways to read this chart" |
| Ten years | Stem first five, branch second five | 淵海子平 splits them ("上下五年分"). 滴天髓闡微 says never split ("切勿上下截看") | No. Keep the split for the theme, judge the ten years as one |
| Children | none | Men: 官殺. Women: 食傷 (淵海子平, 子平真詮). 任鐵樵 gives 食傷 to all | No. Follow the older two |
| Day clash on dates | Birth **day** bars, birth **year** costs points | 協紀辨方書 and 選擇宗鏡: "從來皆論生年，不論生日" (judge the birth year, never the day). The Thai calendar prints the year animal | No. Count both, year first |
| 三娘煞, 楊公忌, 大利月 | First one, as a light warning | The Qing court's own book calls 大利月 a forgery of the magicians and says there is no ground to avoid 楊公忌 | Mention as family custom, never bar |

## 9. What to do, ranked

The ten that count most, in order.

| # | What | Why a Thai user would care | Source | Size | Risk to present answers |
|---|---|---|---|---|---|
| **1** | Right birth time and year: take off summer time, ask about old Thai years | A wrong hour or animal makes everything else wrong | IANA database, [Nation][nation] | S | Only the people concerned. Tell them |
| **2** | A proper helping element: roots, season, support, and follow charts shown both ways | It sets their colours, days, stones and wallpaper | 滴天髓闡微, 子平真詮, 窮通寶鑑 | L | **High.** Many first colours change |
| **3** | Fair years: read the year inside the ten years, weigh a clash by what it hits | "Is next year good?" is the first question | 滴天髓闡微 歲運, 子平真詮 | M | High, but fewer "care" answers |
| **4** | "Not sure of the time?": the twelve hours compared, and a warning near a border | Many Thais don't know their hour. In 272 of 400 dates the first helping element depended on it | Our calculation | M | None |
| **5** | Dates that respect the person's birth animal, and weddings that respect the day's mansion | The tear-off calendar says "clashes with Rat" on the day we call Excellent | 協紀辨方書 33, 玉匣記 | M | Fewer good days |
| **6** | "When?": love, money, work and study by year | It's what people pay a ซินแส for | 三命通會, 淵海子平 | M | None, new |
| **7** | Take the contradictions out of the reading (R4, R5, R6, R9) | Trust | This report | S | Small |
| **8** | A day page as full as the Num Eiang calendar, in plain words (with R7) | They know that calendar from home | Part 6 | M | One wrong row corrected |
| **9** | The people in your chart: mother, father, partner, children, brothers and sisters | Thai readings are about family | 子平真詮 | M | None, new |
| **10** | Couples: both lives on one line of years, then a wedding month and hours | Families still ask a ซินแส for this | Jobs 3, 5 and 6; 玉匣記 | M | Match scores stay |

After those: say whether the pattern holds or is broken (L); combinations and void branches in the birth chart (M); ปีชง by birth year (S, rule in job 5); lunar New Year's lucky direction and hour (S, needs a source for each year); Chinese name strokes (Po has ruled names out).

**Order of building.** 1 and 7 first: small and safe. Then 2, then 3, because 3, 5, 6 and 10 all use the helping element. Release 2 and 3 together, with one note in the app saying why a colour or a year has changed.

## 10. Rules for the ten

"Our setting" marks a number I chose. The old books give principles, not points.

### Job 1. Birth time and year

**Summer time.** The browser can't say which part of an offset is summer time. The smallest offset of the year is not a safe guess: Korea changed its base time in August 1961, and China kept summer time all through 1943 and 1944. So ship a small table.

1. A build script reads the IANA database and writes `src/chart/engine/summerTime.ts`: for each zone the place search offers, a list of `[startUtc, endUtc, minutes]`, positive minutes only.
2. In `computeChart`, clock setting: `pillarOffset = zoneOffset - summerMinutes(zone, utc)`. Leave the sun setting alone.
3. Keep base-time changes as they are: Bangkok 1920, Singapore 1982, Korea 1954 and 1961.
4. Say so in the chart: "Clocks were an hour ahead that summer, so we count your birth as 08:30."
5. For mainland China 1919 and 1940 to 1949, ask: "Some cities put the clocks forward that year. Was yours one?" Start on no outside Shanghai.
6. Check the text of the form again. It will be true after this.

Tests: the rows in part 3; Seoul 00:20 on 15 July 1988 gives day 庚午 with the midnight rule and 辛未 with the 23:00 rule (23:20 standard); a birth one minute before and after each switch; Bangkok in any year is unchanged.

**Old Thai years.** When the typed year is พ.ศ. 2432 to 2483 and the month is January, February or March, ask before going on: "Before 2484 the Thai year began in April. Is this the year on the old certificate?" Yes: Western year = พ.ศ. − 542. No, already converted: − 543. January to March 2483 never happened on the old count, so there the first answer means 1941. The start in 2432 is from general knowledge; I opened a source only for the end.

### Job 2. The helping element

Keep the points for the picture of the five elements. Decide in this order and show the deciding test.

**Step 1. Roots.** For the Day Master's own element, look at the four branches.

| Root | Which branches | Weight (our setting) |
|---|---|---|
| Strong | 祿, 刃 and 長生 of the element: Wood 寅卯亥, Fire 巳午寅, Earth 巳午辰戌丑未, Metal 申酉巳, Water 亥子申 | 2 |
| Light | Leftover or store: Wood 辰未, Fire 未戌, Metal 戌丑, Water 丑辰 | 1 |
| Friend in the stems | 比肩 or 劫財 | 0.5 |

Source for the ranking: 滴天髓闡微, 衰旺: one friend is less than one light root, two friends less than one strong root. Earth's row is common teaching, not from that passage. When the points score is between 40% and 60%, let roots decide: 3 or more is strong, under 2 is weak, and between them the season decides.

**Step 2. Follow charts.** Resource means the element that feeds you.

| Test | Result |
|---|---|
| No branch has your element or Resource as its main stem, and neither shows in the other three stems, and no branch hides your element | **Follow the strongest side.** Lead with it |
| Same main-stem test, but one stem helps, or a branch hides your element | **Two ways.** Show both |
| Support is 80% or more, and at most one of the other seven places is against you | **Follow yourself.** Good: your element and Resource, and Output if Resource is thin. Hard: the element that controls you |
| Anything else | Ordinary |

In the sample this gives 0.8%, 6.9% and 0.8% of people. On the book's ten charts it finds seven: five as "two ways" and both one-element charts. It misses 丁卯 壬寅 庚午 丙戌, 癸酉 癸亥 庚申 丁亥 and 癸酉 乙丑 丙申 丙申. That's why the middle row says "two ways" and never decides.

Which side to follow, from the book: wealth, then add Output; officer, then add wealth; three equal sides, wealth first, then officer, then Output.

**Transformed charts.** Only as "two ways", when the day stem pairs with the month or hour stem, the month belongs to the new element, and nothing else in the stems breaks the pair. Months by the original note: 甲己 Earth, the four storage months; 乙庚 Metal, autumn; 丙辛 Water, winter; 丁壬 Wood, spring; 戊癸 Fire, summer.

**Step 3. Cold and heat.** For ordinary charts born in 亥, 子, 丑 (cold) or 巳, 午, 未 (hot):

1. Take the first two stems for the Day Master and month from `climate.ts`.
2. Cold month and 丙 or 丁 among them: Fire goes first. Hot month and 壬 or 癸 among them: Water goes first.
3. Don't do it when that element already has 20 points or more. The chart is warmed or cooled enough.
4. The element must not stay on the avoid list. If strength said avoid, write: "A little warmth helps you, though too much tires you."

子平真詮 puts it this way: judge by the month, but set it against the climate ("亦須配氣候而互參之"). It names winter Wood and winter Metal needing Fire, and summer Wood needing Water. The table covers the rest. The 20 points are our setting.

**Step 4. Support or restrain**, as now, for everything else.

**Tests.** The ten follow charts of part 2, from 滴天髓闡微, 從象:

| Chart | The book follows |
|---|---|
| 戊戌 丙辰 乙未 丙戌 | Earth, Fire |
| 壬寅 壬寅 庚寅 戊寅 | Wood, Water |
| 丙寅 庚寅 壬午 乙巳 | Fire, Wood |
| 丁卯 壬寅 庚午 丙戌 | Fire, Wood |
| 辛巳 辛丑 乙酉 乙酉 | Metal, Earth |
| 癸卯 乙卯 甲寅 乙亥 | Wood, Water |
| 丙午 甲午 丙午 甲午 | Fire, Wood |
| 癸酉 癸亥 庚申 丁亥 | Metal, Water |
| 丙戌 壬辰 癸巳 甲寅 | Earth, Fire |
| 癸酉 乙丑 丙申 丙申 | Metal, Water |

Cold Wood, Fire is what the book uses: 丙子 己亥 乙酉 壬午; 辛酉 庚子 甲子 丙寅; 庚寅 戊子 甲寅 丙寅; 甲申 丙子 乙酉 丙戌. The app calls Fire helpful in all four and puts it first in none. Birth C must give Fire first. Note that 甲申 丙子 乙酉 丙戌 already has plenty of Fire, so point 3 needs care there: Fire stays helpful and Earth may lead.

**How to say it.** "You were born in the cold of winter. Wood needs sun to grow, so Fire helps you most. Wear red or pink, sit in the light, and choose work that puts you in front of people."

### Job 3. Fair years, and the year inside the ten years

**Score of one pillar** (replaces the sums in `assessPillar`; our settings, tried on 3,000 charts):

| Part | Points |
|---|---|
| Stem's element | +1 helpful, −1 harmful |
| Branch's element | +1.5, −1.5 |
| The third harmful element, when there are three | Half of the above |
| Full frame of three | ±1 by the element it forms |
| Half frame, or a pair of stems | ±0.25 by the element |
| Clash, for each birth pillar it hits | **+0.5** if that branch is harmful, **−1** if helpful, −0.5 if neither |
| Harm, punishment, break and stem clash | −0.25 each, at most −0.5 in all |

Good from 1.25, hard from −1.25. Result: years 25% good, 35% mixed, 39% hard; ten-year stretches 25%, 42%, 33%. People with no good stretch fall from 39% to 14%. Birth A gets good stretches from 2061 and good years in 2032, 2034 and 2035, which is still honest.

**Before counting a clash**, see whether a combination dissolves it (子平真詮, 會合可以解沖): if either of the two clashing branches also forms a 六合 or a frame with another branch of the chart, count half and say "this settles down". A clash with the year or month pillar comes fast, with the day or hour pillar slowly ("沖年月則急，沖日時則緩").

**Year inside ten years.**

1. Year result = 0.7 × year + 0.3 × ten-year pillar (our setting). 滴天髓闡微 compares the ten years to the place you live in and the year to a person you meet there: the ten years rest on the branch, the year on the stem.
2. Add the ten-year pillar as a fifth pillar when looking for frames, clashes and combinations.
3. Year and ten-year pillar clash: the side the chart needs should win. If the helpful one is the stronger (its element rules more branches), take nothing off. If not, −0.5 and "plans change direction this year".
4. Same pillar in both (歲運並臨): not bad by itself. It doubles the theme, good or hard. It comes to about 2 years in 100.
5. The month is read with the year's result as background: 0.7 × month + 0.3 × year. The day page keeps the day alone, and says when day, month and year all bring the same animal.

**How to say it.** "2027 repeats the Goat of your present ten years, so the same matter comes up again: home, papers, your parents' house. Finish it this year. 2032 is lighter."

End every reading of the years with the **next good year**, even if it is far off.

### Job 4. Not sure of the time

**No birth time.** Work out the twelve hours in the background.

1. Say what holds whatever the hour: the first helping element if at least 9 of 12 agree, the day's portrait, the ten-year pillars.
2. If fewer agree, don't give one lucky colour. "Your birth hour decides this one": group the hours by their answer and show each group in one line.
3. Let the person tap an hour and keep it as "a guess". Never pick it from their looks or their past.
4. If the date holds a change of month or year, say that the pillar depends on the hour. Today noon is used without a word: 4 February 2026 with no time gives 丙午, though a birth before 03:02 is 乙巳.

Birth A's date gives Wood then Water in all twelve hours, so he could be told his answer is safe. That is a good sentence to show.

**Known time near a border.** Show the other result when the birth is within 15 minutes of an odd hour, within 60 minutes of a 節, or between 23:00 and midnight, or when the sun time gives another hour. The last covers 16% of Bangkok births. "Your birth is close to a change of hour. By the sun it falls in the 7 to 9 slot. Compare the two." The minutes are our settings.

### Job 5. Dates that respect the person

**The birth-year clash.** Source: 協紀辨方書 33, 論相主, quoting 選擇宗鏡.

| Day against the person's birth **year** pillar | Now | New |
|---|---|---|
| Branch clashes, and the day's stem controls the birth stem (天剋地沖) | −3 | Avoid |
| Branch clashes, same stem (天比地沖) | −3 | Avoid |
| Branch clashes only | −3 | At most Fair. For a wedding, moving in, opening a business or signing: not offered as a good day |
| Day branch clashes the birth **day** | Avoid | Keep |
| Hour clashes the birth year | A note only | Fair at best |

The book gives 甲子 against 庚午 for the first row and 甲子 against 甲午 for the second. It ranks a clash from the year worst, then the month, day and hour, and calls Dragon, Dog, Ox and Goat clashes lighter ("但略輕"). I tried 46 birth years against four purposes for 2027. The change removes 1.6% of the days now called good, so nobody loses many.

For a wedding check the couple. Offer parents as optional: the Taiwanese guide [PRO360][pro] tells families to avoid days that clash with them too.

**Show the years, not only the animal**: "Clashes with the Rat: born 2503, 2515, 2527, 2539, 2551, 2563." Then: "Strongest for those born 2527" when the stem test is met. Mind the turn of the year in January and February.

**The same test for ปีชง.** 2027 is 丁未. Every Ox is ชงโดยตรง. By the stem rule those born in **1961 and 2021** (辛丑) have the strongest clash, since 丁 controls 辛; those of 1937 and 1997 (丁丑) come next; 1949, 1973, 1985 and 2009 clash by animal only. Call it "what Chinese almanac books add". I found no Thai page that grades it so. Add one step for the end of the year: the slip stays at the temple, which holds its own closing ceremony. Ask at the temple for the day. (From search summaries only; open a temple's notice before publishing.)

**Weddings and the day's mansion.** The app gives one mark per mansion. 玉匣記 has a line for marriage under most of them:

| Marriage line | Mansions |
|---|---|
| Good | 角 房 尾 斗 室 壁 婁 胃 畢 張 軫 |
| Against | 亢 氐 心 牛 虛 昴 參 鬼 星 翼 |
| Not about marriage, day unlucky in general | 女 危 觜 柳 |
| Not about marriage, day lucky or mixed | 箕 井 奎 |

Good: +1. Against: −2 and never Excellent, with "The old almanac's star of the day isn't one for weddings." Don't quote the verses; they speak of death and divorce. Note 參, which the app counts as lucky for a wedding now. In 2027 the app has 115 good wedding days with no chart loaded; 55 fall on 亢 氐 心 牛 女 虛 昴 觜 參 鬼 柳 星 or 翼, and 21 of those are Excellent, such as 21 February (昴) and 26 February (鬼). For other purposes keep the present mark, but take 奎 as good for building.

**Also for weddings, warning only:** 往亡 and 歸忌, both named for marriage or travelling home in 協紀辨方書 6.

| Month (by 節) | 寅 | 卯 | 辰 | 巳 | 午 | 未 | 申 | 酉 | 戌 | 亥 | 子 | 丑 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 往亡 day | 寅 | 巳 | 申 | 亥 | 卯 | 午 | 酉 | 子 | 辰 | 未 | 戌 | 丑 |
| 歸忌 day | 丑 | 寅 | 子 | 丑 | 寅 | 子 | 丑 | 寅 | 子 | 丑 | 寅 | 子 |

楊公忌, 月忌 and 三娘煞 are lunar-day customs. Six of the good 2027 wedding days are 楊公忌 days. If Po wants it shown, one line: "Some families skip this day." 楊公忌 days: 1/13, 2/11, 3/9, 4/7, 5/5, 6/2, 7/1, 7/29, 8/27, 9/25, 10/23, 11/21, 12/19 (玉匣記). 協紀辨方書 36 finds no reason in it. I couldn't open a page that lists 三娘煞, and PRO360, which the earlier audit cites for it, doesn't mention it, so its present source needs another look.

### Job 6. When?

Read the next twelve years with job 3's result, then look for signals by subject. Show the best two or three years, each with its reason and one thing to do.

| Subject | Signals (each counts 1) | Source |
|---|---|---|
| Love and marriage | Year stem or branch is the partner star (men 財, women 官殺); year branch forms 六合 or a frame with the day branch; year is 紅鸞 or 天喜; year and ten years join into the partner's element | 三命通會 6 and 淵海子平: "大運流年，三合財鄉，必主紅鸞吉兆". The combination with the day branch is common teaching without an opened source |
| Money | Wealth star comes and Wealth is helpful; Output comes when the chart has Wealth to feed; the year's branch gives your 祿 | 子平真詮: "財喜食神以相生" |
| Work and rank | Officer comes and is helpful; Resource comes when Officer is strong; 將星 | 子平真詮: "官喜透財以相生，生印以護官" |
| Study and exams | Resource comes and is helpful; 文昌 year | Star table in `stars.ts` |
| Moving, going abroad | 驛馬 year; the year clashes the month or day branch and the result isn't hard | 三命通會 3 |
| Children | Child star comes (men 官殺, women 食傷); the year combines with the hour branch | 淵海子平 論子息. Say "a good time for family plans". Never promise or warn about a birth |

Two signals or more in a good or mixed year make it a "strong year". One signal: "a door opens". A hard year with signals: "It may come up. Take it slowly." **Never write "don't marry", or that a year brings a loss.** The counting is our setting.

紅鸞 for each birth year animal, from the app's own table: 子卯 丑寅 寅丑 卯子 辰亥 巳戌 午酉 未申 申未 酉午 戌巳 亥辰 (birth animal first). 天喜 is the one opposite 紅鸞.

Example for birth A (Dog, Metal, day 未; partner star Wood): 2035 乙卯 is a partner-star year, and its Rabbit forms a half Wood frame with his Goat: two signals in a good year. 2034 甲寅 is a partner-star year, one signal. 2031 辛亥 is 天喜, one signal. 2037 丁巳 is 紅鸞 but hard. So: "Love: 2035 is your strongest year. 2031 and 2034 each open a door."

### Job 7. Contradictions

1. **Stars once.** Key each hit by star, pillar and branch. Keep both origins in the tooltip. In the plain text give no count; name two good ones and one to watch, chosen by pillar (day, month, hour, year).
2. **Money and rank apart.** Four texts:

| Money | Rank | Plain line |
|---|---|---|
| Helps | Helps | "Money and position both suit you. Take the bigger role." |
| Helps | Costs | "Earn by your own work: sales, trade, a skill people pay for. A title with many rules may tire you more than it pays." |
| Costs | Helps | "A clear position suits you better than chasing deals. Let the salary grow with the job." |
| Costs | Costs | "Build skill and people around you first. The money follows." |

3. **Partner star in four steps**: 0%, under 5% ("faint: it shows in the years that bring it"), 5% to 20%, over 20%. If the partner element is on the avoid list, don't say "settled".
4. **天羅地網**: 戌 and 亥 together only for a Fire year-sound, 辰 and 巳 only for Water or Earth. I'd drop it: the old text attached to it is all misfortune.
5. **孤辰 and 寡宿**: the old text weighs the first for men and the second for women. Use one kind sentence for both, as now.
6. A test that reads all sections for 2,000 charts and fails when the element of any "aim for this" line is on the avoid list.

### Job 8. The day page

Order, in plain words, the art's term small beside it:

1. Good, fair or hard, and for whom: "Good for most. Not for people born in the Rat year: 2503, 2515 …"
2. Do and avoid (as now), three each, then "more".
3. The hours in three grades: 吉 good, 中 fair, 凶 leave. Use the rating from `judgeHour`, so calendar and Good days are the same. The 23:00 row uses `a.lateHour`.
4. Directions with a use: "Face east when you ask for money luck. Face north-west for love and good company." For a wedding, one line from Thai custom: the car turns its back to the joy god ([Lim Fu Gui][lim]).
5. **Why the day is strong**, when one of these is on it. 協紀辨方書 10 calls the first row best days (上吉) and says 天赦 is just as strong. The plain words are ours:

| Star | In plain words | Day |
|---|---|---|
| 天德, 月德 | "A kind day: trouble settles" | From the month, as in `stars.ts` |
| 天赦 | "The day old mistakes are forgiven. Good for making up, asking pardon, starting clean" | 戊寅 in spring, 甲午 in summer, 戊申 in autumn, 甲子 in winter |
| 驛馬 | "A day for travel" | The library's list |

The books add that a 破 day still wins over these, which the app already follows.

6. Next solar term with its date and time, and what it changes.
7. Beside the Chinese verdict, the Thai one when วันธงไชย, อุบาทว์, อธิบดี or โลกาวินาศ falls on it, named as Thai. Num Eiang prints both on one page. When they disagree, show both. Don't merge them.

### Job 9. The people in your chart

| Person | Place | Star | Source |
|---|---|---|---|
| Grandparents | Year pillar | | 淵海子平: "年為祖上" |
| Mother | Month pillar | 正印; 偏印 if there is none | 子平真詮 論宮分用神配六親 |
| Father | Month pillar | 偏財 | Same |
| Brothers and sisters | Month pillar | 比肩, 劫財 | Same |
| Partner | Day branch | Men 正財 then 偏財; women 正官 then 七殺 | Same, and 淵海子平 |
| Children | Hour pillar | Men 官殺; women 食神 and 傷官 | 淵海子平 |

For each person use three facts: is the star there and in which pillar; is its element helpful; does the place clash or combine. One sentence on what the person brings, one on how to get on.

| Star | Place | Say |
|---|---|---|
| Helpful | Calm | "Your mother is a real support. Ask her before a big decision." |
| Helpful | Clash | "She helps a great deal, though you argue. Talk early in the day, in person." |
| Harmful | Calm | "She cares a lot, sometimes more than you want. Say kindly what you'll decide yourself." |
| Harmful | Clash | "A little distance helps you both. Short visits, often." |
| Not there | Any | "Your chart says little about your father. That is common, and it says nothing about him." |

Never say that a parent, partner or child is ill, dies, leaves or is missing. Never count children. Add for every person who may read it: families come in all shapes; use whoever filled the place. 滴天髓闡微 already warns that the partner is judged by what helps the chart, not by a fixed star.

### Job 10. Couples

1. **One line of years for two.** Years down, one column each, job 3's result. Mark years good for both (marry, buy, start), and years hard for both: "Leave big loans until 2032."
2. **Each one's partner place.** Does the other's Day Master or strongest element help it? Does the other's day pillar combine or clash with it?
3. **Peach blossom across**: one person's year or day branch is the other's 桃花. "You noticed each other quickly." No warnings.
4. **Wedding month by custom** (大利月), as a folk note, by the bride's animal: Rabbit and Rooster, lunar months 1 and 7; Tiger and Monkey 2 and 8; Snake and Pig 3 and 9; Dragon and Dog 4 and 10; Ox and Goat 5 and 11; Rat and Horse 6 and 12. Source: [玉匣記][yxj]. Leave out its other columns, which name who would be harmed. Add: "The Chinese court's own almanac office called this one baseless, so don't let it stop you."
5. **From match to day.** Use job 5 for both people and, if they like, four parents. Then the hours: of the day's good hours, take those that clash with nobody.
6. Year sounds (納音) and Gua numbers give no score. The Gua match has its own place in Feng shui.

## 11. For Po to decide

1. **Job 2 will change some people's lucky colours**, bracelet and wallpaper. My advice is to do it and tell them why, once.
2. **Follow charts:** two ways side by side for about 7 people in 100. Yes?
3. **Folk wedding days:** show 楊公忌 and 大利月 as custom, or leave them out? I'd show 大利月, since brides' mothers ask, and leave 楊公忌 out.
4. **Old Thai years** touches every art. It could be its own small job.

## 12. What I couldn't verify

- **The points in jobs 2, 3 and 6 are mine.** I tested that they are balanced. Nobody has tested that they are true, and no practitioner has read this.
- myhora.com, KKNews, Silpa Mag and Dcard refused my requests, so I left them. The printed Num Eiang calendar for 2570 was not opened, only pages about it.
- I found no Thai ซินแส who writes about sun time or summer time. That most Thais use the clock rests on one opened page and one search summary.
- No table was found for 生門 of the day, 胎神, or the lucky direction and hour of Chinese New Year 2570.
- 子平真詮 was read on a study site ([Zhiming][zp]), not in a printed edition. 滴天髓闡微 on Wikisource has many typing mistakes; I used charts whose pillars are legible. 協紀辨方書 there is a scan of the imperial copy, not fully proofread.
- The charts from 滴天髓闡微 are people known only by their pillars, so they test judgement and not dates.
- The summer-time table is the database's. I didn't check it against government notices.
- I didn't look at the screens on a phone, and I ran only the parts named here.

## 13. Sources opened

[dts]: https://zh.wikisource.org/wiki/滴天髓闡微
[zp]: https://shuyuan.zhiming.life/read/%E5%AD%90%E5%B9%B3%E7%9C%9F%E8%AF%A0
[zp11]: https://shuyuan.zhiming.life/read/%E5%AD%90%E5%B9%B3%E7%9C%9F%E8%AF%A0/11
[zp15]: https://shuyuan.zhiming.life/read/%E5%AD%90%E5%B9%B3%E7%9C%9F%E8%AF%A0/15
[zp32]: https://shuyuan.zhiming.life/read/%E5%AD%90%E5%B9%B3%E7%9C%9F%E8%AF%A0/32
[smth]: https://zh.wikisource.org/wiki/三命通會/卷三
[yhzp]: https://zh.wikisource.org/wiki/淵海子平
[xj]: https://zh.wikisource.org/wiki/欽定協紀辨方書_(四庫全書本)/卷33
[yxj]: https://zh.wikisource.org/wiki/玉匣記
[hko]: https://www.hko.gov.hk/en/gts/time/calendar/text/files/T2027e.txt
[hkot]: https://www.hko.gov.hk/en/gts/astronomy/Solar_Term.htm
[tb]: https://bazi-calculator-liart.vercel.app/famous-charts
[sean]: https://www.masterseanchan.com/zh-hant/八字計算器-採用太陽時的四柱命盤/
[nation]: https://nationthailand.com/life/art-culture/40050434
[ppt]: https://www.pptvhd36.com/news/%E0%B8%AA%E0%B8%B1%E0%B8%87%E0%B8%84%E0%B8%A1/187602
[space]: https://spacebar.th/culture/how-to-read-chinese-calendar
[lim]: http://kuaparen.blogspot.com/2012/03/blog-post_5512.html
[mom]: https://themomentum.co/behindthebrand-num-eiang/
[matter]: https://thematter.co/brief/219939/219939
[numeiang]: https://www.numeiang.com/auspiciousdirections/
[tian]: http://tiantek.blogspot.com/p/blog-page_9.html
[pro]: https://www.pro360.com.tw/guide/2025_best_wedding_dates

| Source | Used for |
|---|---|
| [滴天髓闡微][dts], 任鐵樵 | Roots, follow and transformed charts, cold and heat, years |
| [子平真詮][zp], 沈孝瞻 | Pattern, clashes dissolved, luck, climate, family, stars |
| [三命通會][smth], volumes 3 and 6 | Void, nets, solitary stars, marriage years |
| [淵海子平][yhzp] | Family, children, ten-year halves |
| [欽定協紀辨方書][xj], volumes 4, 5, 6, 10, 33, 35, 36 | Officers, day stars, birth-year clash, court's view of folk rules |
| [玉匣記][yxj] | Mansion verses, 大利月, 楊公忌, 月忌, 四離 and 四絕 |
| [Lunar calendar][hko] and [solar terms][hkot], Hong Kong Observatory | Checking dates |
| [True Bazi][tb] | 34 published charts |
| [Sean Chan][sean] | Summer time |
| [The Nation][nation] | The Thai New Year before 2484 |
| [PPTV][ppt] | Writing "ดี" when the birth time isn't known |
| [Spacebar][space], [Lim Fu Gui][lim], [The Momentum][mom], [The Matter][matter], [Num Eiang][numeiang] | The Thai-Chinese calendar |
| [tiantek][tian] | Thai hour table |
| [PRO360][pro] | Parents and wedding days |

The climate table (窮通寶鑑) was used as it stands in the app; I didn't compare it line by line.

# Zi Wei Dou Shu, feng shui and other Chinese birth-date arts (J65)

Written 22 December 2026. Research only: no app code was changed.

**In short.** Given the right birth hour, both arts place every star and direction correctly. But the app takes the wrong hour for half the people born during summer time, and that moves the whole Zi Wei chart. Thai births are not affected, since Thailand has had no summer time. Two readings also go wrong: one Zi Wei line points most people at the wrong area of life, and some older homes get two different bedrooms.

The biggest thing missing is time laid over the birth chart: birth, ten years and this year read together. That is what people pay a reader for.

"Opened" means I read the page or book itself. "Summary" means I saw only a search result. **App rule** marks my own suggestion for the builder, with no source behind it.

## 1. What I checked, and the result

### Zi Wei

| Check | Cases | Result |
|---|---|---|
| Palaces, stems, stars, brightness, birth 四化 and ten-year starts against iztro 2.7.1 (the open-source library) | 2,080 charts from 1930 on, with 20 dates at leap months and New Year, each at 00:30, 09:30, 14:30 and 23:30 | No difference. The app only leaves out one minor star, 年解. Both were given the same clock hour, so this can't show the summer-time fault |
| **Birth hour in summer time** | Shanghai, Taipei, Hong Kong, London, New York and Bangkok, every quarter-hour of one summer day | **Wrong for 48 of 96 births everywhere but Bangkok (0 of 96)**. See W1 |
| Brightness of the 14 main stars, 昌曲 and 羊陀火鈴 against a second table ([zwdsn](http://zwdsn.blogspot.com/2014/08/blog-post_70.html), opened) | every rated star in 12 palaces | No difference |
| Published chart: man, 1 January 1980, 00:00 ([aiioo](https://aiioo.com/pan/), opened) | 1 | Match: 水二局, Life palace 丙子, all 14 main stars and the helping and harsh ones |
| Published chart: Taipei, 15 July 1979, 11:20 ([Guidingstar](https://guidingstar.ai/blog/taiwan-daylight-saving-time-bazi), opened) | 1 | **No match**: W1 |
| Published example: man, 15 March 1990, 巳 hour | 1, summary only | Match: 土五局, Body palace in 夫妻 |
| TokyoCat's two worked charts and iztro's worked examples | in the app's tests already | Match |
| Star-placing verses in book 2 of 《紫微斗數全書》 ([Wikisource](https://zh.wikisource.org/zh-hant/紫微斗數全書/全覽), opened) | 昌曲, 輔弼, 魁鉞, 祿存, 羊陀, 火鈴 starting places, 空劫, 紅鸞天喜, 刑姚, 台座, 大限, 小限, 童限, 斗君, 命主, 身主, 截空 | Match, apart from the school choices in part 5 |

iztro is not fully independent evidence, because the app took its brightness table from it. The second table and the verses are why I still trust the result.

### Feng shui

| Check | Cases | Result |
|---|---|---|
| Period 9 charts in a talk on the Hong Kong Institution of Engineers' site ([PDF](https://hkie.org.hk/wp-content/uploads/hkie/file1/316a816/風水閒談-家居風水與人的關係Feb2021.pdf), opened) | 巽山乾向, 乾山巽向, 巳山亥向, 亥山巳向, 丙山壬向, 壬山丙向 | All 6 match |
| The same talk's 2021 yearly board | 五黃 south-east, 二黑 north, 6 in the middle | Match |
| How long a house's money luck lasts, 地運 ([Canada centre](http://www.cafengshuinet.com/m/show_detail.php?id=2832), opened) | all 24 sittings, in periods 7, 8 and 9 | All match when read off the middle square of the app's charts |
| Period 8 homes with a star locked in Period 9 ([108s](https://www.108s.tw/article/info/301), opened) | 6 facings | All match |
| Where the stove stands and faces ([kknews](https://kknews.cc/zh-tw/geomantic/6nveqel.html), opened) | 10 pairs | All match the app's Eight Mansions table |
| 太歲, 歲破, 三煞, 五黃, 二黑 for 2021 and 2024 to 2028, and the 五黃 of each month of 2026 | worked by hand | Right |

## 2. Wrong or contradictory results

**W1. Summer time is not taken off before the birth hour. Confirmed for Zi Wei.** This is the fault the Korean expert found. The default setting is the clock. `computeChart` in `src/chart/engine/chart.ts` sets `pillarOffset = zoneOffset`, which includes summer time, and `ziweiChart` takes its hour and lunar date from the result (`usedLocalTime`). The form promises that the app "allows for summer time".

| Birth | App, by the clock | Right (standard time) |
|---|---|---|
| Shanghai, 15 July 1988, 09:30 | **巳** hour, Life palace 甲寅 with 紫微 天府 | 08:30, **辰** hour, Life palace 乙卯 with 太陰 |
| Taipei, 15 July 1979, 11:20 (published) | **午** hour, Life palace in 丑 | 10:20, **巳** hour, Life palace in 寅, as Guidingstar prints |

- Those are different people on paper: other main stars, and every palace moved by one. The bureau can change too, and with it the start of every ten years (Taipei, 15 July 1955, 09:30: 火六局, where standard time gives 土五局).
- Half of all summer-time births get the wrong hour with the next-day rule, and 52 of 96 with the same-day rule, where births just after midnight also get the wrong lunar date. A 23:30 birth is really 22:30, the 亥 hour of the same day.
- Turning on sun time gives the right hour in both cases, because that path never uses the zone's offset.
- Affected: anyone born in summer time in China (1986 to 1991), Taiwan (19 summers from 1946 to 1979), Hong Kong, Korea, Britain, Europe, the United States and so on. Bangkok births are right.
- Zi Wei teachers say to take the hour off: Guidingstar for both arts, and [Amy Ziwei](https://amyziwei.com/12-hour-periods/) (both opened).
- Not affected: Gua numbers, houses, and the year and month boards, which use the exact moment or no birth at all.

**W2. "The area that asks for most care" is usually not the person's snag.** `areaScore` in `src/arts/ziwei/reading.ts` ranks the palaces, then the plain text prints the 化忌 sentence (`plainCare`) for the lowest one, even when 化忌 is somewhere else. Of 6,000 charts, 5,927 name such an area and **3,704 of those (62%) have no birth 化忌 there**. In 861 it is an empty palace, scored without borrowing the stars opposite.

- *Case:* woman, 20 August 1965, 23:40, Bangkok. The Moon is at its weakest in her Money palace and carries 化忌, with 擎羊 beside it. The app says the area needing most care is "life away from home. Travel and outside dealings bring friction". That palace has no main star, only 陀羅 and minor ones. A section later it says "Your main life lesson lies in money".
- *Case:* woman, 10 June 2001, 14:05, Bangkok. The app says "children… You worry about children or creative work", then "Your main life lesson lies in work and career". Her 化忌 is in Career.

**W3. Two bedrooms for one home.** The card at the top (`homeAdvice`) marks a square down when it holds a 5. The layout section (`reading.ts`, `people`) does not. In 72 of 576 combinations (24 facings × periods 7, 8, 9 × 8 Gua numbers) they disagree, and all 72 are Period 7 homes (1984 to 2003).

- *Case:* facing 180°, built 1995, man born 1994. Top card: "Sleep in the west of the home." Layout: "the north-east is best for a bedroom", then "Keep the north-east calm and quiet". The top card also puts work in the south-east, while the layout says the east is good for work "but touchy".

**W4. Many newer homes have locked money luck, and it is easy to miss.** Homes of 2004 to 2023 facing north-west have the money star of the current period in the middle from 2024 to 2043. Those facing south-east have the people star there. The app says "the best money luck sits in the middle of the home" deep in the layout text. It gives no end date and no remedy, and the top card says nothing. *Case:* facing 315°, built 2015.

**W5. The stove is read without the person.** With the kitchen on the plan, two people of opposite groups (Gua 6 and Gua 9) get the same words in every square: "Leave some worktop between the stove and the sink. Wipe up grease…". Lucky home does say the kitchen belongs in a bad part, so the app knows half the rule. See rule 6.

**W6. Health wording.** This research has a rule against illness readings. The Zi Wei health palace names organs and conditions ("blood pressure", "injuries", "minor accidents"), 天刑 is glossed as "discipline, law and surgery", and the detailed flying-star pairs name illnesses of the liver, breath and skin. Rewrite them as habits: sleep, meals, pace, a check-up you have put off.

I found nothing else wrong in what I ran. Of the December faults, the ones I re-ran are fixed: harsh stars, older homes read by the current period, and the Grand Duke in the building warnings.

## 3. Everything a practitioner uses

**Key:** ✔ in the app and right · ◐ in the app but thin · ✘ missing and wanted · – missing on purpose, with who decided.

### Zi Wei

| Technique | State | Note |
|---|---|---|
| Birth hour | ✘ | W1 |
| 14 main stars, 12 helping and harsh stars, 天馬, 祿存 | ✔ | |
| About 35 minor stars | ✔ | 年解 missing; it is the form of 解神 the 全書 gives |
| Brightness | ✔ | Harsh stars now read the right way round |
| Birth 四化 | ✔ | One table; see part 5 |
| 命主, 身主, 長生, 博士 rounds | ◐ | Worked out, hardly read |
| Twelve palaces | ◐ | One line a star. The 三方四正 is explained for Life only |
| Empty palace borrows opposite (借星) | ◐ | In the text and the day scorer, not in `areaScore` |
| Star pairs | ◐ | Used for the Life palace only |
| Body palace | ✔ | |
| Patterns, 格局 | ◐ | Over 30. Missing from the 全書 list: 財蔭夾印, 日月夾財, 財印夾祿, 祿馬佩印, 坐貴向貴, 金輿扶駕, 科明暗祿, 明祿暗祿, 馬落空亡, 祿逢兩殺, 日月照璧, 月生滄海. One general sentence stands for all spoilers |
| Ten years, 大限, with their own 四化 | ◐ | Read alone |
| Small limit 小限, year 流年, childhood 童限 | ◐ | Read alone |
| Birth, ten years and year together (疊宮, 雙忌) | ✘ | The largest gap in the reading. Rule 3 |
| The year's own twelve palaces | ✘ | Rule 4 |
| The year's moving stars 流祿 流羊 流陀 流昌 流曲 流魁 流鉞 流馬 流鸞 流喜 and the 歲前 round | ✘ | Rule 4 |
| Month and day palaces, 斗君 | ✔ | Months are judged by their own stem |
| Hour palace | ◐ | In Good days only |
| Palace flights 宮干四化, 自化, 來因宮 | ✘ | Rule 11; a different school |
| Couples 合盤 | ◐ | Birth 四化 and Life palace only. Rule 8 |
| Leap month, late 子 hour | ✔ | One rule, shown in a note. The leap-month rule can't be changed. Rule 9 |
| Checking a doubtful birth hour | ✘ | Rule 9 covers the safe half. Guessing the hour from life events (校時) waits for Po |
| Move to any year or month on the board | ✘ | `ZiweiView` shows this year only |
| Early death, poverty, women's "virtue" verses | – | The audit advised leaving them out, and the shared rules agree |

### Feng shui

| Technique | State | Note |
|---|---|---|
| 24 mountains, period, 下卦 and 替卦 charts, 空亡 lines | ✔ | |
| Strength by the period now running | ✔ | |
| Whole-chart patterns | ✔ | |
| 伏吟 in one square, 七星打劫 | ✘ | For enthusiasts. Low value |
| Locked star 入囚 and 地運 | ◐ | W4, rule 7 |
| Year and month boards, 太歲 歲破 三煞 五黃 二黑 | ✔ | |
| Eight Mansions for a person, and house against person | ✔ | |
| Door, bed, desk | ✔ | |
| Stove, 坐凶向吉 | ✘ | Rule 6 |
| A couple with different groups | ✘ | Rule 6 |
| Outside: hills, roads, water, neighbours (形勢) | ◐ | Lucky home has roads and corners as tips. Nothing is joined to the home's chart |
| 山星 needs solid, 向星 needs open (收山出煞) | ◐ | A phrase. Rule 7 |
| 零神 and 正神: where water and height suit the period | ✘ | Rule 7 |
| 城門 gate | ✘ | Rule 7 |
| Condo: balcony and building entrance | ✔ | A room's own door is mentioned in a tip but can't be entered. Rule 10 |
| Rented room, studio | ◐ | One line on moving what is yours. Rule 10 |
| Office, shop | ✘ | Saved homes are read as homes. I opened no good source; leave for later |
| Work days that clash with the side a house sits on | ✘ | From the audit; still no house source opened |
| Floor and room numbers | ✘ | Used in Thailand, but read by birth weekday, so it belongs with numbers. Rule 10 |
| Buying cures | – | The app says nothing needs buying. Keep it |

## 4. The readings, on three births

I read the Thai and English for the repo's test chart (15 April 1994, 09:31, man) and the two women in W2, plus five homes.

**Good.** The three readings are clearly about three different people. The words are plain, nobody is frightened, and the advice section says what to do.

**Weak lines**

| Line | Why |
|---|---|
| "It is a mixed year, with gains and pressures that roughly balance out." | Test chart, 2027. The ten-year stem and the year's stem are both 丁, so the same luck and the same snag arrive twice. A reader would open with that |
| "This year sits inside your ten-year period in the 福德 palace, which sets the background mood." | Says the two belong together, then doesn't read them together |
| "Its stars, 巨門, colour the year: You live by words and questions" | The birth-character line used for a year |
| "go slowly, keep things in writing and do not let worry run the show" | The same ending whichever palace holds the snag |
| "ช่วงนี้แล้วแต่สถานการณ์ ควรปรับตัวไว้" | The line for ten years with an empty palace. It should read the stars opposite |
| "ดีทั่วทั้งบ้าน เชื่อว่าเสริมเรื่องเงิน" | Doesn't say what is good or what to do |

The older woman's ten years (2026 to 2035) put 化忌 in Career, where her birth 化祿 is. The app prints both, sections apart, and never says that the thing she is luckiest in is the thing under strain.

## 5. Schools

**庚 years and 庚 palaces.** This matters for anyone born in 1960, 1970, 1980, 1990, 2000 or 2010, and for everyone in 2030. 祿 太陽 and 權 武曲 are agreed.

| Table | 科 | 忌 |
|---|---|---|
| Common one, used by most Taiwanese software; the app follows it | 太陰 | 天同 |
| 中州派 | 天府 | 天同 |
| 河洛 and 占驗門 | 天同 | 天相 |
| Given as 《全書》 by the same article | 天同 | 太陰 |

Source: [tradiculture](https://tradiculture.com/ziweisihuabiaowanzhengjiexi/), opened. Its last row is doubtful: the 全書 on Wikisource reads 庚日武陰同為首, the common table. The same text gives 壬梁紫府武, with 天府 for 科, where the app and most software use 左輔. 中州派 also uses 天府 there, and 太陽 for 科 in 戊. Editions differ, so the app shouldn't say "the classic says".

**Leap months.** Three rules are in use: the month itself, the next month, or a split after day 15 ([a Taiwanese teacher](https://blog.udn.com/inyoungorg/178527248) lists them; [FateZiwei](https://fateziwei.com/zh/qa/leap-month-ziwei) calls the split the usual one; both opened). The app splits. The 全書 counts the whole leap month as the next one ("閏月正月生者要在二月內起安身命"). About 2.9% of days fall in a leap month, and 1.5% in its first half, where those two differ.

**The 23:00 hour.** The app moves to the next lunar day and offers the other choice. The 全書 says the first part of 子 belongs to the night before.

**Sun time.** Schools differ on it for Zi Wei. Guidingstar uses standard time with summer time taken off, and offers sun time as a choice. That is the right default for the app too.

**三合 or 飛星.** The app is 三合. A free tool with a full Thai page, [Master Sean Chan's](https://www.masterseanchan.com/th/%E0%B8%9C%E0%B8%B1%E0%B8%87%E0%B8%88%E0%B8%B7%E0%B9%88%E0%B8%AD%E0%B9%80%E0%B8%A7%E0%B8%A2%E0%B9%82%E0%B8%95%E0%B9%88%E0%B8%A7%E0%B8%8B%E0%B8%B9%E0%B9%88-%E0%B8%9F%E0%B8%A3%E0%B8%B5/) (opened), also shows brightness, 四化, ten-year, year and month overlays, and a second person's chart. I found no count of what Thai readers use.

**Condo front.** A Thai feng shui practice says the balcony is the most used in Thailand, and lists three others: the building, your own door, and where air really comes in ([Sinsae Bank](https://sinsaebank.com/รับจัดฮวงจุ้ยคอนโด/), opened). The app's default is right.

**Choices worth offering.** 庚 (common, 中州, 天相) and the leap month, both under Adjust and shown only to people they affect.

## 6. What to do, ranked

| # | What | Why a Thai user would care | Source | Size | Risk to present answers |
|---|---|---|---|---|---|
| **1** | Take summer time off the birth hour (W1) | Thais check partners, family and friends born abroad, and get the wrong chart for half of those born in summer time | Guidingstar, Amy Ziwei | S | High for those people: their whole chart changes. Tell them |
| **2** | The care area starts from 化忌, and empty boxes borrow (W2) | 62% of people now get the wrong area | 全書; the app's own text | S | Most people's line changes, for the better |
| **3** | Read birth, ten years and year together | "What will next year be like for me?" | 全書, ziwei.my, starnum | L | Year ratings change |
| **4** | The year's own twelve boxes and moving stars, and year and month buttons on the board | Love, work and money each get a line for the year. The free tool above has the buttons | 全書, 108s, chinazwds | M to L | None; adds to the reading |
| **5** | Read love, work, money, home and family with their trines and star pairs | Two lines that pull apart become one answer | 全書 | L | Wording only |
| **6** | Stove by person, and one bed for a couple | Kitchens and beds are everyday questions for a ซินแส | kknews, Uncle Kin, Annango | S to M | None |
| **7** | Home: one bedroom answer (W3), locked luck with dates (W4), and what should be outside | People choose condos by river, road and tower views | 108s, Canada centre, Sohu | M | Bedroom text changes for some older homes |
| **8** | Fuller couples reading | Couples compare two charts, not one rule | Yuen Keikwok | M | Scores move a little |
| **9** | Two charts side by side for births on a boundary, and the 庚 choice | Another app shows another chart and they think ours is wrong | tradiculture, FateZiwei | S to M | None unless they switch |
| **10** | Condo and rented room: own door, studio, no drilling | How many young Thais live | Sinsae Bank | S | None |
| 11 | Palace flights as "another school" | For people who already know the art | vocus | M | None |
| 12 | A Chinese birth-year page: yearly animal star, guardian star | Part 8 | Part 8 | S to M | None |
| 13 | Health wording (W6) | Shared rule | arts/README | S | Wording only |
| 14 | 12 more patterns, and what weakens each | Depth | 全書 | M | People gain patterns |
| 15 | Bone weight | Part 8; Po decides | Part 8 | S | None |

Do 1, 2, W3 and 13 first. They are small and put right things people see today.

## 7. Rules

### Rule 1. Summer time

1. Keep turning the clock time into the exact moment, as now.
2. For the clock setting, read the hour and lunar date from the zone's **standard** offset at that moment. Sun time needs no change.
3. How to find the standard offset, and the Korean table, are in `korean.md`, rule 1. It is one fix in the shared engine for Bazi, Saju and Zi Wei.
4. Taiwan from 1 October 1937 to 20 September 1945 ran an hour ahead by law. The time-zone data calls that standard, and Guidingstar's Zi Wei leaves it alone while its Bazi takes the hour off. Follow it.
5. Say it on the page: "Born during summer time: we counted 08:30, not 09:30." Thai: "ช่วงที่เกิด ที่นั่นปรับนาฬิกาเร็วขึ้น 1 ชั่วโมง เราจึงใช้ 08:30 แทน 09:30"
6. People with a saved birth in summer time need a note the first time their chart changes.
7. Tests: Shanghai, 15 July 1988, 09:30 is 辰 with Life palace 乙卯. Taipei, 15 July 1979, 11:20 is 巳 with Life palace in 寅. Taipei, same day, 23:30 is the 亥 hour. Bangkok is unchanged.

### Rule 2. Which area needs most care

1. Start with the birth 化忌 palace. If it is 命宮, say "how hard you push yourself".
2. If that palace also has a bright main star (廟 or 旺) and two or more helping stars, still name it, and add "you have help here" (**app rule**).
3. A second area may follow from `areaScore`, but with its own sentence about the stars that are there, never the 化忌 sentence.
4. `areaScore` on an empty palace takes the opposite palace's main stars at half weight. Borrowing is standard and already in the app's text. Half weight is an **app rule**, from its wording that borrowed stars "act more softly".
5. Test: the woman of 1965 gets money, the woman of 2001 gets career, the repo's chart keeps brothers, sisters and close peers. The care area and the "main life lesson" must always be the same palace.

### Rule 3. Three layers

**Sources**
- 《全書》 論二限太歲吉凶 (opened): judge the ten years, the small limit and the year each alone, then how they meet. "如歲限俱凶則凶".
- [ziwei.my](https://www.ziwei.my/zi-wei-dou-shu-portfolio/zwds-guide-ming-ju-da-xian-xiao-xian-liu-nian/) (opened): work from birth to ten years to year. Repeated 祿 and repeated 忌 act more strongly when harsh stars join them. It also gives the eight-line table below.
- [starnum](https://starnum.com.tw/blog/zh-TW/zwds-liunian-complete-guide) (opened): the ten years are the base colour and a year moves only within it. Two in the same palace count double. 忌 opposite an earlier 祿 warns that something easy may be held up.

**Steps**
1. Birth 四化 from the birth-year stem, ten-year 四化 from the ten-year palace's stem, year 四化 from the year stem. `huaOf` already does all three.
2. Print first whichever of these is true:

| Id | Condition | Say |
|---|---|---|
| `doubleLu` | Ten-year 祿 and year 祿 in the same palace | The same good thing twice: put your effort here |
| `doubleJi` | Ten-year 忌 and year 忌 in the same palace | The same snag twice: deal with it early |
| `jiOnLu` | Year 忌 in, or opposite, the palace of birth or ten-year 祿 | What usually comes easily may be held up. Leave slack |
| `jiOnJi` | Ten-year or year 忌 in the palace of birth 忌 | An old worry comes up again |

Over 15,000 person-years from 2026 to 2035, `doubleJi` came up in 15.9%, `doubleLu` in 14.6%, and year 忌 on or opposite birth 祿 in 18.4%. That is rare enough to mean something.

3. One word for the year. Rate birth, ten years and year as good or hard:

| Birth | Ten years | Year | Source | App word |
|---|---|---|---|---|
| good | good | good | 大吉 | Good, push ahead |
| good | good | hard | 平運 | Ordinary |
| good | hard | good | 小吉 | Fairly good |
| good | hard | hard | 凶 | Go carefully |
| hard | good | good | 吉 | Good |
| hard | good | hard | 小凶 | A little care |
| hard | hard | good | 平運 | Ordinary |
| hard | hard | hard | 大凶 | Go carefully, and get help (never "very bad") |

**App rule** for rating a layer: run `judgeFlow` on that layer's palace and stem (the birth layer uses the Life palace and birth stem). 1 or more is good, −1 or less is hard. A 0 takes the rating of the layer above it, and a birth 0 counts as good. Check the spread on 5,000 charts before release, so that no word covers more than about 40% of years.

4. Halves. 《全書》 論行限分南北斗: Northern Dipper stars work in the first five years of a ten-year stretch and the first half of a small-limit year, Southern in the second. The same book's lists give North 廉貞 武曲 貪狼 巨門 破軍 祿存 文曲 左輔 右弼 擎羊 陀羅, South 天機 天同 天府 天相 天梁 七殺 火星 鈴星, and 紫微 太陽 太陰 文昌 both. Use it only to say which half comes first, when a palace has stars of one side.

**Test, from the repo's chart.** 2027: `doubleLu` on 太陰 in 辰 (friends and colleagues) and `doubleJi` on 巨門 in 午 (health). 2026: `jiOnLu`, 廉貞 忌 on the birth 祿 in 巳 (life away from home). The woman of 2001: `jiOnJi` for all of 2023 to 2032, 文昌 忌 in Career at birth and again in the ten years.

**Sample words (made up).** "2027 brings the same luck twice: friends and colleagues are your best way forward. The reminder to look after yourself comes twice too, so settle your sleep and meals early in the year." Thai: "ปี 2570 เรื่องดีมาซ้ำสองชั้น คือเพื่อนและเพื่อนร่วมงาน มีอะไรให้ช่วยก็เอ่ยปากได้ ส่วนเรื่องที่เตือนซ้ำคือการดูแลตัวเอง จัดเวลานอนเวลากินให้ลงตัวตั้งแต่ต้นปี"

### Rule 4. The year's own boxes and stars

The year's Life box is the branch of the year. The other eleven follow anticlockwise in the usual order: Siblings one step back, Spouse two back. For love in 2027 read the box two back from 未, which is 巳.

| Year stem | 流祿 | 流羊 | 流陀 | 流魁, 流鉞 | 流昌 | 流曲 |
|---|---|---|---|---|---|---|
| 甲 | 寅 | 卯 | 丑 | 丑, 未 | 巳 | 酉 |
| 乙 | 卯 | 辰 | 寅 | 子, 申 | 午 | 申 |
| 丙 | 巳 | 午 | 辰 | 亥, 酉 | 申 | 午 |
| 丁 | 午 | 未 | 巳 | 亥, 酉 | 酉 | 巳 |
| 戊 | 巳 | 午 | 辰 | 丑, 未 | 申 | 午 |
| 己 | 午 | 未 | 巳 | 子, 申 | 酉 | 巳 |
| 庚 | 申 | 酉 | 未 | 丑, 未 | 亥 | 卯 |
| 辛 | 酉 | 戌 | 申 | 午, 寅 | 子 | 寅 |
| 壬 | 亥 | 子 | 戌 | 卯, 巳 | 寅 | 子 |
| 癸 | 子 | 丑 | 亥 | 卯, 巳 | 卯 | 亥 |

By branch: 流鸞 is 卯 in a 子 year and goes back one a year; 流喜 is opposite. 流馬 is 寅 in 申子辰 years, 申 in 寅午戌, 亥 in 巳酉丑, 巳 in 亥卯未.

Sources: the 全書 example (己丑 year: 流祿 午, 流羊 未, 流陀 巳) fits. [chinazwds](https://www.chinazwds.com/Home/ArticleDetails/04d006ad219044a4bb44fe28c3e8a009) (opened) says 祿 羊 陀 魁 鉞 are placed as at birth but by the year's stem, 鸞 and 喜 by its branch, and 昌 and 曲 by a rule of their own. The 昌 and 曲 columns are iztro's output for 2024 to 2033; a summary of another page gives the same 流昌 for 甲 to 己. Test against iztro.

**The 歲前 round.** Start at the year's branch and go forward: 歲建, 晦氣, 喪門, 貫索, 官符, 小耗, 大耗, 龍德, 白虎, 天德, 弔客, 病符 ([108s](https://www.108s.tw/article/info/100), opened). In the Zi Wei text read only 龍德 and 天德 (help arrives) and 小耗 (small spending). The rest lean on funerals, courts and illness.

**What each moving star may say.** Take the app's own short meanings for the birth stars and word them for a year: 祿 income or a favour, 羊 haste and sharp words, 陀 delay, 昌 and 曲 study and exams, 魁 and 鉞 help from a senior, 馬 a move or a trip, 鸞 and 喜 romance and celebrations. One line a topic, two stars at most.

**Board.** Buttons for year and month, back and forward. The ten-year, year and month boxes move and the year's four marks change. On a phone the board is 33rem wide and slides sideways; a list of 12 rows would read better at that width.

### Rule 5. Areas of life with their trines

For love (夫妻), work (官祿), money (財帛), home (田宅), family (父母, 子女, 兄弟) and inner life (福德):

1. Name the box's main stars. With two, use the pair text. With none, borrow and say "more softly".
2. Add what reaches it from the opposite box and the two boxes four steps away: 祿, 權, 科, 忌, 輔弼, 昌曲, 魁鉞, and the six harsh stars.
3. Print in this order: what it is like, what helps, what gets in the way, one thing to do.
4. If two stars disagree, join them. For 武曲 with 七殺 in 夫妻, now "Love needs softness…" and "Love needs patience…", write: "You are drawn to capable, strong-minded people, so agree early who decides what."
5. The app has 23 pair texts for the Life palace. Five more areas is 115 short texts in each language. Start with love, work and money.

Source: the 全書's chapter for each palace and its 三方四正 rule. Its verdicts are often cruel, so take the subject and leave the sentence.

### Rule 6. The stove, and a couple's bed

**Stove: sit on bad, face good (坐凶向吉).** 《八宅明鏡》, quoted by kknews: "灶，安本命凶方則吉，壓本命吉方則凶". Sitting is the part of the home the stove stands in. Facing is the side with the knobs, where the cook stands ([kknews](https://kknews.cc/zh-tw/geomantic/6nveqel.html) and [Uncle Kin](http://unclekin2604.blogspot.com/2012/03/blog-post.html), both opened). [Sinsae Bank](https://sinsaebank.com/fengshui-kitchen/) (opened) says others measure from the wall behind it, so say which way we count.

| Gua | Parts of the home for the stove (絕命, 五鬼, 六煞, 禍害) | Ways for the knobs to face (生氣, 天醫, 延年, 伏位) |
|---|---|---|
| 1 | SW, NE, NW, W | SE, E, S, N |
| 3 | W, NW, NE, SW | S, N, SE, E |
| 4 | NE, SW, W, NW | N, S, E, SE |
| 9 | NW, W, SW, NE | E, SE, N, S |
| 2 | N, SE, S, E | NE, W, NW, SW |
| 6 | S, E, N, SE | W, NE, SW, NW |
| 7 | E, S, SE, N | NW, SW, NE, W |
| 8 | SE, N, E, S | SW, NW, W, NE |

- Say "a good place for the stove for you" or "ordinary; keep it clean". Never tell anyone their stove harms health or money.
- The year's 五黃 still wins for building work, and the flying-star note on the square stays.
- Someone who rents or has a built-in hob gets no advice to move it. Offer what can move: a board or a plant between hob and sink.
- Electric hobs aren't in the sources. Treating the control side as the front is an inference, so say "by the same idea".
- "Face east while you cook" in `roomWords.ts` is the Vastu line. Don't let the two read as one tradition.

**Couple with different groups.** [Annango](https://www.annangolife.com/blog/eight-mansions-feng-shui-guide.html) (opened) gives three ways: go by the one who carries the household's money or decisions; go by the one who most needs rest; or put the room by one person and the headboard by the other. It adds that good sleep comes before direction. Method: take a headboard way that is good for both. If there is none, take one that is good for one and not 絕命 or 五鬼 for the other (**app rule**, from its "a direction that isn't very bad for either"). Ask "Who sleeps in this bed?" and never pick the man by default.

### Rule 7. The home: one answer, locked luck, and the outside

**One bedroom.** The layout section must use the choice `homeAdvice` made. If the best star's square has a 5, say "the north-east has the best star but also the heaviest one, so the west is the better bedroom".

**Locked star.** Take the two stars in the middle square. When the facing star there equals the period now running, money luck is locked; when the mountain star does, the people side is. The length of 地運 is the steps from the building's period to the middle facing star, times 20 years:

| Sits in | Years | Sits in | Years |
|---|---|---|---|
| 壬子癸 (N) | 80 | 丙午丁 (S) | 100 |
| 丑艮寅 (NE) | 120 | 未坤申 (SW) | 60 |
| 甲卯乙 (E) | 40 | 庚酉辛 (W) | 140 |
| 辰巽巳 (SE) | 20 | 戌乾亥 (NW) | 160 |

- Period 8 homes locked from 2024 to 2043: money for 辰山戌向, 巽山乾向, 巳山亥向 (facing NW); people for 戌山辰向, 乾山巽向, 亥山巳向 (facing SE).
- A 5 in the middle is not counted as locked. [kknews](https://kknews.cc/zh-tw/geomantic/xvm5r2r.html) (opened) says so of Period 5; a summary goes further. The Hong Kong talk writes 九運入囚 by its Period 9 丙山壬向 chart, which has a 5 in the middle. kknews gives that result for the Period 8 house, so don't use the talk's line.
- Remedy: an open view through a door or window in the square that holds the 5 of the same kind (108s), or clean, gently curving water in front (kknews). Say "keep that window clear", never "you must move".
- Words: "This home's money luck rests until 2043. Work and earn as usual; just don't count on the house to help." Thai: "ช่วงปี 2567–2586 เรื่องเงินของบ้านหลังนี้พักตัว ทำงานหาเงินได้ตามปกติ แค่อย่าหวังให้บ้านช่วยเสริม"
- For a replacement chart, read its own middle stars and skip the table of years.

**Outside.** Ask for each of eight sides: open, water or a wide road, tall building or hill, or don't know.

1. The side with the money star in season (向星 9 now) wants to be low, open or with water. The side with the people star (山星 9) wants solid and high. The other way round is 上山下水. Source: [Sohu, 玄空指要](https://www.sohu.com/a/1034280050_406820), opened.
2. For any building, 2024 to 2043: 零神 is the north, where water is welcome. 正神 is the south, where height or a front door is welcome and water is not. Sohu and [36fengshui](https://www.36fengshui.com/zhishi/zs18.asp) agree (both opened). In Period 1 the two swap.
3. 照神 for Period 9: [one writer](https://bowiesite.wordpress.com/2015/10/09/在玄空风水零神的重要性/) says south-east, by the 4 and 9 pair, and [the Canada centre](http://www.cafengshuinet.com/m/show_detail.php?id=2981) says north-west and north-east (both opened). Leave it out.

If 1 and 2 clash for a side, 1 is about this home and 2 about the place. Show both and don't add them up.

**Gate (城門).** Only the two sides next to the facing side count, and in each only the mountain of the same 元龍. Take the period star there, find its home palace, and look at the mountain of the same 元龍 in it. If that one is yin, the gate works, in that period only. "Main" gates pair with the facing by 1–6, 2–7, 3–8 or 4–9. It needs a real opening: a junction, water, a drive. Several gaps don't count ([twezgo](https://twezgo.pixnet.net/blog/posts/7041806730), opened).

| Home | Period 7 | Period 8 | Period 9 |
|---|---|---|---|
| 丙山壬向 (345°) | 戌 main | 丑 | none |
| 午山子向 (0°) | 艮 | 乾 main | 乾 main, 艮 |
| 丁山癸向 (15°) | 寅 | 亥 main | 亥 main, 寅 |
| 未山丑向 (30°) | none | 壬, 甲 main | none |
| 坤山艮向 (45°) | 子, 卯 main | none | 子, 卯 main |
| 申山寅向 (60°) | 癸, 乙 main | none | 癸, 乙 main |
| 庚山甲向 (75°) | 辰 | 丑 main | 辰 |
| 酉山卯向 (90°) | 艮 main | 巽 | 艮 main |
| 辛山乙向 (105°) | 寅 main | 巳 | 寅 main |
| 戌山辰向 (120°) | 丙 main | 甲 | 丙 main |
| 乾山巽向 (135°) | 卯 | 午 main | 卯 |
| 亥山巳向 (150°) | 乙 | 丁 main | 乙 |
| 壬山丙向 (165°) | 辰 main, 未 | 未 | 辰 main, 未 |
| 子山午向 (180°) | none | 巽 main | none |
| 癸山丁向 (195°) | none | 巳 main | none |
| 丑山未向 (210°) | 丙 | none | 丙, 庚 main |
| 艮山坤向 (225°) | 酉 main | 午, 酉 main | none |
| 寅山申向 (240°) | 辛 main | 丁, 辛 main | none |
| 甲山庚向 (255°) | 未 main, 戌 | 未 main | 未 main |
| 卯山酉向 (270°) | none | 乾 | 乾 |
| 乙山辛向 (285°) | none | 亥 | 亥 |
| 辰山戌向 (300°) | none | 壬 main | 庚 |
| 巽山乾向 (315°) | 酉, 子 main | 酉 | 子 main |
| 巳山亥向 (330°) | 辛, 癸 main | 辛 | 癸 main |

Checked against 11 published cases: 四運子山午向, 七運酉山卯向, 一運午山子向, 一運戌山辰向, 七運巽山乾向 and 八運巽山乾向 (the Canada centre); 八運卯山酉向, 八運午山子向 and 九運卯山酉向 (twezgo); 九運乾山巽向 and 九運亥山巳向 (the Hong Kong talk). One point is disputed. When the period star is 5, the table looks at the gate's own mountain, as twezgo does. The Canada centre does that in one example and looks at the facing mountain in another. Show the gate only under Details.

A gate ends with its period, so a Period 8 home's gate from the table is over.

### Rule 8. Couples

Source: [Yuen Keikwok](http://www.yuenkeikwok.com/node/148), opened. Add to `match.ts`:

1. **Shared stars.** The same main stars in the two people's Life or Spouse boxes: the more they share, the stronger the tie. Helping and harsh stars count for little.
2. **Flights.** The four changes from each one's Life and Spouse boxes, and whether they fall in the other's Life or Spouse box. 祿 cares and gives, 權 takes charge, 科 admires, 忌 holds on tight.
3. **One-sided flights** say who puts in more.
4. **Same stretch of life.** Show both ten-year boxes side by side with no score (**app rule**; the source says to check that both people's timing agrees).

Give 1 and 2 at most the weight the birth 四化 has now. Point 2 uses palace flights, so label it "another school". Never print "not suited" or "don't marry". For parents, friends and work partners, swap the Spouse box for the ones in `KEY_PALACES` (**app rule**).

### Rule 9. Births on a boundary, and 庚

Offer "See both charts" when any of these is true:

| Case | Two charts |
|---|---|
| Within 15 minutes of an odd hour (01:00, 03:00…), or sun time changes the hour | The two hours |
| 23:00 to 23:59, after summer time is taken off | Same day, next day |
| Leap month, any day | This month, next month |

Show for each: the Life stars in plain words, where the Body box falls, and the current ten-year stretch. Ask "Which sounds more like you?", save the choice, and make every page follow it. The person is choosing between two real options, so it isn't a guess from life events. The 15 minutes is an **app rule**.

庚: ask only people with a 庚 year stem, in Birth details: "Teachers count this birth year in more than one way." Options: 太陰 and 天同 (usual), 天府 and 天同 (中州), 天同 and 天相. The choice must also reach 庚 palaces, months, days and the year 2030, or two pages will disagree. It can move the main care area (rule 2), so say that beside the choice.

### Rule 10. Condos and rented rooms

From Sinsae Bank's condo page (opened), unless marked:

1. **A third front: your own door.** It suits a room with no balcony, only small windows, or curtains always shut. Add it to `CondoFronts`. Default order: balcony, building, own door. Ask "Do you open the balcony most days?" and if not, offer the door first.
2. **Measuring.** The page says steel, lifts and power boxes can throw a phone compass off by tens of degrees in a condo. Ask for three readings a step apart. If they differ by more than 7°, suggest reading the building's direction off a map (**app rule**; 7° is about half a mountain).
3. **Studio.** Let the bed, desk and stove share a square without a warning (**app rule**). Fixes that leave no mark: turn the bed so the feet don't face the door, or put a low cabinet or light curtain between; keep the bathroom door shut and hang a curtain over it; move the bed 30 to 50 cm from under a beam; cover a mirror that shows the bed; sit with your back to a solid wall.
4. **Renting.** One switch, "I rent this room". It hides every tip that needs drilling, painting, a new door or a moved hob.
5. **Floor and room numbers.** A Thai property site adds the digits of the floor and the room down to one digit each and reads them by birth weekday ([DDproperty on LINE Today](https://today.line.me/th/v3/article/WvL2kX), opened). It isn't feng shui by direction. Link to the number pages.

### Rule 11. Palace flights, as another school

1. Every box has a stem. Its four changes go to the stars in `SIHUA`, wherever they sit: `huaOf(c, palace.stem)`.
2. **自化**: the change lands in its own box ([vocus](https://vocus.cc/article/676d1a1cfd897800012fe6a8), opened).
3. Show only six: 祿 and 忌 from love, work and money. "Love → home: your partner makes home life better off."
4. 來因宮: I didn't open a source that defines it, so leave it out until one is.
5. Under Details, headed "How another school reads it". Where it disagrees with the main reading, say so and let the main reading stand. It must not feed any score.

## 8. Other Chinese birth-date arts

Everything here is worked out from a date. Fortune sticks, I Ching casting, cards and names are out by Po's decisions.

| Art | Worth adding? | Why |
|---|---|---|
| Yearly forecast by animal (生肖) | **Yes, small** | Thai sites publish one for all 12 animals ([8stars 2570](https://www.8stars.app/2027-fire-goat), opened). The app covers only the animals that clash |
| Dipper guardian star, 本命星君 | **Yes, small** | A fixed table in a Daoist scripture. It shares its names with Zi Wei's stars and leads to temples |
| Bone weight, 稱骨 | **Maybe, small; Po decides** | A quick number people enjoy. I found no Thai page that shows Thai demand. Its verses sort people into poor and rich lives |
| 《神峰通考》 verses | No | It is a Bazi book, so its rules belong in `bazi.md`. The part on women (summary) judges them by husband and child |
| 一掌經 (Palm Sutra) | Not now | Easy to work out from the lunar date and hour ([Sohu](https://www.sohu.com/a/734663944_100126101), opened, with two worked births). It rests on karma and sorts people into higher and lower |
| 黃帝四季詩, the Yellow Emperor's body | No | Season and hour only, and the sites' tables disagree (summary) |
| 河洛理數, birth-date hexagrams | Not known | I found no usable source. It is worked out from the birth date, so it would be allowed |
| 三世書 (ซำซี้ซู) | Not known | My searches found nothing on it to open |
| 鐵板神數, 七政四餘 | No | Not researched. Large systems, and I came across no Thai demand |

### The yearly animal page

Put it with ปีชง (`src/sections/birth/chong.ts`). Count forward from the year's animal:

| Step | Star | Say |
|---|---|---|
| 1 | 歲建 太歲 | Your own animal's year: use the ปีชง text |
| 2 | 晦氣 | Mood dips; talk things over before deciding |
| 3 | 喪門 | Spend time with older people in the family |
| 4 | 貫索 | Allow extra time; read small print |
| 5 | 官符 | Keep papers and rules in order |
| 6 | 小耗 | Watch small spending and lost things |
| 7 | 大耗 歲破 | Opposite the year: use the ปีชง text |
| 8 | 龍德 | A lucky star: problems ease, so ask for help |
| 9 | 白虎 | Drive gently and don't rush |
| 10 | 天德 | A kind star: help often comes from older people |
| 11 | 弔客 | Keep plans light; check on friends |
| 12 | 病符 | Rest, sleep, and the check-up you put off |

The order is from 108s. The meanings are softened from [ziweiyun](https://www.ziweiyun.com/blog/1240) and [destineai](https://destineai.com/knowledge/2027-chinese-zodiac-fortune-overview) (both opened), with funerals, illness and courts taken out. For 2027 a [vocus page](https://vocus.cc/article/6b0e7769fd89780001250612) (opened) gives the Rooster 喪門, and its sister pages give the Rabbit 白虎 and the Snake 弔客 (summaries). All three fit this count.

destineai gives the Snake 喪門 and the Monkey 病符, which is the count run backwards. Follow the forward one. Vocus says 《協紀辨方書》 used 喪門 for directions and people put the round on birth animals later. Say so, and say that everyone born in the same animal year shares it.

### The guardian star

《太上玄靈北斗本命延生真經》 ([Wikisource](https://zh.wikisource.org/zh-hant/太上玄靈北斗本命延生真經), opened): Rat 貪狼 · Ox, Pig 巨門 · Tiger, Dog 祿存 · Rabbit, Rooster 文曲 · Dragon, Monkey 廉貞 · Snake, Goat 武曲 · Horse 破軍. The scripture speaks of honouring it on your birthday. This is a religious belief, so show it in Places to pray, with a link from the birth-year page. The link to กินเจ still needs a source.

### Bone weight, if Po wants it

Tenths of a 兩, for the lunar year, month, day and hour. Main source [k366](https://m.k366.com/gj/chenggu.htm), checked with [yourchineseastrology](https://www.yourchineseastrology.com/bone-weight-fortune-telling/chart.htm) and a [udn table](https://blog.udn.com/giveman/3613197) (all opened).

- **Year:** 甲子 12, 乙丑 9, 丙寅 6, 丁卯 7, 戊辰 12, 己巳 5, 庚午 9, 辛未 8, 壬申 7, 癸酉 8, 甲戌 15, 乙亥 9, 丙子 16, 丁丑 8, 戊寅 8, 己卯 19, 庚辰 12, 辛巳 6, 壬午 8, 癸未 7, 甲申 5, 乙酉 15, 丙戌 6, 丁亥 16, 戊子 15, 己丑 7, 庚寅 9, 辛卯 12, 壬辰 10, 癸巳 7, 甲午 15, 乙未 6, 丙申 5, 丁酉 14, 戊戌 14, 己亥 9, 庚子 7, 辛丑 7, 壬寅 9, 癸卯 12, 甲辰 8, 乙巳 7, 丙午 13, 丁未 5, 戊申 14, 己酉 5, 庚戌 9, 辛亥 17, 壬子 5, 癸丑 7, 甲寅 12, 乙卯 8, 丙辰 8, 丁巳 6, 戊午 19, 己未 6, 庚申 8, 辛酉 16, 壬戌 10, 癸亥 6
- **Month 1 to 12:** 6, 7, 18, 9, 5, 16, 9, 15, 18, 8, 9, 5
- **Day 1 to 30:** 5, 10, 8, 15, 16, 15, 8, 16, 8, 16, 9, 17, 8, 17, 10, 8, 9, 18, 5, 15, 10, 9, 8, 9, 15, 18, 7, 8, 16, 6
- **Hour 子 to 亥:** 16, 6, 7, 10, 9, 16, 10, 8, 8, 9, 6, 6

The tables differ in four places: 己丑 is 8 and 癸亥 is 7 on udn; day 18 is 8 and day 20 is 10 on yourchineseastrology. For each I took the value two of the three give. Test: 14 February 1974, 23:00 to 00:59, is 4.2 on [Skillon](https://www.skillon.com/bone-weight-astrology.cfm) (opened), and this table gives 12 + 6 + 8 + 16 = 42.

For births from 1950 to 2009 about half come to 4.0 or less, and one in nine to 3.0 or less. The verses at the bottom promise a short life and begging, which the shared rules don't allow. If it is built, show the number and one plain line of our own for each band, with no verse under 3.0 and no ranking against other people. I found no rule for leap months.

## 9. For Po to decide

1. Bone weight: a small keepsake with our own kind lines, or leave it out? I would leave it until the ten above are done.
2. Palace flights (rule 11): show a second school that can disagree with the first?
3. Guardian star: in Places to pray, with a link from the birth-year page?

## 10. What I could not check

- How many Thai people use Zi Wei, or which school Thai readers follow. I found one full Thai tool and no figures.
- The 中州派 books, 《八宅明鏡》 and 《沈氏玄空學》 themselves. I read quotations and articles.
- The 流昌 and 流曲 table other than in iztro, beyond the summary of 流昌 for 甲 to 己.
- 來因宮, 三世書, 河洛理數, and leap months in bone weight.
- Whether a house's sitting side should rule out work days, and rules for shops and offices.
- Summer time beyond the places and days in W1. I tested one summer day for each city, not every changeover.
- Pages that didn't open, among them a bone-weight page (uptogo), doobazi, hket and two couples pages. I left them.
- The board and compass on a real phone, and every Thai sentence.
- Most web sources are practitioners' sites. The 全書 and the Dipper scripture are the only classical texts I read directly, on Wikisource, whose copy of the 全書 has some wrong characters.

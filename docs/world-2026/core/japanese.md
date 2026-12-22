# Japanese fortune arts by birth date

Research for job J63, 22 December 2026. No app code was changed.

The app was run from a private copy for five births: Bangkok 15 April 1994 (male), Tokyo 20 August 1988 (female), London 4 February 1985 (female, on the turn of the year), Tokyo 8 August 1950 (summer time) and New York 25 December 1985. The first two readings were read in Thai and English, the third in Thai.

In this file, **published** means the source states the result. **Our sum** means it was worked out here with the app's own calendar.

## 1. The short answer

- The year stars, month stars, boards, tilt and six-day cycle are right. J23 fixed the calendar.
- **The day star is wrong for about 1 birth in 35** (792 of the 27,363 days from February 1952 to December 2026). The app has no rule for the "leap" that Japanese almanacs put in every 11 or 12 years. Published calendars show the faults: 31 December 2008 should be 九紫 and the app says 四緑. Birth charts, past days and the next leap (20 December 2031) are affected. Good days for 2027 to 2030 are right.
- **The app still calls directions "good" that the art rules out**: the month star's own square and the one facing it (月命殺, 月命的殺), and a star sitting opposite its home (定位対冲). Of 1,800 good directions checked over all star pairs and nine years, 400 are on the month star's line.
- **Add Sukuyō (宿曜) first.** It has the best couples system in Japan, it is over 1,200 years old, nobody owns it, and it needs no birth time. Every table is below, and 64 of 66 published birth lodges match the table outright.
- Keep out: 六星占術 and 動物占い (both are brands), blood type as a reading, and birthday books.

## 2. What a full practitioner uses

| Technique | In the app? |
|---|---|
| Year star 本命星, turning at the exact moment of 立春 | Yes, right |
| Month star 月命星, turning at each solar term | Yes, right |
| Day star 日命星 | **Yes, wrong in leap spells** (rule A) |
| Tilt 傾斜宮 | Yes, right. Double Five is left blank; the usual table is now sourced (rule C) |
| Year, month and day boards | Yes. The day board has the day-star fault |
| Hour board 時盤 | Missing. Low value: teachers use it for very short outings |
| 五黄殺, 暗剣殺, 本命殺, 本命的殺, 歳破, 月破, 日破 | Yes, right |
| 月命殺, 月命的殺, 定位対冲 | **Missing, so some bad directions show as good** (rule B) |
| 小児殺 for children | Missing. Leave out: it is a warning about children's health |
| 天道, a direction good for everyone each month | Missing, wanted (rule B) |
| 同会 and 被同会 | Half there: the square is read, the visiting star is not (rule D) |
| Your own star under 暗剣殺 or the clash that year | Worked out in the code, never told to the person (rule D) |
| Nine-year round, 八方塞がり | Yes. Good strip on the chart |
| Good-direction trips 祐気取り | Advice only: one direction for the year, no dates, no map (rule E) |
| Moving house | Good days reads year and month together. The reading itself quotes the year board alone |
| Couples 相性 | Thin: two element comparisons (rule F) |
| 節分 and 立春 | Right, by the moment in the birth town |
| 六曜, 天赦日, 一粒万倍日, 不成就日, 三隣亡, 寅の日, 巳の日, 己巳の日, 甲子の日, 鬼宿日, 天一天上, 犯土, 土用, 十二直 | Yes, tested against three published years |
| 八専, 十方暮, 庚申 | Missing on purpose (J23). Agreed: they add little |
| 二十八宿 each day | Only 鬼宿日. Not wanted on its own; it would be mistaken for Sukuyō's lodges |
| 恵方, the year's lucky direction | Missing. Small and seasonal (rule G) |
| 厄年 | Yes, on the Clash year page |
| 干支 yearly luck and the guardian Buddha of the birth year | Missing (section 9) |
| 宿曜占星術 | Missing, wanted first (section 7) |
| 四柱推命, 算命学 | Bazi and Saju cover the same pillars (section 9) |

## 3. Faults, with the case that shows each

### 3.1 The day star has no leap

`src/core/luoshu/days.ts` switches at the 甲子 day nearest each solstice. When two switches are 240 days apart, Japanese almanacs split the last 60 days in two. The app does not. It also sends a solstice that falls on 甲午 back to the 甲子 before it, where the almanacs go forward, so in some years the whole half year is wrong.

| Date | Published | App |
|---|---|---|
| 31 December 2008 | 九紫 ([nobml](https://nobml.hatenablog.jp/entry/20121231/1356881216), worked in full) | 四緑 |
| 20 June 2020 | 三碧, the day the count turns down ([angekate](https://angekate.com/9sei-uru-2020/), nobml) | 四緑 |
| 20 December 2031 | 七赤, the day the count turns up (nobml, [Curanz](http://curanzsounds.com/kyusei/rules)) | 六白 (our sum) |
| 17 December 2019 | 七赤 ([Koyomi no Page](https://koyomi8.com/doc/mlwa/201912170.html)) | 七赤, right |
| 17 to 19 December 2014 and 14 to 19 June 2015 | [kyusei.co3.jp](http://www.kyusei.co3.jp/sp/nichiban.html) | 17 December 2014 and 17 June 2015 checked, right |

With the published rule, 25 December 2031 is 三碧 and the app says 一白 (our sum).

Spells where the app is wrong, 1900 to 2036: 21 Dec 1905 to 19 Jan 1906; 21 Jun to 20 Jul 1917; 20 Dec 1928 to 18 Jan 1929; 23 Nov 1939 to 19 Jul 1940; 20 Dec 1951 to 18 Jan 1952; 22 Nov 1962 to 19 Jul 1963; 23 May 1974 to 17 Jan 1975; 21 Dec 1985 to 19 Jan 1986; 22 May 1997 to 16 Jan 1998; 20 Dec 2008 to 18 Jan 2009; 20 Jun to 19 Jul 2020; 20 Dec 2031 to 18 Jan 2032. Inside a spell, one day in nine is right by chance.

HANDOVER says only that "Japanese schools handle the jump differently". The sources agree closely: Koyomi no Page and Curanz give the same rule, and Curanz says its boards for all 124 leap days of 1997, 2008, 2020 and 2031 match a published Nine Star calendar. The one modern dispute is 2019 to 2020: kyusei.co3.jp puts the leap in winter 2019, while Koyomi no Page, nobml, Curanz and angekate have June 2020. Follow the four.

### 3.2 "Good" directions that are not

`directions()` in `src/arts/ninestar/ninestar.ts` never tests 月命殺, 月命的殺 or 定位対冲. The December audit raised the first (E5); it is still open.

- Bangkok 1994 (stars 六 and 三), 2026: the reading says "Good directions for trips or a move: north-west, south-west and east". East faces his month star, which is in the west. It is 月命的殺. Good: north-west and south-west only.
- The same person, 2027: the reading offers north-west, west, east and south-east. In the east is 七赤, whose home is the west: 定位対冲. A published 2027 table for 六白 lists south-east, west and north-west ([kosazukari](https://shindan.kosazukari.com/kyusei/kippoui)). It leaves out stars of the same element too, so it does not settle the point by itself.
- With the month star tested, his days when year, month and day all agree drop from 35 to 11 between 22 December 2026 and 19 June 2027: 5, 10, 11, 19, 20, 23, 28 and 29 April and 2 May towards the south-east, then 13 and 14 June towards the north-west (our sum). The 10 westward days in February and early March, which the app calls good, all face his month star on the month board.

Curanz counts all three as bad and reports that its bad and good directions match 1,905 boards of a published calendar, 1950 to 2045. Wikipedia's page on [気学](https://ja.wikipedia.org/wiki/気学) defines all three as bad directions.

### 3.3 A name clash to avoid

鬼宿日 in the app counts 28 lodges in an endless round. Sukuyō counts 27 and restarts every lunar month. Both can say 鬼宿 on different dates. If Sukuyō is built, the calendar note needs its own label ("the 28-day lucky day").

### 3.4 Checked and right

- Turn of the year: 立春 in 2021 was 3 February, 23:59 in Japan. A birth in Tokyo at 23:50 is still 七赤 and at 00:10 on the 4th is 六白. In 1984 a birth at 00:10 on 5 February is 八白 and at 00:30 is 七赤. In 2025 a Bangkok birth at 20:00 on 3 February is 三碧 and at 22:00 is 二黒.
- Bangkok 1994, the eleven solar months from December 2026 to October 2027: every square of his star agrees with the kosazukari table, and so does every 二黒, 八白 and 一白 direction it lists.
- Tilt for matching stars agrees with Curanz and [yakumoin](https://yakumoin.info/about/keisha).

A few almanac users count the whole day of 立春 as the new year for a birth. The app and Curanz use the moment. Keep the moment, and say on the page that people born that day should check their birth time.

## 4. The readings

What reads well: the plain core, the months, and "measured from where you sleep". What is weak:

| Line in the app | What is wrong | Better |
|---|---|---|
| "This year is a quiet, low-energy time for you. Progress is slow, so rest, study and plan." | Everyone with star six gets this sentence. It leaves out that in 2026 his star is under 暗剣殺 and the year's clash as well | Add: "Trouble is more likely to come from outside, so get promises in writing and put off a big move. This lifts on 4 February 2027." |
| "Good directions for trips or a move" | A move needs the month as well as the year | "Good this year. For a move, pick a month that agrees:" and list the months |
| "Your lucky colour is white. Wearing it, or keeping it in the north-west side of your home" | Same for every star six, every year | Keep it, one line |
| "Tradition links your sign with the head, lungs and bones; watch overwork" | An illness reading, which the arts folder rules out. The Thai has it too (ศีรษะ ปอด และกระดูก) | "You tend to overwork. Plan one day off a week." |
| "People born under ... expect more friction" | A list of five kinds of people to be wary of | What to do with each: who decides, who needs time |
| หกขาว ธาตุทอง, คนเลข สองดำ ธาตุดิน | Word-for-word star names mean nothing in Thai | ดาวหก, with the full name in small type |

The Thai is natural. What is missing is the person. Main and month star together make 81 pairs, and the life section uses only the nine main stars.

## 5. Schools, and what to follow

| Question | Schools | Follow |
|---|---|---|
| Width of a direction | 30° for the four sides and 60° for the corners is most common ([気学](https://ja.wikipedia.org/wiki/気学)); some use 45° each | 30/60, as the audit proposed |
| True or magnetic north | Split. [Synchrorich](https://synchrorich.com/shinboku-jihoku/) sets out both; the gap in Tokyo is about 7° | True north, as maps show. Near an edge, say "too close to call" |
| Good directions | Main star only, or main and month star | Good = suits the main star and hits no bad mark. Best = suits both |
| Day-star leap | See 3.1 | Koyomi no Page |
| Double Five tilt | Blank, or 乾 for women and 兌 for men | Show it, with "teachers differ" |
| Nights and distance for trips | Very different from teacher to teacher | Rule E, shown as a guide |

I found no source that says which school Thai people use. The two Thai-language pages I saw (jobcannon, Uranao) speak of the year star.

## 6. The ten to do, in order

| No. | What | Why a Thai user would care | Size | Risk to present answers |
|---|---|---|---|---|
| 1 | Fix the day star (rule A) | A birth chart that disagrees with any Japanese calendar | S | Day star changes for 2.9% of births. Next change in Good days: December 2031 |
| 2 | Test 月命殺, 月命的殺 and 定位対冲 (rule B) | People book hotels by this | S | Some "good" directions vanish |
| 3 | **Sukuyō**, starting with couples (section 7) | A new answer to "are we a match?" with no birth time | L | None, it is new |
| 4 | Say when your own star is hit, and who visits it (rule D) | The year reading stops being one sentence for a ninth of the world | M | Year ahead tone drops in hit months |
| 5 | Lucky trip planner with dates and real places (rule E) | Thais travel to Japan a lot; this turns the art into a plan | M | None |
| 6 | Moving-house answer: town to town, best months (rule E) | The most serious use of the art | M | None |
| 7 | Couples in Nine Star Ki (rule F) | Two lines and a score of 31 is a poor reading | M | Scores change |
| 8 | A lucky-day page: the next strong days for a wallet, lottery ticket or shop, with the reason | Already worked out in the app, hard to find | S | None |
| 9 | 恵方 with a compass arrow, before 3 February 2027 (rule G) | Sushi rolls are sold here too | S | None |
| 10 | Guardian Buddha of the birth year (section 9) | Thais already know a Buddha for each day of birth | S | None |

Sources for each are beside the rules.

## Rules to build

### Rule A. Day star

Sources: [Koyomi no Page](https://koyomi8.com/doc/mlwa/201912170.html), [Curanz](http://curanzsounds.com/kyusei/rules).

1. Take each solstice's civil date in Japan (UTC+9) and its place in the 60-day cycle, 甲子 = 0.
2. From 0 to 29, the switch is the 甲子 on or before it. From 30 to 59, it is the next 甲子.
3. Gaps between switches are 180 or 240 days. With 180, start at 一白 counting up after the winter solstice, and at 九紫 counting down after the summer one.
4. With 240, turn the count at day 210, which is a 甲午, 30 days before the later switch. A winter turn starts at 七赤 going up and a summer turn starts at 三碧 going down. That star repeats for two days. Thirty days on, the count meets 一白 or 九紫 by itself.

Leaps this rule gives, 1900 to 2060, the same as Curanz's list: 21 Dec 1905, 21 Jun 1917, 20 Dec 1928, 23 Dec 1939, 20 Dec 1951, 22 Dec 1962, 22 Jun 1974, 21 Dec 1985, 21 Jun 1997, 20 Dec 2008, 20 Jun 2020, 20 Dec 2031, 22 Dec 2042, 19 Dec 2054. Before 1952 some schools place a leap half a year away ([九星](https://ja.wikipedia.org/wiki/九星)).

Flying Stars shares `dayStar`. Ask the Chinese feng shui expert before changing it there: Chinese almanacs may not use the Japanese leap. If they don't, split the function.

### Rule B. Directions

Source: Curanz. For every board, in this order:

1. Bad for everyone: 五黄殺 (where five is), 暗剣殺 (opposite five), 歳破, 月破 or 日破 (opposite the period's animal), 定位対冲 (a star opposite its home: 一 in the south, 九 in the north, 三 in the west, 七 in the east, 二 in the north-east, 八 in the south-west, 四 in the north-west, 六 in the south-east).
2. Bad for the person: the main star's square and the one facing it; the month star's square and the one facing it. In the centre, neither applies.
3. What is left is good if its star feeds, is fed by, or shares the element of the main star, and is not five. It is best if it also suits the month star.

Show 定位対冲 and the month-star marks as the lighter kind: "teachers differ, better to pick another". Never as good.

天道, good for everyone, by solar month: 寅 south, 卯 south-west, 辰 north, 巳 west, 午 north-west, 未 east, 申 north, 酉 north-east, 戌 south, 亥 east, 子 south-east, 丑 west. It does not cancel a bad mark here; I found no opened source that gives a full rule for that.

Test: stars 六 and 三. 2026 good: NW, SW. 2027 good: NW, W, SE. Our sums.

### Rule C. Double Five

A person with 五黄 in both year and month: 乾 for women, 兌 for men (Curanz, yakumoin). Show the reading with "teachers differ". If no sex is given, leave it out.

### Rule D. What you do, and what comes to you

Source: [uranai-laboratory](https://uranai-laboratory.com/nine-star-ki-doukai).

- **同会**: find your star on the year's board. The star whose home that square is sets the theme of what you do. Home squares: 一 N, 二 SW, 三 E, 四 SE, 五 centre, 六 NW, 七 W, 八 NE, 九 S.
- **被同会**: look at your star's own home on the year's board. The star there sets what comes to you.
- Published example: 八白 in a 一白 year sits in the east, so 同会 is 三碧. Its home, the north-east, holds 四緑, so 被同会 is 四緑.
- Our sum: 六白 in 2027 sits in the south-west, so 同会 is 二黒. The north-west holds 一白, so 被同会 is 一白.

| Star | As what you do | As what comes to you |
|---|---|---|
| 一 | slow down, study, prepare | quiet talks, a wait |
| 二 | build the base, learn, don't hurry | steady work, being asked to help |
| 三 | start, speak up | news, a surprise, a push |
| 四 | deals and ties come good; don't take on too much | introductions, trust from others |
| 五 | stay calm, don't force | big swings; let small things go |
| 六 | busy, noticed by people above you | a promotion, a demand |
| 七 | enjoy the harvest, then close the books | treats, spending |
| 八 | change; take it as it comes | plans that shift around you |
| 九 | things come to light; let go | attention, a truth coming out |

The first column shortens the source. The second is drafted here from the source's general rule that 被同会 is what others bring. A practitioner's book should be checked before it ships.

**Hits on your own star.** When the square holding your star is also 暗剣殺, 歳破 or 月破, say so in the year or month. 暗剣殺: "trouble from outside; check what others promise". 歳破 or 月破: "plans break off; keep a spare date". Give the end date each time. No illness or accident wording.

### Rule E. Trips and moving house

| Going | Board | Source |
|---|---|---|
| Out and back, under 200 km | Day | Curanz, yakumoin |
| One to three nights, or 200 km and over | Month | Curanz; yakumoin gives 200 to 500 km |
| Four nights and over, or 500 km and over | Year | Curanz |
| Moving house | Year and month must both be good | Curanz |

- Measure from the bed at home along the great circle, true north. From Bangkok, the great circle to Tokyo starts at about 51° and to Naha at about 60°, so all of Japan is north-east.
- **The case most Thai users will meet:** from 4 February 2027 to 3 February 2028 the north-east is 歳破 on the year board, for everyone. By this table a Japan holiday of four nights or more is in a bad direction all year. The app must handle this kindly: "The north-east is a year to visit and come home, not to move to. Pick a month when the month board is clear." Never tell people to cancel.
- Other teachers draw the lines elsewhere. [2996.info](https://2996.info/kaiun/yuuki/4072/) uses 200 km and under for the month board and 500 km and over for the year; [shinomita](https://shinomita.com/yukidori-2/) ignores trips of one night. So show "a guide; teachers differ".
- In a year when your star is in the centre, Curanz gives no good direction for moving. Say "wait a year if you can. If you can't, go in a month when that direction is clear".
- Best offer: all needed boards agree. Then list the nearest towns in that slice, and shrines from Places to pray that have a position.
- Someone who has to go the wrong way needs a kind answer. "Break the journey with a night in a good direction" is the old custom of 方違え. I did not open a source for it, so it needs one first.
- Don't promise when results arrive. The "1, 4, 7, 10, 13 months" saying appears in search results, but I did not check it.

### Rule F. Couples in Nine Star Ki

1. Main star to main star: how life and values fit.
2. Month star to month star: how feelings fit ([unsewiki](https://unsewiki.com/jp/blog/kyusei-kigaku-fufu-aisei)).
3. Tilt to tilt: closeness at home. This is common teaching, but I saw it only in search summaries and on a page I did not check line by line. Mark it "newer teaching" or leave it out.
4. This year for both: put each person's square side by side ("yours is a year to push, hers is a year to rest: you drive, she decides the pace").
5. Directions good for both, by rule B, for a trip or a move.

Points 1 and 2 are in the app as element lines. Points 4 and 5 use only code that exists and are what people can act on.

### Rule G. 恵方

By the last digit of the year ([JR East](https://media.jreast.co.jp/articles/2681)): 4 or 9, east-north-east, 75°. 5 or 0, west-south-west, 255°. 7 or 2, north-north-west, 345°. 6, 1, 8 or 3, south-south-east, 165°. 2027 is 345°. Eat facing it on 節分, 3 February 2027.

## 7. Sukuyō astrology 宿曜占星術


### What it is

The 宿曜経 was put into Chinese in 759 by the monk Amoghavajra (不空), and Kūkai brought it to Japan in 806 ([宿曜経](https://ja.wikipedia.org/wiki/宿曜経); the year 806 is from Yano Michio's paper as quoted in search). Esoteric Buddhist monks practised it, and it had a strong place at court from the 10th to the 14th century. Every birth date has one of 27 lodges.

- **Ownership:** the text is free, and the National Astronomical Observatory of Japan prints the month table. 三九の秘法 is in the sutra itself. Several authors sell books and apps under names of their own, such as "Oriental astrology". Don't use their names, type nicknames or texts. I did not search the Japanese trademark register.
- **Do Thai people know it?** I found no Thai page about it. Thais do know the same 27 stars as นักษัตรฤกษ์, so they have a way in. Suggested name: ซูกูโย ดาว 27 กลุ่มแบบญี่ปุ่น (to be checked by the Thai reader).

### Finding the birth lodge

1. Turn the birth date into the old Japanese calendar: `UTC9.lunarDate` in the app. Use the date in the birth town. No birth time.
2. Look up the lodge of the first of that lunar month ([NAO](https://eco.mtk.nao.ac.jp/koyomi/wiki/C6F3BDBDC8ACBDC9.html)):

| Month | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Lodge of day 1 | 室 | 奎 | 胃 | 畢 | 参 | 鬼 | 張 | 角 | 氐 | 心 | 斗 | 虚 |

3. Go forward (day − 1) places in the list of 27. After 軫 comes 角.
4. A leap month uses the same row as the month it repeats. The sutra does not say; this is what most sites do ([digrart](https://tools.digrart.jp/shukuyo-calculator/), [lmp](https://lmp.jp/guide/how-to-find-honmyoshuku/), [Nanba no Okan](https://nanba-no-okan.com/kiji/honmei-shuku/)).

The order: 角 亢 氐 房 心 尾 箕 斗 女 虚 危 室 壁 奎 婁 胃 昴 畢 觜 参 井 鬼 柳 星 張 翼 軫. There is no 牛.

**Why this table can be trusted.** The sutra says month names come from the lodge of the full moon, and lists them: 翼 角 氐 心 箕 女 室 婁 昴 觜 鬼 星 for months 1 to 12. Counting 14 places on from each entry above gives exactly those twelve. The sutra's own example, someone born on the 5th of the 2nd month belongs to 畢, also works. **Don't use the day grid printed in the Taishō edition** ([SAT, T1299](https://21dzk.l.u-tokyo.ac.jp/SAT/ddb-sat2.php?mode=detail&useid=1299_)). It counts 28 with 牛 and contradicts that example.

### Test cases

| Born | Old date | Lodge | Published by |
|---|---|---|---|
| 19 Oct 1986 | 9/16 | 畢 | [Okubo](https://www.senjutsu.jp/labo/shukuyou-uranai/labo_etc01) |
| 15 Jun 1990 | 5/23 | 婁 | Nanba no Okan |
| 15 May 1990 | 4/21 | 危 | [Stellica](https://www.stellica.jp/blog/sukuyo-honmeishuku-shirabekata) |
| 1 Jan 2000 | 11/25 | 心 | Stellica |
| 9 Oct 1995 | leap 8/15 | 婁 | Nanba no Okan |
| 10 Apr 2023 | leap 2/20 | 尾 | Stellica |
| 1 Jan 2011 | 11/27 | 箕 | [Kosei-do](https://kosei-do.co.jp/details/unsei.html) |
| 7 Feb 2027 | 1/1 | 室 | [2027 calendar](https://sukuyou.divination.page/2027-calendar) |
| 18 Apr 2027 | 3/12 | 軫 | 2027 calendar |

All nine agree with the app's calendar. Kosei-do also lists famous people by lodge. I tried 57 of them, taking the birth dates from general knowledge without opening a source for each. 55 agree, three of them born in leap months. Coco Chanel (19 August 1883) does not: she comes out as 奎 and is listed as 室. Jennifer Lopez is 心 by her birth date in 1969 and 婁, as listed, only if the year is taken as 1970. One more date I first tried belonged to nobody on the list and was dropped.

Hard cases: 1 May 2012 falls next to a month boundary at 00:16, and Nanba no Okan prints two lodges for it. That site puts such days at 3.9% of dates from 1930 to 2026. Where the new moon or solar term is within a few minutes of midnight in Japan, show both.

### How it differs from the Indian nakshatra in the app

| | Vedic nakshatra | Sukuyō lodge |
|---|---|---|
| Found from | Where the Moon really was, to the minute | The old-calendar date, by a table |
| Needs the time | Yes, near an edge | No |
| Used for | The dasha periods, matching, daily luck | Character, couples, days |
| Couples | Eight tests and points | How many lodges apart, and in which direction |

The names match one for one (昴 is Krittika, 畢 is Rohini: [NAO](https://eco.mtk.nao.ac.jp/koyomi/wiki/A5A4A5F3A5C9CEF12FNaksatra.html)), but the results seldom do. In 1,993 births from 1960 to 2019, taken at noon in Bangkok, the two gave the same star 3% of the time. Most often Sukuyō was one to four lodges ahead (our sum). Bangkok 1994 is Rohini in the Vedic reading and 参 (Ardra) here. The page must say this at the top, or people will report a bug: "Same 27 stars, two ways of counting. India looks at the sky; Japan looks at the old calendar."

The list of Sanskrit names on Japanese Wikipedia's 二十七宿 page is shifted (it has 畢 as Ashvini). Use NAO's.

### The 27 lodges

Character is from the sutra, softened. It was written for nobles in 759 and is blunt: some lodges are called cruel or thieving, and 婁 and 胃 are praised for servants. Those words are left out. The groups are the sutra's own seven kinds.

| No. | Lodge | Reading | Indian star it matches | Group | What the sutra says, softened | Watch for |
|---|---|---|---|---|---|---|
| 1 | 角宿 | kaku-shuku | Chitra | gentle | good at running things and clever with the hands; what they make pleases people | — |
| 2 | 亢宿 | kō-shuku | Svati | light | a front person who speaks well, manages money well and dresses neatly | — |
| 3 | 氐宿 | tei-shuku | Vishakha | firm and soft | grasps things quickly, kind at heart, trusted by those above | — |
| 4 | 房宿 | bō-shuku | Anuradha | gentle | dignified and cheerful; carries the family name well | — |
| 5 | 心宿 | shin-shuku | Jyeshtha | sharp | liked in a group, valued by those above, backs what is right | — |
| 6 | 尾宿 | bi-shuku | Mula | sharp | well provided for, saves, loves flowers and plants | close with money, quick to argue |
| 7 | 箕宿 | ki-shuku | P.Ashadha | forceful | travels far, trades well, puts up with hardship | too fond of drink and good times |
| 8 | 斗宿 | to-shuku | U.Ashadha | steady | loves the outdoors, keeps wise company, many skills | — |
| 9 | 女宿 | jo-shuku | Shravana | light | strong will, generous, keeps the rules, works hard at study | — |
| 10 | 虚宿 | kyo-shuku | Dhanishtha | light | stores up plenty, well liked by those above, content | — |
| 11 | 危宿 | ki-shuku | Shatabhisha | light | brave, bears hardship, handles business and knows medicines | drink; friendships that do not last |
| 12 | 室宿 | shitsu-shuku | P.Bhadrapada | forceful | bold; not afraid of the dark | rough and impatient |
| 13 | 壁宿 | heki-shuku | U.Bhadrapada | steady | careful, generous, loves books and learning | close with money |
| 14 | 奎宿 | kei-shuku | Revati | gentle | builds on what the family left; money goes out and comes back; generous | does not always finish |
| 15 | 婁宿 | rō-shuku | Ashvini | quick | many skills, healthy, a gift for medicine, works with care | — |
| 16 | 胃宿 | i-shuku | Bharani | quick | bold and driving, has many helpers | stubborn, quick temper, makes rivals |
| 17 | 昴宿 | bō-shuku | Krittika | firm and soft | good-hearted, studies hard, well turned out, good with words | careful with money to a fault |
| 18 | 畢宿 | hitsu-shuku | Rohini | steady | comfortable, clever, generous, says little and holds to a decision | — |
| 19 | 觜宿 | shi-shuku | Mrigashira | gentle | well known for good conduct, neat, private, polite | — |
| 20 | 参宿 | san-shuku | Ardra | sharp | firm nerve, does not flinch when it matters | sharp tongue, quick anger |
| 21 | 井宿 | sei-shuku | Punarvasu | light | good name; gets out of trouble; close to plain honest | money comes and goes |
| 22 | 鬼宿 | ki-shuku | Pushya | quick | open and honest, well informed, looks after people | — |
| 23 | 柳宿 | ryū-shuku | Ashlesha | sharp | generous; throws themselves into things | sleepy eyes, short temper, hides feelings |
| 24 | 星宿 | sei-shuku | Magha | forceful | well known, prays and keeps faith, has helpers | argues, cannot hold anger back |
| 25 | 張宿 | chō-shuku | P.Phalguni | forceful | says what people like to hear, much loved, given help by others | slow to act on good ideas |
| 26 | 翼宿 | yoku-shuku | U.Phalguni | steady | loves travel and music, gentle speech, generous | — |
| 27 | 軫宿 | shin-shuku | Hasta | quick | owns good things, travels, healthy, does good works | envy |

The seven kinds: steady (安重) builds things that last. Gentle (和善) brings people together. Sharp (毒害) breaks the mould and makes it again. Quick (急速) moves fast. Forceful (猛悪) pushes to the goal. Light (軽燥) learns and travels. Firm and soft (剛柔) can do both. The wording follows Stellica's modern reading. The Chinese names of the third and fifth mean "poisonous" and "fierce and bad". Never show them translated.

Days: the sutra also says what each lodge's day is good for. For example, 房 is good for weddings and celebrations, 鬼 for almost anything, and 軫 for urgent business and travel abroad. The full day list is in T1299 at 0388c08 to 0390c15 and can be taken from there.

### Couples: 三九の秘法

Count from your own lodge as 1, forward through the 27:

| Place | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 |
|---|---|---|---|---|---|---|---|---|---|
| | 命 | 栄 | 衰 | 安 | 危 | 成 | 壊 | 友 | 親 |
| **Place** | **10** | **11** | **12** | **13** | **14** | **15** | **16** | **17** | **18** |
| | 業 | 栄 | 衰 | 安 | 危 | 成 | 壊 | 友 | 親 |
| **Place** | **19** | **20** | **21** | **22** | **23** | **24** | **25** | **26** | **27** |
| | 胎 | 栄 | 衰 | 安 | 危 | 成 | 壊 | 友 | 親 |

- Source: the sutra (T1299, 0391a28 to 0391b18). Checked against all 729 cells of [Stellica's chart](https://www.stellica.jp/blog/sukuyo-compatibility-chart): 729 agree.
- **Distance.** Let d be the shorter way round between the two lodges. 1 to 4 is near, 5 to 8 middle, 10 to 13 far. 9 is always 業 or 胎, and 0 is 命; those have no distance. This matches every distance on the same chart.
- **It has two sides.** If they are 栄 to you, you are 親 to them. 友 and 衰, 安 and 壊, 危 and 成, 業 and 胎 pair up the same way.

| Pair | What people say | What to tell the couple |
|---|---|---|
| 命, the same lodge | Alike; you understand each other at once | Say things out loud. Being alike is not the same as being told |
| 業胎 | A tie that feels old; one gives, one leans | Take turns at giving |
| 栄親 | You lift each other; the pair people hope for | Don't take the help for granted |
| 友衰 | Easy and warm, though one may tire first | Check that one person isn't always giving way |
| 安壊 | A strong pull with one side holding the lead | Agree who decides what. Keep some time and money of your own |
| 危成 | Different people who make good work partners | Split the jobs by who is good at what |

The six meanings follow Stellica's guide; the advice column is drafted here. Distance is about how often your lives touch, says Stellica, and near is not better than far. Most sites call near 安壊 the worst pair. The app must not: 安 is on the sutra's own list of good ties (栄, 安, 成, 友 and 親). 壊 means "break", so give it only in the small type.

**Worked example (our sum).** Bangkok 15 April 1994 is old 3/5, lodge 参. Tokyo 20 August 1988 is old 7/9, lodge 尾. From 参 to 尾 is 13 steps, place 14, which is 危. From 尾 to 参 is 14 steps, place 15, which is 成. The shorter way is 13, so it is a far 危成 pair. **Published example:** for 角, 房 is 安 and near; for 房, 角 is 壊.

A score, if Compatibility needs one: this art should give a kind of tie and no number. If a number can't be avoided, rank them 栄親, 命 and 業胎, 友衰 and 危成, 安壊, and keep the lowest at "needs care". The points would be ours, so say so.

### Days, months and years

- **Your day.** Find the day's lodge as for a birth, then count from yours. The sutra: 命 and 胎 days, start nothing new. 業, all goes well. 衰, 危 and 壊, don't travel or move, and leave haircuts and buying for another day. 危 is still good for meeting people, weddings and parties. 壊 is good for ending a bad habit. 安, travel and home work. 成, study. 友 and 親, friends. It gives no line for 栄; modern sites call it good.
- 22 December 2026 is old 11/14, lodge 井. For 参 it is a 栄 day (our sum).
- **Your month.** Count from your lodge to the lodge of the lunar month in the table above. Published: 昴 in January 2007 (old month 12, 虚) is 衰 (Kosei-do).
- **Your year.** The year's lodge changes at the lunar New Year. 2026 is 星 and 2027 is 張 ([note](https://note.com/planstyle_24/n/n310716f32e86)). Rule from Kosei-do: the lodges move one a year and 斗 comes twice running, in 2009 and 2010 and next in 2037 and 2038. So with p = (year − 2010) mod 28, the lodge is p places after 斗, and p = 27 is 斗 again. **Here the count runs from the year's lodge to yours.** Published: 昴 in 2007 (year of 尾) is 衰, in 2008 is 栄. This is later practice and not in the sutra pages I read.

### The upside-down spells 凌犯期間

In some lunar months, good and bad days are said to swap. It depends on the weekday of the 1st of the lunar month ([rule](https://www.divination.page/2024/02/ryohan-how.html), [second copy](https://nakshatra.tokyo/pc/29.html), which gives only Tuesday for month 8):

| Month | 1st falls on | Spell | or 1st falls on | Spell |
|---|---|---|---|---|
| 1 | Sat | 1–16 | Sun | 17–end |
| 2 | Mon | 1–14 | Tue | 15–end |
| 3 | Wed | 1–12 | Thu | 13–end |
| 4 | Fri | 1–10 | Sat | 11–end |
| 5 | Sun | 1–8 | Mon | 9–end |
| 6 | Tue | 1–6 | Wed | 7–end |
| 7 | Fri | 1–3 | Sat | 4–end |
| 8 | Tue | 1–27 | Wed | 28–end |
| 9 | Thu | 1–25 | Fri | 26–end |
| 10 | Sat | 1–23 | Sun | 24–end |
| 11 | Tue | 1–20 | Wed | 21–end |
| 12 | Thu | 1–18 | Fri | 19–end |

Run through the app's calendar this gives 1 to 24 July and 26 August to 21 September 2025, 23 June to 19 July 2026, and 29 December 2026 to 7 January 2027. All four are the published dates ([Suishō Tamako's site](https://sp.suisho-tamako.net/article/yearly/8009/)). Next: 26 January to 6 February, 23 February to 21 March, 7 to 18 April and 28 September to 24 October 2027. Published lists agree.

Show it as a quiet note: "In this spell people in Japan keep plans simple and don't decide big things in a hurry." Leave out the six harm days (六害宿), whose texts threaten loss and separation.

### Where it goes in the app

1. **Compatibility:** the pair, the two directions and one thing to do. Build this first.
2. **Readings:** your lodge, its star name in Thai, character, the seven kinds.
3. **Today and Calendar:** your day in one word.
4. **Good days:** only the lines the sutra gives. Weddings: 危, 友 and 親 days, and 房 lodge days.
5. **Year ahead:** month and year words, later.

It would be a second art in the Japanese group, after Nine Star Ki. For one combined answer, count it as part of the Japanese tradition so Japan does not vote twice.

Needs a book or a teacher before shipping: work and love texts for each lodge. The sites have them, but they are the sites' own writing and must not be copied.

## 8. Calendar notes 暦注

These are right in the app for 2025 to 2027, tested against whole published years. What would help people more:

- A short list of the next strong days, with one reason each. After 16 December 2026, which was both 天赦日 and 一粒万倍日, the 天赦日 of 2027 are 28 February, 29 April, 15 May, 14 July, 26 September and 11 December.
- Say when two notes disagree. On 28 February 2027 天赦日 falls on 仏滅. The app grades a move that day Fair and lists both, which is honest. A wedding should stay barred.
- 六曜 ages: it came from China and is not a Buddhist teaching, though 仏滅 looks like one. The app's names are fine. "Buddha's death" as a gloss for 仏滅 (seen in Good days) should go: it breaks the no-death rule and gives the wrong idea to Thai Buddhists. Use "the unluckiest of the six days".

## 9. The other Japanese arts

| Art | Age and owner | Rule open? | Known in Thailand? | Verdict |
|---|---|---|---|---|
| **四柱推命** | The Four Pillars, which reached Japan in the mid Edo period ([page](https://ja.wikipedia.org/wiki/四柱推命)). Nobody owns it | Yes | Through Bazi and Saju | No new art. Add a note in the Bazi article (below) |
| **算命学** | Taught in Japan by Takao Yoshimasa from the 1960s and 70s; older origins are the schools' own claim. Two schools each hold a live trademark on the word: no. 2519676 for print and no. 3261586 for fortune-telling services ([lawyer's note](https://note.com/cool_pipit5023/n/n032a55cee443)) | Partly | I found nothing | Leave out. The "resting two years" (天中殺) can go in Bazi as 空亡 |
| **六星占術** | Hosoki Kazuko, around 1980. "六星占術" is reported as a trademark ([lawyer's note](https://note.com/cool_pipit5023/n/n032a55cee443)), and "大殺界" too in a [2010 post](http://www.signal-jp.com/blog/shinya-fujihashi/2010/03/post-243/). She said she devised the method herself | Published in her books, but it is her brand | Growing: the 2026 Netflix drama is on Netflix Thailand as [หมอดูดวงนรก](https://www.netflix.com/th/title/81700182), and [Uranao](https://www.uranao.ai/th/learn/japanese-astrology-primer) has the method in Thai | **Out.** Don't use the name, the star types or 大殺界. An article may say what it is and point to the nine-year round |
| **動物占い** | About 1999, from the ideas of Masunaga Atsuhiko (増永篤彦). "動物占い" is a registered trademark of Noracom ([page](https://ja.wikipedia.org/wiki/動物占い)) | It is the twelve stages 十二運 renamed | I found nothing | **Out** |
| **誕生日占い** | Modern; no fixed method. Each book writes its own 366 texts, which are the author's | No rule to open | Birthday books are familiar | Out. Numerology's birth-day number does this job |
| **血液型** | Furukawa 1927; the boom began with Nōmi's 1971 book. Surveys of about 10,000 people found no link with character, and in 2004 Japan's broadcasting watchdog asked TV not to teach it as fact ([page](https://ja.wikipedia.org/wiki/血液型性格分類)) | It has no rule, only sayings | Yes, widely | Not a reading. One friendly article: what people say, and that it is not true science. Never in Compatibility or for hiring |
| **干支** | Chinese, very old. In Japan the animal changes on 1 January for New Year cards, and at 立春 for Nine Star Ki. The last animal is a wild boar, not a pig | Yes | Yes, as นักษัตร | A small card, with the guardian Buddha |
| **厄年** | Listed in the Edo encyclopaedia 和漢三才図会: men 25, 42, 61, women 19, 33, 37 | Yes | A little | Done. One gap: some shrines count the age from 立春, and Kawasaki Daishi uses the ordinary age ([page](https://ja.wikipedia.org/wiki/厄年)). Say "ask the shrine" |

**The guardian Buddha of the birth year 守り本尊.** Rat: Thousand-armed Kannon. Ox and tiger: Kokūzō. Rabbit: Monju. Dragon and snake: Fugen. Horse: Seishi. Goat and monkey: Dainichi. Rooster: Fudō. Dog and boar: Amida ([list](https://en.wikipedia.org/wiki/Eight_Protectors_of_The_Twelve_Zodiac)). No old scripture gives this list, so call it a custom of Japanese Buddhists. It fits Places to pray and Charms, beside Thailand's Buddha for each day of birth.

**What Japanese 四柱推命 does differently,** for the Bazi article: it reads one hidden stem in each branch, picked by how many days after the solar term the birth falls; it leans on the ten gods by name and on the twelve stages; and teachers follow named lines such as Abe Taizan's. The pillars come out the same.

## 10. Still open

- Not verified: the trademarks, on the official register (J-PlatPat); I relied on a lawyer's note, a blog and Wikipedia. The lawyer says the record was checked.
- No printed 高島暦 or Sonoda text, and no Sukuyō book, was seen. The rules rest on the sutra, NAO, and teachers' sites that agree with one another.
- Curanz reports its own tests. I did not repeat them. Its good and bad rule is the one my sums use.
- The day-star spells before 1952 have more than one accepted answer.
- For 金剛峯日, one of the sutra's three weekday-and-lodge lists, the Taishō print has notes of other readings. Leave all three lists out until a second edition is read.
- How Thai people use Japanese arts is based on a few searches. `thai-users.md` is the better source for that.
- Yakumoin refused direct requests, so its pages were not read again today beyond what the audit had. Stellica, Kosei-do and the others are commercial sites.
- Android, print and the Thai wording of any new text were not checked.
- The entry on birthday fortune-telling (誕生日占い) is general knowledge; its page would not load. The same goes for the six-day cycle's origin in section 8, though the National Diet Library page the app cites covers it.

# Korean Saju and the Korean year (J65)

Written 22 December 2026. Everything marked "run" was worked out with the app's own code at commit 4e07659 in a copy outside the project. "Opened" means I read the page myself on 22 December 2026. The sources are numbered [S1] to [S24] at the end.

## 1. Verdict

The chart is sound. On 16 hard dates the app gave the same year, month and day pillars and the same Korean lunar date as a Korean calendar site that uses the state observatory's data, apart from one date where that site had no birth time to work with. The first audit's worst fault, the wrong helping element, is fixed, and good and hard years are nearly even (27% good, 40% mixed, 33% hard over 24,000 person-years).

Three things still hold it back:

1. **The birth hour is often not the one a Korean reader would use.** The app starts Saju on the clock. Against the usual Korean way, 27 births in 100 get a different hour. For people born during summer time the clock setting is simply wrong, and that also affects the Chinese arts.
2. **It reads like Bazi in Korean words.** A Korean reading opens with your day pillar, your marker stars and what today brings. The app buries the first two and doesn't have the third.
3. **It doesn't answer "when?"** Koreans ask when they will marry, change job or earn more. The app gives a general mark for each year and never says which years are for love, money or work.

## 2. Wrong results, with the birth that shows each one

| # | What is wrong | Birth that shows it (run) | What it should be |
|---|---|---|---|
| W1 | **Summer time stays in the hour and day pillars when the clock setting is on**, which is the default. The form says "The app allows for summer time (daylight saving) and past changes to the clocks by itself" (`src/chart/formWords.ts`). That is true for the solar terms and the planets, but not for these two pillars. | Seoul, 15 July 1988, 09:30: 辛未 day, **癸巳** hour | **壬辰**. Take off the hour of summer time and it is 08:30, which is 辰 with or without the 30 minutes |
| W1 | The same fault can move the day | Seoul, 15 July 1988, 00:20: **辛未** day, 戊子 hour | **庚午** day. It was 23:20 on the 14th by standard time (22:50 by the sun, 丁亥 hour). A reader who starts the day at 23:00 and ignores the 30 minutes would keep 辛未 |
| W1 | It is in the shared engine (`computeChart`, `pillarOffset = zoneOffset`), so Bazi and Zi Wei have it too | Shanghai, 15 July 1988, 09:30: 癸巳 | 壬辰 (08:30 standard time) |
| W2 | The "sun" setting adds the daily swing of the sun (up to 16 minutes). The simple Korean rule is a flat 30 minutes. The form says "To match it, choose the sun here", which isn't always so | Seoul, 11 February 1990, 09:40: 甲辰 | 乙巳 by the flat rule (09:10) |
| W2 | The same | Seoul, 30 November 1962, 23:25: 壬子 | 辛亥. A published case for this birth (23:20 to 23:30) says Korean readers had always given her 壬申 day, 辛亥 hour [S4] |
| W3 | **"Save big plans for" a year that is over.** In January the reading still names the old year as the bright one ahead | Seoul, 5 May 1990, 14:10, female, read on 3 February 2027: "Your brighter year ahead is 2026, so save big plans for then" | Leave out a year with under three months to run, or say "until 3 February 2027" |
| W4 | **A chart with no birth time is judged by the wrong yardstick for heat and cold.** `CLIMATE_LACK = 10` is meant as "less than one full character (10 of 90)". With no hour the total is 70 points, so one character is 14.3% | 3 December 1978, male, no time: Fire is 7 points of 70, exactly 10.0%, so strength decides and the helping element is **Earth**. Add an hour with no fire in it (16:10, 18:10 or 22:10) and the same 7 points read 7.8%, and it is **Fire** | Compare points, not percent: `points < 10`. It affected 45 of 624 summer and winter births with no time in my sample |
| W5 | The article says "The app does not work out the New Year fortune book (토정비결)". It does (J45). It also says heat and cold always decide in the hottest and coldest months, which stopped being true with J26. `HANDOVER.md` has the same old rule | `article.ts`, "In Holy Moo"; check the Thai twin | Reword both |

W1 matters most. Korea had summer time in 1948 to 1951, 1955 to 1960, 1987 and 1988 [S1]. I compared all the quarter-hours of a day in the 1988 season: exactly half the births get the wrong hour. The app's time-zone data has the right dates: every change from 1948 to 1961 matches the published list, as do the UTC+8:30 years (1 April 1908 to 31 December 1911 and 21 March 1954 to 9 August 1961) [S1]. Only the last step is missing.

`HANDOVER.md` also lists a limit that turns out to be harmless. It says lunar dates in 1954 to 1961 may be a day out because Korea was on UTC+8:30. I checked every new moon in those years and none fell in the half hour that would matter. A few solar terms did (대설 fell on 8 December 1954 at 00:28, for example), so only the date printed beside such a term could differ.

## 3. The checks

### Published charts and tables

| Case | Why it is hard | Source says | App |
|---|---|---|---|
| 15 July 1988 | summer time | 戊辰 己未 辛未, lunar 6.2 [S5] | same |
| 1 August 1987 | leap month | 丁卯 丁未 壬午, leap 6.7 [S5] | same |
| 1 June 1955 | UTC+8:30 and summer time | 乙未 辛巳 癸巳, 4.11 [S5] | same |
| 1 March 1957 | UTC+8:30 | 丁酉 壬寅 壬申, 1.30 [S5] | same |
| 10 June 1950 | summer time | 庚寅 壬午 丙子, 4.25 [S5] | same |
| 9 and 10 August 1961 | the clocks changed overnight | 甲戌 6.28; 乙亥 6.29 [S5] | same |
| 5 May 1990 | the day before a month change | 庚午 庚辰 庚午, 4.11 [S5] | same |
| 4 February 2000 | the year changed at 21:40 | 庚辰 戊寅 壬辰, no time given [S5] | 己卯 丁丑 at 21:39, 庚辰 戊寅 at 21:41 |
| 5 May 1910 | the older UTC+8:30 | 庚戌 庚辰 庚午, 3.26 [S5] | same |
| 10 November 1954 | UTC+8:30 | 甲午 乙亥 庚午, 10.15 [S5] | same |
| 8 January 1960 | before the new year | 己亥 丁丑 乙未, 12.10 [S5] | same |
| 20 February 1985 | Korean New Year's Day | 乙丑 戊寅 庚寅, 1.1 [S5] | same |
| 21 April 2012 | first day of a leap month | 壬辰 甲辰 壬子, leap 3.1 [S5] | same |
| 20 January 2023 | after the solar, before the lunar year | 壬寅 癸丑 戊寅, 12.29 [S5] | same |
| 4 February 1927 | the day before the year changed | 丙寅 辛丑 己巳, 1.3 [S5] | same |
| 31 December 2023, 1 January, 10 February and 1 March 2024 | day count | 癸亥, 甲子, 甲辰, 甲子 [S3] | same |
| Chung Ju-yung, founder of Hyundai | a full published chart, ten-year periods running backwards | 乙卯 丁亥 庚申 丁丑 [S6] | same for 25 November 1915 at 02:00, backwards. The paper prints the pillars; the date is from my own knowledge |
| Woman, 30 November 1962, 23:20 to 23:30 | on the line between two days | 壬申 辛亥 as usually given; the paper argues for 癸酉 壬子 [S4] | 壬申 壬子 or 癸酉 壬子 by the clock, 辛亥 at 23:20 but 壬子 at 23:25 by the sun (W2) |

The lucky-day rule in section 8 (rule 5) matches a published table for all 174 ages it lists, men and women, eight kinds of day each [S13]. A second table agrees [S14].

Births abroad: Los Angeles, 1 July 1990, 10:20 gives 丁卯 day, 乙巳 hour by the clock and by the sun. With summer time removed and the longitude allowed for it is 09:27, still 巳. I found no published chart for a birth abroad to compare.

### Three readings

**A. Woman, Seoul, 5 May 1990, 14:10** (庚午 庚辰 庚午 癸未, by the sun). The character part is fair: raw iron, blunt, loyal, stands alone. A Korean reader would then say things the app doesn't:

- Three metal signs and two horses: strong and always moving. The two horses are the same sign, 午, and the app files this under "being too hard on yourself" with no example.
- 2027 brings her partner star (정관) and pairs with her partner seat (未 with 午). That is the first thing she would be told. The app says: "Overall it looks mixed, so pick one or two priorities and pace yourself."
- Money: "It tends to come through your strength in independence and friendship, not by chasing it." No year is named, although the detailed text says "Years and luck pillars that bring 목(木) are your money windows". Those years are 2034 and 2035.

**B. Woman, Seoul, 1 August 1987, 07:20** (丁卯 丁未 壬午 癸卯). Wealth everywhere and a weak self: a Korean reader calls this "too much money to carry" (재다신약), and the app says it well: "Money chances are all around you, but holding on to them takes energy." But her work line says "You do well in business, finance, trading, sales" and never adds that she should do it with partners or an employer. The two lines pull apart.

**C. Man, 3 December 1978, no time** (戊午 癸亥 己亥). "No special signs stand out, so your story is told mainly by your core nature and balance." Weak: his day pillar 己亥 would fill a page in a Korean reading. His helping element is wrong (W4).

Weak lines that show up for many people: "Partnership is a central theme in your life" (all three got it), "In busy, stressful years, rest more and keep your routines steady", and "Your best season is the turn of each season, so plan big pushes then" (C), which nobody can act on. The Thai carries the same thoughts and reads naturally, so its weakness is the content.

Two lines break the respect rules and need rewriting:

- 백호살 in the detailed text: "sudden accidents or blood-related events to the relative of that pillar" (`texts.ts`). It threatens someone's family.
- 편관 for a woman: "a lover" (`SPOUSE_TAIL`). It reads as an accusation. Say "someone intense or unexpected".

The health part names organs for everybody. The project's rule for new arts bars illness readings, so Po should decide whether this older part stays.

## 4. Everything a full practitioner uses

**Right** = in the app and checked. **Thin** = in the app but wrong, shallow or hard to find. **Missing** = wanted. **Left out** = on purpose.

| Technique | Where it stands |
|---|---|
| Four pillars, solar-term years and months | Right |
| Birth hour: 30 minutes, summer time, UTC+8:30 years | Thin: W1 and W2. All the data is there |
| Late-night hour (야자시) | Right as a choice, and "usual in Korea" is marked. The default follows Bazi (next day), which isn't the usual Korean way |
| Lunar birthday entry with leap months | Missing: the birth form takes only the ordinary calendar. Older Koreans and Thai Chinese families often know their birthday this way |
| Which animal year you are (띠) | Thin. The app counts from 입춘 (about 4 February), as Saju does. Everyday Korean life counts from lunar New Year, so people born between the two dates are told a different animal. Korean sites explain this [S7]; the app says it starts in February but doesn't warn the people it affects |
| Ten gods (십성) | Right. Everyday words are good. No count of how many of each you have in the plain view |
| Hidden stems by days, ruling stem | Right |
| Twelve life stages (십이운성) | Right |
| Strong or weak (신강, 신약) | Right |
| Helping element (용신) and climate (조후) | Right since J26, except W4 |
| Follow charts (종격) and bridging (통관) | Thin. 83 charts in 2,000 come out as extremely strong or weak, and the app only notes that some schools reverse the answer. See section 9 |
| Chart shape (격국) | Thin: the name and how it was found, nothing about what it means |
| Pairings, clashes, 원진 | Right |
| Twelve marker stars | Right, from both year and day |
| Charm (도화), travel (역마), canopy (화개) | Thin: one mild line each |
| White tiger (백호), commander (괴강), ghost gate (귀문) | Right lists. 괴강 follows the five-pillar version; sites differ between four, five and six [S8]. Wording needs work |
| Empty branches (공망) | Right |
| **Day-pillar portraits (일주론), all 60** | **Missing** |
| Ten-year periods (대운), single years (세운), months (월운) | Right, with months since J36. Only one overall mark, no theme by subject |
| **Timing of love, money, work and study** | **Missing** |
| Children | Thin: one line in the Family subject, from the hour pillar. The children star isn't read |
| **What today brings you (일진, 오늘의 운세)** | **Missing.** Today has the general day officer and a clash check only |
| Three careful years (삼재) | Right. No card with the customs and dates |
| Year by animal sign (띠별 운세) | Missing |
| Couples: outer and inner match (겉궁합, 속궁합) | Thin: four checks. See rule 6 |
| **Lucky days by age (생기복덕)** | **Missing** |
| Moving days with no wandering spirit (손 없는 날) | Right |
| **Which way to move (대장군방, 삼살방)** | **Missing** |
| Lucky colours, numbers, direction | Thin: only inside the reading. Saju isn't in `ORDER.lucky`, so Today, the bracelet and the colour lists say nothing Korean |
| New Year fortune book (토정비결) | Right. Yearly verses only, since the monthly ones are modern |
| Festivals, signs, dreams, charms, places | Right: nine festivals, baby dreams, four charms. The New Year three-careful-years customs are missing from Daeboreum |
| Names (작명) | Missing. Ranked low here because it is judging a name, which Po has ruled out |
| Tarot, spirit readings, face reading | Left out: Po, nothing drawn or cast. Face reading needs a photo and is outside Saju |

### What the leading Korean services offer

By feature only, from their own store pages.

| Service | What it has that the app lacks |
|---|---|
| 점신 [S9] | A daily report with the day by the hour, and separate love, money and health parts. A daily "lucky things" list. New Year reading by love, wealth, career and business. Friends' fortunes side by side |
| 포스텔러 [S10] | Daily, weekly and monthly outlook. Hundreds of short readings on single questions. Matches with celebrities |
| 포스텔러 만세력 [S11] | Summer time and the 30 minutes corrected automatically, with a choice of the sun, the late-night hour and other clocks. Charts of famous people as study cases. Groups of saved charts |

Holy Moo already beats all three on sources, honesty and price: no adverts, no paid calls, Thai throughout. It loses on "what about today?" and "when?".

A match with a Korean star is the obvious draw for Thai fans, and the app could do it from a birth date alone. But a star's birth date is somebody's personal data and their hour is never public. If Po wants it, let people type the date themselves. Don't ship a list.

## 5. Where Korean practice differs from Chinese Bazi

The eight characters are the same, and so is most of the theory. If the two pages say the same thing twice, one of them is wasted. This is what should make them different:

| | Chinese Bazi page | Korean Saju page |
|---|---|---|
| Birth hour | Clock or true sun time | A flat correction from the clock's meridian: 30 minutes in Korea [S1, S2] |
| Birth after 23:00 | Next day by the classic rule | Both are used in Korea. Midnight is called the usual choice on one site [S3]; a 2023 paper argues for the next day [S4] |
| Opens with | The day stem and its strength | The day pillar as a pair, "you are a 庚午 person" |
| Hidden stems | Main, middle and leftover | Shared out by days in the month (월률분야) |
| Marker stars | Background | Everyday talk: 도화살, 역마살. A Korean writer says these terms come up in many consultations, and some readers use them to frighten people into paying [S12] |
| Year | Good and bad elements | The same, plus the three careful years (삼재) |
| Couples | The two charts together | Outer match by animal, then inner match, and pairs that resent each other (원진) |
| Choosing a day | 黃曆 good-for and avoid lists | Your lucky days by age (생기복덕), and no wandering spirit for a move |
| New Year | 立春 | Also 토정비결, by lunar birthday |

So: put the shared part (elements, strength, helping element) in full on one page only, with a line and a link on the other. On the Korean page lead with the day pillar, then marker stars, then this year and today, then couples. The Read together card should keep comparing the two.

The first, second and fourth rows need one honest line in the app: "Both start from the same eight characters. If the hour differs, it is because Korea corrects the clock."

## 6. Schools, and what to follow

| Question | Schools | App now | Advice |
|---|---|---|---|
| The 30 minutes | Clock; flat 30; by town; true sun with the daily swing | Clock, or true sun | Add the flat rule and make it Saju's default. A Korean time calculator recommends it as the default too [S2]. **Po's decision**, because it moves some people's hour |
| Births 23:00 to 24:00 | Same day (야자시) or next day | Next day, like Bazi | Same day for Saju by default, if Po agrees to the change above. Show both when it matters |
| Commander star | 4, 5 or 6 pillars [S8] | 5 | Keep |
| Animal year | 입춘 or lunar New Year [S7] | 입춘 | Keep, and tell the people between the two dates |
| Three careful years begin | 입춘 or lunar New Year | 입춘 | Keep |
| Blade star for yin stems | Counted or not | Counted, with a note | Keep in the details, leave out of the plain text |
| Helping element | Strength, climate or structure first | Strength, unless the chart really lacks fire or water | Keep |

Most Thai people meet Saju through Korean apps or a Korean-style reader, so a chart that matches the Korean apps will look right to them. That is the case for the default.

## 7. What to do, in order

"Risk" is the risk of changing an answer people already have.

| | What | Why a Thai user would care | Source | Size | Risk |
|---|---|---|---|---|---|
| **1** | **The right birth hour**: take off summer time in every art, and count Saju the Korean way | The chart matches Korean apps. Anyone born in a summer-time season gets the right hour | S1, S2, S4, S11 | Small for summer time, medium with the setting | High for the people affected. Tell them |
| **2** | **What today brings you** (일진) | The daily line is what brings people back to Korean apps | S9, S15 | Medium | None |
| **3** | **When**: love, money, work, study, year by year and month by month | The questions people really ask | S15, S16 | Medium | None: adds to the marks |
| **4** | **60 day-pillar portraits** (일주론) | "I'm a 경오" is how Korean fans introduce their chart. Good to share as a picture | S3 | Large (60 in two languages) | None |
| **5** | **Your lucky days by age** (생기복덕) | Makes Good days Korean and personal, for moves and weddings | S13, S14, S17 | Medium | Medium: some day marks move |
| **6** | **Couples in full** (궁합) | Says what each is to the other, in words couples enjoy | S16, S18, S19, S20 | Medium | Medium: scores move |
| **7** | **Make the Korean page Korean**: day pillar first, marker stars told both ways, no repeat of Bazi | Stops the two pages reading as one | S12 | Medium | None |
| **8** | **Korean lucky things and moving direction** | Today, the bracelet and Lucky home finally have a Korean answer | S17, S21 | Medium | Low |
| **9** | **Small wrong answers**: W3, W4, W5 and the two lines in section 3 | Trust | Section 2 | Small | Low: W4 changes some people with no birth time |
| **10** | **Three-careful-years card and the year by animal sign** | Widely known, quick to read, easy to share | S22, S23 | Small | None |
| 11 | Birthday by the lunar calendar in the form, with leap months, and a yearly reminder | Older relatives know only that date | S5 | Medium | None |
| 12 | What your chart shape (격국) means, in two sentences each | Depth | None opened yet | Medium | None |
| 13 | Follow charts (종격), as a second opinion | 4 charts in 100 | None opened yet | Medium | High |
| 14 | A Daeboreum line for people in their careful years | Fits the festival page | S22 | Small | None |

Do 1 and 9 first. Every other item builds on the hour and the helping element.

## 8. The rules for the ten

### Rule 1. The birth hour

**Summer time, for every art.** The hour and day pillars must be read from standard time.

1. Turn the clock time into the exact moment, as now.
2. Find the zone's offset at that moment, and its standard offset (without summer time).
3. Read the clock setting's day and hour from the standard offset. True sun time needs no change.

For Korea the standard offset is safe to write down. All starting dates are at 00:00 unless shown [S1], and the app's zone data agrees:

| Period | Clock | Standard |
|---|---|---|
| 1 April 1908 to 31 December 1911 | +8:30 | +8:30 |
| 1912 to 20 March 1954 | +9:00 | +9:00 |
| 21 March 1954 to 9 August 1961 | +8:30 | +8:30 |
| from 10 August 1961 | +9:00 | +9:00 |

| Summer time (one hour ahead) | |
|---|---|
| 1 June to 13 September 1948 | 5 May to 9 September 1955 |
| 3 April to 11 September 1949 | 20 May to 30 September 1956 |
| 1 April to 10 September 1950 | 5 May to 22 September 1957 |
| 6 May to 9 September 1951 | 4 May to 21 September 1958 |
| 10 May 1987, 02:00, to 11 October 1987, 03:00 | 3 May to 20 September 1959 |
| 8 May 1988, 02:00, to 9 October 1988, 03:00 | 1 May to 18 September 1960 |

For other countries the platform doesn't say whether an offset is summer time. The smaller of the January and July offsets of that year is right in ordinary years, but not in years when a country changed its standard time or kept summer time all year. Test the countries people pick most (Thailand has none; China 1986 to 1991, Hong Kong, Taiwan, the United Kingdom, the United States) and take the periods from the time-zone data where the shortcut fails.

**The Korean way, a third choice for Saju** beside clock and true sun: "The Korean way (30 minutes earlier in Korea)".

- Korea: standard time less 30 minutes when the standard is +9:00, and nothing when it is +8:30 [S1]. By the clock the hours then turn at 23:30, 01:30 and so on [S2]. In a summer-time season on +9:00 they turn at 00:30, 02:30.
- Elsewhere: standard time less 4 minutes for each degree between the zone's meridian and the birthplace. This is the same idea carried abroad. No source I opened gives a rule for births outside Korea, so say so in the help.
- No daily swing of the sun. True sun time stays for people who want it.

**Default.** I recommend the Korean way, and the same day for births after 23:00, for Saju only. **Po decides.** Saved people whose hour or day changes should see one line, once: "Your Korean birth hour is now counted the Korean way. It was 09:00 to 11:00 and is now 07:00 to 09:00." Keep a tap to go back.

**On the line.** If the birth is within 15 minutes of a turn, show both hours and what differs. If the day differs too, show both day portraits.

Test cases (Seoul unless stated; day and hour pillars; where the clock columns give two answers, the first is the same-day rule and the second the next-day rule):

| Birth | Clock today | Fixed clock | Korean way, same day | Korean way, next day |
|---|---|---|---|---|
| 15 July 1988, 09:30 | 辛未 癸巳 | 辛未 壬辰 | 辛未 壬辰 | the same |
| 15 July 1988, 00:20 | 辛未 戊子 | 庚午 戊子 by the same-day rule, 辛未 戊子 by the next-day rule | 庚午 丁亥 | the same |
| 1 August 1987, 07:20 | 壬午 甲辰 | 壬午 癸卯 | 壬午 癸卯 | the same |
| 1 June 1955, 05:20 | 癸巳 乙卯 | 癸巳 甲寅 | 癸巳 甲寅 | the same |
| 10 June 1950, 13:10 | 丙子 乙未 | 丙子 甲午 | 丙子 甲午 | the same |
| 9 August 1961, 15:10 | 甲戌 壬申 | the same | 甲戌 壬申 | the same |
| 10 August 1961, 15:10 | 乙亥 甲申 | the same | 乙亥 癸未 | the same |
| 5 May 1990, 23:10 | 庚午 or 辛未, 戊子 | the same | 庚午 丁亥 | the same |
| 5 May 1990, 23:40 | 庚午 or 辛未, 戊子 | the same | 庚午 戊子 | 辛未 戊子 |
| 6 May 1990, 00:20 | 辛未 戊子 | the same | 庚午 戊子 | 辛未 戊子 |
| 11 February 1990, 09:40 | 丁未 乙巳 | the same | 丁未 乙巳 | the same |
| 30 November 1962, 23:25 | 壬申 or 癸酉, 壬子 | the same | 壬申 辛亥 | the same |
| Bangkok, 15 April 1994, 09:31 | 辛未 癸巳 | the same | 辛未 癸巳 (09:13) | the same |
| Los Angeles, 1 July 1990, 10:20 | 丁卯 乙巳 | the same | 丁卯 乙巳 (09:27) | the same |

The birth at 00:20 on 6 May 1990 needs care in words: its day goes back to the 5th, because by the sun it is 23:50. People born between midnight and 00:30 will be surprised, so explain it on the spot.

### Rule 2. What today brings you (일진)

1. Take today's day pillar in Korea's calendar (already in `almanac.ts`).
2. Work out the ten god of its **stem** against the person's day stem. That is the day's subject. Korean readings use the same ten gods for days as for years. The meanings are published [S15]; I found no opened page that sets out a daily method step by step, so steps 3 to 5 are the app's own.
3. Mark the day with `pillarMeets`, the rule already used for months and years.
4. If the day's bottom sign pairs with, clashes with or repeats the person's day sign, add one line (table below).
5. Name the best two waking hours from the Korean hour table that Good days already has.

| Today's stem is your | Everyday name | What it is about | On a good day | On a day that needs care |
|---|---|---|---|---|
| 비견 | Friends-as-equals day | You and people like you | Work side by side, ask a friend | Don't turn it into a contest |
| 겁재 | Rivals day | Pushing, sharing money | Go for the thing others hesitate over | Keep your wallet shut and put off lending |
| 식신 | Making day | Skill, food, steady output | Make something, cook, finish a draft | Enjoy it, but finish one thing |
| 상관 | Speaking-out day | New ideas, sharp words | Pitch, perform, post | Read a message twice before you send it |
| 편재 | Chances day | Deals, travel, meeting people | Say yes to an invitation | Look at the price before you agree |
| 정재 | Steady-money day | Pay, saving, chores | Sort bills, ask about pay | Stick to the shopping list |
| 편관 | Pressure day | Hard tasks, deadlines | Do the hardest job first | Do less, and rest early |
| 정관 | Duty day | Work, rules, how others see you | Meet the boss, sign forms | Be on time and follow the rules |
| 편인 | Own-path day | Hunches, study, time alone | Research, learn an odd skill | Check a hunch against the facts |
| 정인 | Support day | Learning, papers, being looked after | Ask for help, study, do paperwork | Don't wait for permission |

| Today's bottom sign and your day sign | One line |
|---|---|
| pair up (육합) | Someone close is easy to talk to today |
| share a trio (삼합) | Good for doing things as a team |
| clash (충) | Plans may move. Leave spare time |
| resent each other (원진) | Small things may annoy you. Let one go |
| the same | A very "you" day. Take a break from your own habits |

Example (run): 28 December 2026 is 丙子. For the test person (辛 day stem) 丙 is 정관, a duty day, and 辛 and 丙 pair up. For the woman born on 5 May 1990 (庚午) it is 편관, a pressure day, and 子 clashes with her 午: "Do the hardest job first. Plans may move, so leave spare time."

A week's strip of these seven lines, and the same line in the reminder, come almost free.

### Rule 3. When: love, money, work and study

A window is a year or a month that brings the subject's star. Korean readers look in the ten-year period and the year for the partner star, and at whether the day sign is paired or clashed [S16].

| Subject | Stars that open it |
|---|---|
| Love, for a man | 정재, 편재 |
| Love, for a woman | 정관, 편관 |
| Money, everyone | 정재, 편재; 식신 and 상관 when the chart already has wealth |
| Work and promotion | 정관, 편관 |
| Study, exams, papers, property | 정인, 편인 |
| Showing your work, going freelance | 식신, 상관 |

Give points for each year (the scale is mine, not a published one):

| Sign | Points |
|---|---|
| Star in the year's stem | 2 |
| Star in the year's bottom sign (main hidden stem) | 2 |
| Star in the running ten-year period, either place | 1 |
| Love only: the year's bottom sign pairs with your day sign (육합), or makes a half or full trio with it | 2 |
| Love only: the year's stem pairs with your day stem | 1 |

- 4 or more: "a strong year for love". 2 or 3: "a door is open". Under 2: say nothing.
- Show at most three years for each subject out of the next ten, best first, then the best two months in the nearest one.
- The mark (good, mixed, needs care) stays separate: "Work moves in 2026, and it is a good year for you" or "Money moves in 2026, but it needs care: hold on to what comes in".
- A clash with the day sign means change at home: "a year to move, travel or talk things through". Never divorce.
- Love windows for people aged 18 and over. Offer "both stars" to anyone who doesn't want it read by sex. Say "partner", not "husband" or "wife".
- **Children.** Keep the hour pillar as the seat of children, which the Family subject already reads. Books take 관성 for a man's children and 식신 and 상관 for a woman's. One opened page uses these to predict pregnancy; the app must not. A safe line: "2032 and 2033 are good years for time with children and for making things."

Example (run), woman born on 5 May 1990 in 庚午, partner star Fire:

| Year | What it brings | Love points |
|---|---|---|
| 2026 丙午 | 편관 over 정관, in a 丁丑 period | 2 + 2 + 1 = 5 |
| 2027 丁未 | 정관; 未 pairs with her 午 | 2 + 2 + 1 = 5 |
| 2030 庚戌 | 戌 makes a half trio with 午; the new period 丙子 begins on 25 May | 2, then 3 |

Money: 2034 甲寅 (편재 twice) and 2035 乙卯 (정재 twice), both marked good.

### Rule 4. The 60 day pillars (일주론)

"You are a 신미 person" is how a Korean reading begins. Each portrait is built from five facts that the app already works out. Korean sites build theirs the same way: an image of the top sign on the bottom sign, the ten god of the seat, the life stage, and any star in the pillar itself [S3]. Write our own words and copy none of theirs.

**Shape**, about 70 words in each language:

1. A picture made from the pair ("a jewel lying in warm dry soil").
2. How others see you, from the top sign.
3. What you are like at home and in love, from the seat.
4. How your energy runs, from the life stage.
5. One gift and one thing to watch, from the star if there is one, or else from the seat.
6. One thing to do.

What the seat says:

| Seat | At home and in love |
|---|---|
| 비견 | You want a partner who is a friend, and a room of your own |
| 겁재 | You love hard and hate to lose. Keep money clear between you |
| 식신 | You look after people with food and small comforts |
| 상관 | You say what you feel. Choose the moment |
| 편재 | You like company and outings, and you're generous |
| 정재 | You keep a home running and remember the details |
| 편관 | You hold yourself to a high bar. Let someone help |
| 정관 | You keep your word and care how things look |
| 편인 | You need quiet, and you notice what others miss |
| 정인 | You like to be looked after, and to look after in turn |

What a star in the pillar adds: 천을 people tend to help you; 문창 quick with words and study; 양인 brave and decisive, so slow down when tired; 백호 great drive for hard, exact work; 괴강 a born leader who should leave room for others; 홍염 a warm charm. Never use the old lines about a sick, absent or unfaithful partner that some pages still print for these pillars.

Three finished examples:

- **경오 (庚午), iron over a flame.** People see you as direct and a little hard, but you are kinder than you sound. At home you keep your word and care how things look. You get restless when life is too settled, so plan something new every season. Your gift is deciding quickly. Watch for deciding for other people too. *Today: ask one person what they want before you choose.*
- **신미 (辛未), a jewel in warm, dry soil.** You come across as neat and polite, and you notice small faults, mostly your own. You need quiet, and you see what others miss. Your energy is calm and grown-up, and people ask your advice. Your gift is taste. Watch for waiting until it's perfect. *Show one unfinished thing this week.*
- **기해 (己亥), garden soil beside a lake.** You seem mild and easy to be with, and you quietly keep things running. At home you remember the details and look after the money. Ideas come to you before you are ready for them. Your gift is getting along with anybody. Watch for saying yes too often. *Keep one evening for yourself.*

The facts for all 60 (run; "in the seat" is the main hidden stem, "hidden" lists all of them in the order of the days). 홍염 and the yin-stem 양인 (乙, 丁, 己, 辛 and 癸) are the weakest; use them last.

| No. | Pillar | In the seat | Life stage | Hidden | Star in the pillar | Empty |
|---|---|---|---|---|---|---|
| 1 | 갑자(甲子) | 정인 | 목욕 | 편인·정인 | – | 戌亥 |
| 2 | 을축(乙丑) | 편재 | 쇠 | 편인·편관·편재 | – | 戌亥 |
| 3 | 병인(丙寅) | 편인 | 장생 | 식신·비견·편인 | 홍염 | 戌亥 |
| 4 | 정묘(丁卯) | 편인 | 병 | 정인·편인 | – | 戌亥 |
| 5 | 무진(戊辰) | 비견 | 관대 | 정관·정재·비견 | 백호, 홍염 | 戌亥 |
| 6 | 기사(己巳) | 정인 | 제왕 | 겁재·상관·정인 | – | 戌亥 |
| 7 | 경오(庚午) | 정관 | 목욕 | 편관·정인·정관 | – | 戌亥 |
| 8 | 신미(辛未) | 편인 | 쇠 | 편관·편재·편인 | – | 戌亥 |
| 9 | 임신(壬申) | 편인 | 장생 | 편관·비견·편인 | – | 戌亥 |
| 10 | 계유(癸酉) | 편인 | 병 | 정인·편인 | – | 戌亥 |
| 11 | 갑술(甲戌) | 편재 | 양 | 정관·상관·편재 | – | 申酉 |
| 12 | 을해(乙亥) | 정인 | 사 | 정재·겁재·정인 | – | 申酉 |
| 13 | 병자(丙子) | 정관 | 태 | 편관·정관 | – | 申酉 |
| 14 | 정축(丁丑) | 식신 | 묘 | 편관·편재·식신 | 백호 | 申酉 |
| 15 | 무인(戊寅) | 편관 | 장생 | 비견·편인·편관 | – | 申酉 |
| 16 | 기묘(己卯) | 편관 | 병 | 정관·편관 | – | 申酉 |
| 17 | 경진(庚辰) | 편인 | 양 | 정재·상관·편인 | 괴강 | 申酉 |
| 18 | 신사(辛巳) | 정관 | 사 | 정인·겁재·정관 | – | 申酉 |
| 19 | 임오(壬午) | 정재 | 태 | 편재·정관·정재 | – | 申酉 |
| 20 | 계미(癸未) | 편관 | 묘 | 편재·식신·편관 | – | 申酉 |
| 21 | 갑신(甲申) | 편관 | 절 | 편재·편인·편관 | – | 午未 |
| 22 | 을유(乙酉) | 편관 | 절 | 정관·편관 | – | 午未 |
| 23 | 병술(丙戌) | 식신 | 묘 | 정재·겁재·식신 | 백호 | 午未 |
| 24 | 정해(丁亥) | 정관 | 태 | 상관·정인·정관 | 천을 | 午未 |
| 25 | 무자(戊子) | 정재 | 태 | 편재·정재 | – | 午未 |
| 26 | 기축(己丑) | 비견 | 묘 | 편재·식신·비견 | – | 午未 |
| 27 | 경인(庚寅) | 편재 | 절 | 편인·편관·편재 | – | 午未 |
| 28 | 신묘(辛卯) | 편재 | 절 | 정재·편재 | – | 午未 |
| 29 | 임진(壬辰) | 편관 | 묘 | 상관·겁재·편관 | 괴강 | 午未 |
| 30 | 계사(癸巳) | 정재 | 태 | 정관·정인·정재 | 천을 | 午未 |
| 31 | 갑오(甲午) | 상관 | 사 | 식신·정재·상관 | 홍염 | 辰巳 |
| 32 | 을미(乙未) | 편재 | 양 | 식신·비견·편재 | 백호 | 辰巳 |
| 33 | 병신(丙申) | 편재 | 병 | 식신·편관·편재 | 문창 | 辰巳 |
| 34 | 정유(丁酉) | 편재 | 장생 | 정재·편재 | 천을, 문창 | 辰巳 |
| 35 | 무술(戊戌) | 비견 | 묘 | 상관·정인·비견 | 괴강 | 辰巳 |
| 36 | 기해(己亥) | 정재 | 태 | 겁재·정관·정재 | – | 辰巳 |
| 37 | 경자(庚子) | 상관 | 사 | 식신·상관 | – | 辰巳 |
| 38 | 신축(辛丑) | 편인 | 양 | 식신·비견·편인 | – | 辰巳 |
| 39 | 임인(壬寅) | 식신 | 병 | 편관·편재·식신 | 문창 | 辰巳 |
| 40 | 계묘(癸卯) | 식신 | 장생 | 상관·식신 | 천을, 문창 | 辰巳 |
| 41 | 갑진(甲辰) | 편재 | 쇠 | 겁재·정인·편재 | 백호 | 寅卯 |
| 42 | 을사(乙巳) | 상관 | 목욕 | 정재·정관·상관 | – | 寅卯 |
| 43 | 병오(丙午) | 겁재 | 제왕 | 비견·상관·겁재 | 양인 | 寅卯 |
| 44 | 정미(丁未) | 식신 | 관대 | 비견·편인·식신 | 양인, 홍염 | 寅卯 |
| 45 | 무신(戊申) | 식신 | 병 | 비견·편재·식신 | 문창 | 寅卯 |
| 46 | 기유(己酉) | 식신 | 장생 | 상관·식신 | 문창 | 寅卯 |
| 47 | 경술(庚戌) | 편인 | 쇠 | 겁재·정관·편인 | 괴강, 홍염 | 寅卯 |
| 48 | 신해(辛亥) | 상관 | 목욕 | 정인·정재·상관 | – | 寅卯 |
| 49 | 임자(壬子) | 겁재 | 제왕 | 비견·겁재 | 양인, 홍염 | 寅卯 |
| 50 | 계축(癸丑) | 편관 | 관대 | 비견·편인·편관 | 양인, 백호 | 寅卯 |
| 51 | 갑인(甲寅) | 비견 | 건록 | 편재·식신·비견 | – | 子丑 |
| 52 | 을묘(乙卯) | 비견 | 건록 | 겁재·비견 | – | 子丑 |
| 53 | 병진(丙辰) | 식신 | 관대 | 정인·정관·식신 | – | 子丑 |
| 54 | 정사(丁巳) | 겁재 | 제왕 | 상관·정재·겁재 | – | 子丑 |
| 55 | 무오(戊午) | 정인 | 제왕 | 편인·겁재·정인 | 양인 | 子丑 |
| 56 | 기미(己未) | 비견 | 관대 | 편인·편관·비견 | 양인 | 子丑 |
| 57 | 경신(庚申) | 비견 | 건록 | 편인·식신·비견 | – | 子丑 |
| 58 | 신유(辛酉) | 비견 | 건록 | 겁재·비견 | 홍염 | 子丑 |
| 59 | 임술(壬戌) | 편관 | 관대 | 정인·정재·편관 | 백호, 괴강 | 子丑 |
| 60 | 계해(癸亥) | 겁재 | 제왕 | 정관·상관·겁재 | – | 子丑 |

### Rule 5. Your lucky days by age (생기복덕)

Eight kinds of day, set by the person's age, their sex and the day's bottom sign.

**Age** is the Korean count: 1 in the birth year and one more each year. The table's own example is 24 in 2007 for someone born in 1984 [S14]. The moving page says to count it by the lunar calendar [S17]. So: lunar year of the day, minus lunar year of birth, plus 1.

**Find the row.** Divide the age by 8 and keep the remainder. A man aged 1 is in the 離 row. Women aged 1 to 7 have their own column.

| Row | Men, remainder | Women 8 and over, remainder | Women 1 to 7, age | 생기 | 천의 | 복덕 | 절체 | 유혼 | 귀혼 | 화해 | 절명 |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 離 | 0 | 4 | 5 | 卯 | 酉 | 辰巳 | 子 | 未申 | 午 | 丑寅 | 戌亥 |
| 坤 | 1 | 3 | 4 | 丑寅 | 辰巳 | 酉 | 戌亥 | 午 | 未申 | 卯 | 子 |
| 兌 | 2 | 2 | 3 | 戌亥 | 午 | 未申 | 丑寅 | 辰巳 | 酉 | 子 | 卯 |
| 乾 | 3 | 1 | 2 | 酉 | 卯 | 丑寅 | 未申 | 子 | 戌亥 | 辰巳 | 午 |
| 坎 | 4 | 0 | 1 | 辰巳 | 丑寅 | 卯 | 午 | 戌亥 | 子 | 酉 | 未申 |
| 艮 | 5 | 7 | none | 未申 | 子 | 戌亥 | 酉 | 卯 | 丑寅 | 午 | 辰巳 |
| 震 | 6 | 6 | 7 | 午 | 戌亥 | 子 | 辰巳 | 丑寅 | 卯 | 未申 | 酉 |
| 巽 | 7 | 5 | 6 | 子 | 未申 | 午 | 卯 | 酉 | 辰巳 | 戌亥 | 丑寅 |

I worked the table out from the eight trigrams: the row's trigram, then change the top line (생기), the top two (천의), the bottom two (복덕), all three (절체), the top and bottom (유혼), none (귀혼), the bottom (화해) or the middle (절명). It matches all 174 ages in [S13] and the readable rows of [S14].

| Day | Everyday name | Good for | Points in Good days (mine) |
|---|---|---|---|
| 생기 (生氣) | Lively day | Starting, moving, weddings | +2 |
| 천의 (天宜, 天醫) | Mending day | Exams, treatment, making up | +2 |
| 복덕 (福德) | Blessing day | Weddings, signing, celebrating | +2 |
| 절체 (絶體), 유혼 (遊魂), 귀혼 (歸魂) | Plain day | Everyday things | 0 |
| 화해 (禍害) | Friction day | Put off arguments and big signings | -2 |
| 절명 (絶命) | Rest day | Leave big starts for another day | -3 |

- 절명 means "life cut off". Never translate it. "Rest day" in English, with the Korean term as a small note.
- **Weddings**: the books check both people, and avoid 화해 and 절명 [S24]. The page takes one person, so say "check your partner too", or let people pick the second.
- **Moving**: the books use the head of the household and like the three good days [S17].
- Show the mark on Today and the Calendar as one word, only with Korea in the choice.
- Don't rule a day out by this rule alone. It should move a day by one step.

Test cases: the test person (1994, man) is 33 in lunar 2026, remainder 1, row 坤. 30 December 2026 (戊寅) is his 생기 day and 28 December (丙子) his 절명 day. The woman born in 1990 is 37, remainder 5, row 巽. 28 December is her 생기 day, and it is also a day with no wandering spirit (lunar 20), so it is a very good day for her to move. 30 December is her 절명 day.

### Rule 6. Couples in full (궁합)

Add four parts to the four already there. The Encyclopedia of Korean Culture gives two layers: outer match by the twelve animals, inner match by the five elements [S18]. Popular practice also counts the pillar sounds for both layers [S19].

**a. What you are to each other.** Take the ten god of B's day stem for A, then of A's for B, and print both. Korean couple pages start from the two day stems and what each one is to the other [S20].

| They are your | What that is like |
|---|---|
| 비견 | An equal. Easy to understand, easy to compete with |
| 겁재 | A spark and a rival. Exciting, and keep money clear |
| 식신 | Someone you relax with and want to feed |
| 상관 | Someone who gets you talking, and sometimes arguing |
| 편재 | Someone you want to go out with |
| 정재 | Someone you want to build a home with |
| 편관 | Someone who pushes you. Strong pull, some strain |
| 정관 | Someone you respect and want to do right by |
| 편인 | Someone who thinks differently and teaches you |
| 정인 | Someone who looks after you |

No points: every one of the ten can be a good couple.

**b. The pillar sounds (납음).** `naYinOf` already gives them. Compare the element of the two year pillars (outer), then of the two day pillars (inner).

| The two elements | Old rule | Points (mine) |
|---|---|---|
| One feeds the other | Good. The old wording wants the woman's to feed the man's [S19]; count it both ways | +4 |
| The same | Nothing in the source. "Alike" | 0 |
| One controls the other | Hard [S19] | -2 |

Published example: man 甲戌 (Fire), woman 壬午 (Wood). Wood feeds Fire, so a good match [S19]. The app gives the same two sounds (run).

**c. What one has and the other lacks.** For each of A's elements under 8%, does B have 25% or more? "Jun has plenty of the fire you're short of." Give +4 when it is A's helping element, +2 otherwise, and count it once for each person. Filling each other's gaps is the core of matching in [S16]. The limits are mine.

**d. The same day sign.** 午 with 午 now reads "the same friction keeps coming back" with -5, because two horses count as a self-punishment. For couples say "You are alike, so you tire each other in the same way. Take turns", at -1.

Then the good years for the pair: run rule 3 for both and show the years where both have 2 points or more.

Never say "don't marry". For 원진 write "you may get on each other's nerves over small things; give each other space".

### Rule 7. Make the Korean page Korean

Order of the page: day-pillar portrait, marker stars, this year with its windows (rule 3), the ten-year periods, love, work and money, then "How your chart balances" folded, with a link to the Bazi page for the shared theory.

**Marker stars told both ways.** A Korean writer's plea is that no star is only good or only bad, and that frightening names are used to sell rites and charms [S12]. Give each one a gift, a watch-out and a use, and say how strongly it is felt.

| Star | Everyday name | Gift | Watch | Use it for |
|---|---|---|---|---|
| 도화살 | Charm star | People notice you | Attention you didn't ask for | Selling, performing, making content |
| 역마살 | Travel star | You do well on the move | Tiring yourself out | Travel, trade, work abroad |
| 화개살 | Artist's star | Depth, art, faith | Shutting people out | Study, art, writing |
| 홍염살 | Warm-charm star | Tender and romantic | Mixed signals | People-facing work |
| 백호살 | Tiger star | Drive and focus | Rushing | Demanding, exact work |
| 괴강살 | Commander star | Leading, finding odd solutions | All or nothing | Running things |
| 귀문관살 | Sensitive star | Quick mind, strong hunches | Overthinking, poor sleep | Research, art, listening |
| 원진살 | Rub-the-wrong-way star | Spotting what's wrong | Grudges | Fixing problems |
| 현침살 | Needle star | Precision | Sharp words | Fine handwork, medicine, design |
| 양인살 | Blade star | Courage | Pushing too hard | Decisive work |

| Where it sits | Say |
|---|---|
| In the day pillar, or next to it for pairs | "You feel this one strongly" |
| Month | "It shows at work" |
| Year or hour only | "A light touch" |
| Counted from a secondary base (천을귀인 from the year stem) | Details only |

A chart with no charm star shouldn't be told it lacks charm. Leave the line out.

**One sentence on both pages**: "Bazi and Saju start from the same eight characters. Bazi goes deeper into the elements; Saju goes deeper into who you are, your marker stars, couples and the Korean year."

### Rule 8. Korean lucky things, and which way to move

**Lucky colours, numbers and direction.** New `src/arts/saju/lucky.ts`, and `saju` in `ORDER.lucky`. Use the helping element first, then its helper, with the table already in `texts.ts` (`ELEMENT_LUCK`). Avoid list: the harmful element's colours. For the day, name the one of the two that today's pillar doesn't already bring. If Bazi and Saju pick different elements for the same person, say why in one line, as the Read together card does.

**Two directions to leave alone each year** [S17]:

| Year | 대장군방 (three years each) | Year | 삼살방 (one year) |
|---|---|---|---|
| 寅 卯 辰 | north | 申 子 辰 | south |
| 巳 午 未 | east | 亥 卯 未 | west |
| 申 酉 戌 | south | 寅 午 戌 | north |
| 亥 子 丑 | west | 巳 酉 丑 | east |

2026 (丙午): east and north. 2027 (丁未): east and west. 2025 to 2027 all have east for the first, which a second page confirms [S21].

- What it is for: repairs and building on that side of the home. The same page says a move of more than 100 metres generally isn't affected [S17]; the other page says 100 kilometres [S21]. Tell people that sources differ and that most Koreans only check the moving day.
- The daily direction of the wandering spirit is already in the code (`SON_DIR`): days ending in 1 and 2 east, 3 and 4 south, 5 and 6 west, 7 and 8 north, 9 and 0 none. Show it as a direction on Good days for a move, and on the Compass.
- These are two of the Chinese three killings and general star under Korean names. Where both Korean and Chinese are chosen, show them once with both names.

### Rule 9. Small wrong answers

- **W3.** In `yearsPlain`, take the current year out of the good list when fewer than 90 days are left before the next 입춘, and start the list from the next year.
- **W4.** Compare points with 10, not percent. `points = percent x total / 100`, where the total is 90 with an hour and 70 without.
- **W5.** Article, both languages: 토정비결 is in Year ahead; heat and cold decide only when the chart is short of fire or water. Also `HANDOVER.md`.
- **Lines in section 3.** Rewrite the 백호살 detail line from the table in rule 7. Change "a lover" to "someone intense or unexpected".
- **"Partnership is a central theme."** Show it only when the partner star is in the day seat, or in both the stem and the bottom sign of one pillar.
- **Season line.** For Earth: "The weeks when seasons change, around late January, April, July and October".
- **Your animal year.** For a birth between 입춘 and lunar New Year, either way round, add: "Korean apps that count from lunar New Year may call you a Rabbit". It uses dates the app already has [S7].

### Rule 10. The three careful years, and the year by animal sign

**Card: 삼재.** The years by birth animal [S17]:

| Born in | First, 들삼재 | Second, 눌삼재 | Last, 날삼재 | Next (from the cycle) |
|---|---|---|---|---|
| Snake, Rooster, Ox (巳酉丑) | 亥 | 子 | 丑 | 2031 to 2033 |
| Monkey, Rat, Dragon (申子辰) | 寅 | 卯 | 辰 | 2034 to 2036 |
| Pig, Rabbit, Goat (亥卯未) | 巳 | 午 | 未 | 2025 to 2027, ending on 3 or 4 February 2028 |
| Tiger, Horse, Dog (寅午戌) | 申 | 酉 | 戌 | 2028 to 2030 |

- What it says: "Your three careful years are 2028 to 2030. They come round every twelve years to a third of all people." Then what to do: keep big starts modest, read contracts twice, look after your sleep.
- Sources disagree on which year is felt most: the encyclopedia says the first [S22], another page says the second [S23]. Don't rank them.
- Customs, told as culture: on the first full moon, families put a paper shape of the person's sock on the roof and bowed seven times to the east, or burned the collar of their coat with the moon bonfire; some carry a paper charm (삼재 부적) [S22]. Add a safe version: write down one worry and tear it up. No roof, no fire.
- Many Saju readers don't use it. Say so once.
- Kinds of 삼재 called good or bad (복삼재, 악삼재): no opened page gave the rule, so leave them out.

**The year by animal sign (띠별 운세).** Work it out from the year's sign and the birth sign, with the pairs already in `core/ganzhi`. For 2027, a Goat year (未):

| Animal | Link with 未 | Short line |
|---|---|---|
| Horse | pairs (육합) | People open doors for you. Say yes to help |
| Pig, Rabbit | trio (삼합); last careful year | Finish what you began in 2025. Teamwork carries you |
| Goat | your own year; last careful year | A year to choose for yourself. Keep it simple |
| Ox | clash (충) | Things move. Plan for a change of place or work |
| Rat | resents (원진), harm (해) | Small misunderstandings. Ask before you assume |
| Dog | friction (형, 파) | Check agreements and put things in writing |
| Tiger, Dragon, Snake, Monkey, Rooster | none | A steady year. Your own chart tells you more |

I worked this table out from the pair rules; it isn't a published forecast. Always put the person's own year under it, marked as the one that counts. The sign follows 입춘 for the person's own chart, and the page should say that everyday Koreans use lunar New Year [S7].

## 9. Left out, and what I couldn't check

**Left out on purpose**: naming (Po ruled out judging names); tarot, spirit readings and rites; anything on death, illness, fertility or "don't marry"; ready-made matches with real stars; the nine moving directions by age (천록, 안손 and so on) because no opened page gave the age table; matching by adding birth months, or by the "nine palaces"; and a printable talisman.

**Not verified:**

- **How each Korean app deals with the 30 minutes and the late-night hour inside.** I read their store pages and didn't install them. Before setting the default, type three births from rule 1 into 포스텔러 만세력 and compare: 11 February 1990 at 09:40, 5 May 1990 at 23:40, 15 July 1988 at 00:20. Po can do this in five minutes.
- **Follow charts (종격)**: no opened page gave clear conditions. Keep today's note until someone reads the classic text. Same for the meanings of each chart shape (격국).
- **How Korean teaching differs from Chinese** in section 5: rows with no source number come from the app's own article and from practice. I found no opened study that compares the two directly.
- **What Thai fans ask for.** One search turned up nothing about Thai people and Saju. `thai-users.md` covers that.
- **Ten-year start numbers (대운수)**: only the direction was checked against a published chart.
- **Births outside Korea by the Korean way**: no source gives a rule.
- One calendar site stopped answering after I had read the 17 pages listed above, so I left it.
- The weights and limits marked "mine" in rules 3, 5 and 6 are proposals. Run them over a few thousand made-up births before release, as was done for the years, so that good and hard stay in balance.
- Tone in Thai: the English lines here are a draft. The Thai should be written fresh with the Thai writing skill, not translated.

Names for the builder: 일주 (ดวงวันเกิดแบบเกาหลี), 생기복덕 (วันดีตามอายุ), 삼재 (สามปีที่ต้องระวัง), 궁합 (ดวงคู่), 도화살 (ดาวเสน่ห์), 역마살 (ดาวเดินทาง), 화개살 (ดาวศิลปะ), 손 없는 날 (วันดีสำหรับย้ายบ้าน), 토정비결 (โทจองบีกยอล).

## 10. Sources

All opened on 22 December 2026. Most are Korean fortune, calculator and blog pages. That is good evidence of what people do today, and weak evidence for history.

- [S1] 척척만세력, standard time and summer time: https://www.sajuplus.com/cheokcheok-calendar
- [S2] Birth-hour calculator, with the 30-minute choice: https://tools.devcomma.com/calculators/saju-time
- [S3] Day-pillar calculator, 60 pillars: https://tools.devcomma.com/calculators/saju-day-pillar
- [S4] 이청하 and 신순옥, on setting the birth hour, 2023: https://koreascience.or.kr/article/JAKO202317262225360.pdf
- [S5] DateDB, one page for each date, data from the Korea Astronomy and Space Science Institute: https://datedb.net/tool/manse/19880715/ and the other dates in the same form
- [S6] 김승종 and 김기승, on wealth and rank in two classics, 2021: https://koreascience.kr/article/JAKO202123861770326.pdf
- [S7] DateDB, does the animal year follow New Year or 입춘: https://datedb.net/almanac/zodiac-ipchun-seollal/
- [S8] 괴강살 calculator: https://tools.devcomma.com/calculators/goegangsal
- [S9] 점신 on the App Store: https://apps.apple.com/us/app/id960571015
- [S10] 포스텔러 on the App Store: https://apps.apple.com/kr/app/forceteller/id1262949138
- [S11] 포스텔러 만세력 on the App Store: https://apps.apple.com/kr/app/id6480584804
- [S12] 감경렬, on misunderstandings about marker stars, OhmyNews, 2015: https://m.ohmynews.com/NWS_Web/Mobile/at_pg.aspx?CNTN_CD=A0002118605
- [S13] Lucky-day table by age for weddings: https://www.gunghap.com/taekil/saenggi_p.php3
- [S14] 생기복덕 table and what each day means: https://m.cafe.daum.net/dowsing8/heZq/5
- [S15] Ten gods, meanings and table: https://tools.devcomma.com/calculators/saju-ten-gods
- [S16] Marriage timing in Saju, a blog on Daum: https://v.daum.net/v/QsNGLbZw1z
- [S17] Moving days and directions: https://www.gunghap.com/taekil_isa/isa_taekil_ilban.php3
- [S18] 궁합, Encyclopedia of Korean Culture: https://encykorea.aks.ac.kr/Article/E0006817
- [S19] Course notes on matching, with 납음 and an example: https://m.cafe.daum.net/1poetry/7NdS/396
- [S20] What couples matching looks at, a blog: https://brunch.co.kr/@coffeebu/9
- [S21] Moving directions for 2026: https://www.ajd.co.kr/contents/basic-tip/detail/2025년_이사방향_찾는_방법-43988
- [S22] 삼재, Encyclopedia of Korean Culture: https://encykorea.aks.ac.kr/Article/E0026787
- [S23] 삼재 calculator: https://tools.devcomma.com/calculators/three-misfortunes
- [S24] Choosing a wedding day: https://www.gunghap.com/taekil/taekil_ilban.php3

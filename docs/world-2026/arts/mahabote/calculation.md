# Mahabote (မဟာဘုတ်, มหาภูต): how to calculate it

Written 22 December 2026 by the calendar and calculation expert. The meanings of the houses, planets and days are in `rules.md`. This file only says how to get to them.

**The short version**

- The birth house needs two things: the Burmese year and the weekday. It doesn't need the Burmese lunar calendar.
- The Burmese year changes in mid-April. In the app it changes at 00:00 on Burmese New Year's Day, which is worked out for each year (16 April in some years before 2001, 17 April in most years since 1919, sometimes 18 April from 2035).
- The day starts at midnight. Wednesday splits at 12:00 noon, not at 18:00 as in Thai astrology.
- Only people born on the last day of the Burmese festival, and those born after midnight but before sunrise, can reasonably be given two answers.
- Good and bad days do need the lunar calendar. The method below matches 52 of 52 years in a calendar table printed in 1909 (after allowing for two misprints), 30 of 30 full-moon holidays from 2020 to 2025, and all five in the government's list for 2027.

"Published" below means that someone else printed the answer. "Made up" means that I chose the date and worked out the answer.

---

## 1. What to ask for

| Input | Needed? | Used for |
|---|---|---|
| Birth date (Western calendar) | Yes | Everything |
| Birth time | Helps, never required | Wednesday's two halves, the last festival day, births before sunrise |
| Birthplace and its time zone | Only for births on the last festival day, the day after it, or before sunrise | The same edges |
| Sex | No | |

## 2. Fixed numbers

| Name | Value | Source |
|---|---|---|
| Solar year, `SY` | 1577917828 / 4320000 = 365.2587565 days | [Yan Naing Aye](https://cool-emerald.blogspot.com/2013/06/algorithm-program-and-calculation-of.html), section 3, citing Irwin 1909 |
| Lunar month, `LM` | 1577917828 / 53433336 = 29.53058795 days | The same, section 4 |
| Start of Burmese year 0, `MO` | Julian date 1954168.050623, on Burma's clock (UTC+06:30) | The same, section 3. He estimated it from published calendars |

**Julian day number (JDN).** Count of days, one whole number for each calendar date. For a Western date: `JDN = Date.UTC(year, month − 1, day) / 86400000 + 2440588`. 1 January 2000 is 2451545 (his example). In a Julian *date* with a fraction, .5 is midnight and .0 is noon, so rounding a Julian date to the nearest whole number gives the JDN of the calendar day it falls on.

**Weekday number.** `((JDN + 1) mod 7) + 1`: Sunday 1, Monday 2, Tuesday 3, Wednesday 4, Thursday 5, Friday 6, Saturday 7.

## 3. The Burmese year

1. Guess `Y` = Western year − 638.
2. The moment the year turns, called *atat* (အတက်, "going up"): `atat(Y) = SY × Y + MO`.
3. The festival's last day, the *atat* day: `round(atat(Y))`.
4. **Burmese New Year's Day: `newYear(Y) = round(atat(Y)) + 1`.**
5. If the birth date's JDN is less than `newYear(Y)`, the Burmese year is `Y − 1`. Otherwise it is `Y`.

People born in January, February or March are always in `Y − 1`.

**Why the day after?** The year turns part of the way through the *atat* day, so Burmese calendars don't call that day New Year's Day. "Only the day after the atat day is called new year's day" (Yan Naing Aye, section 3).

**New Year's Day in the years the app covers** (worked out here):

| New Year's Day | Western years |
|---|---|
| 16 April | Every year from 1900 to 1918, then 1920–22, 1924–26, and so on, less and less often. The last is 2000 |
| 17 April | 1919 for the first time. Every year from 2001 to 2034. The last is 2096 |
| 18 April | 2035, 2039, 2043, 2047 and so on, then more often. Every year from 2097 to 2100 |

Use the formula, not this table.

### Where the sources disagree

| Source | When the year changes |
|---|---|
| Yan Naing Aye; Burmese public holidays | 00:00 on New Year's Day, the day after the *atat* day |
| [Irwin 1909](https://archive.org/details/burmesearakanese00irwiiala), paragraph 44 | At the exact moment. He gives 14 April 1898 as year 1259 up to 13:51:36, and 1260 after it |
| [dirah.org](https://dirah.org/mahabote.htm) | After 15 April, every year |

**Choice: New Year's Day.** It is the rule on today's Burmese calendars and it works without a birth time.

**Born close to the change.** Give the main answer by New Year's Day, and offer the neighbouring year's house as a second answer when:

- the birth time is unknown and the birth date is the *atat* day; or
- the time is known and the exact moment of birth falls on the other side of `atat(Y)`. Compare the two as UTC moments, taking 6 hours 30 minutes off the Burmese clock.

Suggested wording for the builder: "You were born on the last day of the Burmese New Year festival. By the calendar you belong to the old year. Some astrologers would already count the new one." No other April birth needs a note.

## 4. The day and Wednesday's two halves

**The day starts at 00:00 on the birthplace's clock.**

- For midnight: Shway Yoe's chart of the planets gives each half of Wednesday as 12 a.m. to 12 p.m. and 12 p.m. to 12 a.m. ([*The Burman*](https://archive.org/stream/cu31924098140456), chapter on first years), and his calendar chapter starts Wednesday "from one in the morning". Yan Naing Aye also starts the day at midnight.
- For sunrise: Irwin 1909, paragraph 48, says "The Burmese astronomical day begins at midnight, the civil day at sunrise". In paragraph 124 he also says the civil *month* begins at midnight.
- No Mahabote page opened mentions births before sunrise. The choice rests mostly on Shway Yoe.

For a birth between 00:00 and sunrise, the app can add a second answer: work everything out again for the previous calendar date, year included, and show it if the house is different. That is my suggestion, not a rule from a Mahabote source.

**Wednesday.**

| Birth time on Wednesday | Planet | House number used |
|---|---|---|
| 00:00 to 11:59 | Mercury | 4 |
| 12:00 to 23:59 | Yahu (ယာဟု or ရာဟု, Rahu, ราหู) | 4 |

Both halves use 4, so **the birth house is the same**. The half changes only the birth planet, its direction and the planet of the year. Shway Yoe, dirah.org, [Crowther](https://saptarishisshop.com/?p=24007) and [Burmese Wikipedia](https://my.wikipedia.org/wiki/မဟာဘုတ်) all split the day at noon. Exactly 12:00 counts as Yahu (Shway Yoe: "from noon till midnight").

**This differs from the app's Thai art**, where Wednesday night starts at 18:00. Someone born on a Wednesday at 15:00 is Mercury in the Thai art and Yahu here. The page must say so, or it will look like a mistake.

Use the clock as written on the birth certificate, with no sun-time correction. None of these sources asks for one.

## 5. The seven houses and the birth house

1. `r = Burmese year mod 7`. If it is 0, use 7.
2. Start at `r` in this circle and go round: **1 Sun, 4 Mercury, 7 Saturn, 3 Mars, 6 Venus, 2 Moon, 5 Jupiter**, then 1 again.
3. Put the seven numbers into the houses in this order:

| Order | House | Burmese |
|---|---|---|
| 1 | Binga | ဘင်္ဂ |
| 2 | Marana | မရဏ |
| 3 | Ahtun | အထွန်း |
| 4 | Thike | သိုက် |
| 5 | Yaza | ရာဇ |
| 6 | Puti | ပုတိ |
| 7 | Adipati | အဓိပတိ |

4. The house that holds the weekday number is the birth house.

The full table. Find the remainder, then the birth day:

| Remainder | Sun | Mon | Tue | Wed | Thu | Fri | Sat |
|---|---|---|---|---|---|---|---|
| 1 | Binga | Puti | Thike | Marana | Adipati | Yaza | Ahtun |
| 2 | Ahtun | Binga | Puti | Thike | Marana | Adipati | Yaza |
| 3 | Yaza | Ahtun | Binga | Puti | Thike | Marana | Adipati |
| 4 | Adipati | Yaza | Ahtun | Binga | Puti | Thike | Marana |
| 5 | Marana | Adipati | Yaza | Ahtun | Binga | Puti | Thike |
| 6 | Thike | Marana | Adipati | Yaza | Ahtun | Binga | Puti |
| 0 | Puti | Thike | Marana | Adipati | Yaza | Ahtun | Binga |

Sources: [sharingknowledges.com](https://sharingknowledges.com/archives/2266), which prints all 49 answers, dirah.org and Burmese Wikipedia. A shorter form for a test: `(year − weekday) mod 7` gives 0 Binga, 1 Ahtun, 2 Yaza, 3 Adipati, 4 Marana, 5 Thike, 6 Puti (from [Yan Naing Aye](https://cool-emerald.blogspot.com/2013/12/myanmar-astrological-calendar-days.html)). It agrees in all 49 cases.

## 6. The yearly planet

Two different things are called a planet or chart "of the year". They don't conflict, and the app can show both or only one.

### 6a. Planet of the year, by age

1. Take the birth planet, with Wednesday split in two.
2. Take the **age the person is going on** (completed years + 1). From birth to the first birthday this is 1.
3. `n = age mod 8`. If it is 0, use 8.
4. Count `n` places clockwise from the birth planet, which itself counts as 1: Sun (north-east), Moon (east), Mars (south-east), Mercury (south), Saturn (south-west), Jupiter (west), Yahu (north-west), Venus (north), then the Sun again.
5. The planet changes on the birthday. Someone born on 29 February changes on 1 March in ordinary years, as `ages.ts` already does.

**Which age, and what about 0?** Shway Yoe's rule leaves both unclear. He divides "the inquirer's age by eight", and his example is a Thursday-born man "now twenty-nine years of age", who gets the Moon. He adds that a remainder of 0 means the birth planet. Crowther's worked example settles it. Her man, born on 3 August 1977 on a Wednesday morning, has the Moon until 3 August 2008, then Mars until 3 August 2009, and the Moon again from 3 August 2023 to 3 August 2024. These fit only the age he is going on (31, 32 and 47), and at 32, with a remainder of 0, he gets the **eighth** planet, not the birth planet.

So Crowther's dates are followed, and Shway Yoe's remark about 0 is not. Taken literally, his remark would give the birth planet two years running and leave one planet out for ever. His own example comes out right only if "twenty-nine" is the age the man is going on.

Crowther calls this the "minor period lord". Her "major period" is the set of long life periods that the app's Thai art already has, so it stays out of this one.

### 6b. The year's own chart

Burmese Wikipedia says the current Burmese year is also used, to advise people born on each weekday about that year. The steps:

1. Build the seven houses (section 5) from the **current** Burmese year.
2. Find the house that holds the person's weekday number in that chart.

Crowther's year chart for 2008 has Jupiter in Binga, the Sun in Marana, Mercury in Ahtun, Saturn in Thike, Mars in Yaza, Venus in Puti and the Moon in Adipati. Burmese year 1370, which began on 17 April 2008, gives exactly that.

**When it changes.** Crowther writes that the year chart "always changes on January 1". That doesn't fit a Burmese year, and she gives no reason. Choice: change it on Burmese New Year's Day.

## 7. The Burmese lunar calendar

Needed only for good and bad days. All steps are from Yan Naing Aye's article, sections 4 to 8, checked against Irwin's printed table (section 9 below).

### 7a. Months

| No. | Month | Burmese | Days |
|---|---|---|---|
| 1 | Tagu | တန်ခူး | 29 |
| 2 | Kason | ကဆုန် | 30 |
| 3 | Nayon | နယုန် | 29, or 30 in a big leap year |
| – | First Waso (leap years only) | | 30 |
| 4 | Waso (Second Waso in a leap year) | ဝါဆို | 30 |
| 5 | Wagaung | ဝါခေါင် | 29 |
| 6 | Tawthalin | တော်သလင်း | 30 |
| 7 | Thadingyut | သီတင်းကျွတ် | 29 |
| 8 | Tazaungmon | တန်ဆောင်မုန်း | 30 |
| 9 | Nadaw | နတ်တော် | 29 |
| 10 | Pyatho | ပြာသို | 30 |
| 11 | Tabodwe | တပို့တွဲ | 29 |
| 12 | Tabaung | တပေါင်း | 30 |

Day 15 is the full moon. Days 16 to the end are "waning 1" onwards. The last day is the new moon. A year has 354 days, or 384 (little leap year), or 385 (big leap year).

### 7b. Is it a leap year?

For Burmese year `Y`:

1. `ed = (SY × (Y + 3739)) mod LM`.
2. If `ed < (12 − NM) × (SY/12 − LM)`, add `LM` to `ed`.
3. It is a leap year if `ed ≥ LM − NM × (SY/12 − LM)`.
4. If it is, the full moon of Second Waso is `F(Y) = round(SY × Y + MO − ed + 4.5 × LM + WO)`.

| Burmese years | From | NM | WO | Corrections taken from past calendars |
|---|---|---|---|---|
| 1217–1311 | AD 1855 | 4 | −1 | 1263 was a leap year and 1264 was not. `F(1234)` is one day later, `F(1261)` one day earlier |
| 1312 onwards | AD 1950 | 8 | −0.5 | 1344 was a leap year and 1345 was not. `F(1377)` is one day later |

Older years use a 19-year cycle and a longer list of corrections. The app doesn't need them.

Irwin's table, printed in 1909, confirms the exceptions for 1234, 1261 and 1263. The one for 1377 (31 July 2015) is confirmed by holiday lists. **The one for 1344 and 1345 (AD 1982 and 1983) rests on Yan Naing Aye alone.** It changes months only in those two years, and never a birth house.

### 7c. The first day of Tagu

1. Find `P`, the nearest leap year before `Y`.
2. `tagu1(Y) = F(P) + 354 × (Y − P) − 102`.
3. If `Y` is a leap year, take `(F(Y) − F(P)) mod 354`: 30 means a little leap year, 31 a big one. Anything else is a bug.

### 7d. From a date to a Burmese month and day

1. Get the Burmese year `Y` from section 3. The year changes at New Year, not on the first day of Tagu.
2. `n = JDN − tagu1(Y)`. Walk through the months of 7a, taking off each length, until `n` is less than the month's length. The day is `n + 1`.
3. If `n` runs past Tabaung, carry on into "late Tagu" (29 days) and "late Kason" (30 days). These are the days before New Year's Day, still in the old year. For good days, late Tagu counts as Tagu, late Kason as Kason, and both Wasos as Waso.

From 1860 to 2110 this gives every day a month, with no gap or repeat (91,676 days checked).

Leap years since 2000, with big ones marked B: 2001B, 2004, 2007B, 2010B, 2012, 2015B, 2018, 2020, 2023B, 2026B, then by the rule 2029, 2031B, 2034, 2037B, 2039.

### 7e. How far ahead can it be trusted?

A board in Burma decides the real calendar, so future years are an expectation. Ohn Kyaing (1964, quoted by Yan Naing Aye) wrote that leap years can be used only after the government announces them. Yan Naing Aye says the board has published no exact rule for the extra day.

- Treat dates up to the end of 2027 as confirmed. The government has published its 2027 holidays.
- Later dates are "expected". One small line on the page is enough.
- **To do each November:** compare the new official holiday list with the app, and add a correction to 7b if needed. A wrong extra day would move every month's boundary by one day until the next leap year.

## 8. Good and bad days

1. Take the date where the user is and find its Burmese month (7d).
2. Look up the weekday. The day runs from 00:00 to 24:00.

| Months | Good day (Yatyaza, ရက်ရာဇာ) | Bad day (Pyathada, ပြဿဒါး) |
|---|---|---|
| Tagu, Wagaung, Nadaw | Wednesday, Friday | Thursday, Saturday |
| Kason, Tawthalin, Pyatho | Thursday, Saturday | Wednesday, Friday |
| Nayon, Thadingyut, Tabodwe | Tuesday, Thursday | Sunday, Monday |
| Waso, Tazaungmon, Tabaung | Sunday, Wednesday until noon | Tuesday, Wednesday from noon |

Source: [Yan Naing Aye](https://cool-emerald.blogspot.com/2013/12/myanmar-astrological-calendar-days.html). His table has Wednesday as a good day in the last row *and* its afternoon as bad. Splitting it at noon is my reading of the two together.

The app already splits days into good and bad hours, so that Wednesday fits: good 00:00–12:00, bad 12:00–24:00.

**Shway Yoe's older list** has the same bad days in all twelve months. Its good days differ in five (Tagu, Nayon, Thadingyut, Tazaungmon and Tabaung). He also limits both to people *born* on those weekdays, while Yan Naing Aye marks them for everyone. Whether to use that is for `rules.md`.

**Buddhist holy days** come from the same calendar: days 8, 15, 23 and the last day of each month (the same page). These are safe to show as information.

**Left out of the calculation:** the ten or so other kinds of day on that page (Thamanyo, Yatpote, Nagapor and others). Each has one source, and for Thamanyo in Tabodwe his table says Wednesday *afternoon* while his code marks the whole day.

## 9. Test cases

I ran these with my own script, written from the steps above. It is not in the repository; the builder should turn this section into unit tests.

### Published

| # | Case | Expected | Result |
|---|---|---|---|
| 1 | dirah.org: 20 February 1985 | Year 1346, remainder 2. Houses 1 to 7: Moon, Jupiter, Sun, Mercury, Saturn, Mars, Venus | Pass |
| 2 | Crowther: 3 August 1977, Wednesday morning | Mercury in Thike (she gives the house; year 1339 is worked out here) | Pass |
| 3 | Burmese Wikipedia: year 1342, Monday | Adipati | Pass |
| 4 | sharingknowledges.com: remainder 3, Monday | Ahtun | Pass |
| 5 | [thaibabyname.com](https://www.thaibabyname.com/astrology_angkavicha.asp): November 2517 BE (AD 1974) | Remainder 6. Here: year 1336 | Pass |
| 6 | Shway Yoe: Thursday-born, "twenty-nine" | Moon, as the age he is going on | Pass |
| 7 | Crowther: planet of the year, same man | Moon to 3 August 2008, Mars to 3 August 2009, Moon from 3 August 2023 | Pass |
| 8 | Shway Yoe: remainder 0 gives the birth planet | Birth planet | **Fail, on purpose** (section 6a) |
| 9 | Crowther: year chart for 2008 | All seven houses | Pass for year 1370, from 17 April 2008. **Fails from 1 January to 16 April 2008**, on purpose |
| 10 | Irwin 1909, Table I: AD 1859 to 1910, 52 years. First day of Tagu, festival's last day, leap year and its type, July full moon | 52 rows | 51 pass as printed. In 1905 he prints 5 April with weekday Tuesday. Tuesday was 4 April, which is this method's answer, so I count it as a misprint |
| 11 | Irwin, paragraph 44: 18 April 1895, and 6 April 1896 | Tagu waning 10, 1257, and late Tagu waning 10, 1257 | Pass |
| 12 | Irwin, paragraph 44: 14 April 1898 after 13:51 | Year 1260 | Main answer 1259, **differs on purpose**. The second answer gives 1260 |
| 13 | Irwin, paragraph 147: 24 December 1893 | Nadaw waning 2, 1255 | Pass |
| 14 | Yan Naing Aye: 23 May 2012, and 2 August 2012 | Nayon waxing 3, 1374, and the full moon of Second Waso | Pass |
| 15 | Yan Naing Aye, in a comment: year 1350 | 16 April 1988 to 16 April 1989 | Pass |
| 16 | Wikipedia, from the Konbaung chronicle: [King Thibaw](https://en.wikipedia.org/wiki/Thibaw_Min)'s death, 16 December 1916 | Saturday, Nadaw waning 7, 1278 | Pass |
| 17 | The same page: Thibaw's birth, 1 January 1859 | "Wednesday, 10th waxing of Nadaw 1220" | **Fail.** 1 January 1859 was a Saturday. The Burmese date is Wednesday 15 December 1858, so the page contradicts itself. Don't use it |
| 18 | Full-moon holidays 2020 to 2025: Tabaung, Kason, Waso, Thadingyut and Tazaungmon, from the [test file of the python-holidays project](https://github.com/vacanza/holidays/blob/dev/tests/countries/test_myanmar.py) | 30 dates | 30 pass. The project uses the same algorithm, though it also lists government pages as sources |
| 19 | Government list for 2027, [reported on 31 October 2026](https://www.thestar.com.my/aseanplus/aseanplus-news/2026/10/31/myanmar-to-have-34-public-holidays-in-2027-including-nine-day-thingyan-break) | Full moons 22 March, 20 May, 18 July, 15 October (middle of three days), 13 November. New Year inside 10–18 April | Pass, all five full moons |

About Irwin's clock times: this method puts the New Year moment about 9 minutes later than his in all 52 rows. He used Mandalay time, 6 hours 21 minutes ahead of Greenwich, and the modern clock is 6 hours 30 minutes ahead. His printed time for 1910 (6:12:48) breaks his own yearly step. I used 16:22:48, which keeps it.

One more mismatch: [Wikipedia's page on King Bagyidaw](https://en.wikipedia.org/wiki/Bagyidaw) gives 6 April 1809 as Tagu waning 7 of 1171. This method gives the same month and day in **1170**, because the New Year had not come. That period is outside the range below.

For 2015 to 2026 I also read officeholidays.com. Allowing for holidays it lists over several days, it agrees apart from five entries that are a day or a month out: New Year 2019 (18 April), Kason 2018 (29 May), Tazaungmon 2018 (23 November) and 2020 (30 November), and Waso 2025 (10 July). The python-holidays file supports this method for the last two. For 2018, Kason in May would leave too few days before the Waso full moon in July in a leap year. I treat all five as errors in the listing, though I found no second source for New Year 2019 or Tazaungmon 2018.

### Made up

| # | Case | Main answer | Second answer |
|---|---|---|---|
| 20 | 16 April 1990, 08:00, Bangkok (before the moment, 09:21 Burma time) | 1351, Monday, Thike | None |
| 21 | The same day at 10:00 | 1351, Thike | 1352, Puti |
| 22 | The same day, time unknown | 1351, Thike | 1352, Puti |
| 23 | 17 April 1990, 00:05, Bangkok | 1352, Tuesday, Thike | None. Counted from sunrise it is Monday in 1351, which is Thike too |
| 24 | 16 April 1990, 23:30, New York (already 17 April in Burma) | 1351, Monday, Thike | 1352, Puti |
| 25 | 17 April 2019, 01:00, Auckland (still 16 April in Burma, before the moment at 21:26) | 1381, Wednesday, Thike | 1380, Marana |
| 26 | 16 April 2000, 00:10, Bangkok (New Year's Day is the 16th this year) | 1362, Sunday, Adipati | None. Counted from sunrise it is Saturday in 1361, which is Adipati too |
| 27 | 17 April 2035, 12:00, Bangkok (New Year's Day is the 18th) | 1396, Tuesday, Binga | 1397, Ahtun |
| 28 | Wednesday 5 July 1995 at 11:59, at 12:00, and time unknown | Yaza each time. Planet: Mercury, Yahu, and both shown | None |
| 29 | Thursday 6 July 1995, 03:00, Bangkok | 1357, Ahtun | Counted from sunrise it is Wednesday night, Yaza |
| 30 | Going on 8, born on a Sunday | Planet of the year: Venus (the eighth place) | None |
| 31 | Wednesday 5 August 2026 | Second Waso: good until 12:00, bad from 12:00 | None |
| 32 | Sunday 18 June 2023 | First Waso day 1, counts as Waso: good day | None |
| 33 | Saturday 17 June 2023 | Nayon day 30 (big leap year): neither good nor bad | None |
| 34 | 1 January 1900 and 31 December 2100, no time | 1261, Monday, Puti, and 1462, Friday, Binga | None |

## 10. Unknown birth time, and birthplaces elsewhere

**Unknown time.** The house is certain except for a birth on the *atat* day, and apart from the before-sunrise question. For a Wednesday, give the house, leave the birth planet open as "Mercury (morning) or Yahu (afternoon)", and show both planets of the year. Don't put in noon, because noon is exactly where the day splits.

**Born outside Burma.** Use the date and time on the birthplace's own clock for the weekday, for noon and for the calendar date. Don't convert to Burmese time first. None of the sources covers this. It is the ordinary way to count someone's birth weekday, and the app's Thai art does the same. Only the exact New Year moment is compared across time zones (cases 24 and 25).

**Good days outside Burma.** Look up the user's own calendar date in the Burmese calendar.

## 11. Range

- **Births: AD 1900 to 2100.** The year rule matches print for 1859 to 1910 and is fixed arithmetic after that.
- **Good days and lunar dates: AD 1900 to 2100.** Checked against outside records for 1900 to 1910, 2015 to 2025 and 2027. Between 1911 and 2014 they rest on Yan Naing Aye, who says they match past calendars. The printed book he cites, by Tin Naing Toe, runs to Burmese year 1352 (AD 1990).
- Outside the range, show no answer. The older eras have many more corrections, and the festival's date moves by about a day every 60 years.

## 12. What the app already has

| Need | Reuse | Note |
|---|---|---|
| Clock time to a UTC moment | `localToUtc`, `zoneOffsetMinutes` in `src/chart/engine/time.ts` | For the *atat* comparison only |
| Dates, adding days | `src/core/time/date.ts` | |
| Today's date where the user is | `nowIn` in `src/core/time/zone.ts` | |
| Age someone is going on, and 29 February | `runningAge`, `birthdayIn` in `src/sections/birth/ages.ts` | Exactly the age needed in 6a |
| Sunrise at the birthplace | `sunriseMinute` from `suriyayatra`, as `thaiDayStart` in `src/arts/thai/thai.ts` uses it | For the before-sunrise note |
| Unknown time | `input.time === null` on the chart input | |
| Good and bad hours | `src/calendar/gooddays/` | For Wednesday in Waso, Tazaungmon and Tabaung |

**Don't reuse:** `birthWeekday` from `suriyayatra` (its Wednesday changes at 18:00 and its day starts at 06:00 by default), the Thai lunar calendar (its leap years differ from Burma's), or `src/astro/ephemeris.ts` (Burma's calendar uses average lengths, not the real Sun and Moon).

**No new setting.** The day-start choice under "Each art's own way" belongs to the Thai art. For Mahabote, fix midnight and show the sunrise note where it applies.

**New code is small:** the year, the lunar calendar and the table lookups came to about 80 lines in my script. It needs no library. [Yan Naing Aye's own code](https://github.com/yan9a/mmcal) is under the MIT licence; I read it for the corrections and did not run or copy it. If any of it is ever copied, keep his copyright notice.

## 13. What stays uncertain

1. **Births before sunrise.** Two old books point different ways, and no Mahabote teacher's rule was found.
2. **Births on the last festival day.** No Mahabote source says which year to use, apart from dirah.org's fixed 15 April.
3. **The planet of the year** has two sources, and they disagree when the remainder is 0.
4. **Leap years 1344 and 1345** (AD 1982 and 1983) have one source.
5. **Months from 2028 on** can still be changed by the board in Burma.
6. **Refused or not reached:** Frontier Myanmar's article on the calendar, timeanddate.com's holiday pages by year (one page, 2023, did open and agrees), the archived embassy and government holiday pages, and two papers by Gislén and Eade. None is relied on here.

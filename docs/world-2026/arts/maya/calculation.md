# Maya day count: calculation

Written 22 December 2026 for J63. This file covers dates only. What a day, a number or a year means is in `rules.md`.

## The short answer

- **The app's present calculation is right.** `mayaDay()` in `src/sections/small/tzolkin.ts` was run against 36 published day and date pairs from 1722 to 2027. It matches 35. The other is a wrong caption in the source, and the same book gives the right date in its text (see "Printed slips").
- It also matches the 380 days of one printed calendar for 2026 to 2027, sign by sign, and all 102 year starts from 1917 to 2018 in a table from Guatemala's Ministry of Culture.
- Keep the constant 584283. Living highland communities use it, and published dates from eleven of them fit it.
- The app needs new sums for the 13-day group and the 365-day year. They are below, ready to build.

## Choices made

| Question | Choice | How sure |
|---|---|---|
| Which correlation | 584283 | Sure |
| When the day changes | Midnight on the clock, at the place of birth | Sourced, but communities differ. Show a note to people born after dark |
| When the 365-day year starts | The K'iche' way: 1 Kej on 18 February 2026 | Sourced. Other communities start on other days |
| Birth time not known | Same answer, from the date alone | Our choice |
| Born outside Guatemala | Use the local date there. Don't convert to Guatemalan time | Our choice. No source found |
| Range | 1583 onwards | Checked on published dates from 1722 to 2028 |

## Sources opened

| Short name | Source |
|---|---|
| **Akker** | [Paul van den Akker, *Time, History and Ritual in a K'iche' Community*, Leiden, 2018](https://hdl.handle.net/1887/61632). Whole thesis, from the university's own files |
| **Garay and Xoyon** | [Alejandro Garay and Igor Xoyon, *Armonización de los calendarios mayas*, Ministry of Culture and Sports, Guatemala, 2016](https://mcd.gob.gt/wp-content/uploads/2017/02/Armonizacion-Maya.pdf). They collect dates written down by earlier fieldworkers: Lincoln, La Farge, Oakes, Burkitt, Grollig. I read those only through them |
| **Tedlock** | [Barbara Tedlock, *El tiempo y los mayas del altiplano*](https://popol-mayab.org/wp-content/uploads/2017/10/barbara-tedlock-el-tiempo-y-los-mayas-del-altiplano.pdf), the Spanish edition of *Time and the Highland Maya*. The region report couldn't find an open copy |
| **ALMG** | [Calendars of the Academy of Maya Languages of Guatemala](https://almg.org.gt/calendario/): Sakapulteko, Tz'utujil, Kaqchikel, Poqomchi' and Chuj for 2026, Akateko for 2027 to 2028 |
| **AGN** | [State news agency, January 2025](https://agn.gt/pueblos-originarios-celebran-el-waqxaqib-batz-el-ano-nuevo-maya/) |
| **Rex We** | [Comunidad Rex We](https://comunidadrexwe.wordpress.com/calendario-maya/), a Maya organisation |
| **Prensa** | [Prensa Comunitaria, February 2026](https://prensacomunitaria.org/2026/02/umal-chee-el-relevo-del-tiempo-y-la-defensa-de-la-democracia-en-el-ano-nuevo-maya-2026/) |
| **Weeks** | Weeks, Sachse and Prager, *Maya Daykeeping*, 2013, as quoted in a note in [Wikipedia](https://en.wikipedia.org/wiki/Mesoamerican_Long_Count_calendar). The book itself wasn't opened |

Sacredroad.org (Saq' B'e) dropped the connection and the Smithsonian's date converter refused it, so neither is used. The app's own test quotes Saq' B'e for 8 B'atz'; the ALMG gives the same day for 22 June 2026.

## The steps

Everything uses whole numbers. `mod(a, n)` is the remainder that is never negative: `((a % n) + n) % n`.

### 1. Day number

```
J = dayNumber(year, month, day) + 2440588      (Gregorian date, Julian day number)
s = J - 584283                                 (days since 4 Ajaw, 11 August 3114 BC)
```

`dayNumber` is the one the app has. Never build `J` from a clock time, because a time zone could then move the date.

### 2. Day number and name

```
number = mod(s + 3, 13) + 1       1 to 13
sign   = mod(s + 19, 20)          0 to 19
```

Order of the signs, as `DAY_SIGNS` has them. Thai spellings are the app's own.

| | | | | |
|---|---|---|---|---|
| 0 Imox อิโมช | 1 Iq' อิก | 2 Aq'ab'al อักอาบัล | 3 K'at กัต | 4 Kan กัน |
| 5 Kame กาเม | 6 Kej เกฆ | 7 Q'anil กานิล | 8 Toj โตฆ | 9 Tz'i' ซี |
| 10 B'atz' บัตซ์ | 11 E เอ | 12 Aj อาฆ | 13 I'x อีช | 14 Tz'ikin ซีกิน |
| 15 Ajmaq อาฆมัก | 16 No'j โนฆ | 17 Tijax ติฆัช | 18 Kawoq กาโวก | 19 Ajpu อาฆปู |

Starting the list at Imox is only for the sum. Many Guatemalan lists start at B'atz', and the page may show either.

### 3. The 13-day group

The number 1 starts a period of 13 days (Akker, chapter I, "A trecena cycle"). So:

```
firstDay = J - (number - 1)
leader   = 1 + sign number mod(sign - (number - 1), 20)
place    = number                 1st to 13th day of the group
lastDay  = firstDay + 12
```

There are 20 groups in a round of 260 days. Naming a group after its first day is the usual scholarly habit; I found no opened highland source that reads a person by it. Whether to show it is for `rules.md` to say.

### 4. The 365-day year and its bearer

The year has 365 days and no leap day, so its start slips back one day in our calendar about every four years. It is named after its first day, called the Mam or year bearer.

```
dayOfYear = mod(s + 23, 365)      0 on the first day, 364 on the last
yearStart = J - dayOfYear
bearer    = number and sign of yearStart   (step 2)
nextStart = yearStart + 365
```

- The 23 comes from published starts, such as 21 February 2015 = 3 E (Akker) and 2 March 1977 = 4 Iq' (Tedlock).
- The bearer can only be Kej, E, No'j or Iq', in that order. The number goes up by one each year and 13 goes back to 1. Test this for every year.
- The last five days before the start have `dayOfYear` 360 to 364.
- The same bearer returns after 52 × 365 = 18,980 days. That is about 13 days short of 52 of our years: 1 Kej starts on 18 February 2026 and again on 5 February 2078.

**Always work out the start from the sum.** "18 February" is right only for 2025 to 2028.

| Starts | Bearer | Starts | Bearer |
|---|---|---|---|
| 21 February 2015 | 3 E | 18 February 2025 | 13 Iq' |
| 21 February 2016 | 4 No'j | 18 February 2026 | 1 Kej |
| 20 February 2017 | 5 Iq' | 18 February 2027 | 2 E |
| 20 February 2018 | 6 Kej | 18 February 2028 | 3 No'j |
| | | 17 February 2029 | 4 Iq' |

The 2015 to 2018 rows and 2026 are published. The rest are my sums.

**29 February.** It is an ordinary day with its own number and name. The year can start on it: 29 February 1984 is 11 No'j (published). When the start falls before 29 February, as in 2016, the slip shows only in the next year. Akker says this in words and the sum does it without a special case.

### 5. When a person's day comes round

With `B` the person's day number and `T` today's:

```
wait    = mod(B - T, 260)
today   = (wait == 0)             today is their day
next    = T + wait, or T + 260 if wait is 0
rounds  = floor((T - B) / 260)    full rounds completed, only when T >= B
```

`nextMayaDay()` gives the same `next`; I compared 3,000 birth dates. **One gap in the present page:** it always looks for a date after today, so on the day itself it names one 260 days off and doesn't say "today is your day". Add that line.

The next 8 B'atz' after 22 December 2026 is 9 March 2027, which the ALMG's Akateko calendar also shows.

## Correlation: which day is today

| Constant | 18 January 2025 | Who uses it |
|---|---|---|
| **584283** | 8 B'atz' | The communities below |
| 584285 | 6 Toj | Some scholars, for ancient lowland dates. I found no living community |

AGN reported 8 B'atz' being celebrated on 18 January 2025, so 584285 is wrong for this art. Dates that fit 584283 come from these communities:

- **K'iche'** (1722, 1927, 1977, 2014, 2015), **Ixil** (1939), **Mam** (1937, 1947), **Popti'** (1927), **Q'anjob'al** (1932), all in Garay and Xoyon, Tedlock or Akker
- **Sakapulteko, Tz'utujil, Kaqchikel, Poqomchi', Chuj, Akateko**, on the ALMG calendars

That makes eleven, with one caution. In Garay and Xoyon's table the Popti' (1927), Q'anjob'al (1932) and Akateko (1939) dates were recorded with the next day's name. The authors explain this by the day changing at nightfall (see below). Read as daytime dates, those three are one day out, so they are weaker evidence than the rest. The ALMG's Chuj and Akateko calendars fit without any shift.

For the earliest check, the *Memorial de Sololá* gives 10 September 1541 (old Julian calendar) as 2 Tijax, cited in Garay and Xoyon. It fits when the date is treated as Julian.

Dreamspell and "13 Moon" calendars are a different, modern count. Don't offer them as a setting.

## When does the day start?

The sources don't agree, and Garay and Xoyon say so on page 10: some celebrate at dawn, some at dusk and some at midnight.

| Start | Who says so |
|---|---|
| **Midnight** | Akker on Momostenango: the day "begins at 12 o'clock at midnight", though celebrations begin at sunset the day before and the day seems to come in gradually. Tedlock, also on Momostenango: the new year's Mam enters at midnight |
| **Nightfall** | Garay and Xoyon argue for this in all communities, from ancient inscriptions and from Lincoln's Ixil notes of 1939 to 1940. AGN says the 8 B'atz' ceremony starts at nightfall on the day before |
| **Sunrise** | Only for the 365-day year, and only as Garay and Xoyon's view. They don't use it for the 260-day count |

Tedlock adds that a daykeeper reading a dream from the night doesn't ask whether it came before or after midnight. He asks both days, because one hands the dream to the other.

**Choice: midnight.** It is what the two studies of living K'iche' practice record. It also fits the printed calendars, which put one Maya day on each date, and the app already does it.

The two rules disagree only for births **between dark and midnight**. From midnight to sunset they give the same day.

### Births near the change of day

- **Midnight to sunset:** one answer, no note.
- **Sunset to 23:59:** the main answer stays the day of the date. Add a note with the next day's number and name: "You were born after dark. Some Maya communities start the next day at nightfall, and would call yours 9 E."
- For sunset, use the birth place and `sunTimes()` in `src/astro/ephemeris.ts`, searching from local noon on the birth date. If the place has no coordinates or the sun doesn't set that day, use 18:00. Garay and Xoyon give about six in the evening for Guatemala.
- 00:00 belongs to the new date. A birth recorded as 24:00 has to be entered as 00:00 on the next date.
- Never average or mix the two days. Work out the 13-day group, year and next return from the main day.
- A person born after dark on the eve of a new year stays in the old year. The note may name the day only.

### Birth time not known

Give the full answer from the date. Under "Details", say: "If you were born after dark, some communities would count the next day, [number and name]." Don't use the form's 12:00 as if it were a real time.

## Born in another time zone

Use the date on the clock where the person was born, including summer time. The person's place decides, as it does for a birthday.

I found no Maya source on births abroad, so this is our choice. Converting to Guatemala would change many answers. Someone born in Bangkok at 08:00 on 22 June 2026 gets 8 B'atz' from the local date. In Guatemala it was still 21 June, 19:00, which is 7 Tz'i'.

**Today.** The app's `todayYmd()` always uses the date in Thailand. The Maya page can keep to that so it agrees with the other pages, but a reader in Europe or America will see tomorrow's day for part of the evening or afternoon. If the app later uses the reader's own date, this page should follow.

## Range

- **1583 to 9999** works, the same range as the almanac (`MIN_YEAR` and `MAX_YEAR` in `src/core/almanac/days.ts`). The app and my separate sum agree on every day from 1583 to 2199.
- Published dates cover 1722 to February 2028.
- Before 15 October 1582 dates in books are usually Julian. Don't accept them without converting. Countries that changed later have the same trouble: a British date before 14 September 1752 or a Russian one before 14 February 1918 has to be turned into the Gregorian date first.
- Birth dates later than today should give the day but no count of rounds.

## Other communities start the year on other days

| Community | Start in 2026 or 2027 | Bearer | Source |
|---|---|---|---|
| K'iche', Mam | 18 February 2026 | 1 Kej | Rex We, Prensa |
| Sakapulteko, Tz'utujil | 18 February 2026 | 1 Kej | ALMG |
| Chuj | 19 February 2026 | 2 Q'anil | ALMG |
| Poqomchi', Q'eqchi', Achi | 30 March 2026, 40 days later | 2 Kej | ALMG (Poqomchi'), Rex We |
| Akateko | 14 February 2027 | 11 Q'anil | ALMG |

- Garay and Xoyon list the Q'anjob'al and Popti' with the Chuj. Their bearers are Aq'ab'al, Q'anil, Aj and Tijax, always one day after the K'iche' ones.
- The Akateko calendar is odd. One day after the K'iche' start would be 19 February 2027 = 3 Aj, and the Chuj calendar's closing days lead to that date. The Akateko one starts five days sooner. I can't tell whether that is a local rule or a printing choice, so don't build a setting on it.

**For the page:** use the K'iche' start and say whose it is. A line under "Details" can say that others start a day or 40 days later. Don't say "the Maya New Year" as if there were one.

Every community in this table has the same 260-day count. Only the start of the 365-day year differs.

## Test cases

"Published" means the source gives that date and that day. "Made up" means the date is mine and only the rule is sourced. Day changes at midnight unless the row says otherwise.

### Published: day name and number

| # | Date | Expected | Source | App |
|---|---|---|---|---|
| 1 | 9 December 1722 | 8 Kej | Weeks | Pass |
| 2 | 10 June 1927 | 2 Kawoq | Burkitt, in Garay and Xoyon | Pass |
| 3 | 18 April 1958 | 1 Toj | Grollig, in Garay and Xoyon | Pass |
| 4 | 15 March 1977 | 4 Tz'ikin | Tedlock, table 4 | Pass |
| 5 | 31 March 1977 | 7 B'atz' | Tedlock, table 4 | Pass |
| 6 | 28 February 2014 | 9 I'x, in the year 2 Kej | Akker, appendix A | Pass |
| 7 | 15 May 2014 | 7 Tz'i' | Akker, chapter I | Pass |
| 8 | 31 January 2015 | 8 B'atz', in the year 2 Kej | Akker, chapter I | Pass |
| 9 | 27 April 2015 | 3 No'j | Akker, chapter III | Pass |
| 10 | 18 January 2025 | 8 B'atz' | AGN | Pass |
| 11 | 1 January 2026 | 5 Kawoq | ALMG, Kaqchikel | Pass |
| 12 | 22 June 2026 | 8 B'atz' | ALMG, Sakapulteko and Tz'utujil | Pass |
| 13 | 5 January 2027 | 10 Q'anil | ALMG, Chuj | Pass |
| 14 | 9 March 2027 | 8 B'atz' | ALMG, Akateko | Pass |

### Published: the year changes

The app has no year sum yet. These passed in my script, and the app's day function gives the same number and name for each first day.

| # | Date | Expected | Source |
|---|---|---|---|
| 15 | 3 May 1722 | Year 9 Kej starts | Garay and Xoyon, from the K'iche' calendar of 1722 |
| 16 | 12 March 1937 | Year 3 Iq' starts | Garay and Xoyon (Mam) |
| 17 | 12 March 1939 | Year 5 E starts | Lincoln, in Garay and Xoyon (Ixil) |
| 18 | 10 March 1947 | Year 13 E starts | Garay and Xoyon, from Oakes (Mam). Oakes gave E; they worked out the 13 |
| 19 | 2 March 1977 | Year 4 Iq' starts | Tedlock |
| 20 | 1 March 1980 | Year 7 No'j starts, the day after 29 February | Garay and Xoyon's table |
| 21 | **29 February 1984** | Year 11 No'j starts on the leap day | Garay and Xoyon's table |
| 22 | 28 February 1985 | Year 12 Iq' starts, one day sooner | Garay and Xoyon's table |
| 23 | 25 February 2000 | Year 1 No'j starts; 13 has gone back to 1 | Garay and Xoyon's table |
| 24 | 21 February 2015 | Year 3 E starts; 20 February is still 2 Kej | Akker |
| 25 | 21 February 2016 and 20 February 2017 | Years 4 No'j and 5 Iq' start | Akker for the dates, Garay and Xoyon's table for the names |
| 26 | 18 February 2026 | Year 1 Kej starts; the year before was 13 Iq' | ALMG, Prensa |

Garay and Xoyon's table (page 35) is partly a calculation of theirs, tied to the dates that fieldworkers recorded. Rows 20 to 23 test the sum; they don't show that someone celebrated on that day.

### Published: after dark

| # | Date and time | Main answer | Note says | Source |
|---|---|---|---|---|
| 27 | 26 November 1939, at night | 4 B'atz' | 5 E | Lincoln, in Garay and Xoyon |
| 28 | 25 November 1940, at night | 5 Ajmaq | 6 No'j | Lincoln, in Garay and Xoyon |

### Made up

| # | Case | Expected |
|---|---|---|
| 29 | Born 1 January 1990 | 12 Tz'i'. Group: 12th day of 1 Kawoq, 21 December 1989 to 2 January 1990. Year 3 Iq', from 27 February 1989. Next after 22 December 2026: 7 January 2027. Full rounds: 51 |
| 30 | Born 15 April 1994 | 4 Tz'ikin. Group: 4th day of 1 E, from 12 April. Year 8 Kej, from 26 February. Next: 12 January 2027 |
| 31 | Born 29 February 2000 | 5 Imox. Group: 5th day of 1 No'j, from 25 February. Year 1 No'j. Next: 19 March 2027 |
| 32 | Born 28 February 1984 | 10 Ajmaq, last day of year 10 E, which began on 1 March 1983 |
| 33 | Born 17 February 2027 | 1 B'atz', last day of year 1 Kej. First day of its own 13-day group |
| 34 | Born 18 February 2027 | 2 E, first day of year 2 E |
| 35 | Today is 22 December 2026 and the birth date is the same day | 9 I'x. "Today is your day"; next 8 September 2027; 0 rounds |
| 36 | Born in Bangkok, 22 June 2026, 08:00 | 8 B'atz', no note |
| 37 | Born in Guatemala City, 22 June 2026, 23:30 | 8 B'atz', with a note naming 9 E |
| 38 | Born in Guatemala City, 23 June 2026, 00:10 | 9 E, no note |
| 39 | Born 22 June 2026, time not known | 8 B'atz', with the general line about births after dark |

### Printed slips: don't use as tests

- Akker, figure 22: the caption puts 8 B'atz' on **29** January 2015. That day is 6 Toj. The text of the same chapter gives 31 January, which is right.
- Akker, chapter III: if 1 March is 2 E', the text says 28 March is 4 Ajpu. It is 3 Kawoq, and 4 Ajpu is the 29th. Source check 3 found this one.

## Checks run

- A second date sum, written without the app's code, against `mayaDay()` for every day from 1583 to 2199: no difference.
- The 36 published day and date pairs: 35 match, and the miss is the figure 22 caption.
- The 102 rows of Garay and Xoyon's year table: all match, date, number and name.
- The Sakapulteko calendar, read from the PDF text: 380 days from 18 February 2026 to 4 March 2027, every date, weekday and sign right. Its numbers are drawn as dots and bars, so I checked only a few by eye.
- Tedlock's table for March 1977 was checked at the dates listed above.

The after-dark note wasn't run for real places, since the app doesn't have it yet.

## Still uncertain

1. Whether most daykeepers today would give a baby born at nine in the evening that date's day or the next. No source I opened answers it for births. The note covers both.
2. Whether a daykeeper would use the local date for someone born far from Guatemala.
3. Why the Akateko calendar starts its year on 14 February 2027.
4. The fieldworkers' dates from 1927 to 1958 come through Garay and Xoyon. The original books weren't opened.

The year's secretary isn't calculated here, since `rules.md` leaves it out.

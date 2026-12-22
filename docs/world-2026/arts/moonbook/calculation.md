# Moon book: calendar and calculation

Written 22 December 2026 for J60, by the calendar and calculation expert. This file says how to get from a date to a moon day, a phase or an unlucky date. What each day means is in `rules.md`.

"Opened" means I read the page or file for this report. "Our choice" means no source settles it.

## 1. Decisions in short

| Question | Decision | Basis |
|---|---|---|
| How to count the moon day | The church's epact table, in its Gregorian form, which is still printed in the Roman Martyrology | The medieval method, corrected for the modern calendar. Published test cases exist |
| When the moon day starts | At sunset, on the evening before | Two medieval sources (section 3) |
| Born after sunset | The next date's number | Follows from the evening start |
| Birth time unknown | The date's daytime number, with the next one named beside it | Our choice |
| Time zone | The date, clock and sunset of the birth place. Never convert the date to another zone | Our choice. The table takes only a date |
| 29-day months | There is no day 30; day 1 follows day 29 | The table |
| 29 February | Same number as 28 February | The Martyrology rule as set out by the 2026 paper (section 2) |
| Lithuanian and Latvian phase | The real sky, at the moment of birth | People there looked at the Moon |
| Hesiod | The same moon day, in three tens | Two translators (section 5) |
| Unlucky dates | Same day and month in today's calendar, never shifted by 10 to 13 days | Our choice (section 6) |

The app shows one moon day for the medieval book and Hesiod. The Baltic card uses the real phase and shows no day number.

## 2. The day of the moon for a date

**Input:** a Gregorian date, year 1583 or later (the app's lowest year). **Output:** 1 to 30, the number for the daytime of that date.

All divisions below round down. `mod` always gives 0 or more.

1. Golden number: `G = year mod 19 + 1`.
2. Century number: `C = floor(year / 100) + 1`.
3. Epact: `E = (11×G − floor(3×C/4) + floor((8×C+5)/25) + 27) mod 30`. This is the moon's age on 1 January, less one.
4. Day of the year, starting from 0 on 1 January and **always counted as in a 365-day year**: `N = (days before the month in a common year) + day − 1`. For 29 February use `N = 58`, the same as 28 February.
5. Let `g(x) = (x + floor(x/59)) mod 30 + 1`.
   - If `E < 25`, or `E = 25` and `G ≥ 12`: `age = g(E + N)`.
   - Otherwise: `age = g(E + N + 29)`, plus 1 if `N + E < 30`.
6. January only: `J = (E − E of the year before) mod 30 − 11`. If `J` isn't 0 and `day ≤ 30 − E`, take `J` off the age. If the result is 0 or less, add 30.

Steps 1 to 6 are the "fully corrected" version in H. Fukś's 2026 paper on the ecclesiastical moon ([arXiv 2601.00474](https://arxiv.org/abs/2601.00474), opened in full), which works from the 1942 Missal and Breviary and the 1948 Martyrology. Step 6 is his addition. The Martyrology has its own version for years with golden number 1, giving the same result in 2014 and 2033. Step 6 also mends January 1700 and January 2200, and correctly leaves January 1900 alone.

```ts
const CUM = [0, 31, 59, 90, 120, 151, 181, 212, 243, 273, 304, 334]
const mod = (a: number, n: number) => ((a % n) + n) % n
const golden = (y: number) => mod(y, 19) + 1
const epact = (y: number) => {
  const C = Math.floor(y / 100) + 1
  return mod(11 * golden(y) - Math.floor((3 * C) / 4) + Math.floor((8 * C + 5) / 25) + 27, 30)
}
const g = (x: number) => ((x + Math.floor(x / 59)) % 30) + 1
/** The church moon day (1 to 30) of a Gregorian date's daytime. */
export function moonDay(y: number, m: number, d: number): number {
  const E = epact(y), N = m === 2 && d === 29 ? 58 : CUM[m - 1] + d - 1
  let age = E < 25 || (E === 25 && golden(y) >= 12) ? g(E + N) : g(E + N + 29) + (N + E < 30 ? 1 : 0)
  const J = mod(E - epact(y - 1), 30) - 11
  if (J !== 0 && m === 1 && d <= 30 - E) { age -= J; if (age <= 0) age += 30 }
  return age
}
```

**Worked example (made up).** 12 August 1990: G = 15, C = 20, so E = (165 − 15 + 6 + 27) mod 30 = 3. N = 212 + 11 = 223. g(226) = (226 + 3) mod 30 + 1 = **20**. This agrees with the regional report and source check 2.

**Checks run:**

- I built the printed calendar of epact labels separately, day by day, and compared it with steps 1 to 5 for every date from 1583 to 2299. **No differences.**
- Easter taken from these moon days (the Sunday after day 14, on or after 21 March) was compared with the standard Easter formula for 1583 to 2299. **All 717 years agree**, including 1954 and 2049. The two misses in the earlier reports came from leaving out the special epact 25, which step 5 includes.
- From 1900 to 2099 the number never skips or repeats, except on 29 February. There are 1,210 months of 29 numbers and 1,264 of 30.

**29 February.** Because its number is held, a 30-number month can last 31 calendar days in a leap year. The older Roman custom doubled 24 February instead, so an old hand count may be one lower or higher from 24 to 28 February in a leap year. We follow the paper.

## 3. Why this count

### What the medieval books used

- The Old English texts in Cockayne's volume 3 give the epact rule and rules for moving the moon's age from one year to the next ([Internet Archive text](https://archive.org/download/LeechdomsWortcunningStarcraftV3/LeechdomsWortcunningStarcraftV3_djvu.txt), pp. 227 to 229 and the section "On epacts and the lunar cycle", opened).
- In the same volume, the treatise on astronomy (pp. 265 to 267) sets the two ways of counting against each other: "the laymen will have the moon be according as they see it, and the learned hold of it by the aforesaid distinction". The learned rule is that the moon changes its age in the evening. If the sun "renews" it before evening, it counts as new straight after sunset. If that happens after sunset, it isn't new until the next evening.
- K. Cap's thesis says the day for a moon book was probably found from tables of the moon's age, which stand beside these texts in the manuscripts ([PDF](https://repository.uwtsd.ac.uk/id/eprint/3798/1/Cap_K_MA_Thesis.pdf), pp. 34 to 35, opened).
- The Irish *Annals of Ulster* give the moon's age on 1 January for many years. I compared the entries I could read by script with the medieval table, `(11 × (year mod 19) + 9) mod 30`. For the 1000s, 51 of 54 match exactly; for the 1100s, 42 of 42 ([CELT edition](https://celt.ucc.ie/published/G100001A.html), opened). Scholars say many of these notes were added later, so this shows what the table gave, not what someone observed that night.

So the books' readers used a table. Ordinary people may have gone by the crescent.

### The three counts compared

I compared every date from 1900 to 2099, which covers 2,476 new moons, with `astronomy-engine`, the library the app already uses.

- **Church table:** section 2.
- **Astronomical, evening rule:** day 1 is the first daytime after the first sunset following the exact new moon. This is the learned medieval rule applied to the real sky.
- **First crescent:** day 1 is the daytime after the first evening when the crescent could be seen, by Yallop's visibility test with "visible in perfect conditions" as the limit. The formula is from memory, so treat these figures as estimates.

How far each count is from the church table, as a share of dates:

| | 2 or more behind | 1 behind | Same | 1 ahead | 2 or more ahead |
|---|---|---|---|---|---|
| Evening rule, Rome | 0.1% | 13.1% | **56.2%** | 29.0% | 1.6% |
| Evening rule, London | 0.1% | 11.7% | **54.9%** | 31.4% | 2.0% |
| Evening rule, Bangkok | 0.7% | 22.6% | **58.0%** | 18.3% | 0.3% |
| First crescent, Rome | 21.9% | 55.7% | 21.3% | 1.0% | 0 |
| First crescent, Bangkok | 20.8% | 58.6% | 20.3% | 0.3% | 0 |

The table and the sky are within one day of each other on about 98% of dates or more. The crescent usually runs one day behind the table. If day 1 is simply the civil date of the exact new moon, as in the Chinese calendar, the number is the same on only about 5% of dates at Rome and 13% at Bangkok. It is usually one or two ahead.

**The old table against the old sky.** This is measured on 22 March, the date the epact is defined for, using London sunset:

| Years | Medieval (Julian) table compared with the evening rule |
|---|---|
| 990 to 1066 | About 1.3 days behind on average; behind in 95% of years |
| 1400 to 1449 (John Metham's time) | About 2.6 days behind; behind every year |
| 1900 to 2099, if still used | About 4.5 days behind; 3 to 6 days |

A reader in 1449 was therefore already two or three days behind the real Moon. The 1582 reform mended this.

### The choice

Use the **Gregorian epact table**.

1. It is the medieval method in its repaired form. The old Julian table would give a number that disagrees with the Moon by four or five days.
2. It gives one answer for a date everywhere. The astronomical and crescent counts change with the place, and the crescent also with the weather and the formula.
3. It can be checked against published numbers. I have no published test case for either of the other two in this art.
4. It lands on the learned evening rule more often than on any other day, so it can be compared with the sky.

**What to tell the reader:** "This is the church calendar's moon day. A moon app may be a day or two different." The Western art's moon phase, the Thai calendar and this number shouldn't be expected to match.

## 4. From a birth to a moon day

### When the day starts

Source check 2 called the evening start a choice, because it rests on one copy: the Wellcome moon book's "that day or the night before" ([SELIM 22](https://reunido.uniovi.es/index.php/SELIM/article/download/13304/12039/28096)). There is a second source. The Old English treatise quoted in section 3 says that the moon "ever since in evening changeth its age", and that it is reckoned new "after sunset". It is a general rule for the moon's age, not a line in a moon book, but it comes from the same tradition. I would keep the evening start and call it sourced.

"Evening" is taken as **sunset**, since the treatise names it.

### Steps

Let `D` be the birth date on the birth place's clock.

1. Find the sunset that follows local noon on `D`, and the one that follows local noon on `D − 1`. Local noon is `12:00 UTC − longitude ÷ 15` hours on that date. Search from noon, not midnight.
2. If the place is unknown, or the Sun doesn't set within 18 hours of that noon, use 18:00 on the clock.
3. Then:
   - before the sunset of `D − 1` (only possible just after midnight in the far north or south): `moonDay(D − 1)`
   - before the sunset of `D`: `moonDay(D)`
   - at or after the sunset of `D`: `moonDay(D + 1)`

A birth at 02:00 takes its own date's number, since the change happened the evening before.

**Close to sunset.** Within 15 minutes either side, show the chosen number and say the other is possible. Birth times are often rounded. The 15 minutes is our choice.

**Birth time unknown.** Use `moonDay(D)` and add: "Born after sunset? Then it's day X." Averaged over a year, about 25% of the 24 hours lies between sunset and midnight, both at Bangkok and at London. On the app's page the second number should be one tap away. Don't blend the two readings.

**The birth-time settings.** The Bazi choices for sun time and 23:00, and the Thai day start, don't apply here. Use the clock time and the real sunset. In HANDOVER's "How each art counts the birth time", this art needs a new line and no setting.

**Today, Calendar and Good days.** A date cell shows `moonDay(date)`. On Today, before sunset show `moonDay(today)`, with "from this evening: day X"; after sunset show the next number. Use the reader's chosen place, or 18:00 if there is none.

**Time zones.** A person born in London on 12 August is read from 12 August, even if it was already 13 August in Bangkok. Two people born at the same instant in different places can have different numbers. The church count works that way.

**Calendar change.** The app reads every birth date as Gregorian. A date from an old Julian record must be converted first: add 10 days up to 28 February 1700, 11 to 28 February 1800, 12 to 28 February 1900, then 13 (all by the Julian record's date). Britain used the Julian calendar until 2 September 1752 and Russia until 31 January 1918 (both from general knowledge). The app needn't convert, but a help line is worth having if someone enters a very old date.

### Months of 29 days

- After day 29 comes day 1. Nobody is born on day 30 of a short month, and no reading for day 30 is moved elsewhere. This is our choice for the moon book; the books opened give a day 30 and don't say what happens without one.
- Day 30 comes up in about half the months, so on 1.7% of dates; every other day is about 3.4%.
- Hesiod is different: see below.

## 5. Hesiod's days

Use the moon day from sections 2 to 4. Hesiod's month started with the new moon ([note at Theoi](https://www.theoi.com/Text/HesiodWorksDays.html)). Greek months are usually said to have begun at the visible crescent, which would run about a day behind our number (section 3). Using one number for the page is **our choice**.

I opened two more translations: A. W. Mair's of 1908, with notes ([Internet Archive](https://archive.org/details/hesiodpoemsandf01mairgoog)), and Gregory Nagy's, which quotes M. L. West's commentary ([Center for Hellenic Studies](https://chs.harvard.edu/primary-source/hesiod-works-and-days-sb/)). This removes the "only one source" problem in source check 2.

**The three tens** (Mair's note):

| Hesiod's words | Moon days |
|---|---|
| the first, or waxing | 1 to 10 |
| the middle | 11 to 20 |
| the waning | 21 to 30 |

"Middle fourth" is 14 and "middle sixth" is 16. He also counts straight on: "the thirteenth of the waxing month" is 13.

| Phrase | Read as | Why, and who disagrees |
|---|---|---|
| "fifth days" | **5, 15, 25** | Mair writes "presumably 5, 15, 25". The poem only says "fifth days" |
| "the first sixth", "the first ninth" | 6, 9 | No dispute |
| "the great twentieth" | 20 | No dispute |
| the fourth "of the ending month" | **24** | Mair lists 24. Later Athenians counted the last ten days backwards, which would give 27 in a 30-day month. Mair thinks Hesiod probably didn't |
| the fourth after the twentieth | **24** | Mair and Evelyn-White. Nagy alone reads it as 21 |
| "thrice-nine" | **27** | Nagy and Evelyn-White. Mair notes that editors differ between 27 and 29 |
| the thirtieth | **the last day of the month** | See below |

**Short months.** West, quoted by Nagy, says the last day was called the thirtieth in both kinds of month, and in a short month the day before it was the one left out. So when the moon day is 29 and the next date's number is 1, Hesiod's name for it is **30**. Test: `moonDay(D) === 29 && moonDay(D + 1) === 1`. In a full month, 29 is 29 and has no line.

**Birth days named:** 6, 9, 10, 14, 16 and 20. For every other day return nothing. Days 24 (better in the morning) and 19 (better later in the day) are advice for work, not birth lines.

## 6. The 24 unlucky dates

### The table

| Month | Days | Month | Days |
|---|---|---|---|
| January | 1, 25 | July | 13, 22 |
| February | 4, 26 | August | 1, 30 |
| March | 1, 28 | September | 3, 21 |
| April | 10, 20 | October | 3, 22 |
| May | 3, 25 | November | 5, 28 |
| June | 10, 16 | December | 7, 22 |

The test is `day` and `month` in this list. No birth time, place or moon is needed.

**Where it comes from.** The Old English list (Cockayne, vol. 3, p. 153, reopened) names the first day forwards and the second backwards from the month's end, counting the last day as one. In a month of `L` days, "the nth before the end" is `L − n + 1`: January, seventh, is 31 − 7 + 1 = 25. I worked out all twelve again and 23 of 24 dates match. The other is July: the Old English says the **12th**, while [Wikipedia](https://en.wikipedia.org/wiki/Egyptian_days) says the **13th**.

**July.** Keep 13 for now, since the master may have a better list. If `rules.md` picks 12, follow it. Don't mark both.

**A one-day wobble.** Ælfwine's Prayerbook glosses "the seventh from the end" of January as "the seventh kalends of February", which is 26 January (Cap's thesis, p. 34). Counting the last day as one gives 25. The medieval copies weren't consistent.

**Leap years.** "The third before the end" of February is the 26th in a common year and would be the 27th in a leap year. Use **26 February every year**. Our choice, as the fixed lists print it.

### Julian to Gregorian

The lists belong to a printed calendar: "the first day in March", not a day of the Sun or Moon. When a country changed calendar, its people went on saying 1 March for the new 1 March. So **keep the same day and month and shift nothing**. No source opened says what owners of these lists did in 1582 or 1752, so this is our choice.

For information only: a medieval 22 December in the Julian calendar would fall on 4 January in ours today.

### When it starts and what it covers

- Treat the mark as the civil date, midnight to midnight, at the reader's place. This is our choice. The evening rule is for the moon and doesn't apply here.
- The Old English list warns only against medicine and bloodletting. An 11th-century book, Ælfwine's Prayerbook, adds journeys, planting vines and harvesting (Cap's thesis, notes to the table of prognostics, p. 33). That is the first scholarly support found here for anything wider. "Begin nothing" still rests on Wikipedia for these dates.
- **A different list, easy to mix up.** Cockayne (vol. 3, about p. 225) also gives two *moon* days for each calendar month "in which whatever is begun will never reach completion": January moon days 3 and 4, February 5 and 7, March 6 and 7, April 5 and 8, May 8 and 9, June 5 and 17, July 3 and 13, August 8 and 13, September 5 and 9, October 5 and 15, November 7 and 9, December 3 and 12. The master should decide whether to use it. If used, test the calendar month of the date together with `moonDay(date)`, and keep it apart from the 24 dates.

## 7. The Lithuanian and Latvian phase

Vaiškūnas ([*Folklore* 32](https://www.folklore.ee/folklore/vol32/moon.pdf), pp. 159 to 164 and 170 to 171, reopened) describes the phases by eye and gives no numbers. These borders turn his words into angles.

**Input:** the birth moment. **Measure:** the Moon's angle ahead of the Sun, 0 to 360 degrees. The app already has it: `moonPhase(date).angle` in `src/astro/ephemeris.ts`. Don't use the `name` it returns, because its borders are different. The angle grows by about 12.2 degrees a day.

| Angle | Phase | Lithuanian | Average length | What Vaiškūnas says |
|---|---|---|---|---|
| 345 to 15 | Dark moon, "empty" | *tuščias* | 2.4 days | Two or three days when the Moon isn't seen |
| 15 to 84 | Young | *jaunas* | 5.7 days | From the first crescent in the west to the first quarter |
| 84 to 96 | Half | | 1.0 day | "The half Moon is a good time for all farming activities" |
| 96 to 168 | Growing, "almost full" | *priešpilnis* | 5.9 days | From the first quarter to full |
| 168 to 192 | Full | *pilnatis* | 1.9 days | Rises just after sunset; over once it is still up at sunrise |
| 192 to 270 | Waning | *delčia* | 6.4 days | From full to the last quarter |
| 270 to 345 | Thin waning | *delčiagalis*, *senagalys* | 6.2 days | After the last quarter |

Each row includes its lower border and leaves out its upper one.

**How firm the borders are:**

- First and last quarter (90 and 270) come from the source.
- **Dark** is our choice, set to last two to three days as he says. At Vilnius, the crescent at the first evening it could be seen was usually between 15 and 34 degrees, so some births put under "young" had no Moon in the sky yet.
- **Full** is our choice. I looked for nights at Vilnius from 2000 to 2018 when the Moon rose within an hour of sunset and set within an hour of sunrise. Nine in ten were between 169 and 190.5 degrees, so 168 to 192 fits his description.
- **Half** is our label for half a day either side of the first quarter. He uses the half moon for work, not for birth.

**For the birth card, use fewer groups**, because the birth sayings were collected under *waxing*, *full*, *waning*, *waning crescent* and *new moon*:

- 15 to 168: waxing (young, half and growing together)
- 168 to 192: full
- 192 to 345: waning. The thin crescent has only two harsh reports and the culture check drops them, so it can share the waning reading.
- 345 to 15: the only saying is to be left out. Name the phase, and let `rules.md` say what the card shows.

**For today's advice on work**, use all seven.

**Birth time.** Use the exact moment, so the time zone matters. The sunset rule doesn't apply. With no time, work out the angle at 00:00 and 24:00 local time. If both fall in the same group, use it. If not, show both and say the Moon changed that day. With a known time, add "close to the change" if a border is less than 6 hours away (about 3 degrees; our choice). No place means using the clock zone saved with the person.

**Latvia.** The Latvian sayings are filed only as waxing, waning and full, so they fit the birth groups. Same borders.

## 8. What the app has already

| Needed | Where |
|---|---|
| Date sums | `addDays`, `isoOf` in `src/core/time/date.ts` |
| Day numbers | `dayNumber`, `fromDayNumber` in `src/core/lunisolar/index.ts` |
| Phase angle | `moonPhase` in `src/astro/ephemeris.ts` |
| Sunset | `sunTimes` in the same file. It searches one day forward from the moment given, so pass local noon and test for `null` |
| Today at a place | `nowIn` in `src/core/time/zone.ts` |
| Lowest year | `MIN_YEAR = 1583` in `src/core/almanac/days.ts`, the same as this method's |

The app has no church moon count. `lunisolar` starts each month on the date of the new moon in East Asia, so it can't be used here.

## 9. Test cases

All run on 22 December 2026 with a script outside the repository, Node 22 and `astronomy-engine`.

### Published

| # | Date | Published moon day | Got | Source |
|---|---|---|---|---|
| 1 | 1 Jan 1945 | 17 (epact 16, plus 1) | 17 | Fukś, section 2. The paper's "8+1=9" is a slip; its own figure gives epact xvj, which is 16 |
| 2 | 13 May, 11 June and 11 July 1945 | 1 on each | 1 | Fukś, from the Missal |
| 3 | 15 July 1945 | 5 | 5 | Fukś |
| 4 | 15 Aug 1945 | 7 | 7 | Fukś, from the 1948 Martyrology |
| 5 | 1 Jan 1968 | 1 (epact *) | 1 | Fukś |
| 6 | 31 Dec 2032, 1 Jan 2033, 2 Jan 2033 | 28, 29, 1 | 28, 29, 1 | Fukś, corrected table |
| 7 | 25 Dec 2013, 2014, 2015, 2016 | 22, 4, 15, 26 | 22, 4, 15, 26 | Vatican Christmas Eve booklets, such as [2015](https://www.vatican.va/news_services/liturgy/libretti/2015/20151224-libretto-natale-notte.pdf) |
| 8 | 25 Dec 2019, 2020, 2021 | 29, 10, 21 | 29, 10, 21 | The same; [2020](https://www.vatican.va/news_services/liturgy/libretti/2020/20201224-libretto-natale-notte.pdf) |
| 9 | 25 Dec 2022, 2023, 2024 | 2, 13, 24 | 2, 13, 24 | The same; [2024](https://www.vatican.va/news_services/liturgy/libretti/2024/20241224-libretto-natale-notte.pdf) |
| 10 | 25 Dec 2009, 2010 | 8, 19 | 8, 19 | [Musica Sacra forum](https://forum.musicasacra.com/forum/discussion/comment/65053), weaker |
| 11 | **25 Dec 2011** | **29** | **30: fails** | [Vatican booklet 2011](http://www.vatican.va/news_services/liturgy/libretti/2011/20111224.pdf) |
| 12 | Medieval epact, year 12 of the cycle | 1 | (11 × 11) mod 30 = 1 | Cockayne. Julian table, not used by the app |
| 13 | 1 Jan 1014, 1171, 1201, Julian | 26, 21, 23 | 26, 21, 23 | *Annals of Ulster*. Julian table, not used by the app |

For the booklets, change the year in the address. The 2017, 2018 and 2025 ones weren't at the same kind of address.

**Case 11.** 2011 has epact 25 with golden number 17, so the special epact applies and the answer is 30. The other column of the table, for ordinary xxv, gives 29. Fukś points out that the 2004 Martyrology swapped the colours that tell those two columns apart, and warns that this causes mistakes. I think the booklet used the wrong column, but that is my reading; nobody opened says so. **Keep 30, and don't put 29 in a test.** The next such year is 2030.

There is **no published case** for a birth, for the Baltic phases or for Hesiod. The books give no dated examples.

### Made up

**Moon day**

| # | Case | Expected |
|---|---|---|
| 14 | 12 Aug 1990, 12:00, Bangkok | 20 |
| 15 | The same day, 18:30 (sunset 18:41) | 20, with the "close to sunset" note |
| 16 | The same day, 19:30 | 21 |
| 17 | 13 Aug 1990, 02:00, Bangkok | 21 |
| 18 | 12 Aug 1990, no time | 20, or 21 if born after sunset |
| 19 | 28 Feb, 29 Feb and 1 Mar 2024 | 19, 19, 20 |
| 20 | 28 Feb and 1 Mar 2023 | 8, 9 |
| 21 | 22, 23 and 24 Sept 1987 (a 30-day month) | 29, 30, 1 |
| 22 | 3 and 4 Apr 1954 (special epact 25, a 29-day month) | 29, 1 |
| 23 | 31 Dec 2013, 1 and 2 Jan 2014 (step 6) | 28, 29, 1 |
| 24 | 31 Dec 1699, 1 Jan 1700 (step 6, other way) | 10, 11 |
| 25 | 31 Dec 1899, 1 Jan 1900 (no correction) | 29, 30 |
| 26 | 22 June 2020, 00:01 UTC, Reykjavik (sunset 00:03) | 29, from 21 June |
| 27 | 21 June 2020, 19:00, Tromsø (no sunset, so 18:00) | 1, from 22 June |
| 28 | 22 Dec 2026, daytime | 13; from that evening 14 |

**Hesiod**

| # | Case | Expected |
|---|---|---|
| 29 | Moon day 20 (case 14) | The "great twentieth" birth line |
| 30 | 3 Apr 1954: day 29 of a short month | Hesiod's 30 |
| 31 | 22 Sept 1987: day 29 of a full month | No line |
| 32 | Moon day 13 | No birth line |

**Unlucky dates**

| # | Case | Expected |
|---|---|---|
| 33 | 22 Dec 2026 | Marked |
| 34 | 26 Feb and 27 Feb 2024 | Marked, not marked |
| 35 | 4 Jan 2027 (22 Dec in the Julian calendar) | Not marked |

**Baltic phase**

| # | Moment (UTC) | Angle | Expected |
|---|---|---|---|
| 36 | 12 Aug 1990, 05:00 | 250.8 | Waning |
| 37 | 13 Aug 1990, 15:00 and 17:00 | 269.5, 270.6 | Waning, then thin waning. Last quarter was at 15:55. The birth card reads waning for both |
| 38 | 21 Jan 2000, 05:00 | 180.2 | Full |
| 39 | 9 Dec 2026, 00:52 | 0 | Dark; exact new moon |
| 40 | 10 Dec 2026, 09:00 and 11:00 | 14.6, 15.5 | Dark, then young, both close to the change |
| 41 | 17 Dec 2026, 05:43 | 90.0 | Half; first quarter |

Case 14 shows how the counts can part. The exact new moon was on 22 July 1990 at 02:55 UTC. At Bangkok the evening rule makes 12 August day 21, the crescent makes it day 20, and the table says 20.

## 10. Left out, or still open

- **The Julian table** as an option for users. It is four or five days off the Moon today.
- **Counting 24-hour days from the exact new moon**, and the Russian moonrise count. No medieval source opened uses either.
- **Which July date**, 12 or 13. It needs a scholarly printed list. Skemer's full text and Steele's article weren't available.
- **What a moon book's owner did with day 30 in a short month.** Not found.
- **The Moon in leap-year February.** The hold on 29 February rests on one modern paper.
- **The 2011 booklet.** An opened page of the Martyrology for 25 December would settle it.
- **The Baltic borders** for dark and full. A Lithuanian reader could say what people call "full", but nobody outside is to be asked.

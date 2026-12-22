# Year lord, day and night, Lot of Spirit: the calculation

Goes with `rules.md`, which holds the meanings and the list of sources. Short names (Valens, Dorotheus, Firmicus, Brennan) are explained there. The figures below come from a script that ran the app's own `western.ts` and `ephemeris.ts` on 22 December 2026.

## 1. What goes in

| Input | From | Needed for |
|---|---|---|
| Birth date as typed | the person's record | the age and the start of the year |
| Moment of birth in UTC | `chart.utcMillis` | sky positions |
| Birth time known | `timeKnown` | everything |
| Birth place | `placeKnown` | everything |
| Today | the same Bangkok date the Year ahead page uses (`ymdOf`) | the age |

If the time **or** the place is missing, return `null` for all three additions. See section 7.

Use the seven planets Sun to Saturn, tropical signs, and positions as the app has them.

## 2. Whole-sign houses, always

```
signIndex  = floor(longitude / 30)          // Aries 0 ... Pisces 11
wholeHouse = (signIndex − ascendant.signIndex + 12) mod 12 + 1
```

- The whole rising sign is house 1, whatever the degree. With 29° Virgo rising, all of Virgo is house 1 and 0° Libra is already house 2.
- Use this for the house of the year, the house of the lord, planets in the year's sign, the helper and patience planets, and both lots.
- **Don't read `planet.house` or `chart.cusps`.** They follow the user's choice of house system (Placidus by default, equal houses from 66° latitude).
- Don't change the user's choice, and don't read the career point as house 10. It often falls in another whole sign.

How far the two systems differ, from 4,000 made-up births between 1950 and 2025 at each place:

| | Bangkok | London |
|---|---|---|
| Planets whose Placidus house differs from the whole-sign house | 51% | 59% |
| Charts where at least one planet differs | 89% | 97% |
| Midheaven outside the 10th whole sign | 13% | 62% |

So a mismatch with the wheel is normal, and the page needs the one-line note given in `rules.md`, section 7.

## 3. The lord of the year

```
age        = birthdays completed                         // 0 before the first birthday
yearHouse  = age mod 12 + 1
yearSign   = (ascendant.signIndex + yearHouse − 1) mod 12
lord       = old ruler of yearSign                       // table in rules.md 4.2
lordHouse  = wholeHouse(lord's birth sign)
here       = the seven planets born in yearSign
```

`RULER[sign].traditional` in `western.ts` is the right table.

**Watch the ancient count.** Valens writes "the 35th year". That is age 34. Going on 35 (อายุย่าง 35) is also age 34. In his way of counting, subtract 1 to get the age. Feeding 35 in as the age is off by one house.

**Don't copy the age table in the amateur Dorotheus.** From age 69 it slips by one in houses 9 to 12: it lists 69, 70, 71 and 72 where 68, 69, 70 and 71 belong.

**Before birth** (a chosen date earlier than the birth date): show nothing.

## 4. The day the year changes

- **Use the birthday, at the start of the day in the app's calendar.** Brennan 153: it "jumps suddenly on the day of your birthday". The age on screen then agrees with the theme.
- Dorotheus IV.1 is more exact: the year begins when the Sun returns to the minute it held at birth. That can fall on another date. In 600 made-up Bangkok births, checked on one birthday each between 2020 and 2039, it fell on the birthday 57% of the time, on the day before 40%, and on the day after 3%.
- `solarReturn` already works out that moment, and Year ahead already shows it. Leave it where it is and don't use it to change the theme. This is *our choice*, because people know their birthday and the difference is a day.

In a 12-month Year ahead window two years of life usually appear. Show both: "until [the day before the birthday]" and "from [the birthday]".

### Born on 29 February

- In a year without that date, the birthday is **1 March**. `birthdayIn` and `runningAge` in `src/sections/birth/ages.ts` already do this; use them (`runningAge − 1` is the age). No astrological source opened gives a rule.
- The Sun returns on 28 February or 1 March, depending on the year and the hour. For a Bangkok birth at 10:00 on 29 February 2000 it is 28 February in 2025, 2026, 2027 and 2029.

| Date (birth 29 February 2000) | Age | House of the year |
|---|---|---|
| 28 February 2027 | 26 | 3 |
| 1 March 2027 | 27 | 4 |
| 28 February 2028 | 27 | 4 |
| 29 February 2028 | 28 | 5 |

## 5. Day or night

```
dayChart = norm(sun.lon − asc.lon) >= 180      // already in western.ts
```

This is Brennan 153's rule: the Sun above the exact line from Ascendant to Descendant. Keep it.

**Near sunrise and sunset.** Printed sunrise is when the top edge of the Sun shows, lifted by the air. The app's line uses the Sun's centre with no air. In Bangkok the two are about 3 or 4 minutes apart:

| Bangkok date | Sunrise or sunset | The app changes at |
|---|---|---|
| 29 February 2000 | sunrise 06:35 | 06:39, night to day |
| 10 March 1985 | sunset 18:28 | 18:25, day to night |

Brennan 274 goes further, as a working rule he calls provisional: a birth may act as a day chart with the Sun up to about 6° under the Ascendant, or about 3° under the Descendant. No ancient source opened gives a limit.

What to build (*our choice*):

```
u    = norm(sun.lon − asc.lon)
edge = (u > 0 and u < 6)  or  (u > 177 and u < 180)
```

- Still answer by the exact line.
- When `edge` is true, add one plain line: "You were born very close to sunrise [sunset]. Some astrologers would count you as born by day, which swaps your helper and your patience planet, and swaps your two points."
- When day changes to night, Fortune and Spirit trade places exactly, so no second calculation is needed.
- 2.5% of births in Bangkok fall in this band (2.8% in London). Within 5 minutes either way of the given time, the answer would flip for 1.4% (1.7%).

## 6. The two lots

```
A = asc.lon, S = sun.lon, M = moon.lon          // unrounded
fortune = norm(day ? A + M − S : A + S − M)     // already chart.fortune
spirit  = norm(day ? A + S − M : A + M − S)     // new
```

Check: `fortune + spirit = 2A` (mod 360), day or night. House by `wholeHouse`. If both are in one sign, use the joint sentence in `rules.md` 6.3.

The lots move with the Ascendant, about 1° in 4 minutes on average. A lot shown to the minute of arc claims more than most birth times can give. Show the sign and the topic, and leave the degree to Details.

## 7. Birth time unknown, rounded or near a sign's edge

- **Unknown:** show none of the three. The app draws such charts for noon, so `asc` and `dayChart` are `null` and must stay so. Don't use noon, sunrise or the Sun's sign as a rising sign. Use the app's usual line about adding a birth time.
- The number of the house depends on the age alone, so it could be printed for anyone. Don't. Without the rising sign there is no planet, and the line would be the same for everybody that age.
- **"Morning" or "night" remembered, but no hour:** still unknown.
- **Rising sign close to its edge:** work out the Ascendant 5 minutes before and after the birth time. If the sign differs, add: "Your rising sign changes within a few minutes of this time, so check the birth time if you can. The planet of your year depends on it." This affects about 8% of births (8.3% Bangkok, 7.8% London). Five minutes is *our choice*.

## 8. Monthly profections: well sourced, but don't build

The months are in the old books, which don't agree on how to count them:

| Method | Source | Length of a step |
|---|---|---|
| One sign for each 28 days, from the year's sign | Ptolemy IV.10 | 28 days, so 13 steps a year |
| Distance of today's Sun from the birth Sun, counted from the year's sign (day births) | Valens IV.28 | about a month |
| The same with the Moon (night births) | Valens IV.28 | about 2¼ days |
| Distance from today's Sun to the birth Moon, counted from the Ascendant | Valens V.6, which adds two other opinions | about a month |
| From the Moon at birth and the Ascendant | Dorotheus IV.1, unclear as it stands | unclear |

Against twelve equal months, Ptolemy's 28 days give a different sign on 195 of 365 days. Brennan 153 says there was debate and that he seldom uses the months. A user would get a different answer from each book, so leave them out of the first version. If Po wants them later, choose Ptolemy's, name him, and put no marks on it.

## 9. Published test cases

*P* = published answer. "Matches" means the script gave the same result.

**The count, by sign**

| # | Source | Input | Published answer | Result |
|---|---|---|---|---|
| P1 | Valens IV.11 | Virgo rising, 35th year (age 34) | Cancer, 11 signs on | House 11, Cancer. Matches |
| P2 | Valens IV.30 | Libra rising, 28th year (age 27) | Capricorn | House 4, Capricorn, lord Saturn. Matches |
| P3 | Valens V.10 | Aries rising, 51st year (age 50) | Mercury, in the 3rd place | House 3, Gemini. Matches |
| P4 | Valens V.10 | Virgo rising, 31st year (age 30) | Jupiter, in the 7th place | House 7, Pisces. Matches |

In P2 Valens's next line counts the same 28 a second way, to Leo. That line is another method; don't test it.

**The lots, by sign** (signs only, so a real chart could land one sign away)

| # | Source | Input | Published answer | Result |
|---|---|---|---|---|
| P5 | Valens II.21 | Day. Taurus rising, Sun Capricorn, Moon Sagittarius | Fortune Aries; Spirit's ruler Mercury, given by the editor as Gemini | Aries, Gemini. Matches |
| P6 | Valens II.21 | Day. Libra rising, Sun Cancer, Moon Taurus | Fortune in the 11th place; Spirit's ruler Jupiter (editor's note) | Leo (11th), Sagittarius. Matches |
| P7 | Valens II.21 | Night. Libra rising, Sun Capricorn, Moon Sagittarius | Fortune's ruler Mars | Scorpio, ruler Mars. Matches. By the day rule it would be Virgo, ruler Mercury |
| P8 | Valens IV.8 | Night. Pisces rising, Sun Cancer, Moon Pisces | Spirit in Scorpio | Scorpio. Matches |

For P8 don't test Fortune: Valens gives Leo in IV.8 and Cancer in III.14 for the same chart.

**Whole charts from Brennan's slides and transcript.** The slides print the charts but no birth data. The moments here are our input. They were checked against the printed charts, and the Ascendant agrees to within 5′ for P9 to P14. For P15 the transcript gives only 17° Taurus.

| # | Person, birth in UTC, place | Rising | Age | House, sign, lord | Published | Also checked |
|---|---|---|---|---|---|---|
| P9 | Lisa Marie Presley, 1 Feb 1968 23:01, 35.1495, −90.049 | 7°33′ Leo | 25 | 2, Virgo, Mercury in house 8, Jupiter in the sign | The same, by day | Fortune 17°15′ Virgo; printed 17°16′ |
| P10 | Robert Kennedy, 20 Nov 1925 20:11, 42.3317, −71.1212 | 5°53′ Taurus | 38 | 3, Cancer, Moon | The same, by day | Moon in whole-sign house 9 but Placidus 10. Fortune 6°19′ Cancer; printed 6°19′ |
| P11 | Dr. Dre, 18 Feb 1965 18:56, 33.8958, −118.2201 | 0°52′ Gemini | 49 | 2, Cancer, Moon | The same | Rising sign close to its edge. Fortune 8°03′ Capricorn; printed 8°07′ |
| P12 | Steve Wozniak, 11 Aug 1950 16:45, 37.3382, −121.8863 | 29°08′ Virgo | 25 | 2, Libra, Venus in house 11 | The same | **Placidus gives Venus house 10**, so this catches a builder who reads `planet.house` |
| P13 | Vanessa Williams, 18 Mar 1963 16:26, 41.785, −73.69 | 9°50′ Cancer | 20, then 21 | 9, Pisces, Jupiter; then 10, Aries, Mars | The same, by day | Jupiter is helper and Mars the patience planet |
| P14 | Charlie Sheen, 4 Sep 1965 02:48, 40.7128, −74.006 | 1°56′ Gemini | 45 | 10, Pisces, Jupiter, Saturn in the sign | 10, Pisces, Saturn there, by night | Saturn is the patience planet |
| P15 | George Lucas, 14 May 1944 12:40, 37.6391, −120.997 | 17°13′ Taurus | 18 | 7, Scorpio, Mars | 7, Mars | Sun 6.35° under the Ascendant: night. Brennan reads him as day and calls the time a little uncertain. Just outside our band, so no edge line |

Don't put these people, or what happened to them, in the app. They are for tests only.

## 10. Made-up test cases

All in Bangkok (13.7563, 100.5018, UTC+7). The answers are the script's own, for the builder to reproduce.

| # | Birth | Age | Rising | Day or night | House, sign, lord (its whole-sign house) | In the sign | Fortune (house) | Spirit (house) |
|---|---|---|---|---|---|---|---|---|
| M1 | 15 June 1990, 10:00 | 36 | 19°57′ Leo | day | 1, Leo, Sun (11) | none | 6°33′ Taurus (10) | 3°21′ Sagittarius (5) |
| M2 | 15 June 1990, 22:00 | 36 | 12°21′ Aquarius | night | 1, Aquarius, Saturn (12), own sign, retrograde | none | 19°34′ Taurus (4) | 5°08′ Scorpio (10) |
| M3 | 29 Feb 2000, 06:20 | 26 | 4°15′ Pisces | night, edge | 3, Taurus, Venus (12) | Jupiter, Saturn | 14°38′ Taurus (3) | 23°53′ Sagittarius (10) |
| M4 | 29 Feb 2000, 06:45 | 26 | 11°40′ Pisces | day, no edge line | 3, Taurus, Venus (12) | Jupiter, Saturn | 1°29′ Capricorn (11) | 21°51′ Taurus (3) |
| M5 | 10 Mar 1985, 18:20 | 41 | 18°46′ Virgo | day | 6, Aquarius, Saturn (3), retrograde | Jupiter | 6°02′ Taurus (9) | 1°30′ Aquarius (6) |
| M6 | 10 Mar 1985, 18:40 | 41 | 23°41′ Virgo | night, 3.84° under: no edge line | 6, Aquarius, Saturn (3), retrograde | Jupiter | 6°14′ Aquarius (6) | 11°09′ Taurus (9) |
| M7 | 5 Nov 1992, 07:31 | 34 | 29°48′ Scorpio | day, sign-edge line | 11, Virgo, Mercury | | | |
| M8 | 5 Nov 1992, 07:32 | 34 | 0°01′ Sagittarius | day, sign-edge line | 11, Libra, Venus | | | |
| M9 | 29 Feb 2000, any known time | the four dates in section 4 | | | houses 3, 4, 4, 5 | | | |
| M10 | Any birth with no time, or no place | any | none | none | nothing shown | | | |

M2 is a good test of `rules.md` 4.5: signs of ease (own sign) and of care (Saturn by night, retrograde, house 12) together, so one line of each.

**Rules a test can check on any chart**

1. Changing the house system changes nothing in the three additions.
2. Ages 0, 12, 24 and so on give house 1, and the lord is `chartRuler`.
3. The lord is always one of the seven planets.
4. `fortune + spirit = 2 × ascendant` (mod 360).
5. The day before the birthday and the birthday differ by one house.
6. Year ahead marks, the combined answer and the best months are the same as before the change.
7. With no time or place, none of the three appears on screen, in exports or in the text copied for an AI chat.

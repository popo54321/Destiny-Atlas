# Tibetan elements and the Mongolian seat: calculation

Written 22 December 2026 for J58. This file covers dates and arithmetic. The meanings are in `rules.md`. "Tested" means a script in the scratchpad gave the same answer as the source.

## Decisions

| Question | Choice |
|---|---|
| When does the year turn? | **At Losar**, the Tibetan New Year, for every part of the Tibetan art |
| The astrologers' earlier start, at the 11th Tibetan month | Kept as a second setting. People born between the two dates see a note with both answers |
| Which Losar? | **Phugpa** calendar, worked out with Janson's published formulas |
| Which New Year for the Mongolian seat? | **Tsagaan Sar**, from the Mongolian calendar in the same paper |
| When does the day start? | 05:00 by the clock at the birth place |
| Unknown birth time | Use the date as given. It can only matter for a birth on New Year's Day itself |
| Range | Births from 1900, and years up to 2049 |
| Each day's Tibetan date and Moon place | Yes, both work. Steps and tests are in section 16 |

## 1. When the year turns

### What the sources say

| Source | Birth animal and element | Counted age and seat |
|---|---|---|
| Berzin | From the 11th Tibetan month "for astrological purposes" ([part 6](https://studybuddhism.com/en/advanced-studies/history-culture/tibetan-astrology/details-of-tibetan-astrology-6-new-year-and-seasons)) | Popular count from New Year. "For precise astrological purposes", from the 11th month ([part 3](https://studybuddhism.com/en/advanced-studies/history-culture/tibetan-astrology/details-of-tibetan-astrology-3-animal-signs-and-elements)) |
| Erlewine, *Tibet Journal* 37:2 | From Tibetan New Year (p. 45, and again for the birth number, p. 59) | Seat "from solstice to solstice" (p. 54). He says an older system, "still observed for certain calculations", began at the new moon before the winter solstice (p. 53) |
| [Benchen](https://benchen.org.pl/en/check-your-tibetan-zodiac-sign/), a Karma Kagyu Buddhist group | From Losar. For births around February, look up that year's date | Not covered |
| [Sangha Insights 5](https://www.mahasangha.net/home/sangha-insights-5-your-year-with-the-tibetan-calendar/), Dzogchen Community | Its app gives the Wood Snake elements for "any date after March 1, 2025", so it turns at New Year | Not covered |
| [Janson](https://arxiv.org/abs/1401.6285) | Names the year from Losar | Not covered |
| [Tibetan Buddhist Encyclopedia](https://www.tibetanbuddhistencyclopedia.com/en/wiki/The_Elemental_New_Year), unsigned page | From the 1st of the 11th month. Example: the Fire Ox year begins on 11 December 1996 | Same |

[Henning's calendars](http://www.kalacakra.org/calendar/tiblist.htm) support the earlier start indirectly. Their month elements begin a new run at the 11th month, using the coming year's element.

**A correction to the report and source check 1.** Berzin and Erlewine don't agree on everything. Berzin moves the whole year to the 11th month. The only thing Erlewine names as moving is the seat, and he says plainly that the birth animal and birth number go by New Year.

### Why Losar

1. Four of the opened sources use it for the birth animal. They include Erlewine, who gives us the pebble scores and birth numbers, and the Dzogchen Community, whose worked example is the only full one we have.
2. It is the sign a Tibetan friend, a temple calendar or another website is most likely to give. The 11th-month rule would change the sign for one birth in six (16.7% of dates from 1950 to 2026).
3. Berzin himself says people ordinarily count age from New Year.

This is a judgement. The 11th-month rule is well supported, and a trained astrologer may use it.

**Use one boundary throughout.** Don't take the birth year from Losar and the age from the 11th month, although Erlewine does. The two dates would give people born in between an age that is one out. The setting changes all of it together: birth year, current year, age, seat, birth number and obstacle years.

**Setting.** Suggested key `tibetanYear: 'losar' | 'month11'`, beside the other choices in `ArtTime` (`src/chart/engine/artTime.types.ts`). A missing value means `losar`.

### What to tell people

**Born from the 1st of the 11th month up to the day before Losar** (starts between 3 December and 4 January, ends between 3 February and 5 March). For 15 January 1990:

> You were born in the Earth Snake year, which ran until the Tibetan New Year on 26 February 1990. Some Tibetan astrologers start the year earlier, near the winter solstice. By their count you are an Iron Horse. You can switch between the two in Birth details.

**Born between the two New Years.** The Phugpa and Tsurphu calendars, both in use, can start the year about a month apart. For 15 February 1984:

> Tibetan calendars disagreed on the New Year in 1984. By the most widely used one you are a Water Pig. By another, used by the Karma Kagyu school, you are a Wood Mouse.

Show only one note. If both apply, use the second and add: "Some astrologers also start the year in December or early January."

**Today, between the 11th month and Losar.** The current year stays the old one. On 22 December 2026 it is still Fire Horse. The Fire Sheep year starts on 7 February 2027; by the astrologers' count it began on 9 December 2026.

The Thai wording still has to be written with the Thai writing skill.

## 2. Working out Losar and the 11th month

Source: Janson, sections 5 to 8 and appendix A. He gives the constants as exact fractions.

### Constants

The same for all four calendars: `m1 = 167025/5656`, `s1 = 65/804`, `a1 = 253/3528`.

| Calendar | Y0 | m0 | s0 | a0 | beta |
|---|---|---|---|---|---|
| Phugpa | 806 | 2015501 + 4783/5656 | 743/804 | 475/3528 | 123 |
| Tsurphu | 1852 | 2397598 + 1197103/7635600 | 23/27135 | 1/49 | 187 |
| Mongolian | 1747 | 2359237 + 2603/2828 | 397/402 | 1523/1764 | 172 |
| Bhutanese | 1754 | 2361807 + 52/707 | 1/67 | 17/147 | 191 |

### Steps

To find the first day of month M (1 for New Year, 11 for the astrologers' start) in Tibetan year Y:

1. `x = 12 × (Y − Y0) + M`
2. `n = floor((67 × (x − 1) − beta) / 65) + 1`. This is the number of the first month labelled M, so a leap month comes first by itself. Step 2 is Janson's formula 5.19 turned round.
3. Find the last day of the month before. Set `k = n − 1`, then:
   - `mean = (k + 1) × m1 + m0`
   - `sun = (k + 1) × s1 + s0`
   - `anomaly = k × a1 + 30/28 + a0`
4. `moonCorrection = T([0, 5, 10, 15, 19, 22, 24, 25], 7, 28 × anomaly)`
5. `sunCorrection = T([0, 6, 10, 11], 3, 12 × (sun − 1/4))`
6. `J = floor(mean + moonCorrection/60 − sunCorrection/60) + 1`

`J` is the Julian day number of the first day. In the app's own count, `dayNumber = J − 2440588` (`src/core/lunisolar`), and `fromDayNumber` turns it into a date.

`T(table, h, v)`: reduce `v` to 0 up to `4h`, always positive. If `v ≥ 2h`, subtract `2h` and make the answer negative. If `v > h`, use `2h − v`. Read the table, going in a straight line between entries.

Ordinary JavaScript numbers are precise enough. They gave the same dates as exact fractions for all four calendars, 1890 to 2059.

**Leap months.** When month 1 or 11 is doubled, the year starts with the first of the pair. Janson says so for month 1. For month 11 it rests on Henning's calendars, which give both months the same Tiger name and new element. Bhutan numbers leap months differently, so don't offer a Bhutanese 11th month from these steps without another check. Bhutanese New Year is fine.

### Results against published dates

| Published list | Tested | Matched |
|---|---|---|
| Janson, table 1: Phugpa Losar, 1927 to 2046 | 120 | 120 |
| Janson, table 9: four calendars, 2000 to 2030 | 124 | 124 |
| Henning: first day of every Phugpa month, 1899 to 2049, leap months included | 1,868 | 1,868 |

Henning supplied some of Janson's constants, so the lists are not fully independent. Janson says he also checked against printed almanacs.

Janson uses a slightly rounded value for the moon and Henning an exact one. The choice changes no New Year or 11th month between 1900 and 2049.

### How the calendars differ, 1900 to 2049

- **Phugpa**: Losar falls between 4 February and 6 March.
- **Tsurphu**: a month earlier in 31 years, and a day later in 11. About 1.5% of births from 1950 to 2026 change year.
- **Mongolian**: the same day as Tsurphu in every year but 1900.
- **Bhutanese**: a month earlier than Phugpa in 13 years, and a day off in 10. Janson notes that the official 2003 list shows two days numbered 1, on 3 and 4 March. The steps give 4 March, as in his table.

Phugpa is the default because Janson calls it the most widespread version and says it is regarded as the official one. Benchen is Karma Kagyu, and so were Erlewine's teachers; that school has its own Tsurphu calendar. That is why the second note is needed.

**Don't use Chinese New Year** (`lunar-typescript`) or 立春 instead. They can be a month out. **Don't use the Losar table on [Wikipedia](https://en.wikipedia.org/wiki/Losar)**: it gives 17 February for 2022, where Janson has 3 March. Erlewine's rule of thumb, the new moon nearest 1 February, isn't exact enough either.

## 3. Day start, time zone and unknown time

- The Tibetan day runs from dawn to dawn. Berzin says calendars and horoscopes fix dawn at 5 o'clock all year ([part 2](https://studybuddhism.com/en/advanced-studies/history-culture/tibetan-astrology/details-of-tibetan-astrology-2-heavenly-bodies-and-periods-of-time)). Janson reports Henning's figure, 05:00 local mean solar time.
- **Step:** take the birth date and clock time where the person was born. If the time is before 05:00, use the day before.
- **Don't convert to Lhasa time.** Berzin says Tibetan astrology ignores the place of birth. No source opened gives a rule for births abroad, so using the local date is our choice. It also matches the date families there would call New Year.
- Don't use the Bazi sun-time or 23:00 setting.
- **Unknown time:** use the date as given, never a made-up noon. Only a birth on the first day of the year could change. Add: "If you were born before 5 in the morning, you belong to the year before."
- For the current year, use the date where the user is, with the same 05:00 start.
- For the good weekdays on a calendar, use the ordinary weekday of the printed date.

## 4. The birth year

`J(date)` is the Julian day number after the 05:00 step, and `g` is its Gregorian year.

- **Losar rule:** if `J(date) ≥ Losar(g)`, then `Y = g`. Otherwise `Y = g − 1`.
- **11th-month rule:** take the largest `Y` for which `J(date) ≥ start of month 11 in year Y − 1`. Try `g + 1`, `g` and `g − 1` in that order. In some years month 11 starts in January, for example on 4 January 1984.

`mod` below always gives an answer of 0 or more.

**Animal:** `mod(Y − 4, 12)` in Mouse, Ox, Tiger, Hare, Dragon, Snake, Horse, Sheep, Monkey, Bird, Dog, Pig.

**Element:** `floor(mod(Y − 4, 10) / 2)` in wood, fire, earth, iron, water. The app's older arts say "metal" (金); here it is iron.

## 5. The five forces

Number the elements wood 0, fire 1, earth 2, iron 3, water 4.

| Animal | Life | Luck | Spirit | Body key |
|---|---|---|---|---|
| Mouse | water | wood | iron | wood |
| Ox | earth | water | fire | wood |
| Tiger | wood | iron | water | water |
| Hare | wood | fire | water | water |
| Dragon | earth | wood | fire | iron |
| Snake | fire | water | wood | iron |
| Horse | fire | iron | wood | wood |
| Sheep | earth | fire | fire | wood |
| Monkey | iron | wood | earth | water |
| Bird | iron | water | earth | water |
| Dog | earth | iron | fire | iron |
| Pig | water | fire | iron | iron |

- **Power** is the year's element.
- **Body**: `d = mod(power − key, 5)`. For d = 0, 1, 2, 3, 4 the body is iron, water, fire, earth, wood.

Source: Janson, appendix E.1. **All 60 rows of his table 23 match.** Erlewine prints iron for the luck of Ox, Snake and Bird. Janson and Sangha Insights have water, so use water.

## 6. Pebbles for any year

For each force, compare the person's element (`mine`) with the same force of the chosen Tibetan year (`theirs`). `d = mod(theirs − mine, 5)`.

| d | Relation of the year's element to yours | Pebbles |
|---|---|---|
| 4 | mother, it feeds yours | 3 white |
| 2 | friend, yours controls it | 2 white |
| 1 | child, yours feeds it | 1 white, 1 black |
| 3 | enemy, it controls yours | 2 black |
| 0 | same: water or earth | 1 white |
| 0 | same: wood, fire or iron | 1 black |

Source: Erlewine, p. 64, and Sangha Insights 5. Compare life with life and body with body, never one force with another. No source adds the five into a total, so don't show one. "Any year" is a Tibetan year: label it "18 February 2026 to 6 February 2027".

Berzin says the Mongolian line works the pebbles out differently for men and women. He doesn't say how, so don't call these pebbles Mongolian.

## 7. Birth number (mewa)

`mod(2 − Y, 9)`, with 0 read as 9. Source: Janson, formula E.3. The current year's number uses the same formula.

It equals the app's `yearStar(Y)` in `src/core/luoshu`, but Nine Star Ki turns the year at 立春. Pass in the Tibetan `Y`; don't copy the Nine Star Ki result.

The yearly "descending" number is left out. Berzin and Erlewine describe the direction of the count differently.

## 8. Counted age, seat of the year and birth trigram

**Counted age:** `C = current year − birth year + 1`, both Tibetan years under the same rule. A newborn is 1, and everyone goes up by one at New Year. Don't use the app's `runningAge`, which changes on the birthday.

**Seat of the year (parkha).** The app stores male or female. The culture check asks that people can pick either count.

| Remainder of C ÷ 8 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 0 |
|---|---|---|---|---|---|---|---|---|
| Count for men | Fire | Earth | Iron | Sky | Water | Mountain | Wood | Wind |
| Count for women | Water | Sky | Iron | Earth | Fire | Wind | Wood | Mountain |

Source: Berzin, [part 4](https://studybuddhism.com/en/advanced-studies/history-culture/tibetan-astrology/details-of-tibetan-astrology-4-magic-squares-and-trigrams), and Erlewine, p. 54. In code, with the men's row numbered 0 to 7: men `mod(C − 1, 8)`, women `mod(5 − C, 8)`.

**Birth trigram.** Berzin says it is the mother's seat in the year she gave birth: her counted age then, on the women's row. The app doesn't know her birth year. **Leave it out** and never put the person's own seat in its place.

## 9. Obstacle years

- **Own animal:** `mod(year − Y, 12) = 0`. Counted ages 1, 13, 25, 37, 49, 61, 73, 85, 97.
- **Opposite animal:** `mod(year − Y, 12) = 6`. Counted ages 7, 19, 31, 43, 55, 67, 79, 91.

Source: Erlewine, pp. 68 to 70. He lists more, such as the years on either side, but they mark so many years that they tell people little. The master decides on them. Show start and end dates, since a year runs from Losar to Losar. "Obstacle" is the source's word; the wording on screen follows the culture check.

## 10. Weekdays

Use the birth animal and the ordinary weekday.

| Animal | Best | Good | Take care |
|---|---|---|---|
| Mouse, Pig | Wednesday | Tuesday | Saturday |
| Ox | Saturday | Wednesday | Thursday |
| Tiger, Hare | Thursday | Saturday | Friday |
| Dragon | Sunday | Wednesday | Thursday |
| Snake, Horse | Tuesday | Friday | Wednesday |
| Sheep | Friday | Monday | Thursday |
| Monkey, Bird | Friday | Thursday | Tuesday |
| Dog | Monday | Wednesday | Thursday |

Source: Benchen. The [Rabten calendar for 2026](https://www.rabten.eu/downloads/calendarEN.pdf) prints the same three days for all twelve animals, and Wikipedia's best and bad days agree. Erlewine (pp. 65 and 66) differs in two rows: Snake has Monday as the bad day, and Monkey has Monday as good and Thursday as bad. The other ten match. This table uses Benchen.

## 11. Mongolian seat

1. Find the birth year `Ym` and the current year with the **Mongolian** constants in section 2, month 1. Keep the 05:00 start.
2. `C = current − Ym + 1`.
3. Read the seat from the table in section 8.

Always turn this one at Tsagaan Sar, whatever the Tibetan setting says. The seat is looked up at New Year, and GoGo asks only for the birth year. Because the calendars differ, the Tibetan seat and the Mongolian seat can differ for one person. Say so if both are on the same page.

[GoGo.mn](https://gogo.mn/horoscope/eastern/footprint/2025) was opened again on 22 December 2026. It still gives counted age 115 to someone born in 1912, although the Mongolian 11th month began on 9 December. That fits a New Year change, but a page prepared once a year would show the same.

The walking directions are left out. GoGo showed them for one seat only, and no rule was found.

## 12. Test cases

Losar rule and Phugpa calendar unless stated.

| # | Input | Expected | Kind and source | Result |
|---|---|---|---|---|
| 1 | Losar 2025: Phugpa, Tsurphu, Mongolian, Bhutanese | 28 Feb, 1 Mar, 1 Mar, 28 Feb | Published, Janson table 9 | Pass |
| 2 | Losar 2022, same order | 3 Mar, 2 Feb, 2 Feb, 3 Mar | Published, Janson table 9 | Pass |
| 3 | Losar 2000 (starts with a leap month) | 6 Feb | Published, Janson table 1 | Pass |
| 4 | Losar 1954 and 1992, Phugpa | 4 Feb and 5 Mar | Published, Janson table 1 | Pass |
| 5 | Losar 2026 and 2027, Phugpa and Mongolian | 18 Feb 2026, 7 Feb 2027 | Published, Janson table 9 | Pass |
| 6 | 11th-month rule, 10 and 11 Dec 1996 | Fire Mouse, then Fire Ox | Published, Tibetan Buddhist Encyclopedia | Pass |
| 7 | Birth year 1978 in 2025 | Life 1 black; body 1 black; power 2 black; luck 1 white 1 black; spirit 1 black | Published, Sangha Insights 5 | Pass |
| 8 | Five forces for all 60 years | Janson's table 23 | Published | Pass, 60 of 60 |
| 9 | Birth number, 1941 | 5 | Published, Erlewine p. 59 | Pass |
| 10 | Birth numbers, 1864, 2043 and 2044 | 1, 2 and 1 | Published, Erlewine pp. 57 and 58 | Pass |
| 11 | Seat at counted age 115 | Iron on both counts | Published, GoGo | Pass |
| 12 | Counted age in 1988, born 1941 | 48 | Published, Erlewine p. 54 | Pass |
| 13 | Same man, seat before and after the solstice of 1987 | Mountain, then Wood | Published, Erlewine p. 54 | **Fail**: we get Wood, then Wind |
| 14 | Weekdays for twelve animals | Erlewine's table | Published, Erlewine pp. 65 and 66 | **10 of 12**; Snake and Monkey differ |
| 15 | Born 15 Jan 1990 | Earth Snake, birth number 2. By the 11th month: Iron Horse, number 1 | Made up | Pass |
| 16 | Born 15 Feb 1984 | Phugpa Water Pig; Tsurphu and Mongolian Wood Mouse | Made up | Pass |
| 17 | Born 28 Feb 2025 at 04:59, at 05:00, and time unknown | Wood Dragon; Wood Snake; Wood Snake with the note | Made up | Pass |
| 18 | Today 22 Dec 2026 | Fire Horse. By the 11th month: Fire Sheep | Made up | Pass |
| 19 | Born 1 June 1990, year 2026 | Counted age 37, own-animal year. Seat Water for men, Fire for women. Life 1 black; body 2 white; power 2 black; luck 1 black; spirit 1 black | Made up | Pass |
| 20 | 7 Feb 2027 at 04:59 and 05:00 | Fire Horse, then Fire Sheep | Made up | Pass |

**Case 13.** Erlewine contradicts himself. He counts 48 for 1988 by the usual rule, then on the same page calls himself 46 in 1988 and gets a seat one step behind. His own rule, with the birth year as 1, gives 47 in 1987 and Wood. Berzin and GoGo support that count, so keep it.

### New Year dates for a test file

Phugpa Losar for 1900 to 2049, as month and day, ten to a line. The dates agree with Henning in every year.

```
1900 0302 0220 0209 0228 0217 0205 0224 0213 0303 0221
1910 0210 0301 0219 0207 0225 0215 0204 0222 0212 0303
1920 0220 0208 0227 0216 0205 0223 0213 0304 0222 0210
1930 0301 0218 0207 0225 0214 0204 0223 0212 0303 0220
1940 0209 0226 0216 0205 0224 0213 0304 0221 0210 0228
1950 0217 0207 0226 0214 0204 0223 0212 0302 0219 0208
1960 0227 0216 0205 0224 0214 0304 0221 0210 0229 0217
1970 0207 0226 0215 0305 0222 0211 0301 0219 0208 0227
1980 0217 0205 0224 0213 0303 0220 0209 0228 0218 0207
1990 0226 0215 0305 0222 0211 0302 0219 0208 0227 0217
2000 0206 0224 0213 0303 0221 0209 0228 0218 0207 0225
2010 0214 0305 0222 0211 0302 0219 0209 0227 0216 0205
2020 0224 0212 0303 0221 0210 0228 0218 0207 0226 0214
2030 0305 0222 0212 0302 0219 0209 0227 0215 0306 0223
2040 0213 0303 0221 0210 0229 0217 0206 0225 0214 0304
```

First day of the 11th month that opens each of those years by the astrologers' rule. Those starting with `12` fall in December of the year before.

```
1900 1203 1222 1211 1230 1219 1207 1227 1216 1206 1224
1910 1213 0101 1221 1209 1228 1217 1207 1225 1215 0103
1920 1223 1211 1230 1219 1208 1227 1216 1206 1224 1212
1930 1231 1220 1210 1228 1218 1207 1226 1214 0102 1222
1940 1211 1229 1219 1208 1228 1216 1205 1224 1213 1231
1950 1220 1210 1229 1217 1207 1226 1215 0101 1222 1211
1960 1230 1219 1208 1227 1216 1204 1223 1212 1231 1220
1970 1210 1229 1218 1206 1225 1214 0102 1221 1211 1230
1980 1220 1208 1227 1216 0104 1223 1212 0101 1221 1210
1990 1228 1217 1206 1224 1214 0102 1222 1211 1230 1219
2000 1208 1226 1215 0103 1224 1212 0101 1221 1210 1228
2010 1217 1206 1225 1214 0102 1222 1212 1230 1219 1208
2020 1227 1215 0103 1224 1213 1231 1220 1209 1228 1216
2030 1206 1225 1215 0102 1222 1211 1230 1218 1207 1226
2040 1216 0103 1224 1213 0101 1220 1209 1228 1217 0104
```

## 13. Range

- Offer births from 1 January 1900 and years up to 2049. A birth before 2 March 1900 belongs to Earth Pig, 1899, which was also tested.
- The arithmetic goes on working outside this range, but nothing past 2049 was checked against a full calendar. Janson's list ends in 2046 and Henning's in 2049.
- For an earlier or later date, show "Tibetan dates here cover 1900 to 2049" and no result. The last full Tibetan year in range is 2048.
- Henning's archive goes back to 1450, so an earlier start is possible later.

## 14. What the app already has

- **Usable:** `dayNumber` and `fromDayNumber` in `src/core/lunisolar`, `nowIn` in `src/core/time`, `yearStar` in `src/core/luoshu`, the birth place's time zone, and `null` for an unknown time.
- **New:** one small file with the constants and steps of sections 2 and 16. There is no Tibetan calendar in the app. `src/astro/ephemeris.ts` isn't needed, because Losar comes from traditional arithmetic and a real new moon can give another day.
- `src/chart/engine` reads any missing sex as male. This art has to ask, or show both seats, when the person hasn't chosen.

## 15. Still uncertain

- **The year boundary.** Good sources differ. Cornu's and Henning's books were not opened, and no Men-Tsee-Khang page was found that states the rule.
- **Births outside Tibet.** The local date is our choice.
- **Erlewine's text** was read in a copy of the journal issue saved by the researcher. No public link to that issue was found, so the historian needs to trace one.
- **Case 11** proves little about direction, since both counts meet at 115. The direction rests on Berzin and Erlewine, and one Mongolian age is all that could be checked.
- **Berzin says the 11th month is "four months prior" to the new year.** That fits the Kalachakra new year, in month 3. It is two months before Losar.

## 16. Every day's Tibetan date and Moon place

Added 22 December 2026. **Both can be made reliably, so Good days and Calendar can be built on them.** Sources: Janson, sections 6 to 8 and formulas 10.1 to 10.3, with Henning's daily moon step (Janson, 7.24).

### What the numbers mean

- **The date.** The Moon's cycle has 30 "lunar days", slightly shorter than ordinary days on average. A calendar day takes the number of the lunar day running at its dawn. So a number is sometimes used twice (about 8 times a year) and sometimes missed (about 14 times).
- **The Moon's place** is a calendar value. It is not where the Moon stands in the sky at dawn. Berzin says so ([part 9](https://studybuddhism.com/en/advanced-studies/history-culture/tibetan-astrology/details-of-tibetan-astrology-9-the-tibetan-almanac)), and Janson explains that it is an estimate which moves the Moon one place a day. Don't call it "the Moon at dawn" on screen. Use "today's Moon place in the Tibetan calendar", and never take it from `src/astro` or from the Hindu art.

### Steps

Use the Phugpa row of constants in section 2, plus `aDay = 3781/105840`. `T` is the table function in section 2.

For the end of lunar day `t`, counted from the calendar's starting point:

1. `sun = t × s1/30 + s0`
2. `c = T([0, 6, 10, 11], 3, 12 × (sun − 1/4))`
3. `end(t) = t × m1/30 + m0 + T([0, 5, 10, 15, 19, 22, 24, 25], 7, 28 × (t × aDay + a0))/60 − c/60`
4. `trueSun(t) = sun − c/1620`

For a printed calendar date, `J = dayNumber(y, m, d) + 2440588`. Then:

5. **Find the lunar day:** the smallest `t` with `floor(end(t)) ≥ J`. Start from `floor((J − m0) × 30/m1) − 3` and step up.
6. **Date and month:** `n = floor((t − 1)/30)`, `date = t − 30n`, `q = 65n + beta`, `x = ceil(q/67)`, `month = mod(x − 1, 12) + 1`, `year = (x − month)/12 + Y0`. It is a leap month if `mod(q, 67)` is 1 or 2.
7. **Doubled:** if `floor(end(t)) > J`, this is the first of two days with this number. If `floor(end(t − 1)) = J − 2`, it is the second.
8. **Skipped:** if this isn't a first day and `floor(end(t + 1)) = J`, the next number is missing. The day after this one has `date + 2`. If 30 is missing, the next day is 1, and if 1 is missing, the next day is 2.
9. **Moon place:** `back = (end(t) − J)/27`, or `1/27` on the first of two doubled days. `place = mod(floor(27 × mod(trueSun(t) + date/30 − back, 1) + 0.000000001), 27)`. The places run from 0 (Aśvinī, Tha-kar) to 26 (Revatī, Nam-dru), as in `rules.md` 10b.
10. **Day animal**, for the handbook lists in `rules.md` 10d: `mod(J + 1, 12)`, with Mouse as 0. This is Henning's "Solar" animal, not the lunar-date animal he prints beside it.

The tiny number in step 9 is needed. On 8 October 2027 the Moon sits exactly on a boundary, and ordinary JavaScript numbers round it the wrong way without it.

Use the printed date and weekday for calendar squares and Good days. The 05:00 rule in section 3 only matters for "now": before 05:00, today's Tibetan day is still yesterday's.

**Two versions of the daily moon step.** Janson says printed almanacs usually use 1/28. Henning's calendars use the finer 3781/105840, and so do these steps. The date differs on about one day in ten years, for example 19 November 2025: 29 here, 30 with 1/28. A printed calendar may therefore disagree on such a day. This doesn't change any New Year. It probably explains the 12 different dates in `sources.md` case 9. That case also found 41 Moon places out in 40,191. With the steps above, no date or place differs.

### Tested against published days

| Published source | Year | Dates | Moon place, or the pair of elements it gives |
|---|---|---|---|
| Henning, day lists | 1899 to 2049 | 55,163 of 55,163 | 55,163 of 55,163 places |
| Same | Same | All 2,107 skipped numbers; day animal on every day | Weekday and place elements on every day |
| Janson, table 8: doubled and skipped days, four calendars | 2012 | 48 of 48 cells | |
| [Rabten calendar](https://www.rabten.eu/downloads/calendarEN.pdf) | 2026 | 364 of 364 | 364 of 364 pairs |
| [NgalSo Spain, 2020](https://www.ngalso.es/es/calendario-tibetano-2021.pdf) | 2020 to Feb 2021 | 248 of 251 | 277 of 280 pairs |
| [NgalSo, 2021](https://www.ngalso.es/es/calendario-tibetano-2021-v3-EN.pdf) | 2021 to Mar 2022 | 231 of 250 | 266 of 283 pairs |
| [NgalSo, 2019](https://www.ngalso.es/es/calender-en-2019.pdf) | 2019 to Feb 2020 | 318 of 356 | 324 of 362 pairs |

Henning's 1954 and 2019 files call both halves of a doubled month 1 "intercalary". The second is labelled "−1", which looks like a slip. We mark only the first as the leap month, as Janson does. Every other leap month agrees.

The Rabten and NgalSo counts cover the days a script could read from the PDFs. In Rabten's, only 15 April was missed, and by eye it matches too: 28, Earth and Water. NgalSo has whole weeks it couldn't read, and those are not counted.

**The NgalSo differences.** They mostly come in runs. Several contradict the calendar's own moon marks: 4 November 2021 is marked "New moon" but numbered 21 (we get 30), and 19 November 2021 is marked "Full moon" but numbered 6 (we get 15). Those are printing slips. Others, such as 11 to 14 February 2019, have no such proof, so they stay counted as differences. The same pages fit the Tsurphu, Mongolian and Bhutanese versions less well than Phugpa in all three years.

**How independent is this?** Janson took constants from Henning, so those two are one voice. Rabten and NgalSo are printed by other Buddhist groups. Neither says what software or almanac it used, so a shared origin can't be ruled out. No scan of a Men-Tsee-Khang almanac was opened.

### Single cases for a test file

| Date | Tibetan date | Moon place | Kind and source |
|---|---|---|---|
| 6 Feb 2000 | Leap month 1, day 1 | 21, Earth | Published, Henning |
| 26 Feb 2012 | Month 1, first of two 5ths | 26, Water | Published, Henning and Janson table 8 |
| 27 Feb 2012 | Second of the two 5ths | 0, Wind | Published, same |
| 19 Nov 2025 | Month 9, day 29, second of two | 14, Wind | Published, Henning |
| 11 Feb 2026 | Month 12, first of two 25ths | 15, Fire | Published, Henning and Rabten |
| 12 Feb 2026 | Second of the two 25ths | 16, Earth | Published, same |
| 18 Feb 2026 | Month 1, day 1 | 22, Water; day animal Pig | Published, Henning and Rabten |
| 23 Feb 2026 | Month 1, day 6; the 7th is skipped | 0, Wind | Published, same |
| 24 Feb 2026 | Month 1, day 8 | 1, Fire | Published, same |
| 3 Mar 2026 | Month 1, day 15 | 9, Fire; day animal Mouse | Published, same |
| 8 Oct 2027 | The boundary case in step 9 | 19, Water | Published, Henning |
| 22 Dec 2026 at 04:59, "now" | Still 21 December's date | | Made up |

### Limits

- Tested from 1899 to 2049, the same range as section 13.
- Only the Phugpa Moon place is tested. Don't show a Mongolian or Tsurphu one from these steps.
- The meanings of the ten pairs are in `rules.md`, not here.

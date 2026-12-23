# How each art counts the birth time

Po: "automatically use the sun, moon, whatever time and date that perfect fit for that Arts for me". There is nothing to choose.

| Art | How |
|---|---|
| Bazi, Zi Wei | Sun time at the birth place; a new day at 23:00 |
| Korean Saju | Korea's own clock: 8 h 30 min ahead of Greenwich in Korea, 4 minutes a degree of longitude elsewhere. A birth from 23:00 to midnight stays on the same day |
| Thai | The clock; the day starts at 06:00, and Wednesday after 18:00 is ราหู. The rising sign counts from sunrise at the birth place |
| Western, Nine Star Ki | The exact moment |
| Indian | The exact moment; the weekday runs from sunrise |
| Feng shui, numerology, Sukuyō | The date as typed |
| Mahabote | The Burmese year; Wednesday splits at noon |
| Tibetan | A day begins at 05:00 where the person was born |
| Java, Bali | Java: a new day at sunset. Bali: at sunrise |

## Rules

- Code: `src/chart/engine/artTime.ts`, `chart.ts`, `time.ts`. `chartForArt(chart, 'saju' | 'ziwei')` gives an art's own chart. The table on Birth details is `birthCount` in `src/people/personChart.ts`: a new art needs its line there.
- **Korean Saju**: `koreanOffsetMinutes`. In Korea always 8 h 30 min ahead of Greenwich (half an hour off +9:00, nothing off +8:30 in the 1954 to 1961 years). Elsewhere 4 minutes for each degree of longitude, with no daily swing of the sun. The rule abroad is our extension; no guide opened covers it, and the page says so. A birth from 23:00 to midnight stays on the same day, so in Korea 00:00 to 00:29 belongs to the day before. `chartForArt(chart, 'saju')` returns the Bazi chart itself when all pillars agree, so read the time from `SajuChart.time` (or `koreanTime`), never from `base.usedLocalTime`.
- **Summer time**: `summerMinutes(zone, utc)` in `src/chart/engine/summerTime.ts`, with the table in `summerTimeData.ts` (116 KB, about 13 KB zipped), made by `scripts/summer-time.py` from the IANA database, up to 2037. Counting by the sun never contained summer time; the table is for births with no longitude, for Saju and for the sentence that says it was taken off. Don't guess it from the smallest offset of the year. Britain 1968 to 1971, Singapore from 1936 and Taiwan 1937 to 1945 count as standard time, as in the database.
- **Sun time.** `meanSolarOffsetMinutes(longitude, zoneOffset)` in `src/chart/engine/time.ts` is the only place that turns a longitude into minutes. It stays within 12 hours of the place's clock, so the date is always the one the place keeps. `trueSolarOffsetMinutes` takes the zone's offset as a third argument, and `koreanOffsetMinutes` and Saju's `lmtShift` use the same helper.
- **No longitude:** the clock with summer time taken off, and Birth details says so. **No birth time:** nothing is moved.
- **Thai**: `thaiChart` takes `lunar`, `animal` and `cs` from the day before for a birth before 06:00, as `sevenOf` did already. `birth`, `be` and the planets stay on the real date.
- **Old Thai years**: `oldThaiYear` in `src/i18n/years.ts`, asked by `DateField` when it gets `onOldYear`. Use that prop on any other box for a birth date. The answer is kept as `thaiYearChecked` in the person's form (optional; old files have none), and is cleared when the year changes. Nothing changes until the person answers. The research says "up to 2483", but 2483 ran only from April to December, so it stops at 2482.
- **Not the same thing:** the two-hour slots of a calendar day in Good days and Today. Korean ones go by the local sun, the Chinese arts' by the clock.

## A birth on a border, and a time nobody is sure of

- **`src/chart/engine/border.ts`** is shared by every art that counts in two-hour slots. `hourBorder(chart)` gives the other possible slot when the counted time is within 15 minutes of an odd hour, or when the sun and the clock (summer time taken off) fall in two slots. `isLateNight` is 23:00 to midnight. No words in it.
- Use `hourBorder(chart)` and `isLateNight(chart.usedLocalTime)`. `HourBorder.other` is a time in the other slot.
- **The choice** is `borderPick` in the person's form (optional; old files have none): `hour`, `night`, `leap`, and `at`, the birth it was made for (`bornAt`). `formToInput` drops it when date, time or place no longer match, so nothing else needs to clear it. `chooseChart` in `people.ts` saves it, for a locked person too, because the birth details stay as they are. It goes into the saved people file.
- `src/arts/bazi/notSure.ts`: with no time, the twelve hours are grouped by the first helping element. A tapped hour is saved as `form.time` with `form.timeGuess`; `guessedTime(form)` says whether it is still a guess, and `DateOnlyNote` says so on every page that rests on it.
- `src/arts/vedic/border.ts` works the Indian chart out again five minutes earlier and later.

## Ages

- **Ages.** `ageOn(birth, on)` and `isAdult(birth, on)` in `src/core/time/age.ts`. A 29 February birthday is 1 March in ordinary years.

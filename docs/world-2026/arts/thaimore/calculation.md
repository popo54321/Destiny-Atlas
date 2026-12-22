# More Thai folk rules: exact steps

Written 22 December 2026. The tables are in [rules.md](rules.md). Tested with a script against suriyayatra 0.2.5, the library the app uses: every published grid box, calendar mark and lady below came out right. The two misses are poses, in 2547 and 2551 (section 5).

## 1. When things start

| Rule | Day starts | Month or year starts | Clock |
|---|---|---|---|
| ยามอุบากอง | 06:00, so 00:00 to 05:59 belongs to the weekday before | Not used | The clock on the wall, where the person sets out |
| Couples | See section 3 for births close to the year change | **First waxing day of lunar month 5** | Thai calendar date |
| วันจม, วันฟู | The calendar date | Thai lunar month | Thai calendar date |
| Elephant rhyme | The calendar date | Not used | Thai calendar date |
| นางสงกรานต์ | **06:00** for her weekday | The moment the Sun enters Aries, 13 or 14 April | Thai time |

Kapook and ENNXO both say 06:00 for the watches. No opened source times them from the real sunrise, so the app's "sunrise" setting for the birth day doesn't apply here.

## 2. ยามอุบากอง

Input: local date `d` and minute of the day `t` (0 to 1439).

1. If `t < 360`, use the weekday before `d` and add 1440 to `t`. `w` = weekday, Sunday 0 to Saturday 6.
2. `k = floor((t − 360) / 144)`, 0 to 9. `night = k ≥ 5`. `k = k mod 5`.
3. `value = ['4', 'X', '0', '2', '1'][(k − w) mod 5]`, with a mod that never goes negative. '0' is the empty box.

**Edges.** The printed hours run 06:01–08:24, 08:25–10:48. The steps above put 08:24 exactly into the second watch, one minute off the print. Do that anyway: ยามอัฐกาล in the app also starts on the exact minute, and shown times read 06:00–08:24, 08:24–10:48.

**On one calendar day** there are 11 pieces: three from the night before (its third watch from midnight to 01:12, then watches 4 and 5), today's five, and tonight's first three, the last cut at midnight.

**Outside Thailand.** Use the local clock, daylight saving included, and the local weekday. No source covers this. It is our choice, and it fits a rule made of clock times. Nothing depends on latitude.

**In the score.** Keep it apart from ยามอัฐกาล: its own line, never merged into the same slots. Only for travel, flights, collecting a car, and meeting people. Suggested: ●●●● +1, ●● +0.5, empty 0, ● −0.5, ✕ −1. It never bans, and never lifts a day or an hour another rule bans. These weights are ours.

## 3. Couples by birth-year group

1. Animal of each person: `S.yearAnimal(date)`, 0 = ชวด to 11 = กุน. This is what `ThaiChart.animal` already uses.
2. Group by index: `Dm Hm Yf Hf Dm Hm Df Df Ym Ym Yf Hf`.
3. Look up the pair without order. 21 lines cover every case.

**When the animal changes.** Four rules are in use: Chinese New Year, the first waxing day of month 5 (12 March to 11 April in the years 1930 to 2035), 13 April, and 1 January on many forms. **Use the first waxing day of month 5**, for two reasons:

- King Rama IV's proclamation for 1864 says so. From Thursday, month 5, waxing 1, write "ปีชวด", and change the era number later, on วันเถลิงศก.
- The palace still does it. Its 2569 notice calls 14 April "แรม 12 ค่ำ เดือน 5 ปีมะเมีย", two days before the era number changed.

The Khmer page the gap report cites also counts from the first waxing day of ចេត្រ, the same moon.

**Births from 1 January to 13 April:** also work out the group for the animal the person may believe is theirs (Chinese New Year's and 13 April's). If the group differs, show both lines and say why. No birth time is needed. A birth between midnight and dawn on the first day itself follows the calendar date.

**Range:** suriyayatra's lunar calendar covers C.S. 1250 to 1600, about 1888 to 2238.

## 4. Isan days and the elephant rhyme

1. `L = S.toThaiLunar(date)`, `m = L.month`, `w` = weekday.
2. **Use `m` as it is.** Don't add 2 as for the Lanna calendar.
3. `sink = m ≤ 7 ? (m + 4) mod 7 : m − 8`. `rise = (sink + 3) mod 7`. (12 gives 4, Thursday, and Sunday.)
4. วันจม if `w = sink`, วันฟู if `w = rise`.
5. **Second month 8** (`L.secondEighth`): treat it as month 8. No opened source says so. It is what the app's textbook rules do.
6. Elephant: day `L.day`, 1 to 15, the same for waxing and waning. Lucky if 1, 3, 6, 11 or 13. A 29-day month has no waning 15.

**Outside Thailand** use the date at the place of the event and read it on the Thai lunar calendar, as the app's Thai calendar does now. Don't move the Moon to another time zone.

There is no cut at 06:00 here. The printed Isan calendar gives whole calendar dates.

## 5. นางสงกรานต์

Input: a year A.D. `y`; `cs = y − 638`.

1. `e = S.eraYear(cs)`. The era change is at `S.thaloengSokSeconds(cs)` on day `e.thaloengSokJdn`.
2. **The Sun enters Aries 2 days, 3 hours, 57 minutes and 36 seconds (187,056 s) earlier.** Call it `M`, Thai time.
3. Her weekday is the weekday of `M`, or **the day before if `M` is earlier than 06:00**.
4. Pose: 06:00 to noon standing, noon to 18:00 sitting, 18:00 to midnight lying with eyes open, midnight to 06:00 lying with eyes closed.

`M` moves on 6 hours, 12 minutes and 36 seconds each year. From 1888 to 2100 it falls between 11 and 15 April. From 1999 to 2028 it is always the 13th or 14th.

**The palace's own minutes differ.** วันเถลิงศก agrees to the second in every notice I checked, but `M` is off by 0 to 37 minutes, nearly always with the palace earlier. Nobody has published its method. What to do:

- **Print the palace's minutes** for years in the table below, and "about" with the hour for others.
- **Lady:** trouble only if `M` is from 05:50 to 06:40. In 1930 to 2037 that is 2491 (06:19:48), 2518 (06:00:00), 2549 (06:30:36) and 2576 (06:10:48). Show the calculated lady with "ตามการคำนวณ" until someone finds the notice.
- **Pose:** if `M` is within 40 minutes of 06:00, noon, 18:00 or midnight, leave the pose out unless a notice gives it. 2551 also shows that the palace's "ค่ำ" is later than 18:00: she sat at 18:24. Store the palace's pose for 2547 and 2551.

**For a birth:** turn the birth moment into Thai time (Asia/Bangkok). If it is before `M` of that year, use the lady of the year before. If the time is unknown and the date is the date of `M`, show both. Someone born on 10 January 1990 has the lady of 1989.

**For today:** from 1 January until the Sun crosses, last April's lady is still on duty. The new one can be announced beforehand as "coming on 14 April".

## 6. Test cases

**Published** means the source gives the answer itself. All were run.

| # | Rule | Input | Expected | Origin |
|---|---|---|---|---|
| 1 | Watches | Sunday 10:00 | ✕ | Published, Thairath |
| 2 | Watches | Saturday 10:00 | ●●●● | Published, Tri Petch |
| 3 | Watches | Friday 08:00 | ●●●● | Published, ENNXO |
| 4 | Watches | **Tuesday 18:30, night** | ●● | Published, Kapook |
| 5 | Watches | Tuesday, fifth day watch | empty | Published, Hora Khmer's live page |
| 6 | Watches | All 35 boxes | As the grid | Published, Tri Petch and Hora Khmer |
| 7 | Watches | Wednesday 02:00 | Tuesday night, watch 4, ✕ | Made up |
| 8 | Watches | Monday 05:59, then 06:00 | Sunday night watch 5 (●), then Monday watch 1 (●) | Made up |
| 9 | Isan | วันจม in August 2022 | 1, 8, 15, 22 and 30 | Published, Isan calendar page |
| 10 | Isan | วันฟู in August 2022 | 4, 11, 18 and 25 | Published, same page |
| 11 | Isan | Sunday 1 August 2027, แรม 14 ค่ำ เดือน 8 | วันจม, while the app has อธิบดี and ดิถีมหาสิทธิโชค | Made up |
| 12 | Isan | Sunday 2 August 2026, แรม 4 ค่ำ, second month 8 | วันจม | Made up |
| 13 | Animal year | 14 April 2026 | มะเมีย, deva female | Published, palace notice |
| 14 | Animal year | 18 and 19 March 2026 | มะเส็ง, then มะเมีย | Made up |
| 15 | Couples | Rat with Horse | Dm–Df, very good | Published, Khmer book and Thai list |
| 16 | Couples | Rat with Rabbit | Dm–Hf, the split pair | Published, both sides |
| 17 | Elephant | 22 December 2026, ขึ้น 13 ค่ำ เดือนอ้าย | "ชัยะผาบชมพู", lucky | Made up |
| 18 | Songkran | Born 10 January 1990 | กิริณีเทวี, of Thursday 13 April 1989 | Made up |
| 19 | Songkran | Born 20 April 1990 | กิมิทาเทวี (`M` 03:09 on Saturday 14 April, so Friday) | Made up |
| 20 | Songkran | The 20 years below | Lady and pose | Published |

### Songkran, calculated against announced

| Year | Calculated `M` | Palace | Lady | Pose |
|---|---|---|---|---|
| 1864 | 11 April 12:41:24 | "บ่าย ๒๔ นาที", 12:24 | Not named; Monday, as calculated | Not given |
| 2542 (1999) | 14, 11:02:24 | 10:58:58 | Wednesday ✓ | Standing ✓ |
| 2547 (2004) | 13, 18:05:24 | 17:36 | Tuesday ✓ | **Sitting; calculated lying** |
| 2551 (2008) | 13, 18:55:48 | 18:24 | Sunday ✓ | **Sitting; calculated lying** |
| 2552 (2009) | 14, 01:08:24 | 01:13:14 | Monday ✓ | Eyes closed ✓ |
| 2553 (2010) | 14, 07:21:00 | 07:19:19 | Wednesday ✓ | Standing ✓ |
| 2554 (2011) | 14, 13:33:36 | 13:25:25 | Thursday ✓ | Sitting ✓ |
| 2555 (2012) | 13, 19:46:12 | 19:46:12 | Friday ✓ | Eyes open ✓ |
| 2556 (2013) | 14, 01:58:48 | Saturday 13 April, no time printed | Saturday ✓ | Eyes closed ✓ |
| 2557 (2014) | 14, 08:11:24 | 14 April, no time printed | Monday, by name and tiger ✓ | Standing ✓ |
| 2558 (2015) | 14, 14:24:00 | 14:14:14 | Tuesday ✓ | Sitting ✓ |
| 2559 (2016) | 13, 20:36:36 | 20:00:00 | Wednesday ✓ | Eyes open ✓ |
| 2561 (2018) | 14, 09:01:48 | 08:56:57 | Saturday ✓ | Standing ✓ |
| 2563 (2020) | 13, 21:27:00 | "29 นาฬิกา 48 นาที", a misprint | Monday ✓ | Eyes open ✓ |
| 2564 (2021) | 14, 03:39:36 | 03:39:40, on a civil Wednesday | **Tuesday** ✓ | Eyes closed ✓ |
| 2565 (2022) | 14, 09:52:12 | 09:45:46 | Thursday ✓ | Standing ✓ |
| 2566 (2023) | 14, 16:04:48 | 16:01:02 | Friday ✓ | Sitting ✓ |
| 2567 (2024) | 13, 22:17:24 | 22:24 (Thairath prints 22:17:24) | Saturday ✓ | Eyes open ✓ |
| 2568 (2025) | 14, 04:30:00 | 04:28:28, on a civil Monday | **Sunday** ✓ | Eyes closed ✓ |
| 2569 (2026) | 14, 10:42:36 | 10:34:35 | Tuesday ✓ | Standing ✓ |

Years 2564 and 2568 are the ones that prove the 06:00 rule. In 1864 the proclamation also gives the era change at 16:39 on Wednesday, and the formula gives 16:39:00.

Kapook prints Saturday for 14 April 2557, but that day was a Monday, and its lady and tiger are Monday's. Thairath has the 2567 lady sitting; the Public Relations Department's copy of the notice has her lying with her eyes open.

## 7. Where the code would go

No code was changed. Suggestions only:

| Rule | Place |
|---|---|
| Watches | A function beside `yamAttakan` in `src/arts/thai/thaiDays.ts`; a separate strip on Today; a line in `goodDays.ts` for travel and `car` |
| Couples | A new table and `MatchPoint` in `src/arts/thai/match.ts`, for `purpose === 'love'` |
| Isan days | With J55's northern days, one setting with three choices |
| Elephant | The Thai calendar's day panel, and a small card on Today |
| Songkran | `src/sections/festivals/thai.ts`, and the birthday page in `src/sections/birth/` |

`thaiYearOf` in `src/sections/birth/chong.ts` changes the animal on 13 April, and the Thai chart on the first waxing day of month 5. For births between the two dates the pages name different animals. That is a question for whoever builds this, and it is there today without any new rule.

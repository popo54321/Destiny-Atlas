# Lanna days: from a date to the month and day

Written 22 December 2026 for J52 and J55. The day tables are in [rules.md](rules.md), which also lists the sources by their short marks (CMU25, CMU26, RL22, RL25, WTK, ML).

**In short**

- **The app's Thai lunar calendar can be used as it is.** `toThaiLunar` in suriyayatra 0.2.5 gave the printed lunar day for all 970 days of the RMUTL calendars and 729 of 730 cells of the CMU ones. The other cell is a misprint. Only the month number needs changing.
- Default: Lanna month = central Thai month + 2. The Tai Lue and Tai Khuen count, + 1, is a setting.
- The checks cover an ordinary year (2022), a year with an extra day (2025) and a leap-month year (2026).

## 1. Steps

Input: a calendar date `d` in Thailand (year, month, day). No time or place.

1. `L = toThaiLunar(d)`: central month `L.month` (1 to 12), `L.secondEighth`, waxing or waning `L.phase`, day `L.day`.
2. **Lanna month:** `m = ((L.month + 1) mod 12) + 1`. For the Tai Lue count, `h = (L.month mod 12) + 1`.
3. `w` = weekday, Sunday 0 to Saturday 6.
4. **วันเสีย:** look up `m mod 4`: 1 → {0, 1}; 2 → {2}; 3 → {4, 6}; 0 → {3, 5}. True if `w` is in the set, **unless** `d` is วันพญาวัน (step 8).
5. **วันทุน:** `m mod 4`: 1 → {2}; 2 → {4, 6}; 3 → {3, 5}; 0 → {0, 1}.
6. **วันหัวเรียงหมอน, Chiang Mai list:** waxing and day in {2, 7, 10, 11, 12, 13}, or waning and day in {4, 7, 10, 13, 14}. Drop it if step 4 is true.
7. **วันเก้ากอง:** take the earthly branch of the day, `b` (子 = 0 … 亥 = 11). Its names in Lanna are ไจ้ เป้า ยี เหม้า สี ไส้ สะง้า เม็ด สัน เร้า เส็ด ไค้.
   - Chiang Mai University and Wat That Kham: `b = (8 − m) mod 12`.
   - The calendar society, in RL22 and RL25: `b = (9 − m) mod 12`. Within a month this is the next day; see the end of section 7 for month changes.
   - Two such days are usually 12 days apart. Across a month change it can be 11, since the target moves back by one, or now and then 23. In a leap year both months 10 use the same target.
8. **วันพญาวัน** is the day of เถลิงศก: the date of `eraYear(d.year − 638).thaloengSokJdn`, as `csOfDay` already uses. It is 16 April in both CMU years and in RL22 and RL25. ML gives 16 April for every year from 2013 to 2042. Don't fix it at 16 April in code.

Anchor for step 7: 1 January 2026 is ดับใค้ in CMU26, branch 亥, `b = 11`. The app's day pillars should give the same branch; test that before reusing them. Use the calendar date at midnight, not the 23:00 rule.

## 2. Which month count

| Lanna, default | 1 เกี๋ยง | 2 ยี่ | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Central Thai | 11 | 12 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |
| Tai Lue, Tai Khuen | 12 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 |
| Usual days in the month | 29 | 30 | 29 | 30 | 29 | 30 | 29 | 30 | 29 | 30 | 29 | 30 |

Source: table in RL25, "คำอธิบายปฏิทิน". ML gives the same.

- **Two ahead, เดือนปากเล้ม.** RL22 calls it the one mostly used in Lanna. CMU25 and CMU26 print only this. **This is the default.**
- **One ahead, เดือนโหรา.** RL22 gives the places: Mae Sai, Chiang Khong, Chiang Kham, part of Pong and Nan from Tha Wang Pha north, among people with Tai Lue and Tai Khuen culture.

**Why it can't be skipped.** The two counts never give the same วันเสีย, because neighbouring rows of the table share no weekday. With the wrong count, every single one is wrong.

**Setting.** Under "Count northern Thai days", offer "ทั่วไปทางเหนือ / Most of the north" and "ไทลื้อ ไทขืน / Tai Lue and Tai Khuen". The second replaces `m` with `h` in steps 4 and 5 and in the even-month preference. It doesn't change วันหัวเรียงหมอน. For วันเก้ากอง show both days whatever the setting, because that split is between calendar makers and not between regions.

RL25 warns that Kengtung and other countries may place the leap month in another year. So this setting is for northern Thailand only. Don't call it a Kengtung, Lao or Sipsongpanna calendar.

Say the month is northern whenever it is shown: "เดือน 3 (นับแบบเหนือ)". Songkran is in northern month 7, central month 5.

## 3. Leap months and extra days

| Year type | What happens | Days |
|---|---|---|
| Leap month, อธิกมาส | Central month 8 comes twice, เดือนแปดสองหน. In Lanna it is **month 10** twice (ML: สิบก่อน, สิบหลัง); in Tai Lue month 9 twice | 384 |
| Extra day, อธิกวาร | Central month 7, **Lanna month 9**, has 30 days instead of 29 | 355 |
| Ordinary | | 354 |

A central leap month 8 is **not** Lanna's month 8, which is the central month 6.

Both months 10 count as month 10 for every rule. CMU26 prints เดือน ๑๐ for both, 60 days from 15 June to 13 August 2026, and keeps Tuesday as วันเสีย all the way through. The library gives this without extra code, because it returns `month: 8` for both.

Dates for the next leap years come from the library: 2026, 2029 and 2031 have a leap month; 2030 has the extra day. ML gives the same three leap years.

## 4. When the day starts

**The calendar date, from midnight, Thai time (UTC+7).** Printed calendars have one box per date. RL25's New Year notice supports this: it gives the moment as 04:30 on Monday 14 April 2025, and already calls it the second waning day, ก่าเป้า, which is that date's own box. No opened source states a rule in words, so this is **a choice backed by one example**.

This differs from births in the Thai art, where the day starts at 06:00. Good days already works by date, so nothing changes there. The marks belong to the date, and don't alter the watches from 00:00 to 06:00, which the app counts with the previous Thai day.

The person's own time zone doesn't matter. A wedding in London on 12 August uses 12 August.

## 5. Supported range

- **Calculated:** 13 March 1888 to 4 April 2239, the library's range (จ.ศ. 1250 to 1600). Outside it, show no northern line.
- **Checked here against Lanna calendars:** January 2022 to April 2023, and all of 2025 and 2026.
- **Checked by the library's own authors for the central calendar:** B.E. 2539 to 2574 (1996 to 2031).
- After 2031 dates follow the rules, but the official calendar can still move a month or a day. For old dates, a Lanna manuscript may have put its leap month in another year. The feature is for planning, so this matters little.

## 6. How the printed calendars compared

Run by script on 22 December 2026, reading the text of the PDFs. Where they differed I looked at the page image for CMU.

| Calendar | Checked | Result |
|---|---|---|
| RL22, Jan 2022 to Apr 2023 | 485 days: lunar day, both month numbers, society วันเก้ากอง | All agree |
| | วันเสีย, two-ahead count | 481 of 485 |
| | วันเสีย, one-ahead count | 483 of 485 |
| | วันทุน, two-ahead count | 483 of 485 |
| RL25, Jan 2025 to Apr 2026 | 485 days: lunar day, both month numbers, both วันเสีย, society วันเก้ากอง | **All agree** |
| CMU25, 2025 | 365 cells: month and lunar day | 364 of 365 |
| | วันเสีย in the monthly summaries | 87 of the 88 dates printed are right; 2 are missing |
| | วันเก้ากอง | All 29 agree |
| CMU26, 2026 | 365 cells: month and lunar day | All agree |
| | วันเสีย | All 90 printed dates agree; 2 by the table are unmarked |
| | วันเก้ากอง | All 30 agree |

Together that is 1,215 different dates.

**Every difference in วันเสีย and the lunar day**

| Date | Printed | Table | Why I follow the table |
|---|---|---|---|
| 15 Oct 2022, Saturday | เสีย | no | RL22's own verse gives month 1 Sunday and Monday |
| 17 Oct 2022, Monday | not marked, printed as วันทุน | เสีย | Same |
| 23 Dec 2022, Friday | not marked | เสีย | Month 4; other Fridays in it are marked |
| 21 Apr 2023, Friday | not marked | เสีย | Month 8, same reason |
| 22 Nov 2022 and 24 Dec 2022, one-ahead count | marked; not marked | the reverse | Single slips |
| 29 Mar 2025, Saturday | not marked in CMU25 | เสีย | First day of month 7. RL25 marks it |
| 10 Apr 2025, Thursday | summary says the 11th | เสีย | The day's own box says วันเสีย on the 10th |
| 30 Apr 2025 | waxing 5 | waxing 4 | The day before is waxing 3. RL25 says 4 |
| 16 Apr 2026, Thursday | not marked in CMU26 | เสีย by weekday | **Not a slip:** วันพญาวัน. The app follows CMU |
| 10 Nov 2026, Tuesday | not marked in CMU26 | เสีย | First day of month 2; the 17th and 24th are marked |

**วันหัวเรียงหมอน.** RL25 fits the app's present list, with no mark on a day off that list, and no marks during Lent. CMU25 and CMU26 fit the Chiang Mai list, once days with a red mark are dropped, except for a few: 28 February and the second half of July 2025 are unmarked, 30 April 2026 is marked in place of the 28th, and 4 July 2026 in place of the 3rd. 25 July 2026 is unmarked.

ML says that it checked its own calendar against printed ones on 1,318 days in a row. Its month table for 2027 has the same first day of every month as the library. That is another calculation, not a printed calendar.

## 7. Test cases

"Published" means the calendar prints it. "Made up" means it was worked out here with the steps above.

| # | Date | Expected | Kind |
|---|---|---|---|
| 1 | 16 Feb 2022, Wed | Waxing 15, month 5 (Tai Lue 4). Not วันเสีย; วันเสีย in the Tai Lue count | Published, RL22 |
| 2 | 8 Mar 2022, Tue | Waxing 6, month 6 (Tai Lue 5). วันเสีย; วันทุน in the Tai Lue count | Published, RL22 |
| 3 | 8 Feb 2022, Tue | Month 5. วันทุน. Society วันเก้ากอง | Published, RL22 |
| 4 | 8 Jan 2025, Wed | Waxing 10, month 4. วันเสีย | Published, CMU25 and RL25 |
| 5 | 2 Apr 2025, Wed | Waxing 5, month 7. Chiang Mai วันเก้ากอง (วันเป้า) | Published, CMU25 |
| 6 | 7 Apr 2025, Mon | Waxing 10, month 7. วันหัวเรียงหมอน in both lists | Published, CMU25 and RL25 |
| 7 | 10 Apr 2025, Thu | Waxing 13, month 7. วันเสีย, so no Chiang Mai wedding mark | Published, box in CMU25 |
| 8 | 25 Jun 2025, Wed | **Waning 15**, month 9: the extra day | Published, CMU25 and RL25 |
| 9 | 16 Apr 2026, Thu | Waning 14, month 7. วันพญาวัน. **Not** วันเสีย; Chiang Mai วันหัวเรียงหมอน | Published, CMU26 |
| 10 | 14 Jul 2026, Tue | Waning 15, first month 10. วันเสีย | Published, CMU26 |
| 11 | 15 Jul 2026, Wed | Waxing 1, **second** month 10. Not วันเสีย | Published, CMU26 |
| 12 | 21 Jul 2026, Tue | Waxing 7, second month 10. วันเสีย, no Chiang Mai wedding mark | Published, CMU26 |
| 13 | 5 Nov 2026, Thu | Waning 10, month 1. วันหัวเรียงหมอน, Chiang Mai วันเก้ากอง | Published, CMU26 |
| 14 | 24 Nov 2026, Tue | Waxing 15, month 2, ยี่เป็ง. วันเสีย | Published, CMU26 |
| 15 | 22 Dec 2026, Tue | Waxing 13, month 3 (Tai Lue 2). Not วันเสีย; วันเสีย in the Tai Lue count. Chiang Mai วันเก้ากอง is the 21st, the society's the 22nd | Made up. ML's website agrees |
| 16 | 8 Jan 2027, Fri | Waxing 1, month 4 begins. วันเสีย | Made up. ML's website agrees |
| 17 | 12 Aug 2027, Thu | Waxing 10, month 11. วันเสีย, while the central rules give ธงชัย and ราชาโชค | Made up |
| 18 | 3 Jan 2028, Mon | Waxing 7, month 4. วันทุน and วันหัวเรียงหมอน in both lists | Made up |

**A longer test worth keeping.** For every date from 2022 to 2031: `m` and `h` never share a วันเสีย; and วันเสีย and วันทุน never meet. My script found no date where the two counts share a วันเสีย. Of 303 Chiang Mai วันเก้ากอง, 293 were followed by the society's day and 10 were not, all at a month change.

**Month changes and วันเก้ากอง.** The society's `b` is one more than Chiang Mai's within the same month. If Chiang Mai's day is the last of its month, the next day belongs to a new month whose target has moved back by one, so the society's day doesn't come that time. The other way round, the society's day can be the first of a month with no Chiang Mai day before it. Work each out by the formula, never as "the other plus one".

## 8. For the builder

- Put the rules in one small file in `src/arts/thai/`, taking a date and returning `{ month, second, sia, thun, hua, kaokong, kaokongLater }`. It needs `S.toThaiLunar`, `S.csOfDay` and the day branch.
- No new library and no yearly tables are needed.
- The scratch scripts are not in the project. The published rows above can go straight into a Vitest file.

# Lanna days: source check

Written 22 December 2026 for J52 and J55 by the historian, who had no part in [rules.md](rules.md) or [calculation.md](calculation.md). Where this file differs from them, use this one.

**In short**

- **The วันเสีย table is sound.** Three printed makers and one dictionary give it. My own script agrees with every one of the 485 days in a calendar the calculation expert hadn't used, including both months of the 2026 leap year.
- **The publisher's copies of both Chiang Mai calendars exist.** The 2025 file on GitHub is the same file, byte for byte. The 2026 pages match the page images on the university's site.
- **One rule is wrong for the builder.** The Chiang Mai wedding mark is also left off on four other kinds of day, not only on วันเสีย. As written, the app would recommend a wedding on days that the calendar marks as bad.
- **One rule is now much stronger.** วันพญาวัน isn't วันเสีย: Chiang Mai's calendars leave the mark off in all four years I could test.

## 1. What has to change

| # | In the files now | What the sources say | Do this |
|---|---|---|---|
| 1 | calculation.md, section 1, step 6, and rules.md, section 3, rule 1: drop the wedding mark only when the day is วันเสีย | Chiang Mai also leaves it off on วันมัจจุ, วันวอดวาย, วันไหม้ and วันเน่า. Its wedding list says to avoid the first three, and มรดกล้านนา leaves the mark off for them too | Drop the mark on those days, without showing their names. Formulas are in section 5 |
| 2 | rules.md, section 2: the วันพญาวัน exception rests on one year | 16 April is unmarked in 2020, 2021, 2022 and 2026, although the table would mark it each time. The 2022 calendar also lists it among the good days | Keep the exception. It is sourced |
| 3 | rules.md, section 5: use วันทุน with a small weight | RMUTL alone, in its 2022 calendar. The column is gone in both later calendars, 2025 and 2026 | Leave it out |
| 4 | rules.md, section 4: the calendar society "ruled" on the later วันเก้ากอง | That is the 2022 and 2025 wording. The 2026 foreword gives another reason: it is how the system began ("ใช้ตามที่มาของระบบนี้") | Show both days, and don't call either one the exception |
| 5 | rules.md, section 4: two texts call วันเก้ากอง good for other work | Chiang Mai does too: good for every auspicious work, "but cremation is forbidden" | No change on screen. It shows that the day is about cremation only |
| 6 | rules.md, section 1: the PDFs are copies on GitHub | Links to the publisher are in section 2 | Cite the publisher |
| 7 | calculation.md, section 7: tests 15 and 16 are "made up" | Both are printed. CMU26 and RL26 cover 22 December 2026, and RL26 covers 8 January 2027 | Mark them as published |

## 2. The sources, opened again

| Mark | What I opened | Result |
|---|---|---|
| **CMU25** | [The publisher's page](https://accl.cmu.ac.th/Lanna/calendar/2568) and [its PDF](https://accl.cmu.ac.th/Download/getDownloadCalendar/2568/3126) | The PDF has the same SHA-256 as the GitHub copy. **Confirmed** |
| **CMU26** | [The publisher's page](https://accl.cmu.ac.th/Lanna/calendar/2569), all 24 page images | The full PDF is behind a form asking for a name and an email address, so I didn't request it. A script paired each of the 24 GitHub pages with one page image on the site. I also read six month pages and four rule pages there by eye. **Confirmed** as the same calendar |
| **CMU20, CMU21, CMU22** | April pages for [2020](https://accl.cmu.ac.th/Lanna/calendar/2563), [2021](https://accl.cmu.ac.th/Lanna/calendar/2564) and [2022](https://accl.cmu.ac.th/Lanna/calendar/2565) | New. Same maker, อาจารย์สนั่น ธรรมธิ |
| **RL22, RL25** | The two PDFs linked in rules.md, on the university's own sites | **Confirmed** |
| **RL26** | [January 2026 to April 2027](https://e-cms.rmutl.ac.th/assets/upload/files/2025/11/%E0%B8%9B%E0%B8%8F%E0%B8%B4%E0%B8%97%E0%B8%B4%E0%B8%99%E0%B8%A5%E0%B9%89%E0%B8%B2%E0%B8%99%E0%B8%99%E0%B8%B2_%E0%B9%82%E0%B8%AB%E0%B8%A3%E0%B8%B2%E0%B8%9B%E0%B8%B2%E0%B8%81%E0%B9%80%E0%B8%A5%E0%B9%89%E0%B8%A1_%E0%B8%A8%E0%B8%A7%E0%B8%98_1388_%E0%B8%82%E0%B8%A7%E0%B8%B2%E0%B8%87.pdf), by ศักดิ์นรินทร์ ชาวงิ้ว, RMUTL | **New.** The best test we have, as neither file above used it |
| **WTK** | The scan, printed pp. 8 to 12 and 33 to 35, with the title and printing pages | Tables confirmed. The book was printed in 2,000 copies for the abbot's 60th birthday merit-making, and the scan carries a National Library stamp. I found no copy from the temple or the printer. **GitHub is still the only one** |
| **ML** | [Dictionary](https://moradoklanna.com/dict/?วันเสีย), [calendar notes](https://moradoklanna.com/calendar/about), [today's page](https://moradoklanna.com/calendar) and an [article on birth days and วันเสีย](https://blog.moradoklanna.com/ปฏิทินวันเกิดวันเสีย/) | **Confirmed** |
| **TT** | The Chiang Rai restaurant page | Confirmed, and still a retelling |
| **MW** | *Matichon Weekly* | Refused me (403). rules.md says it was read earlier. I don't count it |
| [Sanook](https://www.sanook.com/horoscope/319931/) | A summary of CMU26 | New, but only a retelling |

**A table to know about.** Search results quote a [blog post by หนานกำไฟ](https://www.gotoknow.org/posts/548535) that seems to swap two rows, giving months 3, 7 and 11 to Friday and Wednesday. The page refused me, so I couldn't read it. Every source I opened gives our order, and so do the printed days.

**How separate the voices are.** Chiang Mai University, RMUTL and Wat That Kham are different makers, but not strangers: RL22 thanks the author of WTK. มรดกล้านนา has its own dictionary, by อ.จรีย์ สุนทรสิงห์, but tests its calendar against printed ones. I count makers here, not lines of descent.

**Copyright.** Chiang Mai's page reserves all rights, and forbids copying, changing or publishing the calendar for advertising, trade or commercial purposes. We take the rules only. No scans, no pasted lists of dates and none of its sentences in the app.

## 3. Every rule and table row

**Marks.** *Sourced*: opened sources say it, with the number of separate makers. *Partly*: one maker, or a wider or narrower claim than ours. *Our choice*: no source says it.

### วันเสีย

| Rule or row | Mark |
|---|---|
| Months 1, 5, 9: Sunday and Monday | Sourced, 4: CMU, RMUTL, WTK, ML |
| Months 2, 6, 10: Tuesday only | Sourced, 4 |
| Months 3, 7, 11: Thursday and Saturday | Sourced, 4 |
| Months 4, 8, 12: Wednesday and Friday | Sourced, 4 |
| The rhyme in northern speech | Partly, 1: ML. RMUTL and WTK give the same content as tables |
| The names ปรัสสทา and พละสัททา | Partly, 1 each: RMUTL and WTK |
| The "roof" and "pot" verse | Partly, 1: RMUTL. Not shown |
| Skip for weddings | Sourced, 3: CMU, RMUTL, ML |
| Skip for house-warming, opening a shop and a new car | Sourced, 2: CMU, ML |
| Skip for building a house | Partly, 1: RMUTL |
| Skip for engagements | Our choice, by extension. No list names engagement |
| Skip for any auspicious event | Sourced, 2: CMU, ML |
| Avoid for cremation, "not strict" | Partly, 1: CMU. ML's dictionary says that people check the day for sad events as well as happy ones |
| Nothing for travel, haircuts, study, work or medical care | Our choice, from silence. ML's older wording covers "anything at all", but no list names these |
| Not tied to a birth date | Sourced, 1: ML says neither its dictionary nor the printed calendars set วันเสีย by a person's birth |
| วันพญาวัน isn't วันเสีย | Sourced, 2: CMU, four years out of four, and ML, which counts it as a good day. RMUTL still prints the mark |
| No link with Burma on screen | Right. No opened source states one |

### วันหัวเรียงหมอน

| Rule or row | Mark |
|---|---|
| Chiang Mai list, waxing 2, 7, 10, 11, 12, 13 and waning 4, 7, 10, 13, 14 | Sourced, 2: WTK in words, CMU by its printed days |
| Second list, waxing 7, 10, 13 and waning 4, 8, 10, 14 | Sourced, 2: RMUTL and ML. I checked January 2026 in RL26 by eye, and all eight marks fit |
| Left off on วันเสีย | Partly, 2: CMU and ML do this. RMUTL doesn't: it prints both marks on 7 and 25 January 2026 |
| Left off on วันมัจจุ, วันวอดวาย and วันไหม้ | Sourced, 2: CMU's list and days, and ML in words. **Missing from the build steps** |
| Even northern months preferred | Sourced, 2 for weddings: CMU, RMUTL. 1 for house, shop and car: CMU |
| Not during Buddhist Lent | Sourced, 3: CMU, RMUTL, ML. CMU still prints the marks |
| "Days off the list are not good" | Partly, 1: WTK. Rightly left out |

### วันเก้ากอง

| Rule or row | Mark |
|---|---|
| All twelve rows, 1 เม็ด to 12 สัน | Sourced, 2: WTK pp. 8 to 10, read again row by row, and CMU by its printed days |
| The same table read with the Tai Lue month number | Sourced, 2: RMUTL and ML. ML puts this one first |
| No cremation on it | Sourced, 3: CMU, WTK, ML |
| CMU's reason about relatives | 1: CMU. **Never show it** |
| Not on big holy days, or on Tuesday, Wednesday or Friday | Partly, 1: CMU. The central rules in the app already cover Friday |

### Months, days and scores

| Rule | Mark |
|---|---|
| Northern month = central month + 2 | Sourced, 4 |
| Tai Lue and Tai Khuen month = central + 1, and the places that use it | Sourced, 2: RMUTL for the places, ML for the count |
| Both months 10 follow the month 10 rules | Sourced, 2: CMU26 and RL26, day by day. RL26 prints them as 10 (1) and 10 (2) |
| The day starts at midnight | Our choice, backed by one example in RL25 |
| วันทุน | Partly, 1, and dropped by its own maker. Leave out |
| Off by default, all scores, and "the skip side wins" | Our choice |

**One correction to the regions.** RL26 adds that the "one ahead" count was once wider. It is in an inscription from about 500 years ago at Wat Phra That Lampang Luang and in one at Wat Rampoeng in Chiang Mai, and part of Lampang kept it until the time of Khruba Siwichai. So don't write that it was "always only Tai Lue".

## 4. My own test

I wrote a new script and took only the lunar date from `toThaiLunar` in suriyayatra 0.2.5. The weekday, the 12-day round, both month numbers and the tables are my own code.

**RL26, 1 January 2026 to 30 April 2027: all 485 days.** The script read 482. I read 14 to 16 April 2027 by eye, because the text of those lines is broken.

| Checked | Agree |
|---|---|
| Weekday, day name, both month numbers | 482 of 482 |
| Lunar day, where a number is printed in the text | 450 of 450. The other 32 are the last day of a half month |
| วันเสีย, main count | **485 of 485** |
| วันเสีย, Tai Lue count | 481 of 482. 15 June 2026 is unmarked, on the first day of a month: a slip |
| วันเก้ากอง, later version | **485 of 485** |

**The leap month.** All 60 days, 15 June to 13 August 2026, agree on the month number, on which of the two months it is, and on all nine วันเสีย: 16, 23 and 30 June, 7, 14, 21 and 28 July, 4 and 11 August.

120 of these days, January to April 2027, hadn't been tested against any calendar before.

**CMU26, from the publisher's month images.** I read April, May, July, August, October and November 2026 by eye, 184 days. The printed วันเสีย list equals the table except for 16 April (วันพญาวัน) and 10 November (first day of a month, a slip). All 16 วันเก้ากอง agree. By script, the month and lunar day agree in 363 cells of 365. It mixed up the last two, 9 and 19 October, and by eye they agree too.

**CMU20, CMU21 and CMU22, April pages.** 90 days. วันเสีย and วันเก้ากอง agree throughout, apart from 16 April each year.

| 16 April | Weekday | Northern month | By the table | Printed |
|---|---|---|---|---|
| 2020 | Thursday | 7 | เสีย | วันพญาวัน, no เสีย |
| 2021 | Friday | 8 | เสีย | วันพญาวัน, no เสีย |
| 2022 | Saturday | 7 | เสีย | วันพญาวัน, no เสีย, listed as good |
| 2026 | Thursday | 7 | เสีย | วันพญาวัน, no เสีย, listed as good |

The exception covers only that day. 14 April 2021 and 14 April 2022 were วันสังขานต์ล่อง and are marked เสีย. By the table, the next year it matters is after 2031, but past dates can be opened in the app.

### New published test cases

| Date | Expected | Source |
|---|---|---|
| 16 Apr 2021, Fri | Month 8, not วันเสีย: วันพญาวัน | CMU21 |
| 14 Apr 2021, Wed | Month 8, วันเสีย, although it is New Year | CMU21 |
| 16 Jun 2026, Tue | First month 10, วันเสีย | RL26 |
| 11 Aug 2026, Tue | Second month 10, waning 13, วันเสีย and no wedding mark | CMU26, RL26 |
| 14 Aug 2026, Fri | Waxing 1, month 11 begins, not วันเสีย | CMU26, RL26 |
| 26 Jul 2026, Sun | Waxing 12, second month 10. On the wedding list, but **no wedding mark** | CMU26 |
| 6 Oct 2026, Tue | Waning 10, month 12. On both lists, but **no Chiang Mai wedding mark** | CMU26 |
| 21 and 22 Dec 2026 | วันเก้ากอง by Chiang Mai, then by RMUTL | CMU26, RL26 |
| 8 Jan 2027, Fri | Waxing 1, month 4 begins, วันเสีย | RL26 |
| 15 Apr 2027, Thu | Waxing 9, month 7, วันเสีย | RL26 |

## 5. Leaving the wedding mark off

In 2025 and 2026, 203 days are on the Chiang Mai list and aren't วันเสีย. **39 of them, nearly one in five, are วันมัจจุ, วันวอดวาย or วันไหม้ by the formulas below.** On seven of those the central rules in the app give no warning at all, for example 28 January and 12 February 2026.

| Name, for builders only | Falls on (lunar day, waxing or waning) |
|---|---|
| วันมัจจุ | Sunday 12, Monday 11, Tuesday 10, Wednesday 9, Thursday 8, Friday 7, Saturday 6 |
| วันไหม้ | Sunday 1, Monday 4, Tuesday 6, Wednesday 9, Thursday 5, Friday 3, Saturday 7 |
| วันวอดวาย | Northern months 1 to 3: day 9. Months 4 to 6: day 10. Months 7 to 9: day 7. Months 10 to 12: day 8 |

The formulas were worked out from Chiang Mai's printed days, and no page states them as a rule: **partly sourced**. I tested them on the six month pages above. They match except for one วันไหม้ (6 April) and one วันมัจจุ (8 July), which the calendar leaves unmarked. That is close enough for holding back a recommendation. It isn't good enough for warning someone, so show nothing.

Also leave the mark off on วันเน่า, the day or days between วันสังขานต์ล่อง and วันพญาวัน. CMU26 does this on 15 April 2026.

## 6. Still open

- No copy of WTK from its publisher, and no page saying where that scan came from.
- No source gives the reason for either วันเก้ากอง count beyond "the society decided" and "it is how the system began".
- I found nothing on how many northern families follow these days now. Don't put a number or "most" on it.

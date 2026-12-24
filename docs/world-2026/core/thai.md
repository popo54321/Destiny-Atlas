# Thai astrology (โหราศาสตร์ไทย, ดวงไทย): how to make it the best there is

Research for J65, 22 December 2026. No app code was changed. The earlier audit is `docs/audit-2026-12/thai.md`; most of its list has been built, so this file starts from the code as it is today. Northern วันเสีย, ยามอุบากอง, couples by birth-year group, วันจม and นางสงกรานต์ belong to other experts and are left out.

**In short.** The sums under the art are excellent. The planets, the dates when they change sign, the lunar calendar and the year's lucky weekdays match every published Thai source opened. Four things around them are wrong or missing. A person born between midnight and 06:00 gets the right weekday beside the wrong lunar day. The app counts the year animal in two ways on two pages. A Thai who has seen another chart on a site using the other calendar isn't told why it differs. And the moves of Jupiter, Saturn and Rahu, which fill Thai news, are never read as "it now moves into your house of work".

Marks: **[run]** I ran the app's own code (suriyayatra 0.2.5). **[opened]** I opened the source. **[search]** seen only in a search summary, so open it before building. **[proposal]** my own design, no source claimed.

Links are numbered in part 9.

---

## 1. Which calendar do Thai astrologers use: สุริยยาตร์ or ลาหิรี?

**Both, and สุริยยาตร์ is the right default.**

| Who | Which | How we know |
|---|---|---|
| ภิญโญ พงศ์เจริญ, named in the press as president of สมาคมโหราศาสตร์นานาชาติ | สุริยยาตร์ | He names it, and all ten of his figures for พ.ศ. 2562 equal the app's to the minute (S1) [opened, run] |
| ฟองสนาน จามรจันทร์, Thai Post columnist | สุริยยาตร์ | Her Sun for the Bangkok city chart is เมษ 10°42′; the app's is 10°41′ and the astronomical one 10°09′ (S2) [opened, run] |
| News on "ดาวพฤหัสย้าย 31 พ.ค. 2569" and "ราหูย้าย 22 พ.ย. 2569" | สุริยยาตร์ | Thairath, Thansettakij and Naewna print its dates (S3, S4, S5) [opened] |
| hora.in.th, myduang.com, gotwogether.com, Kapook's 2570 calendar | สุริยยาตร์ | They say so (S6, S7, S8, S9) [opened] |
| maneedee.com, farmkaset.one | ลาหิรี | They say so (S10, S11) [opened] |
| myhora.com | A choice of either | Its author says both are popular, and that ลาหิรี is the usual astronomical one (S12) [opened as a copy; the site itself refused] |

One Thai teacher puts it this way: the old Thai line prefers สุริยยาตร์, and those with an Indian or international training use ลาหิรี (S13) [opened].

**How often it matters** [run]. 3,000 made-up Bangkok births, 1940 to 2019, any time of day:

| | Different sign |
|---|---|
| Rising sign (ลัคนา) | **34.6%**, on average 10° apart |
| Mercury | 26.0% |
| Saturn | 12.9% |
| Venus | 9.8% |
| Moon | 5.6% |
| Jupiter, Mars, Rahu, Sun | 3.6%, 3.4%, 1.8%, 0.9% |
| **At least one of these nine** | **67.0%** |

So two Thais in three can find a "different" chart elsewhere, and one in three a different ลัคนา. They will think one of the two is broken. This is worth a choice in Settings and, above all, a sentence on the chart. Rules in part 6, number 3.

**The rising sign has a second fork.** The app counts from true sunrise in the birth place. hora.in.th says most programs do that, and offers two older ways: sunrise at 06:00 every day, and 06:00 corrected for local time (S14) [opened]. Counting from 06:00 gives another sign for 14% of Bangkok births, 17% in Chiang Mai and 20% in Ubon [run]. ฟองสนาน's city chart (ลัคนา 23°40′) fits the 06:00 way (24°08′), and not true sunrise (28°18′).

**The 18 minutes.** Almanacs and most news give times on Bangkok's old clock, 18 minutes behind. The press says Jupiter moved at 21:45; the app says 22:03. Both are right. The royal Songkran announcement uses the old clock too. hora.in.th explains this in one answer (S15). The app never does.

## 2. What was checked

### Published figures against the app [run]

| # | Published | App | Result |
|---|---|---|---|
| 1 | 3 Mar 2562 04:07, Jupiter into ธนู (S1) | 04:07 | Same |
| 2 | 25 May 2562 17:10, back into พิจิก | 17:10 | Same |
| 3 | 30 Oct 2562 20:42, into ธนู | 20:42 | Same |
| 4 | 22 Feb 2562 02:50, Rahu into มิถุน | 02:50 | Same |
| 5 | 31 Dec 2562: Jupiter 13°46′, Saturn 23°05′, Rahu 13°24′ | the same | Same |
| 6 | 21 Apr 2325 06:54, Bangkok: Sun 10°42′, ลัคนา 23°40′ (S2) | 10°41′; ลัคนา 28°18′ | Sun same; ลัคนา by the other sunrise rule, same sign |
| 7 | 26 Jul 2492, about noon: ลัคนากันย์, Rahu opposite (S16) | กันย์ 23°58′ (Chiang Mai), Rahu มีน | Same. For 12:20 a newspaper gives ตุลย์ 7°31′ [search]; ลาหิรี gives 7°29′ |
| 8 | 26 Feb 2520 22:49: Saturday, ขึ้น 9 ค่ำ เดือน 4, มะโรง (S17) | the same | Same |
| 9 | 23 Oct 2522 16:55: Tuesday, ขึ้น 3 ค่ำ เดือน 12, มะแม (S18) | the same | Same |
| 10 | **3 Jan 2552 05:00: Friday, ขึ้น 7 ค่ำ เดือน 2, ชวด** (S17) | Friday, **ขึ้น 8 ค่ำ** | **Wrong in the chart**, right on the เลข ๗ ตัว page |
| 11 | ฤกษ์บน for 31 days of January 2570 (S19) | the same change times, 18 minutes apart | Same |
| 12 | 19 days with ดิถีอำมฤตโชค in 2570 (S20) | all 19 | Same |
| 13 | Planet moves 2569 to 2573 | part 3 | Same |
| 14 | Year changes to มะแม on 7 April 2570 (S20) | the same | Same |

The library's own tests add a textbook chart (2 April 2504, 16:30, ลัคนากันย์), 299 days from myhora and more.

### The year's four weekdays (กาลโยค) against the royal announcements

| พ.ศ. | จ.ศ. | ธงชัย | อธิบดี | อุบาทว์ | โลกาวินาศ | Announcement |
|---|---|---|---|---|---|---|
| 2564 | 1383 | Sun | Mon | Sat | Wed | Same [search] |
| 2565 | 1384 | Wed | Tue | Tue | Thu | Same (S21) |
| 2566 | 1385 | Sat | Wed | Fri | Fri | Same [search] |
| 2567 | 1386 | Tue | Thu | Mon | Sat | Same (S22) |
| 2568 | 1387 | Fri | Fri | Thu | Sun | Same [search] |
| 2569 | 1388 | Mon | Sat | Sun | Mon | Same (S23) |
| 2570 | 1389 | Thu | Sun | Wed | Tue | Not announced yet; S6 and S20 agree |

All change on 16 April in these years. Good and bad share a weekday in 2565 (Tuesday) and 2569 (Monday). In 2566 both bad ones share Friday. The royal text gives weekdays only, and never says which side wins.

## 3. Moves of Rahu, Saturn and Jupiter, พ.ศ. 2569 to 2573

Thai clock time. สุริยยาตร์ from the app [run]; every date also printed by hora.in.th (S15, S24, S25). ลาหิรี from the app's Indian code [run]; every date also printed by farmkaset.one (S11). Another teacher prints both side by side for 2568 to 2571, with the same dates (S13).

| Planet | Move | สุริยยาตร์ (show this) | ลาหิรี |
|---|---|---|---|
| **Saturn** | into มีน | 13 Feb 2569, 10:34 | already there since March 2568 |
| | into เมษ | **12 Apr 2571, 12:11** | **3 Jun 2570, 07:33**; back 20 Oct 2570; again 23 Feb 2571 |
| | into พฤษภ | 27 May 2573, 13:11 | 8 Aug 2572; back 5 Oct 2572; again 17 Apr 2573 |
| **Rahu** | into มังกร | 22 Nov 2569, 05:23 | 6 Dec 2569, 00:03 |
| | into ธนู | 10 Jun 2571, 08:44 | 24 Jun 2571 |
| | into พิจิก | 28 Dec 2572, 12:29 | 11 Jan 2573 |
| **Jupiter** | into กรกฎ | 31 May 2569, 22:03 | 2 Jun 2569 |
| | into สิงห์ | 20 Oct 2569, 08:08 | 31 Oct 2569 |
| | back to กรกฎ | 9 Feb 2570, 10:25 | 25 Jan 2570 |
| | into สิงห์ | 23 Jun 2570, 21:20 | 26 Jun 2570 |
| | into กันย์ | 14 Nov 2570, 20:32 | 26 Nov 2570 |
| | back to สิงห์ | 16 Mar 2571, 00:35 | 28 Feb 2571 |
| | into กันย์ | 20 Jul 2571, 03:51 | 24 Jul 2571 |
| | into ตุลย์ | 13 Dec 2571, 20:01 | 26 Dec 2571 |
| | back to กันย์ | 16 Apr 2572, 16:20 | 29 Mar 2572 |
| | into ตุลย์ | 19 Aug 2572, 08:48 | 25 Aug 2572 |
| | into พิจิก | 12 Jan 2573, 07:21 | 25 Jan 2573 |
| | back to ตุลย์ | 20 May 2573, 02:30 | 1 May 2573 |
| | into พิจิก | 16 Sep 2573, 13:07 | 23 Sep 2573 |

**`thai-users.md` is right: Saturn does not change sign in พ.ศ. 2570 by the Thai calendar.** But sites using ลาหิรี will print "เสาร์ย้าย 3 มิ.ย. 2570", ten months before ours, so people will ask. Suggested text:

> **TH:** ปี 2570 ดาวเสาร์ไม่ย้ายราศี ตามปฏิทินสุริยยาตร์ที่โหรไทยใช้กัน อยู่ราศีมีนไปจนถึง 12 เมษายน 2571 ถ้าเจอเว็บที่บอกว่าย้าย 3 มิถุนายน 2570 แปลว่าเว็บนั้นคำนวณแบบลาหิรี
> **EN:** Saturn doesn't change sign in 2027 by the calendar Thai astrologers use. It stays in Pisces until 12 April 2028. If a site says 3 June 2027, it uses the Indian (Lahiri) calculation.

## 4. Everything a full practitioner uses

✓ in the app and right · △ in the app but thin or wrong · ✗ missing and wanted · – left out on purpose

| Technique | State | Note |
|---|---|---|
| สมผุสดาว ๑๐ ดวง, พักร์ | ✓ | |
| ลัคนา by birthplace and time | ✓ | Warns within 10 minutes of a border: about 16% of births [run] |
| ลัคนา by 06:00 sunrise; ลาหิรี chart | ✗ | Part 6, number 3 |
| เกษตร ประ อุจ นิจ and the other six standings | ✓ | One book gives the minor six; the main four agree in three books |
| ภพ ๑๒, เจ้าเรือน | △ | Listed one by one, not weighed together |
| ตนุลัคน์, ตนุเศษ | ✓ | The sum matches S14; ราหู is rightly never used |
| กุม เล็ง โยค ตรีโกณ, กระแสพิเศษ | ✓ | |
| ดาวจร ทับ เล็ง on birth planets | △ | Only 9-day windows, and "news or changes to do with…" |
| **ดาวจรเข้าภพ** (planet through the houses) | ✗ | The main thing Thai columns print |
| ดาวจร day by day, for a personal day | ✗ | Part 6, number 2 |
| ทักษา ๘ | ✓ | |
| ทักษาจร by running age | ✓ | The centre fault from the audit is fixed |
| กาลกิณีจร meeting a moving planet | ✗ | ฟองสนาน turns a reading round when Jupiter is the year's กาลกิณี. The app has `taksaYear.places` and never joins it to transits |
| มหาทักษา, ดาวเสวยอายุ and ดาวแทรก | △ | Dates right. The ดาวแทรก is read without its place for this person |
| อนุทักษา in Year ahead | ✓ | |
| เลข ๗ ตัว | △ | Rows 1 to 3 and the sums; 5 to 9 are missing |
| กราฟชีวิต | ✗ | One of the most common free tools on Thai sites |
| เศษพระจอมเกล้า | ✗ | Year + month + weekday, take away tens. Three of its ten lines are harsh; low priority |
| พรหมชาติ yearly wheel | ✗ | Waits for Po (audit, part 5). The rule is in S26 |
| ฉัตรสามชั้น | – | Many lines on illness and separation [proposal] |
| นวางค์, ตรียางค์ | △ | Worked out in code, never shown. วรโคตม (same sign in both charts) means strength (S14); worth one line under Details |
| ตรียางค์พิษ | – | Its readings are poison, accidents and attack. One teacher says it was mostly for choosing times (S27) |
| ฤกษ์บน ๙ | ✓ | |
| **ฤกษ์ล่าง from the person's birth star** | ✗ | Part 6, number 2 |
| ดิถีดี ๕, ดิถีร้าย | △ | Two rows differ from other books, below |
| กาลโยค: weekday | ✓ | |
| กาลโยค: ยาม ฤกษ์ ราศี ดิถี | ✗ | Part 6, number 10 |
| ยามอัฐกาล | ✓ | |
| สีประจำวัน | △ | The table everyone knows is hidden once a person is chosen |
| สมพงศ์ by birth weekday | ✓ | The 16 pairs in the code equal the published lists [search] |
| สมพงศ์ by birth year | | `arts/thaimore/` |
| พุธกลางคืน | ✓ | |
| ดวงพิชัยสงคราม | – | Court work, little daily use |
| ฤกษ์คลอด | – | The doctor sets the day; don't advertise it |
| ทายปาก ใจ ที่นั่ง | – | One blog; several insults |
| พม่า-style sources | – | Mahabote has its own folder. No opened Thai source needed it here |

**ดิถีดี: where the books differ.** The app's อำมฤตโชค, ชัยโชค and ราชาโชค rows equal พลูหลวง's (S28) [opened]. Two don't:

| | อา | จ | อ | พ | พฤ | ศ | ส |
|---|---|---|---|---|---|---|---|
| มหาสิทธิโชค, app | 14 | 12 | 13 | 4 | **3** | 10 | 15 |
| มหาสิทธิโชค, พลูหลวง and dooroek.com | 14 | 12 | 13 | 4 | **7** | 10 | 15 |
| สิทธิโชค, app | **11** | 5 | 14 | 10 | 9 | 11 | **4** |
| สิทธิโชค, พลูหลวง | **13** | 5 | 14 | 10 | 9 | 11 | **15** |

The app follows หลวงวิศาลดรุณกร. On a Thursday that book's 3 ค่ำ is also ดิถีอัคนิโรธ, so the good day always carries a bad one (S20). Keep the app's rows, and add "some books also count 7 ค่ำ" on Thursdays.

## 5. The readings, for three births

| | A | B | C |
|---|---|---|---|
| Born | 24 Oct 2522, 21:15, Chiang Mai | 10 Feb 2544, 03:20, Hat Yai | 5 Jul 2508, 13:40, Khon Kaen |
| App | พุธกลางคืน, ลัคนาพฤษภ 27°, lord ศุกร์ เกษตร in ภพอริ | ศุกร์ (day before), ลัคนาพิจิก 27°, lord อังคาร เกษตร in ภพตนุ | จันทร์, ลัคนาตุลย์ 3° |

**What works.** The three read as three people. Colours, life periods and the border warning are clear and kind. A is told that nine minutes would change her sign.

**What a practitioner would mark down.**

1. **One planet, one verdict, no weighing.** A's lord is at home (เกษตร) but in ภพอริ, the house of rivals and debts. The app says "ดวงเรื่องนี้ของคุณดี ชีวิตจึงมักมั่นคง" and stops. A โหร would say: strong, but you earn it through hard work and by dealing with rivals.
2. **"Well supported: sudden changes"** ("เรื่องที่ดวงช่วยคือ… เหตุไม่คาดคิด"). Nobody knows what to do with that. For houses 6, 8 and 12 a strong lord means "you handle it well", not "it goes well".
3. **The next six months are the same story for everyone.** All three get "11 ถึง 19 ม.ค. 2570" first, then "ให้วางแผนเรื่องเหล่านี้ให้รอบคอบขึ้นอีกนิด". Year ahead adds "อาจมีข่าวหรือมีอะไรเปลี่ยน" up to four times in a month. Rahu entering A's house of luck, B's house of brothers and contacts and C's house of home is never mentioned.
4. **B's lunar date is wrong**: "ศุกร์, แรม 2 ค่ำ". Friday 9 February 2544 was แรม 1 ค่ำ.
5. **English.** "This stretch adds love, money, art and comfort" doesn't say what to do. The Thai has the same gap.
6. **The big life change is quiet.** B's ดาวเสวยอายุ changes on 10 February 2571. The card says "until", not what comes next or what people do.

## 6. The ten that matter most, with rules

| # | What | Why a Thai user cares | Source | Size | Risk to today's answers |
|---|---|---|---|---|---|
| **1** | Right dates: births before 06:00, year animal, พ.ศ. before 2484 | It is simply wrong today | S6, S17, S29, S30 | Small | Changes a label for births before 06:00, and the animal for some March and April births |
| **2** | A daily reading from the person's own chart | It is why they open the app | S31, S32, S33 | Medium | None if the mark stays and only the reason is added |
| **3** | "Why another site differs", with a ลาหิรี view | Two in three will meet a different chart | S12, S13, S14 | Medium | None if สุริยยาตร์ stays the default |
| **4** | Jupiter, Saturn and Rahu through your houses | The biggest astrology news of each year | S2, S15, S31 | Medium | None |
| **5** | Good days that agree with themselves and always give a time | ฤกษ์ออกรถ is searched every month | S6, S20, S28 | Medium | Some days change grade |
| **6** | Weigh a planet with its house | The reading becomes a judgement | App tables | Medium | Wording changes |
| **7** | ดาวเสวยอายุ and แทรก read for this person, with the change | "ดาวอะไรเสวยอายุ" is a daily question | S34, S35 | Small to medium | None |
| **8** | เลข ๗ ตัว, all nine rows | The full form is what sites offer | S6, S17, S36 | Small | None |
| **9** | กราฟชีวิต | Popular, a picture, no birth time | S6, S18, S37 | Small to medium | None |
| **10** | Colours and the year's four weekdays, shown as people know them | Seen daily in the news | S38, S39, S40 | Small | None |

### 1. Right dates

**a. Births before the Thai day starts.** When `birthWeekday` gives the day before, take the lunar date, year animal and จ.ศ. from the day before too. Sources: S17 works the example, and hora.in.th says "ข้างขึ้นข้างแรมก็ใช้ของวันก่อนหน้าเช่นกัน" (S30). Today `thaiChart` uses `S.toThaiLunar(local)` and `S.yearAnimal(local)`. All 365 test births at 03:00 in 2533 are affected [run]. `sevenOf` already does it right, so the app contradicts itself.

| Test | Chart now | Must be |
|---|---|---|
| 3 Jan 2552, 05:00 | ศุกร์ ขึ้น 8 ค่ำ เดือนยี่ ชวด | ศุกร์ **ขึ้น 7 ค่ำ** เดือนยี่ ชวด (published) |
| 10 Feb 2544, 03:20 | ศุกร์ แรม 2 ค่ำ | ศุกร์ **แรม 1 ค่ำ** เดือน 3 |
| 11 Apr 2537, 05:00 | อาทิตย์ ขึ้น 1 ค่ำ เดือน 5 **จอ** | อาทิตย์ **แรม 15 ค่ำ เดือน 4 ระกา** |

Planets stay on the real moment. If the person chose midnight as the start of the day, nothing shifts.

**b. Three ways to change the year animal.** The app uses one on the chart and another on the Birthday and ปีชง pages.

| Use | The animal changes on | Source |
|---|---|---|
| Thai astrology: chart, เลข ๗ ตัว, กราฟชีวิต | ขึ้น 1 ค่ำ เดือน 5 | S29, S30, S20 |
| **Birth certificate** and the royal calendar | **ขึ้น 1 ค่ำ เดือนอ้าย** (late November or December) | S29, citing the Interior Ministry's circular มท 0310.1/ว4 of 5 February 2539; S30 |
| ปีชง | Chinese New Year | already in the app |
| 13 April | Used by `thaiYearOf` on the Birthday page | English Wikipedia; S29 and S30 say plainly that Songkran is **not** the day |

- Born 11 or 12 April 2537: the chart says จอ and the Birthday page ระกา. The two disagree on 4.7% of birth dates from 1950 to 2010 [run].
- `certificate` in `src/pages/birth/words.ts` tells people their certificate changes at Songkran. By S29 it changes about four months earlier. Someone born on 1 January 2537 is ระกา by the chart but จอ on the certificate (เดือนอ้าย began on 14 December 2536).
- Fix: one function with the rule named, and ขึ้น 1 ค่ำ เดือน 5 for Thai pages. When the certificate differs, say so: "ในสูติบัตรอาจเขียนว่าปีจอ เพราะทางราชการเปลี่ยนปีนักษัตรตั้งแต่เดือนอ้าย ส่วนโหรไทยเปลี่ยนที่เดือน 5"
- Birth-year chedis are a northern custom, and the north may count from its own New Year. I didn't find that stated. Ask the Lanna expert before moving that one.

**c. Old พ.ศ. years.** Until 2483 the Thai year began on 1 April. A certificate that says "10 ก.พ. 2480" means February **1938**. `typedYear('2480')` gives 1937, so the weekday, animal and life period are all wrong: พุธ ชวด instead of พฤหัสบดี ฉลู [run]. For พ.ศ. years up to 2483 in January to March take away 542, not 543 (S41). Ask, don't assume: "ปี พ.ศ. นี้มาจากสูติบัตรเดิมหรือเปล่า". People already saved must not change. This is for people aged 86 and over, whose families do look up their charts.

### 2. A daily reading that is truly the person's own

**Why it feels the same.** ทักษา depends only on the birth weekday, so there are eight people in the world. Three rules use the person's own chart and move every day.

| Rule | Needs | Changes | Possible answers |
|---|---|---|---|
| **A. ฤกษ์ล่าง**: today's Moon star counted from the birth Moon star | Birth date; the time makes it sure | About daily | 9 |
| **B. จันทร์จรเข้าภพ**: the Moon's house counted from ลัคนา | Birth time and place | Every 2 to 2½ days | 12 |
| **C. Sun, Mercury, Venus and Mars through the houses** | Birth time and place | 3 to 8 weeks | 12 each |

**Test with the three births in `thai-users.md`, at 09:00 in Bangkok** (time and place are mine) [run]. The two Friday people, 34 years apart, differ on every one of 21 days, and each person has 21 different pairs of A and B.

| 2569 | 14 Feb 2540, ศุกร์, ลัคนามีน | 5 Aug 2518, อังคาร, ลัคนาสิงห์ | 30 Nov 2505, ศุกร์, ลัคนาธนู |
|---|---|---|---|
| 22 Dec | Moon in 3, star 2 | Moon in 10, star 7 | Moon in 6, star 2 |
| 24 Dec | 4, star 5 | 11, star 1 | 7, star 5 |
| 26 Dec | 5, star 7 | 12, star 3 | 8, star 7 |
| 28 Dec | 6, star 9 | 1, star 5 | 9, star 9 |
| 30 Dec | 7, star 2 | 2, star 7 | 10, star 2 |

Read at 08:00 Thai time. When the Moon changes sign during waking hours, say so with the time ("หลัง 18:38 …"): 23 Dec 18:38, 25 Dec 21:10, 27 Dec 23:42 [run].

**A. ฤกษ์ล่าง.** `n = ((todayStar − birthStar + 27) mod 27) mod 9 + 1`, stars numbered 1 to 27. The birth star is number 1, ทลิทโท, and the count goes round three times (S32) [opened, with the example of อาศเลษะ as 1 and อัศวินี as 2]. Good: 2, 4, 6, 8, 9. Careful: 1, 3, 5, 7 (S33). S32 says an important day should be good by both the sky's ฤกษ์ and one's own.

| n | ฤกษ์ | Mark | ไทย | English |
|---|---|---|---|---|
| 1 | ทลิทโท | care | เหมาะกับการขอ ขอความช่วยเหลือ ขอคืนดี หรือทวงของ | A day to ask: for help, for peace, for what you're owed |
| 2 | มหัทธโน | good | เรื่องเงินและค้าขายคล่องกว่าวันอื่น | Money and trade go more smoothly |
| 3 | โจโร | care | ทำเรื่องสั้นๆ ให้จบเร็ว เก็บของมีค่าให้ดี | Quick jobs only; look after your valuables |
| 4 | ภูมิปาโล | good | เหมาะกับเรื่องบ้าน งานระยะยาว และตกลงกับคน | Home, long-term work and agreements |
| 5 | เทศาตรี | care | เหมาะกับออกไปข้างนอก พบคน แต่อย่าตัดสินใจเรื่องใหญ่ | Go out and meet people; leave the big decision |
| 6 | เทวี | good | คนเอ็นดู เหมาะกับนัดเดตและแต่งตัว | People warm to you; good for a date |
| 7 | เพชฌฆาต | care | เหมาะกับสะสางเรื่องที่ค้าง อย่าเพิ่งเริ่มเรื่องใหม่ | Finish what's hanging; don't start something new |
| 8 | ราชา | good | ผู้ใหญ่ช่วย เหมาะกับสมัครงานและเสนองาน | Seniors help; good for applying or presenting |
| 9 | สมโณ | good | เหมาะกับเรียน ทำบุญ และอยู่เงียบๆ | Study, make merit, have a quiet day |

Uses from พลูหลวง (S28) and S33; the lines are mine. **Without a birth time** the birth star may be one off. Use noon and say so.

**B. จันทร์จรเข้าภพ.** From a verse in เทพย์ สาริกบุตร's *แนวทางศึกษาโหราศาสตร์*, reproduced at S31 [opened]. It gives all eight planets in all twelve houses. ฟองสนาน and ภิญโญ both quote lines of it in print (S1, S2), which is good support for its use today.

| House | The verse says, in short | Mark | ไทย | English |
|---|---|---|---|---|
| 1 | visitors, treats, small gifts | good | มีคนนึกถึง อาจได้ของกินหรือของฝาก | Someone thinks of you; a treat may come |
| 2 | things slip away | care | เช็กเงินทอนและของที่ถือ จะได้ไม่เสียดายทีหลัง | Check your change and your bag |
| 3 | rivals give way to you | good | คุยหรือต่อรองได้เปรียบ | You have the edge in talks |
| 4 | uneasy, food upsets | care | พักให้พอ กินอะไรเบาๆ เรื่องในบ้านคุยกันดีๆ | Rest, eat simply, go easy at home |
| 5 | relatives find fault | care | คนใกล้ตัวอาจพูดแรง ฟังไว้ก่อน | Someone close may be blunt; listen first |
| 6 | what you know stirs rivals | care | อย่าเพิ่งเถียงเรื่องงาน พิสูจน์ด้วยผลงาน | Let your work argue for you |
| 7 | joy and gain | good | เวลากับแฟนหรือหุ้นส่วนดี อาจมีข่าวดี | Good time with a partner; perhaps good news |
| 8 | you may be fooled | care | อ่านให้ครบก่อนเซ็นหรือโอนเงิน | Read it all before you sign or pay |
| 9 | someone gets in the way | care | แผนอาจสะดุด เผื่อเวลาไว้ | Plans may snag; leave extra time |
| 10 | blame | care | งานสำคัญเช็กสองรอบ | Check important work twice |
| 11 | gain and peace of mind | good | เงินหรือเพื่อนมีเรื่องดีๆ | Something good through money or friends |
| 12 | low spirits | care | ใช้จ่ายน้อยหน่อย หาเวลาเงียบๆ | Spend less and find a quiet hour |

Eight of twelve are "care", so **B must not set the day's mark** or most days turn bad. Use it as the reason, and let A move the mark by one step at most [proposal].

**C. The other planets** (S31), for the money, work and love rows. ± is mixed.

| | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Sun, work and standing | ± | − | + | − | − | − | − | − | − | + | + | − |
| Mars, drive and disputes | − | − | − | − | − | − | ± | − | − | + | + | − |
| Mercury, talk, papers, trade | − | + | − | + | + | ± | − | − | − | + | + | − |
| Venus, love and money | + | − | + | + | − | ± | + | + | + | − | + | − |

**The card** [proposal]:

1. Mood: the mark as today. A may lift or lower it one step. The person's กาลกิณี day still can't be good.
2. One sentence from B with its reason: "วันนี้ดวงจันทร์อยู่ในเรื่องเงินของคุณ".
3. Best use of the day from A.
4. Three rows: money from Venus, work from the Sun and Mercury, love from Venus and the Moon's house. Nothing to say means "วันนี้ปกติ".
5. Under Details: "จันทร์จรภพที่ 3 · ฤกษ์ล่างที่ 2 มหัทธโน".

Without a birth time, use A and ทักษา and invite the time: "ใส่เวลาเกิด แล้วดวงรายวันจะเป็นของคุณคนเดียว". Never copy the verse on screen: it speaks of death and illness in places, and its author isn't clear.

### 3. "Why another site differs", and a ลาหิรี view

- **Default:** สุริยยาตร์, as now.
- **On the chart, one line:** "คำนวณแบบสุริยยาตร์ ซึ่งโหรไทยใช้กันมาแต่เดิม บางเว็บใช้แบบลาหิรี ลัคนาหรือดาวบางดวงจึงต่างกันได้". Tapping opens a two-column table: planet, sign by สุริยยาตร์, sign by ลาหิรี, with differences marked. The app already has both sums (`siderealLon`, `siderealAscendant` in `src/arts/vedic/vedic.ts`).
- **If the rising sign differs:** say it first, and offer both descriptions, as the border warning does.
- **Setting** "ปฏิทินดาว": สุริยยาตร์ (แบบไทยเดิม) or ลาหิรี (ตำแหน่งดาวจริง). With ลาหิรี, planets, ลัคนา, houses, standings, ตนุเศษ and transits change. **Never change** the lunar date, year animal, ทักษา, มหาทักษา, กาลโยค or ดิถี: they don't come from the planets' places. ฤกษ์บน does, so Good days stays on สุริยยาตร์ and says so.
- **Rising sign, under Details:** show the 06:00 result when it differs. For the test person's 15 April 2537, 09:31: พฤษภ 28°06′ by true sunrise, 24°07′ by 06:00, 24°27′ by ลาหิรี; all one sign. For 2 April 2504, 16:30: กันย์ 3°28′ and สิงห์ 20°28′ by ลาหิรี.
- **Times:** where a move or ฤกษ์ has a time, a small note: "ปฏิทินโหรอาจเขียนเร็วกว่านี้ 18 นาที เพราะใช้เวลาเดิมของกรุงเทพฯ".

### 4. Jupiter, Saturn and Rahu through your houses

House = (sign of the planet − sign of ลัคนา + 12) mod 12 + 1. Meanings from the verse at S31, checked against ฟองสนาน's three printed series, which cover all twelve signs for each planet: Jupiter in กรกฎ, Saturn in กุมภ์, Rahu in มังกร (S2). hora.in.th has its own table for Rahu, close to hers (S42). **She warns people to read by ลัคนา, not by birth month.** Without a birth time, don't show houses; say what the time would add.

**Jupiter** (about a year in each)

| House | Mark | ไทย | English |
|---|---|---|---|
| 1 | good | ผู้ใหญ่ช่วย คนเกรงใจมากขึ้น ช่วงแรกอาจมีคนขวางบ้าง | Seniors help and people respect you, perhaps after a hurdle at first |
| 2 | good | เรื่องเงินดีขึ้น คนที่เคยมีปัญหากันอาจกลับมาคุยดีๆ | Money improves; an old rival may make peace |
| 3 | good | สิ่งดีที่เคยทำไว้ให้ผล ได้เพราะเพื่อน การติดต่อ และการเดินทาง | Past good deeds pay back, through friends, contacts and trips |
| 4 | mixed | เหมาะกับเรื่องบ้าน รถ และการเรียน เรื่องแบ่งกันในพี่น้องให้คุยให้ชัด | Good for a home, a car or study; be clear with brothers and sisters about sharing |
| 5 | good | ได้เพราะความสามารถของตัวเอง เรื่องลูกและความรักสดใส | Your own talent pays; children and love go well |
| 6 | care | ระวังเข้าใจผิดกับคนใกล้ตัว เหมาะกับสอบและแข่งขัน กู้เงินให้คิดดีๆ | Mind misunderstandings; good for exams and contests; think before borrowing |
| 7 | good | คู่ หุ้นส่วน และคนที่ทำงานด้วยพาเรื่องดีมา | A partner or colleague brings good things |
| 8 | care | อาจถูกเข้าใจผิด เก็บหลักฐานไว้ อาจได้เงินที่รอมานาน | You may be blamed unfairly, so keep records; money long owed may come |
| 9 | good | มีโชค ได้เรียนต่อ เดินทาง หรือได้ตำแหน่ง | Luck: study, travel or a new position |
| 10 | good | งานก้าวหน้า มีชื่อเสียงขึ้น | Work moves up and your name grows |
| 11 | good | สมหวัง รายได้ดี เพื่อนช่วย | Hopes come true, income is good, friends help |
| 12 | care | เงินออกมากกว่าปกติ ตั้งงบไว้ เหมาะกับเรื่องที่ทำเงียบๆ | More goes out than usual, so set a budget; good for quiet work |

**Saturn** (about two and a half years)

| House | Mark | ไทย | English |
|---|---|---|---|
| 1 | care | งานและภาระมากขึ้น อย่ารับทุกอย่างไว้คนเดียว | More weight on you; don't carry it all alone |
| 2 | care | อย่าค้ำประกันหรือรับฝากของ เก็บเงินสำรองไว้ | Don't stand guarantor or hold things for others; keep savings |
| 3 | good | ความพยายามเห็นผล ได้ตำแหน่งหรือเงิน | Effort pays, in position or money |
| 4 | care | เรื่องบ้านต้องใช้แรง คนอื่นช่วยได้น้อย ค่อยๆ จัดการไป | Home takes effort and others help little; take it bit by bit |
| 5 | mixed | ได้ผลพอใช้ ไม่หวือหวา | Fair results, nothing showy |
| 6 | good | สู้แล้วได้ผลใหญ่ เหมาะกับปลดหนี้และแข่งขัน | Hard work wins big; good for clearing debts and contests |
| 7 | care | คู่และหุ้นส่วนต้องใช้ความอดทน คุยหน้าที่กันให้ชัด | A partner needs patience; agree who does what |
| 8 | care | ค่าใช้จ่ายไม่คาดคิด เช็กสัญญาและประกัน | Unplanned costs; check contracts and insurance |
| 9 | mixed | หาได้แต่เก็บยาก อาจได้เริ่มทางใหม่ | You earn but it's hard to keep; perhaps a new path |
| 10 | care | งานหนัก คนข้างบนขัดกัน อย่าเลือกข้าง | Heavy work while people above you disagree; don't take sides |
| 11 | good | ได้ของที่เคยเสียคืน งานพิเศษไปได้ดี | You win back what you lost; side work does well |
| 12 | care | รายจ่ายมาก ต้องพึ่งตัวเองเป็นหลัก | Spending is high and you rely on yourself |

**Rahu** (about a year and a half)

| House | Mark | ไทย | English |
|---|---|---|---|
| 1 | mixed | มีการเปลี่ยนแปลงกับตัวเอง อย่าหลงคำชวน | Changes for you; be careful with tempting offers |
| 2 | care | เงินเข้าออกแรง อย่าเสี่ยงและอย่าให้ยืมก้อนใหญ่ | Money swings; no gambles or big loans |
| 3 | good | ผู้ใหญ่สนับสนุน เดินทางและติดต่อคนได้ผลดี | Seniors back you; travel and contacts go well |
| 4 | care | ที่อยู่หรือรถมีเรื่องให้จัดการ เช็กเอกสารให้ดี | Home or car needs sorting; check the papers |
| 5 | care | เรื่องความรักหรือลูกอาจวุ่น อย่าใช้อารมณ์ | Love or children may be unsettled; stay cool |
| 6 | good | สู้แล้วชนะ แต่อย่าหักหน้าใคร | You win if you try, but let others keep face |
| 7 | care | คู่หรือหุ้นส่วนมีเรื่องไม่ลงตัว เขียนข้อตกลงไว้ | Things are unsettled with a partner; put it in writing |
| 8 | care | เดินทางเผื่อเวลา อาจได้ของเก่าหรือเงินที่ลืมไปแล้ว | Allow extra time when travelling; something forgotten may come back |
| 9 | mixed | มีลาภที่มาพร้อมเงื่อนไข อ่านให้ครบ | A gain with strings attached; read it all |
| 10 | care | งานมีคู่แข่ง อย่าลาออกเพราะอารมณ์ | Rivals at work; don't quit in a temper |
| 11 | good | ออกเดินทางหรือขยับขยายแล้วได้ดี | A trip or a move brings gain |
| 12 | care | ระวังคนพูดลับหลัง เรื่องส่วนตัวเก็บไว้ก่อน | Mind gossip; keep private things private |

**Softened or left out**: Saturn 1 and 8 and Rahu 2 and 7 speak of death in the verse, and several lines name illness, fire or a parent's death. None of that goes in, in Details either.

**Two adjustments the columnist uses:**

- When the planet is **กาลกิณีจร** this year of life (`taksaYear.places['กาลกิณี']`), a good house becomes "good, with more care". In house 12 it turns the other way, and the sources call it lucky. When it is **ศรีจร** in 12, what was lost comes back.
- A strong sign lifts it: Jupiter in กรกฎ (อุจ), Rahu in มังกร (มหาจักร).

**Page:** the next move with day, time and countdown; the table from part 3; "for you" with the house, about when, one thing to do, and the date it ends. Say what is easier first. A Home card from 14 days before to 7 days after, as `thai-users.md` asks. Year ahead: put the three houses at the top, and drop "อาจมีข่าวหรือมีอะไรเปลี่ยน" lines that repeat.

**What people do** (S3): for Jupiter, chant 19 times (its strength) and give to education or hospitals. For Rahu, link the chant the app has. Strength numbers: Sun 6, Moon 15, Mars 8, Mercury 17, Jupiter 19, Venus 21, Saturn 10, Rahu 12 (S35). Never sell it, and never make it a must.

**Test [run]:** in พ.ศ. 2570, A (ลัคนาพฤษภ) has Rahu in 9, Saturn in 11, and Jupiter in 4, then 3 from 9 February, 4 from 23 June and 5 from 14 November.

### 5. Good days

**What is wrong now** [run], for พ.ศ. 2570 with no person chosen:

- **ออกรถ: 32 good days in the year and none in January or February.** Siamcar's list (S20), made from the same ดิถี, has 8 January as one of its best. The app calls it "พอใช้": three good ดิถี score 1 point each, and โจโรฤกษ์ takes one off.
- **14 of those 32 good days give no best time** (weddings 19 of 39). ฤกษ์ without a time isn't ฤกษ์ to a Thai.
- **ทลิทโทฤกษ์ counts against a car**, but พลูหลวง lists "ซื้อของเงินผ่อน" (buying on instalments) and repairing a car under it. He gives land vehicles to ภูมิปาโล, and says ภูมิปาโล does not suit weddings.
- 187 of 365 days are "avoid" for a car, though ดิถีห้าม and the two bad weekdays together make only 168.

**Rules to change:**

1. **Weights for good ดิถี**, as hora.in.th publishes them (S43): อำมฤตโชค +3, มหาสิทธิโชค and สิทธิโชค +2, ชัยโชค and ราชาโชค +1. Its bans are the same as the app's.
2. **ฤกษ์บน per hour, not per day.** Judge the group at each watch, not at 09:00 only.
3. **Always give a time** on a day that isn't "avoid". If no watch passes the mark, take the best waking one that is neither the person's กาลกิณี nor a harsh ฤกษ์, and write "ถ้าจะทำวันนี้ ช่วงที่ดีที่สุดคือ…". If the whole day is harsh, say so.
4. **Per purpose** (S28): car, add ทลิทโท when bought on instalments; wedding, drop ภูมิปาโล if it is ever added; a small food shop or a repair, ทลิทโท; travel abroad, โจโร.
5. **Tuesday and Saturday.** พลูหลวง and hora.in.th both say these are not used for happy events; hora.in.th lets ธงชัย or อธิบดี cancel it. Add a soft note, no ban.
6. **When ธงชัย and โลกาวินาศ share a weekday, say that sources disagree.** hora.in.th counts such a Monday as very good (S43). Bangkok Motorhaus says most books take the bad side first (S44), maneedee never marks it green (S45), and พลูหลวง avoids the year's โลกาวินาศ. Keep the app's cautious side, and write: "บางเว็บนับเป็นวันดีเพราะตรงวันธงชัย แต่ตำราหลายเล่มให้เลี่ยงไว้ก่อน".
7. **A month's list**, as `thai-users.md` asks: best five, each with ขึ้นแรม, the reason in a few words, and the time.

**อุบาทว์ is milder than its name.** The old word was อุบาสน, "to come near", and King Rama V ordered it written so in 2417; only โลกาวินาศ was the bad day (S38, S20). A good line for the note.

**Test:** 8 January and 21 May 2570 should come out good for a car; 22 July (วันธงชัย with อำมฤตโชค) best; 27 July and 7 December avoid (โลกาวินาศ); 25 January "sources disagree".

### 6. Weigh a planet with its house

No new data; the app has every piece. The two steps are ordinary Thai practice (standing, then house) [the join is a proposal].

1. Standing: เกษตร อุจ มหาจักร ราชาโชค and the like, strong; ประ นิจ, weak; none, plain.
2. House of the planet: 1 4 5 7 9 10 11 help; 2 3 middling; 6 8 12 are houses of effort.

| | Good house | 6, 8 or 12 |
|---|---|---|
| Strong | "เรื่องนี้เป็นจุดแข็งของคุณ" | "ทำได้ดี แต่ต้องลงแรงมากกว่าคนอื่น" |
| Plain | "ไปได้ตามปกติ" | "ค่อยๆ ทำ จะเห็นผลช้าหน่อย" |
| Weak | "มีโอกาสดี แต่ต้องฝึกหรือมีคนช่วย" | "เรื่องนี้อย่ารีบ หาคนที่ไว้ใจช่วยดู" |

- For the houses 6, 8 and 12 themselves, a strong lord reads "รับมือเรื่องพวกนี้ได้ดี", never "ดวงช่วยเรื่องเหตุไม่คาดคิด".
- One planet gets one conclusion. If it is both ประ and อุจจาภิมุข, say "ช่วงแรกได้น้อย แต่ดีขึ้นเรื่อยๆ".
- For A the first card becomes: "ชีวิตคุณมั่นคงได้ด้วยงานของตัวเอง แต่ต้องลงแรงมากกว่าคนอื่น โดยเฉพาะเรื่องคู่แข่งและหนี้สิน".

### 7. ดาวเสวยอายุ and ดาวแทรก

- Order and years: Sun 6, Moon 15, Mars 8, Mercury 17, Saturn 10, Jupiter 19, Rahu 12, Venus 21, from the birth-day planet; แทรก = years × years ÷ 108, starting with the ruler itself (S34, S46). The app has this right.
- **Add the planet's place for the person.** The แทรก planet's place in the birth ทักษา sets the tone: ศรี เดช มนตรี easy, กาลกิณี careful, others ordinary. Year ahead already uses `periodTone`; use it here too. For A, Moon rules (ศรี) and Jupiter แทรก is **กาลกิณี** until 24 May 2571. The reading now says only "ความเจริญ การเรียนรู้ ผู้ใหญ่ที่ช่วยเหลือ". It should add "แต่ช่วงนี้ต้องออกแรงเองมากกว่า อย่ารอให้คนช่วย".
- **Show the change.** From a year before: "อีก 1 ปี 1 เดือน ช่วงชีวิตจะเปลี่ยนเป็นเรื่องความรู้สึก บ้าน และครอบครัว". For B it is 10 February 2571, Sun to Moon.
- **What people do**: pay respect to the planet that rules now, with chants, candles or flowers in its number; the แทรก one second; any merit will do (S35). Link the chants the app has.
- One site says old books hold 64 readings, one for each pair, and that it has 57 (S47). I opened none of them, so none is given here.

### 8. เลข ๗ ตัว, all nine rows

Rows 1 to 3 as now. `r(x)` means take away 7 until 1 to 7 is left. All sources agree (S6, S17, S36), and my code gives the published example exactly [run].

| Row | Rule |
|---|---|
| 4 | Rows 1 + 2 + 3, down each column, kept whole |
| 5 | r(row 4) |
| 6 | r(row 5 × 2) |
| 7 | r(row 6 × 2) |
| 8 | Starts with the first number of row 5, then follows the day-watch order 1 6 4 2 7 5 3 |
| 9 | Last box = r(last of row 5 + last of row 8); fill from right to left in the same watch order |

**Published test:** 26 Feb 2520, 22:49, Saturday, เดือน 4, มะโรง: 7123456 · 4567123 · 5671234 · 16 12 15 11 7 10 13 · 2514736 · 4321765 · 1642753 · 2753164 · 5724613.

Check: row 9 ends in r(6 + 4) = 3. Reading leftwards from it gives 3 1 6 4 2 7 5, the watch order.

| Row 8 | อาตมะ | ทาสา | สิทธิโชค | โภคทรัพย์ | มหาโจร | อุบาทว์ | อุปถัมภ์ |
|---|---|---|---|---|---|---|---|
| Plain | yourself | those who depend on you | luck | property | sudden loss: look after things | muddle: go slowly | people who back you |

| Row 9 | อัตตะ | สักกะ | ญาติ | ธนัง | เคหัง | นาวัง | ภริยัง |
|---|---|---|---|---|---|---|---|
| Plain | yourself | friends | family | money | home | moving and travel | partner |

**Row 4 names** (S6, S17): 11 ราชาโชค, 13 มหาอุจจ์, 14 จักรพรรดิ, 16 โสฬส, 18 มหาจักรพรรดิ. Hard: 3 7 8 10 12 20. The rest are planet strengths: 6 Sun, 15 Moon, 17 Mercury, 19 Jupiter, 21 Venus. A bigger sum isn't better. Many of the old lines on the hard numbers are about court cases, accidents and loss, so write only "ต้องใจเย็น" for that column.

Row 3 has ทาสา sixth and ทาสี seventh at hora.in.th; the app has them the other way round, from its first source. Both read "คนที่คอยช่วย", so nothing on screen changes.

### 9. กราฟชีวิต (พยากรณ์เลข ๑๒ ตัว)

Three rows of 12. No birth time, except births before 06:00 count as the day before.

1. Day row: birth weekday 1 to 7, going up and round to fill **7 boxes**; boxes 8 to 12 stay empty.
2. Month row: lunar month 1 (อ้าย) to 12, going up and round, 12 boxes. เดือน 8 หลัง counts as 8.
3. Year row: animal 1 (ชวด) to 12 (กุน), the same.
4. Add each column; over 12, take away 12 until 1 to 12 is left.

**Published test** (S18): 23 Oct 2522, Tuesday 3, เดือน 12, มะแม 8 → **11 2 5 8 11 7 10 10 12 2 4 6** [run: same].

| Box | Name | Show as | | Box | Name | Show as |
|---|---|---|---|---|---|---|
| 1 | วาสนา | โอกาสในชีวิต | | 7 | คู่ครอง | แฟนหรือคู่ชีวิต |
| 2 | ทรัพย์ | เงิน | | 8 | โรคภัย | ดูแลตัวเอง |
| 3 | เพื่อน | เพื่อน | | 9 | ความสุข | ความสบายใจ |
| 4 | ญาติ | ครอบครัว | | 10 | การงาน | งาน |
| 5 | บริวาร | ลูกหลานและลูกน้อง | | 11 | ลาภยศ | รายได้และชื่อเสียง |
| 6 | ศัตรู | คู่แข่ง | | 12 | วินาศ | เรื่องที่ต้องรอบคอบ |

- Height: 1 to 4 low, 5 to 8 middle, 9 to 12 high (S18). Don't print "นรกภูมิ". In boxes 6, 8 and 12 a high number means "you handle it well" (S37).
- **This year:** running age 1 is box 1, 2 is box 2, and 13 is box 1 again. Two sites start at 1 (S6, S48); LoveHoro starts full age 0 at box 1, the same thing by running age. hora.in.th counts full years from 1, so it is one box behind. Say so in a note.
- **Links:** a number n points to box 13 − n (S6).
- Some sites fill the day row to 12 boxes, or use the Western month (S6, S18, S49). Say which this is.

### 10. Colours and the year's weekdays as people know them

**Colours: why lists differ** [opened: S39, S40, S50]:

- The wheel is the same: กาลกิณี, เดช, ศรี and มนตรี agree across the sites that use ทักษา. What differs is **which place is called "work"**. The app uses เดช. 7-Eleven's table gives work the colour of มูละ for Monday, and has money = ศรี and love = เดช.
- **"สีมงคลปี 2569" lists by one reader aren't ทักษา.** KTC's has Monday's bad colour as black and purple; ทักษา has red, and black and purple are Monday's lucky pair.
- **Shades:** ฟ้า, น้ำเงิน and กรมท่า are all Venus. The Moon is cream, ivory and white as well as yellow; Saturn purple and black; Rahu grey, brown and black; Jupiter orange, gold and light brown. The app gives one name each, so "ดำ" seems missing on Mondays. Add the shades.
- **Which day to use:** clothes by the day you wear them; car, wallet and phone by the owner's birthday (S39, S40).

**Build:** with a person chosen, show "สีวันนี้ของทุกคน" and "ปรับตามวันเกิดคุณ" side by side, and say when a colour is lucky today but the person's กาลกิณี. Then one line: "ตารางของบางเพจเป็นของหมอดูแต่ละคนที่ทำใหม่ทุกปี เลยอาจไม่ตรงกับตารางนี้".

**The year's four, one card**, changing on 16 April: weekday, what it's for, and the dates it runs. The full กาลโยค has five lines (S38):

| Base | ธงชัย | อธิบดี | อุบาทว์ | โลกาวินาศ |
|---|---|---|---|---|
| Sum | จ.ศ. × 10 + 3 | จ.ศ. mod 498 | จ.ศ. × 10 + 2 | จ.ศ. + 1120 |

Divide by 7 for the weekday, 8 for ยาม, 27 for ฤกษ์, 12 for ราศี and 30 for ดิถี. Nothing left over means the divisor itself, except ราศี, which stays 0 (เมษ). The page's worked example is พ.ศ. 2550.

| จ.ศ. [run] | ยาม ธงชัย / อธิบดี / อุบาทว์ / โลกาวินาศ | ฤกษ์ | ราศี | ดิถี |
|---|---|---|---|---|
| 1388 (2569) | 3 / 8 / 2 / 4 | 5 / 14 / 4 / 24 | 11 / 8 / 10 / 0 | 23 / 2 / 22 / 18 |
| 1389 (2570) | 5 / 1 / 4 / 5 | 15 / 15 / 14 / 25 | 9 / 9 / 8 / 1 | 3 / 3 / 2 / 19 |

ยาม 3 is 09:00 to 10:30 by day and 21:00 to 22:30 by night. Use ยาม only to break a tie between good hours. In 1389 ยามธงชัย and ยามโลกาวินาศ are both the fifth, so it can't be used alone.

## 7. Schools, and what to offer

| Fork | App follows | Most Thais meet | Offer a choice? |
|---|---|---|---|
| สุริยยาตร์ or ลาหิรี | สุริยยาตร์ | สุริยยาตร์ in the news; both on sites | **Yes** (number 3) |
| ลัคนา from true sunrise or 06:00 | true sunrise | true sunrise in programs | Show under Details |
| Birth day from 06:00, sunrise or midnight | 06:00 | 06:00 | Already there |
| Lord of กุมภ์: Saturn or Rahu | Saturn for sums | Both are taught | No. One line under Details |
| Good and bad weekday together | bad first | divided | No, but say it |
| ทักษา centre | Jupiter | Jupiter | No |
| Year animal | two ways at once | เดือน 5 for astrology | Fix (number 1) |

## 8. Couldn't be verified, or left out

- Search summaries only: the 2564, 2566 and 2568 announcements word for word, the list of 16 birthday pairs, and one newspaper's figures for 26 July 2492. Several news sites, myhora.com, Matichon and Pantip refused; I left them.
- I saw no printed almanac or book page, except พลูหลวง's booklet as a PDF. The transit verse comes from one site naming เทพย์ สาริกบุตร's book, supported by ฟองสนาน's quotations. Please see the book before printing its name in the app.
- When the north changes the animal year for its chedis.
- The 64 ดาวเสวย and แทรก readings.
- No study says what share of Thai astrologers uses which calendar. Part 1 is a list of who was checked.
- The Android app, export and screens were not opened. Readings came from the code.
- **Left out by the culture rules:** readings of death, illness, accident or a parent's death; ตรียางค์พิษ; the harsh lines of the transit verse and of เลข ๗ ตัว; "ดวงแตก" and "พินทุบาทว์" as labels for a person.
- **Left out by Po's decisions:** anything cast or drawn, and judging names.

## 9. Sources

All opened on 22 December 2026 unless marked in the text.

- **S1** [ภิญโญ พงศ์เจริญ, Thai Post, 2562](https://www.thaipost.net/main/detail/25444)
- **S2** ฟองสนาน จามรจันทร์, Thai Post. [City chart](https://www.thaipost.net/columnist-people/311810/). Jupiter: [1](https://www.thaipost.net/columnist-people/993333/), [2](https://www.thaipost.net/columnist-people/997411/), [3](https://www.thaipost.net/columnist-people/1001313/), [4](https://www.thaipost.net/columnist-people/1005314/), [5](https://www.thaipost.net/columnist-people/1009243/). Saturn: [1](https://www.thaipost.net/columnist-people/316869/), [2](https://www.thaipost.net/columnist-people/321637/), [3](https://www.thaipost.net/columnist-people/326554/), [5](https://www.thaipost.net/columnist-people/339344/); part 4 is number 335281 on the same site. [Rahu](https://www.thaipost.net/columnist-people/1108186/)
- **S3** [Thairath on Jupiter, 31 May 2569](https://www.thairath.co.th/horoscope/belief/2935881)
- **S4** [Thansettakij on Rahu](https://www.thansettakij.com/blogs/lifestyle/672177)
- **S5** [Naewna on Rahu](https://www.naewna.com/n/?p=167203)
- **S6** hora.in.th: [birth chart](https://www.hora.in.th/phuk-duang), [เลข ๗ ตัว](https://www.hora.in.th/lek-chet-tua), [กราฟชีวิต](https://www.hora.in.th/krap-chiwit), [year ahead](https://www.hora.in.th/duang-pi)
- **S7** [myduang.com, moves in 2570](https://myduang.com/ปฏิทินดาวย้าย/2570/)
- **S8** [gotwogether.com](https://www.gotwogether.com/horo/dooduang.html)
- **S9** [Kapook, moves in 2570](https://horoscope.kapook.com/view/500976)
- **S10** [maneedee, how it calculates](https://www.maneedee.com/fortune-method/)
- **S11** [farmkaset.one, 2569 to 2592](https://farmkaset.one/horoscope/sky-calendar/), and its pages for 2026 to 2030
- **S12** [จักรกฤษณ์ แร่ทอง of myhora, copied at baankhunyai.com](https://www.baankhunyai.com/16050733/ลัคนาราศี)
- **S13** [7horasad.com, both calendars side by side](https://7horasad.com/?p=356)
- **S14** [hora.in.th, rising sign](https://www.hora.in.th/lagna)
- **S15** [hora.in.th, planets today](https://www.hora.in.th/dao-jon) and [Rahu's moves](https://www.hora.in.th/dao-jon/ราหู)
- **S16** [ภิญโญ in Daily News](https://www.dailynews.co.th/articles/3814164/) and [Kom Chad Luek](https://www.komchadluek.net/amulet/148489)
- **S17** [เลข 7 ตัว 9 ฐาน, 7dara](http://7dara.blogspot.com/2010/08/7-9.html); [the 35 places](http://7dara.blogspot.com/2010/08/35.html); [the sums](http://7dara.blogspot.com/2010/08/)
- **S18** [LoveHoro, กราฟชีวิต worked in full](https://lovehoro.in.th/lifegraph)
- **S19** [dooroek.com, January 2570](https://www.dooroek.com/2570/January/)
- **S20** [Siamcar (สยามคาร์) on LINE Today, days for a car in 2570](https://today.line.me/th/v3/article/MLGJ3ry)
- **S21** [Workpoint, 2565](https://www.workpointtoday.com/songkran2565)
- **S22** [NBT Chiang Mai, 2567](https://nbtchiangmai.prd.go.th/th/content/category/detail/id/2010/iid/275047)
- **S23** [Daily News, 2569](https://www.dailynews.co.th/news/5642291/)
- **S24** [hora.in.th, Jupiter's moves](https://www.hora.in.th/dao-jon/พฤหัสบดี)
- **S25** [hora.in.th, Saturn's moves](https://www.hora.in.th/dao-jon/เสาร์)
- **S26** [hora.in.th, พรหมชาติ](https://www.hora.in.th/phrom-chat)
- **S27** [มหาปลี on ตรียางค์พิษ](https://mahaplee.blogspot.com/2018/11/blog-post.html)
- **S28** [พลูหลวง, *การให้ฤกษ์ฉบับง่าย* (PDF)](https://siamduang.com/wp-content/uploads/2019/09/การให้ฤกษ์ฉบับง่าย.pdf), pp. 1 to 14
- **S29** [khunatham, how the animal year changes](https://khunatham.wordpress.com/2015/02/04/204/)
- **S30** [hora.in.th, 100-year calendar](https://www.hora.in.th/roi-year)
- **S31** [The transit verse, fortunestars.com, from เทพย์ สาริกบุตร](https://fortunestars.com/mordo/planetary-transits-12-houses)
- **S32** [astroneemo.net, ฤกษ์บน and ฤกษ์ล่าง](https://www.astroneemo.net/index.php/2016-08-07-05-20-37/2016-09-26-01-43-40/109-2014-07-08-03-33-02/805-2010-06-05-16-13-43). An Indian-school teacher writing for Thais
- **S33** [มาเรียมเรียนดี, the nine ฤกษ์](http://mariamgoodstudy.blogspot.com/2021/03/27.html). A student's notes
- **S34** [hora.in.th, เทวดาเสวยอายุ](https://www.hora.in.th/thewada)
- **S35** [hora.in.th, what people do](https://www.hora.in.th/sadoh-kroh)
- **S36** [meemodel, เลข 7 ตัว 9 ฐาน](https://astro.meemodel.com/เลข7ตัว9ฐาน/)
- **S37** [khonkaenlink, กราฟชีวิต](https://horo.khonkaenlink.info/krap_chiwit)
- **S38** [Thai Wikipedia, กาลโยค](https://th.wikipedia.org/wiki/กาลโยค)
- **S39** [hora.in.th, colours](https://www.hora.in.th/color)
- **S40** [KTC, shirt colours 2569](https://www.ktc.co.th/article/shopping/fashion/latest-auspicious-shirt-color-table)
- **S41** [Wikipedia, Thai solar calendar](https://en.wikipedia.org/wiki/Thai_solar_calendar)
- **S42** [hora.in.th, Rahu by house](https://www.hora.in.th/rahu)
- **S43** [hora.in.th, ฤกษ์ and its scoring rule](https://www.hora.in.th/reuk)
- **S44** [Bangkok Motorhaus, January 2570](https://bangkokmotorhaus.com/news/car-insights/auspicious-car-delivery-dates-january-2570/)
- **S45** [maneedee, กาลโยค](https://www.maneedee.com/auspicious/kalayok/)
- **S46** [มหาทักษา from ตำราพรหมชาติฉบับสมบูรณ์, copied by a reader](https://sites.google.com/view/arnoon266/%E0%B8%AB%E0%B8%99%E0%B8%B2%E0%B9%81%E0%B8%A3%E0%B8%81/%E0%B8%A1%E0%B8%AB%E0%B8%B2%E0%B8%97%E0%B8%81%E0%B8%A9%E0%B8%B2-%E0%B8%A7%E0%B8%B2%E0%B8%94%E0%B8%A7%E0%B8%A2%E0%B8%81%E0%B8%B3%E0%B8%A5%E0%B8%87%E0%B9%80%E0%B8%97%E0%B8%A7%E0%B8%94%E0%B8%B2%E0%B9%80%E0%B8%AA%E0%B8%A7%E0%B8%A2%E0%B8%AD%E0%B8%B2%E0%B8%A2-%E0%B8%95%E0%B8%B3%E0%B8%A3%E0%B8%B2%E0%B8%9E%E0%B8%A3%E0%B8%AB%E0%B8%A1%E0%B8%8A%E0%B8%B2%E0%B8%95%E0%B8%89%E0%B8%9A%E0%B8%9A%E0%B8%AA%E0%B8%A1%E0%B8%9A%E0%B8%A3%E0%B8%93)
- **S47** [horasatthai.com, มหาทักษา](https://horasatthai.com/horasat/maha-taksa)
- **S48** [horoall.com, กราฟชีวิต](https://horoall.com/life-graph/)
- **S49** [kambheerduang.com, กราฟชีวิต](https://kambheerduang.com/กราฟชีวิต/)
- **S50** [7-Eleven ALL Online, shirt colours 2569](https://blog.allonline.7eleven.co.th/amulet24/lucky-shirt-m2s-color-2569/)

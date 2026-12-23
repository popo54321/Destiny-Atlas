# Audit: dates-2027

Read only, commit 2288435. Dates were printed from the app's own code by scripts in `audit/dates-2027/` (`fest.ts`, `cal.ts`, `cal2.ts`, `thaicmp.ts`, `jpcmp.ts`, `bali.ts`, `gd.ts`, `same.ts`, `rem.ts`, `kr.ts`) and compared with outside pages opened on 23 December 2026 (copies in `audit/dates-2027/web/`).

**Result: no wrong festival, holy day, moon or season date was found for 23 to 31 December 2026 or for 2027.** Two low bugs (one missing set of Korean holidays, one sentence on Songkran), and one thing to watch: Thai lunar dates from 30 June 2030.

## 1. Wrong

| id | severity | where | what | fix | risk | size |
|---|---|---|---|---|---|---|
| DT1 | bug-low, reproduced | arts/saju/almanac.ts:143-171 (holidays), goodDays.ts:105 | Korea's substitute holidays (대체공휴일) are missing. Seven in 2027: 9 Feb, 3 May, 19 Jul, 16 Aug, 4 Oct, 11 Oct, 27 Dec. Good days with Korean Saju, "Signing a contract", calls 9 Feb, 19 Jul and 27 Dec "Good" and says nothing of offices being closed, while 8 Feb (a holiday) is marked down. The calendar shows them as plain days. HANDOVER line 68 lists it as a known limit. Source: KASI's own 2027 file, https://astro.kasi.re.kr/file/1785891930084_1.txt | Add the rule: the next working day after a holiday that falls on a weekend (Seollal and Chuseok: on a Sunday), never for New Year's Day or Memorial Day. Hold it to KASI's list for 2027. The exact rule was not read in the law: read it first. | low; Saju golden pages move | +15 lines |
| DT2 | bug-low (words) | sections/festivals/thai.ts:16 | Festivals says "the 13th is the great Songkran day, the 14th the day in between and the 15th the start of the new era year". The app's Songkran lady says the Sun crosses on Wednesday 14 April 2027 at about 16:55, and `yearWeekdaysWords.ts:43` says the new era year starts on 16 April. The old calendar's days in 2027 are 14, 15 and 16 April: https://www.hora.in.th/songkran/2570 , https://myhora.com/calendar/thai-2570.aspx , https://moradoklanna.com/calendar/phayawan/2570 . The holiday itself, 13 to 15 April, is right. | Say that 13, 14 and 15 are the holiday's fixed names, and that by the old calendar the Sun crosses a day later in most years now. Both languages. | none | 1 line |

## 2. Watch: sources differ (not called a bug)

| id | where | what | what to do |
|---|---|---|---|
| DT3, matters from mid-2030 | `suriyayatra` `yearType(1392)`; everything that reads `toThaiLunar` | The app gives พ.ศ. 2573 the extra day (อธิกวาร). myhora and hora.in.th give it to พ.ศ. 2575. So **from 30 June 2030 to 7 July 2032** every Thai lunar date in the app is one day later than on both sites: Asanha Bucha 2030 is 15 July (sites: 14), Ok Phansa 12 October (11), Loy Krathong 10 November (9), and all วันพระ. The two agree again from 8 July 2032. Compared day by day: 185 days differ in 2573, 189 in 2575. https://myhora.com/calendar/thai-2573.aspx , https://www.hora.in.th/wan-phra/2573 . Thai Wikipedia's festival pages give 15 July but 9 November, so they side with neither. The library follows the written rule (อวมาน 65), and its README says 2539 to 2574 was checked, which these two sites do not bear out. No official 2573 calendar was found. | Nothing to change now. Festivals already shows 2030 dates under "the next three years". Compare with the government's list in 2029. If it follows the sites, the library's `OFFICIAL_YEAR_TYPES` needs 1392 normal and 1394 adhikawan. Put a dated reminder in HANDOVER. |
| DT4 | songkranLady.ts | The app says "about 16:55" (myhora: 16:55:12). hora.in.th gives 16:40:41 for the palace's notice and says its method matched the notices of 2560 to 2569 to within a second. | Add the 2027 row to `NOTICES` when the palace publishes it (`NOTICES` ends at 2026). |
| DT5 | Makar Sankranti | App and drikpanchang: 15 January 2027. Some Indian states: 14 January (officeholidays.com). Known and written in HANDOVER. | Leave. |
| DT6 | Tsagaan Sar | App 7 to 9 February 2027, the same as officeholidays and qppstudio; other pages give 6 to 8. The card already says the government can move it by a day. | Leave. |
| DT7 | Thai Good days, ดิถีมหาสูญ | hora.in.th uses another table for this one rule (for example it calls 8 August 2027 good, the app rules it out). The library's sources describe two versions. | Leave. |
| DT8 | Mercury and other turning points | Moments agree within about 5 minutes. In Thailand the February turn falls on 10 February at 00:35, so sites on American or world time print the 9th. | Leave. |

## 3. Checked and right

"One" means only one outside source was found.

| What the app shows | Compared with | Result |
|---|---|---|
| Thai lunar date and year animal, every day of 2027 and 2028 | https://myhora.com/calendar/thai-2570.aspx , thai-2571.aspx | 365 of 365 and 366 of 366 the same |
| 2570 is an ordinary year (354 days, no extra day or month); 2569 has the extra month | same, https://myduang.com/ (ปฏิทินไทย 2570) | same |
| วันพระ: 50 in 2027, and 24 December 2026 | myduang.com; https://www.hora.in.th/wan-phra/2570 and /2569 | same |
| Makha 21 Feb, Visakha 20 May, Asanha 18 Jul, Khao Phansa 19 Jul, Ok Phansa 15 Oct, Loy Krathong 13 Nov, Songkran 13 to 15 Apr | Bank of Thailand notice 37/2569 (Makha, Visakha, Asanha, Songkran): https://www.thairath.co.th/news/society/2955441 , https://www.wongnai.com/trips/thai-holidays-2570 ; the rest hora.in.th | same |
| กาลโยค from 16 April 2027: ธงชัย Thursday, อธิบดี Sunday, อุบาทว์ Wednesday, โลกาวินาศ Tuesday; before that Monday, Saturday, Sunday, Monday; also 2028 and 2030 | myhora thai-2570, 2571, 2573 | same |
| Songkran moment and lady 2027 (มณฑาเทวี, sitting, on a donkey); moments of 2028 and 2030 | myhora, hora.in.th/songkran/2570 | same (see DT4) |
| Rahu, Saturn, Jupiter moves 2027 to 2030 | https://www.hora.in.th/dao-jon/ (ราหู, เสาร์, พฤหัสบดี) | all dates the same, and the hour for the next move of each (the only hours read). One |
| ปีชง 2570: ฉลู direct, มะแม own, มะโรง and จอ; 6 Feb 2027 to 25 Jan 2028; 立春 on 4 Feb | https://www.hora.in.th/pee-chong/2570 | same |
| Thai Good days rules for all of 2027: the year's weekdays, ทรทึก, พลาย, กระทิง, month ends | https://www.hora.in.th/reuk/mongkol/2570/1 to /12 | the labels agree, except ดิถีมหาสูญ (DT7). One |
| Chinese lunar months and 24 season markers 2027; months and the main season markers 2028 and 2030 | Hong Kong Observatory https://www.hko.gov.hk/en/gts/time/calendar/text/files/T2027e.txt (and T2028e, T2030e); Taiwan CWA https://www.cwa.gov.tw/Data/astronomy/2027cal.pdf | same |
| Chinese offering days (31 Jan, 4 to 6 Feb, 9, 14, 20 Feb, 5 Apr, 9 Jun, 16 Aug, 15 Sep, 22 Dec) | https://www.thairath.co.th/horoscope/belief/2978051 | same |
| Korean months, season markers, 설날 7 Feb, 추석 15 Sep, 한식 6 Apr, 단오, 칠석, 삼복 20 and 30 Jul and 9 Aug | KASI's file (address in DT1) | same, apart from DT1 |
| Japan: season markers in Japan's time, 節分 3 Feb, 彼岸 18 Mar and 20 Sep, 土用 from 17 Jan, 17 Apr, 20 Jul, 21 Oct | National Astronomical Observatory of Japan https://eco.mtk.nao.ac.jp/koyomi/yoko/2027/rekiyou272.html | same |
| 天赦日 (6), 一粒万倍日 (60), 大安, 仏滅, 寅, 巳, 己巳, 不成就日, all of 2027 and 2028 | https://www.bestcalendar.jp/2027/01/taian and the other 23 months | same |
| India 2027: every festival, 25 Ekadashi with their names; the festivals of 2028 and 2030; Thaipusam in all three | https://www.drikpanchang.com/calendars/hindu/hinducalendar.html?year=2027 , tamil-calendar.html | same (Rama Navami 2028 wasn't on the page) |
| Burma 2027: Thingyan, New Year 17 Apr, full moons on the holiday list | the State Gazette list: https://www.thestar.com.my/aseanplus/aseanplus-news/2026/10/31/myanmar-to-have-34-public-holidays-in-2027-including-nine-day-thingyan-break | same |
| Tibet 2027: Losar 7 Feb, Saga Dawa 18 Jun; the calendar's 6/4 (6 Aug) and 9/22 (20 Nov) | https://www.officeholidays.com/countries/bhutan/2027 and /india/2027 | same |
| Bali: Purnama and Tilem of 2027, 2028, 2029 and to March 2030; Nyepi 8 Mar, Galungan 13 Jan and 11 Aug, Kuningan, Saraswati 29 May and 25 Dec | https://www.kalenderbali.org/purnamatilem.php?tahun=2027 , /kalender-bali-2027.php , Indonesia's holidays on officeholidays.com | same. The moon days: one |
| Javanese and Balinese market day and week | kalenderbali.org's own heading for 23 Dec 2026 (Buda Wage Warigadean), and a count from 17 Aug 1945 (Friday Legi) | same |
| Moon quarters 2027 | US Naval Observatory https://aa.usno.navy.mil/api/moon/phases/year?year=2027 | within a minute |
| Solstices and equinoxes, December 2026 and 2027 | https://aa.usno.navy.mil/api/seasons?year=2027 | same |
| Eclipses of 2027 (6 Feb, 21 Feb, 18 Jul, 2 Aug, 17 Aug, Thai dates) | NASA https://eclipse.gsfc.nasa.gov/SEdecade/SEdecade2021.html , LEdecade2021.html | same |
| Mercury backwards 9 Feb to 3 Mar, 10 Jun to 4 Jul, 7 to 28 Oct; Mars 10 Jan to 1 Apr | cafeastrology.com/retrogrades.html and others, from search results | same |
| Khmer New Year 14 to 16 Apr, Pchum Ben 30 Sep; Sri Lanka 14 Apr; We Tripantu 21 Jun; Parsi New Year 15 Aug | officeholidays.com 2027 pages | same |
| Matariki 2027 to 2030 | https://www.mbie.govt.nz/assets/matariki-dates-2022-to-2052-matariki-advisory-group.pdf (through search) | same |
| Akwasidae 3 Jan, 14 Feb, 28 Mar | https://www.graphic.com.gh/ and easytrackghana.com (through search) | same; only January is from the palace |
| 8 B'atz' 9 Mar and 24 Nov 2027; Maya new year 18 Feb | counted by hand from the usual starting day (584283) | same |

### Edges
- **31 December into 1 January:** New Year's Eve on the 31st, New Year's Day on the 1st, Kwanzaa and Shōgatsu run on; nothing is lost or doubled.
- **Several times in 2027:** Galungan, Saraswati and 8 B'atz' twice, Akwasidae nine times; all shown. Tumpek Wariga once. Alahamadibe and Irreecha have no fixed day for 2027 and show "about", as meant.
- **Korea and China a day apart:** 7 and 6 February; 霜降 and 立冬 a day later in Korea and Japan. Right in each place.
- **The same date everywhere:** the Calendar's month and the list used by Today and Home agree on every day from 17 Dec 2026 to 31 Dec 2028 for the six main cultures. The list was run with the device in Bangkok, New York and Auckland: no difference. Reminders (28 Dec to mid-March) and the festival calendar file gave the same dates for the New Years, Makha Bucha, Songkran and Kathin.
- **Days that start at sunset or sunrise:** Hindu days hold by the rule for each, against drikpanchang. The Burmese, Thai and Balinese pages count whole dates, as their printed calendars do.
- **The "when" sentences** were read against the real range of dates from 2020 to 2050: they fit, bar rare edges (Buddha's birthday in Korea on 30 April, Qixi on 31 July).

## 4. Tables that run out

| Table | Last year | Then |
|---|---|---|
| Alahamadibe, africa.ts:61; Irreecha, africa.ts:180 | 2026 (already over) | "about" |
| Nyepi, south-east-asia.ts:17 | 2027 | "about". kalenderbali.org puts the last dark moon of the year on 25 Mar 2028, so 26 Mar 2028 is likely |
| Khmer New Year :60, Sinhala and Tamil New Year :46 | 2027 | "about". 14 Apr 2028 for Cambodia is only tentative on the web |
| Pchum Ben :15 | 2029 | "about" |
| Songkran notices, songkranLady.ts | 2026 | worked out, with "about" |
| Burmese calendar `CONFIRMED_TO` | 2027 | goes on, marked "expected". Compare every November |
| Balinese moon `MOON_TO` | 4 Mar 2030 | nothing shown; a test fails from January 2029 |
| Matariki, americas-pacific.ts:10 | 2052 | "about" |
| Tibetan `TIBETAN_RANGE` | 2049 | the month grid is empty; Losar and Saga Dawa go on by the rule |
| ปีชง `CHONG_YEARS`; Zi Wei, Nine Star Ki, Sukuyō and Flying Stars calendars | 2099 | the page stops |
| Burmese month grid, Mahabote | 2100 | stops |
| Western and Indian calendars | 2200 | stops |
| Thai lunar calendar: festivals 2238, Songkran lady 2237, month grid 2235 | as given | stops; compared with others to 2574 by the library only, see DT3 |
| Test lists only: `published.ts` 2028, `almanac.published.ts` 2027 | | nothing in the app |

Rules that hang on law, not a table: Korean holidays (Labour Day and Constitution Day from 2026).

## 5. Could not be confirmed

- **The Thai cabinet's own 2570 holiday list.** Pages of 18 and 24 November 2026 say it isn't out. The Bank of Thailand's list stands in for it.
- **A printed Thai calendar.** Only websites were compared; myhora and hora.in.th may share a method.
- **timeanddate.com** refused every request, so it was not used.
- **India's central government holiday list for 2027:** not opened; drikpanchang and officeholidays.com were used.
- **Vietnam:** the app has no Vietnamese lunar calendar. Its one use of Tết takes China's New Year, right for 2027 (6 Feb).
- **2030:** the Khmer, Sri Lankan and Burmese dates aren't announced.
- **Tibetan leap month of 2027** (the second month, from 9 March): no outside table found, though the feasts after it agree.
- **鬼宿日, 甲子の日, 三隣亡 and which days of 土用 allow digging:** not on the page used. The app's own test holds them to koyomi8.com.
- **Festivals with one weak source or none opened:** Yennayer, Þorrablót, Iceland's First Day of Summer, Umuganura, Zozobra, Mehregan, Tirgan, Sadeh, Yalda. They follow the rule each card states.

## Compact

Nothing here worth cutting. The calendars look alike but follow different clocks and rules.

## Leave alone

- Three lunar calendars (lunar-typescript for China, `core/lunisolar` for Korea and Japan, suriyayatra for Thailand). Korea and China really differ in 2027.
- Solstices by London's clock in the Western festivals and by Asia's in the Chinese and Korean ones: 21 and 22 December 2026 are both right.
- `baliMoon` being a day from the real Moon: it matches the printed Balinese calendar.
- 巳の日 without the 己巳 days: those have their own mark.
- Saturn has no Thai move in 2570 and two Indian ones: both agree with their own sources.
- `NYEPI` as a table, not worked out: Bali shuts, so a wrong day matters.

## Not checked

- The small arts' own calendars (Babylonian, Egyptian, Hawaiian, European moon book, Aztec, Zoroastrian), Northern Thai and Isan days, Sukuyō's stars, Nine Star Ki day stars, Chinese day officers.
- Indian star and tithi times to the minute; only the days.
- Thai lunar dates of past years (they matter for births): not compared here.
- A real phone, and how the dates look on the page. The checks ran on the code, not in a browser.

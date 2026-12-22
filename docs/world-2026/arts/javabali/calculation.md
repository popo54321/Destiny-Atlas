# Java and Bali: how to calculate

Written 22 December 2026 by the calendar and calculation expert for J61. It covers the arithmetic only. Meanings, and the wording of unkind results, are in `rules.md` and `culture.md`. Result names such as Pati (death) appear here because the code needs them. They are not text for the app.

## Decisions in brief

| Question | Decision |
|---|---|
| Day count | One 210-day number for both arts. Everything except the moon comes from it |
| Javanese day | Starts at sunset, at the birth place |
| Balinese day | Starts at sunrise, at the birth place |
| Same person, two answers | Possible and correct: an evening birth differs between the two arts, and so does one before dawn |
| Birth time unknown | Use the civil date, say so, and give the other possible day |
| Balinese moon day | Can be calculated, by the printed calendar's fixed count and not from the real moon |
| Balinese month | Can be calculated for 2010 to early 2030. Drop month rules outside that range |
| Javanese lunar date | Not settled. Drop every rule that needs it |
| Wedding-day sum | One village's method, complete only for some couples. Leave it out unless Po wants it labelled as that village's |

## 1. The day number

Everything starts from a whole calendar date `D` in the Gregorian calendar, after section 5 has settled which day a birth belongs to.

1. `n` = whole days from 1 January 1970 to `D` (UTC midnights, so no clock change can interfere).
2. `JDN = n + 2440588`.
3. `p = (JDN − 146) mod 210`, with a result from 0 to 209. In JavaScript use `((x % 210) + 210) % 210`, because `%` gives negative answers for early dates.
4. The day of the cycle is `p + 1`, from 1 to 210.

Check: 1 January 1970 is day 33. 21 December 2026 is day 51.

Source: the starting point 146 is from Dershowitz and Reingold, *Calendrical Calculations*, through [calendrica-balinese on CTAN](https://mirrors.mit.edu/CTAN/macros/luatex/generic/lua-calendrica/calendrica-balinese.lua) and [Wikipedia, Pawukon calendar](https://en.wikipedia.org/wiki/Pawukon_calendar).

## 2. Weekday, market day, pair, neptu and week

| Item | Rule | Order, starting at 0 |
|---|---|---|
| Weekday | `p mod 7` | Sunday, Monday, Tuesday, Wednesday, Thursday, Friday, Saturday |
| Market day | `p mod 5` | **Pahing**, Pon, Wage, Kliwon, Legi |
| Pair (35 days) | `p mod 35` | Day 0 is Sunday Pahing. The weekday and market day together name it |
| Week (wuku) | `floor(p / 7)` | The 30 names below |

The market-day list starts at Pahing because day 1 of the cycle is Sunday Pahing. Starting it at Legi is the likeliest bug.

| Weekday | Balinese name | Javanese and Indonesian name | Value |
|---|---|---|---|
| Sunday | Redite | Minggu, Ahad | 5 |
| Monday | Soma | Senin | 4 |
| Tuesday | Anggara | Selasa | 3 |
| Wednesday | Buda | Rabu | 7 |
| Thursday | Wraspati | Kamis | 8 |
| Friday | Sukra | Jumat | 6 |
| Saturday | Saniscara | Sabtu | 9 |

| Market day, Java | Bali | Value |
|---|---|---|
| Pahing | Paing | 9 |
| Pon | Pon | 7 |
| Wage | Wage | 4 |
| Kliwon | Keliwon | 8 |
| Legi | Umanis | 5 |

**Neptu** (Bali: urip) = weekday value + market-day value, from 7 to 18. Sources: [detikJatim](https://www.detik.com/jatim/budaya/d-6949933/kalender-dan-weton-jawa) for Java, Wikipedia for Bali. The values are the same.

**The 30 weeks**, in Wikipedia's spelling: 1 Sinta, 2 Landep, 3 Ukir, 4 Kulantir, 5 Taulu, 6 Gumbreg, 7 Wariga, 8 Warigadian, 9 Julungwangi, 10 Sungsang, 11 Dunggulan, 12 Kuningan, 13 Langkir, 14 Medangsia, 15 Pujut, 16 Pahang, 17 Krulut, 18 Merakih, 19 Tambir, 20 Medangkungan, 21 Matal, 22 Uye, 23 Menail, 24 Parangbakat, 25 Bala, 26 Ugu, 27 Wayang, 28 Kelawu, 29 Dukut, 30 Watugunung.

Store the number, not the name. Spelling varies: Taulu/Tolu, Pahang/Paang, Ugu/Wugu, Kelawu/Kulawu/Klawu, Parangbakat/Prangbakat, Dunggulan/Dungulan. Java has its own names, such as Galungan for week 11 and Warigalit for week 7.

## 3. The ten Balinese cycles

`p` runs from 0 to 209. The value `v` (rule 2) is used by three of the cycles.

1. **Seven, five, six and three days** are plain cycles: `p mod 7`, `p mod 5`, `p mod 6`, `p mod 3`.
   - Six: Tungleh, Aryang, Urukung, Paniron, Was, Maulu.
   - Three: Pasah, Beteng, Kajeng.
2. **Ten days.** `v = neptu + 1`; if it is more than 10, take off 10. This gives the day's **value, not its place in the week**. Look the name up by value:

   | v | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |
   |---|---|---|---|---|---|---|---|---|---|---|
   | Name | Pandita | Pati | Suka | Duka | Sri | Manuh | Manusa | Raja | Dewa | Raksasa |
   | Place in the traditional list | 10 | 2 | 8 | 5 | 1 | 4 | 6 | 3 | 9 | 7 |

   The names do not run in list order through the calendar either. Days 1 to 10 are Sri, Pati, Raja, Manuh, Duka, Manuh, Manusa, Raksasa, Suka, Dewa. The CTAN code returns 0 where this table has 10.
3. **Two days.** `v` even: Pepet. `v` odd: Menga.
4. **One day.** `v` even: Luang. `v` odd: **no name at all**. Leave it blank.
5. **Eight and four days.** The count stands still for two extra days. Let `q = p` when `p ≤ 70`; `q = 70` when `p` is 71 or 72; `q = p − 2` when `p ≥ 73`.
   - Eight, `q mod 8`: Sri, Indra, Guru, Yama, Ludra, Brahma, Kala, Uma.
   - Four, `q mod 4`: Sri, Laba, Jaya, Menala.
   - So days 71, 72 and 73 are all Kala and all Jaya. Day 74 is Uma and Menala.
6. **Nine days.** The first four days of the cycle are all Dangu. `q9 = 0` when `p ≤ 3`, otherwise `(p − 3) mod 9`: Dangu, Jangur, Gigis, Nohan, Ogan, Erangan, Urungan, Tulus, Dadi.

Sources: Wikipedia for the names, values and full 210-row table; the CTAN code for the formulas; the two agree. [icalendars.net](https://icalendars.net/calendar-saga/calendars/balinese) places the extra days in the same way. That page has the one-day and two-day rules in terms of the plain sum, before adding 1, and prints Luang for odd sums and Menga for even ones. This is the same rule.

**Don't cycle the 1, 2 or 10-day names**, and don't continue the 4, 8 or 9-day names across day 210. Each restarts at day 1.

## 4. The sums

### Couples (Java)

`T` = neptu of one person + neptu of the other, from 14 to 36. The order of the two people makes no difference.

| T mod 9 | Totals the study prints | Name |
|---|---|---|
| 0 or 1 | 18, 19, 27, 28, 36 | Pegat |
| 2 | 20, 29 | Ratu |
| 3 | 21, 30 | Jodho |
| 4 | 22, 31 | Topo |
| 5 | 14, 23, 32 | Tinari |
| 6 | 15, 24, 33 | Padu |
| 7 | 16, 25, 34 | Sujanan |
| 8 | 17, 26, 35 | Pesthi |

Source: Alisa and Susilo, Universitas Negeri Surabaya, [table 3](https://ejournal.unesa.ac.id/index.php/baradha/article/download/46964/39519/86768). The study prints lists of totals and doesn't divide by 9. That is our shortcut, and it matches every total printed. It also prints totals below 14, which two people cannot reach. The study separately tells couples to avoid 24, 25, 27 and 30, although its table calls 30 Jodho.

The journal's site refused my request today, so I read the text copy the regional researcher had saved. The historian should reopen it.

### Wedding day (Java, one village)

The same study's method, for its couple Sunday Legi (10) and Monday Pon (11):

1. Divide `T` by 3. Here 21 leaves 0, so a day must be found that leaves something.
2. For each person, take three market days counting their own as the first. Legi gives Legi, Pahing, Pon. Pon gives Pon, Wage, Kliwon.
3. Keep the market days in both lists. Here only Pon. Every couple has at least one, from one to three.
4. Take a pair with that market day whose neptu does not divide by 3. The study picks Wednesday Pon, 14, which leaves 2.

**Two gaps.** The study doesn't say what to do when `T` already leaves something, and it accepts any remainder. The [desifrasiska blog](http://desifrasiska.blogspot.com/2015/01/primbon-jawa_3.html) has a different divide-by-3 sum that also adds the Javanese date and accepts only a remainder of 2. The two clash.

**Decision:** leave the wedding-day sum out. If it is ever shown, label it as Sidorejo village's method and only for couples whose total divides by 3. The study's remark that such days fall only in the second and fourth weeks of a month is wrong: they come every 35 days.

### Moving or setting up house (Java, one blog)

`(T + neptu of the day) mod 5`: 1 Sri, 2 Lungguh, 3 Gedhong, 4 Lara, 0 Pati. The blog counts no remainder as 5. This is for a married couple's house, **not a wedding**, and rests on one personal blog. The blog then narrows the days by Javanese lunar month; leave that step out and say that it exists.

### Personal days (Bali, Catur Bekel)

`(neptu of birth + neptu of the day) mod 4`: 1 Guru, 2 Ratu, 3 Lara, 0 Pati.

Sources: [Suradarma and others 2022](https://jsi.stikom-bali.ac.id/index.php/jsi/article/download/486/235) give the formula with 0 for Pati. [Sukrawati and Putri 2021](https://ejournal.unhi.ac.id/index.php/dharmasmrti/article/download/2134/1274) describe the same sum and call Pati 4. Both rest on one book, *Wariga Belog*. Neither prints a worked example. I read the first in the copy the regional researcher had saved.

Work out both neptu by the **Balinese** day (sunrise). Never feed a Javanese neptu into this sum.

The result depends only on the 35-day pairs, so a person's pattern repeats every 35 days.

### The day coming round again

For a birth day number `b` (from `n` in section 1) and a starting day `s`:

- Next 35-day return: `b + 35 × ceil((s − b) / 35)`.
- Next 210-day return: `b + 210 × ceil((s − b) / 210)`.

If `s` is itself a return, these give `s`: "today". For "the one after", use `s + 1`. The first return is at 35 or 210 days; never show the birth day itself. Every sixth 35-day return is also a 210-day return.

Java uses the Javanese birth day and 35. Bali uses the Balinese birth day and 210. A Javanese return runs from sunset the evening before to sunset on the date shown. A Balinese return runs from sunrise to the next sunrise.

## 5. Which day a birth belongs to

### When the day starts

**Java: sunset.** [detikJateng, 17 October 2025](https://www.detik.com/jateng/budaya/d-8163679/hari-ini-malam-jumat-apa-cek-weton-kalender-jawa-besok-17-oktober-2025): the day changes when the sun sets or maghrib (the sunset prayer) begins. [detikJateng, 9 January 2026](https://www.detik.com/jateng/budaya/d-8298001/hari-ini-malam-jumat-apa-cek-kalender-jawa-besok-9-januari-2026/amp) and detikJatim, linked above, say the same. This fills the gap that source check 1 found.

**Bali: sunrise.** Two sources by Balinese writers:

- [Pangalantaka, Puri Kauhan Ubud 2023](https://purikauhanubud.org/wp-content/uploads/2023/08/PANGALANTAKA2.pdf), slides on the calendar. They say an official research team made a fatal mistake by changing the day at midnight, "when the Balinese day changes at sunrise" (my translation).
- [Damayanti and Sulatri 2021, Udayana University](https://ojs.unud.ac.id/index.php/isall/article/download/79926/41968/): the day changes when the sun rises, "around 5.30 Central Indonesian Time".

Real sunrise in Denpasar runs from about 05:48 to 06:35 in 2026, so 5.30 is a rough figure. Use real sunrise.

I found no source that works through a birth after sunset or before dawn. Applying the start of the day to births is an inference. Say "counted from sunset" and "counted from sunrise" beside the result so that a family used to the printed date can see why it differs.

### Steps

`X` is the birth date on the clock at the birth place, and `t` is the moment of birth.

1. **Java.** `set(X)` is the first sunset after 12:00 on date `X`. If `t < set(X − 1)`, the day is `X − 1`. Otherwise, if `t < set(X)`, it is `X`. Otherwise it is `X + 1`.
2. **Bali.** `rise(X)` is the first sunrise after 12:00 on date `X − 1`. If `t < rise(X)`, the day is `X − 1`. Otherwise, if `t < rise(X + 1)`, it is `X`. Otherwise it is `X + 1`.
3. A birth exactly at sunset or sunrise belongs to the new day.
4. Run section 1 on the day found.

Searching from noon matters. In Reykjavik the sun can set a few minutes after midnight, and a search from midnight would find the wrong sunset.

| Born | Java counts | Bali counts |
|---|---|---|
| Midnight to sunrise | The date | The day before |
| Sunrise to sunset | The date | The date |
| Sunset to midnight | The day after | The date |

### Edges

- **Unknown birth time.** Use the date as it stands, for both arts. Java: also show the next day's pair, "if the birth was after sunset". Bali: also show the day before's, "if the birth was before sunrise". Ignore the noon that `chart.ts` puts in; read `input.time === null`.
- **Near the line.** Show both days when the birth is within 10 minutes of sunset or sunrise, the margin Thai astrology already uses (`NEAR_MINUTES`). This is our choice.
- **No place.** Sunset 18:00 and sunrise 06:00, with a note, as Thai astrology does. Our choice.
- **No sunset or sunrise that day**, far north or south. The same 18:00 and 06:00 on the clock.
- **Time zone.** Use the zone and the sun of the birth place, with its historical offset. A birth in London counts London's sunset, not Java's. No source discusses births abroad, so this is our choice.
- **True solar time and Bazi's 23:00 rule.** Neither applies here.
- **Today.** Use the place chosen on the page. Java's today moves on at sunset and Bali's at sunrise, never both at midnight.
- **Calendar and Good days.** A date's cell shows its daylight. Time slots after sunset take the next day's Javanese result. Slots before sunrise take the previous day's Balinese result.

### Range

The cycles never break, so the arithmetic works for any Gregorian date. Offer births from 1 January 1800 to 31 December 2199, the span `src/astro/ephemeris.ts` claims for its sunrise and sunset. The earliest published date I tested is 17 August 1945. Before that the count is carried back unbroken, and no source I opened tests it. Turn a date in the old Julian calendar into Gregorian first.

## 6. The Balinese moon calendar

### What it is

The Balinese year also has twelve lunar months (sasih). Each has 15 days of growing moon (penanggal 1 to 15, ending at full moon, Purnama) and 15 of shrinking moon (panglong 1 to 15, ending at new moon, Tilem). To keep up with the real moon, one day in every 63 carries two moon-day numbers. The Ubud slides give this rule and the resulting month of 29.53125 days.

**Don't use the app's real moon phase.** The printed calendar is a fixed count. Against true full and new moons at Balinese sunrise, the count below falls on the exact day for 61% of the 669 moons from 2000 to 2026 and is one day off for the rest. The Ubud slides give 65% for the same count over their own period. `moonPhase` would therefore disagree with a printed calendar more than one time in three.

### The moon day

For dates from 6 January 2000. Let `k` = days from 18 January 2000 to the date.

1. `t = 12 + k + ceil(k / 63)` and `r = t mod 30`, from 0 to 29.
2. `r` from 1 to 15: penanggal `r`. From 16 to 29: panglong `r − 15`. If `r` is 0: panglong 15.
3. If `k mod 63 = 0`, the day carries two numbers: `r` and the one after it.
4. Purnama is a day carrying penanggal 15. Tilem is a day carrying panglong 15.

Starting values: read from [balinese-date-js-lib](https://www.npmjs.com/package/balinese-date-js-lib), whose README credits Ardhana's book *Pokok-Pokok Wariga* and babadbali.com. I wrote my own version of the arithmetic and did not run the library.

### The month

1. The year starts with the month Kadasa on Nyepi, the day carrying penanggal 1. If that day also carries panglong 15, it stays Tilem and Nyepi is the **next** day. This happened in 2020.
2. The months are then Kadasa, Desta, Sada, Kasa, Karo, Katiga, Kapat, Kalima, Kanem, Kapitu, Kawalu, Kasanga. Each starts the day after Tilem.
3. Some years have 13 months. Saka year = Western year − 78 from Nyepi on. Take it mod 19: 0, 6 or 11 repeats Desta; 3, 8, 14 or 16 repeats Sada. Saka 1925 is an exception and has twelve.
4. This leap rule comes only from the library's code. It holds from Nyepi 2003. The library uses other leap rules from 1993 to early 2003, which I did not test.

### Is it reliable?

| Test | Result |
|---|---|
| Every Purnama and Tilem in [detikBali's list for 2026](https://www.detik.com/bali/berita/d-8293016/jadwal-lengkap-hari-raya-hindu-sepanjang-tahun-2026-menurut-kalender-bali) | 25 of 25 |
| Nyepi 2010 to 2027, 18 years | 18 of 18, **once the 2020 rule above is added**. Without it, 17 |
| Nyepi 21 March 2004 | Matches |
| Nyepi 2028 to 2030, forecasts on Wikipedia | 3 of 3 |

Sources for Nyepi: [calendarific](https://calendarific.com/holiday/indonesia/nyepi) for 2010 to 2027; [Hinduism Today](https://www.hinduismtoday.com/hpi/?p=4072) for 2004; the [Indonesian government list](https://setneg.go.id/baca/index/inilah_skb_3_menteri_libur_nasional_dan_cuti_bersama_2027) for 8 March 2027. Wikipedia prints 9 March 2027, which is wrong.

**Yes for recent and coming years, no for old ones.** The Ubud slides record that North and South Bali used different counts until 1952, that the Hindu council decided to move the count in 1998, and that no one knows when it will be moved again. So:

- Use it only from 16 March 2010 to 4 March 2030. Outside that, hide the moon rules.
- Extend the end date when a new government Nyepi date has been checked.
- Never use it for a birth. No rule here needs a moon day at birth.
- No source I opened says how a day with two numbers counts for good-day rules. Our choice: it matches a rule if either number does, except that Nyepi waits a day.

### Which good-day rules need it

Rules in Damayanti and Sulatri's account of the *Palalindon* manuscript:

| Needs | Rules | Can the app do it? |
|---|---|---|
| Nothing from the moon | Catur Bekel; building days by pair; Taliwangke; Titi Buwuk; Kalamretyu; days for fences, wells, paths, betel and buying animals; Kala Mangap travel directions; most of Agni Murub | Yes, always |
| Moon day | Subhacara; Saddhanayoga (money and selling); Amerta Dewa; Dewa Mentas; Durga Smana directions; Dagdigkarana; the wedding moon days; the full-moon and new-moon pairs such as Purna Suka | Yes, inside the range |
| Month | House moving by month; building by month; Kala Lwang; days not to take children along; [building types by month](https://ejournal.unhi.ac.id/index.php/WidyaTeknik/article/download/7646/3357/26246); [wedding months in the *Panca Kanda*](https://ojs.uhnsugriwa.ac.id/index.php/PJAH/article/download/5050/3320) | Yes, inside the range |
| Moon day, but the source is unclear | Kala Katemu: the heading says panglong and the text says "after the new moon". Gnirowana: "the 3rd, 4th and 13th full moon" cannot be right | **Drop** |
| Javanese lunar date or month | The blog's divide-by-3 wedding sum; its four good months for setting up a house | **Drop** |

The paper glosses the months as July, August and so on. Never use Western months in their place: Kasa in 2026 runs from 15 June to 14 July.

If the moon calendar isn't built, drop rows 2 and 3 as well. Then say on the page that Balinese practice ranks the moon day above the week and the month above both ([Suamba and Mudana 2018](https://iopscience.iop.org/article/10.1088/1742-6596/953/1/012054/pdf)), so the app's answer is partial. I suggest building the first row first and the moon rows as a second step.

## 7. What the app already has

| Need | Already there | Note |
|---|---|---|
| Add days, days in a month | `src/core/time/date.ts` | Safe for all years |
| Sunrise and sunset | `sunTimes` in `src/astro/ephemeris.ts` | Searches one day from the moment given. Start it at noon as in section 5 |
| Zone offsets | `zoneOffsetMinutes` in `src/chart/engine/time.ts` | |
| Birth moment and unknown time | `utcMillis` and `input.time === null` in `src/chart/engine/chart.ts` | |
| Choice of when a day starts | `thaiDayStart` in `src/chart/engine/artTime.ts` and `src/arts/thai/thai.ts` | A pattern to copy. Start with no setting: each tradition has one rule |
| Day facts for Good days | `DayCtx` in `src/calendar/gooddays/types.ts` | Has the date, place and person |
| A 210-day or Balinese calendar | Nothing | New code, small, no library needed |

HANDOVER "How each art counts the birth time" needs an entry: Java from sunset, Bali from sunrise, no choice on the form.

## 8. Test cases

"Published" means the source prints the answer. "Made up" means I chose the input and worked out the answer with my script.

| # | Input | Expected | Kind and source | Result |
|---|---|---|---|---|
| 1 | All 210 days | All ten cycles and the week | Published: Wikipedia's full table | Pass, 210 of 210 |
| 2 | Galungan (day 74) and Kuningan (day 84), 2018 to 2030 | 22 pairs, such as 23 April and 3 May 2025 | Published: [Wikipedia, Galungan](https://en.wikipedia.org/wiki/Galungan). Later ones are forecasts | Pass, 22 of 22 |
| 3 | Holy days in 2026 set by the 210-day count | Such as Saraswati 4 April (day 210), Galungan 17 June, Kuningan 27 June | Published: detikBali's list | Pass, 82 of 82 checks |
| 4 | 23 October 2022 | Sunday Paing, week Sinta, day 1 | Published: [detikBali](https://www.detik.com/bali/bali-bungah/d-6361787/kalender-bali-23-oktober-2022-redite-paing-sinta-banyu-pinaruh) | Pass |
| 5 | 3 November 2026 | Tuesday Wage, week Sinta | Published: [Journalarta](https://journalarta.com/news/2026/11/03/kalender-bali-3-november-anggara-wage-sinta/) | Pass |
| 6 | 17 August 1945 | Friday Legi | Published: Sukarno's words in [Good News From Indonesia](https://www.goodnewsfromindonesia.id/2021/08/17/makna-weton-hingga-kisah-mistik-soekarno-pilih-proklamasi-pada-17-agustus) | Pass |
| 7 | 29 August 1973 and 21 December 1976 | Wednesday Kliwon 15; Tuesday Kliwon 11; total 36 | Published: desifrasiska | Pass |
| 8 | 5 October 2026 | Monday Kliwon, 4 + 8 = 12 | Published: [Katadata](https://katadata.co.id/lifestyle/varia/6abee358022f4/kalender-jawa-5-oktober-2026-weton-neptu-dan-karakternya) | Pass |
| 9 | 12 January and 14 September 2022 | Wednesday Pon, 14 | Published: the Bojonegoro study | Pass |
| 10 | Java, 8 January 2026 after sunset | Already Friday Legi, 6 + 5 = 11 | Published: detikJateng. The clock time 18:10 in Yogyakarta is mine (sunset 18:01) | Pass |
| 11 | Sunday Legi + Monday Pon | 10 + 11 = 21, Jodho; no remainder by 3; shared market day Pon; Wednesday Pon leaves 2 | Published: the Bojonegoro study | Pass |
| 12 | House sum for a couple at 36, days of 7 to 18 | 3, 4, 0, 1, 2, 3, 4, 0, 1, 2, 3, 4 | Published: desifrasiska, which prints 5 for 0 | Pass, 12 of 12 |
| 13 | Purnama and Tilem in 2026 | Such as Purnama 2 April, Tilem 18 March | Published: detikBali's list | Pass, 25 of 25 |
| 14 | Nyepi 2010 to 2027 | Such as 29 March 2025, 19 March 2026, 8 March 2027 | Published: section 6 | Pass, 18 of 18, with the rule in case 15 |
| 15 | Nyepi 2020, where 24 March carries panglong 15 and penanggal 1 | 25 March | Published: calendarific | **Failed at first** (gave 24 March). Passes with the "next day" rule, which I added because of it |
| 16 | Days 71, 72, 73, 74 | Kala, Kala, Kala, Uma; Jaya, Jaya, Jaya, Menala | Published: Wikipedia's table | Pass |
| 17 | 30 May 2026, neptu 18, the highest | Day 56, Saturday Paing, `v` 9, Dewa, Menga, no one-day name | Made up | Pass |
| 18 | Yogyakarta, 8 January 2026, 17:50 | Java Thursday Kliwon 16 | Made up | Pass |
| 19 | Yogyakarta, 9 January 2026, 03:00 | Java Friday Legi. Bali Thursday Keliwon, day 124 | Made up | Pass |
| 20 | Denpasar, 17 June 2026, 06:20 and 06:40 (sunrise 06:31) | Bali Tuesday Wage, day 73; then Wednesday Keliwon, day 74 | Made up | Pass |
| 21 | Bangkok, 10 May 1990, at 05:30, 12:00 and 19:00 | Java Thursday Pon 15, the same, Friday Wage 10. Bali Wednesday Paing 16, Thursday Pon 15, the same | Made up | Pass |
| 22 | Bangkok, 31 December 1999, 23:30 | Java 1 January 2000, Saturday Legi 14. Bali 31 December, Friday Keliwon 14 | Made up | Pass |
| 23 | 10 May 1990, time unknown | Thursday Pon 15 for both. Java also offers Friday Wage; Bali also offers Wednesday Paing | Made up | By hand |
| 24 | Reykjavik, 21 June 2026, 00:01 and 00:30 (the sun of 20 June sets at 00:03) | Java 20 June, Saturday Pon; then 21 June, Sunday Wage | Made up | Pass |
| 25 | Tromsø, 21 June 2026, 18:30, no sunset | Java 22 June, Monday Kliwon, by the 18:00 rule | Made up | Pass |
| 26 | Catur Bekel, birth Thursday Umanis 13, days from 22 December 2026 | 22nd: 23, remainder 3. 23rd: 24, 0. 24th: 29, 1. 25th: 24, 0 | Made up | Pass |
| 27 | Born 21 December 1976, asked on 22 December 2026 | First returns 25 January 1977 (35) and 19 July 1977 (210). Next of both: 29 December 2026 | Made up | Pass |
| 28 | 29 February 2028 | Day 66, Tuesday Paing, week Sungsang | Made up | Pass |
| 29 | 1 January 1900 and 31 December 2100 | Day 86, Monday Paing; day 209, Friday Keliwon | Made up | Pass |

Script: `calc.mjs`, `calc2.mjs` and `edge.mjs` in the session scratchpad. Copy these cases into the art's own test file when it is built, with tests 1, 2, 13 and 15 complete.

## 9. Still uncertain

- No opened source shows a birth after sunset (Java) or before dawn (Bali) worked out. Some families may simply use the printed date.
- Catur Bekel has no published worked example, and both papers rest on one modern book.
- The Balinese leap-month rule comes from one library's code. Its results are checked back to 2010, with 2004 as one more point.
- The Balinese moon count may be moved again by the authorities, which would make later dates one day out.
- The Bojonegoro study needs opening again at its source.
- No date before 1945 was tested against a published weton.

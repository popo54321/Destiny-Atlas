# Indian astrology (ज्योतिष, ดวงอินเดีย): how to make it the best there is

Research for J65, 22 December 2026. No app code was changed. The earlier audit is `docs/audit-2026-12/vedic.md`; most of its list has since been built, so this file starts from the code as it is today.

**In short.** The sums are very good: planets agree with the Swiss Ephemeris to 10 seconds of arc, and lunar days and stars end within one minute of a published almanac. The weak parts are what the app does with them. Good days judges a whole day by the moment of sunrise. The calendar offers a "best time" that sits inside the time to avoid, on every Wednesday and Friday. Two people with quite different charts can open on the same headline.

How each claim below is marked: **[run]** I ran the app's own code; **[opened]** I opened the source; **[practice]** common practice I know but did not find in an opened source, so check it before building.

## 1. What was checked

### Positions: 13 births against the Swiss Ephemeris [run]

`pyswisseph` 2.10.3 (Moshier mode, Lahiri). Chosen for old clocks, war time, summer time, births near a change of day or year, the far north and the south.

| Birth | What makes it hard | UTC the app used | Largest planet error | Rising sign error |
|---|---|---|---|---|
| 15 Apr 1994, 09:31, Bangkok (A) | the app's own test birth | 02:31 | 2.0″ | 0.1″ |
| 10 Jun 1919, 05:40, Bangkok | before Thailand's +7 clock (+6:42) | 9 Jun 22:58 | 3.2″ | 0.1″ |
| 1 Jan 1941, 00:10, Chiang Mai | just after New Year | 31 Dec 17:10 | 2.9″ | 0.1″ |
| 20 Jul 1943, 06:15, Calcutta | Indian war time (+6:30) | 19 Jul 23:45 | 5.2″ | 0.1″ |
| 19 Nov 1917, 23:11, Allahabad | late evening, old Indian time | 17:41 | 2.4″ | 0.1″ |
| 15 Jun 1943, 23:50, London | double summer time | 21:50 | 5.3″ | 0.2″ |
| 1 Aug 1945, 00:20, New York | American war time | 04:20 | 6.3″ | 0.1″ |
| 31 Dec 1985, 23:58, Kathmandu | last minutes of Nepal's +5:30 | 18:28 | 3.9″ | 0.1″ |
| 21 Dec 1975, 12:00, Reykjavik | 64° north, midwinter | 12:00 | 10.0″ | 0.1″ |
| 29 Feb 2000, 03:33, Sydney | leap day, southern summer time | 28 Feb 16:33 | 2.8″ | 0.1″ |
| 31 Dec 1981, 23:45, Singapore | hours before its clock moved to +8 | 16:15 | 5.0″ | 0.1″ |
| 16 Aug 2008, 20:05, Chennai | full moon near an eclipse | 14:35 | 9.8″ | 0.1″ |
| 31 Oct 1999, 01:30, Los Angeles | the hour that happens twice | 08:30 (first one) | 5.2″ | 0.1″ |

The offset of the zodiac (ayanamsa) agrees within 0.2″ and no retrograde mark differs. In the last birth the app takes the first 01:30 without saying there were two. The existing tests also match the published chart of the 14th Dalai Lama at Saravali.

These are recomputed charts from an independent, published program, not thirteen charts copied from books. I found no set of ten published birth charts that give the exact offset, node type and dasha year, and without those a difference proves nothing.

### The day's almanac: Bangkok and New Delhi [run, opened]

Compared with [Prokerala's panchang](https://www.prokerala.com/astrology/panchang/), which takes a city and a date. Drik Panchang refused the request, so it was left alone; the app's tests already hold one Bangkok day copied from it (15 December 2026).

- 16 city-days, 83 ending times of lunar day, star, yoga and karana: **largest difference one minute.** They include the leap month of 2026, a day a lunar day covers two sunrises, a new-moon day and two dates when the Sun changes sign.
- Sunrise is 3 to 5 minutes earlier than Prokerala's and sunset as much later. Prokerala counts the Sun's centre with no bending of light; the app counts the edge you see, as Drik does. The Rahu time moves by up to five minutes for the same reason. Both are accepted. Keep the app's.
- Day and night choghadiya: the order and the first one of each match for the Tuesday and Friday checked.
- Month names match, except for the leap month (error 3 below).

### Weddings: the app against 94 published dates for New Delhi, 2027 [run, opened]

The list is [GaneshaSpeaks' 2027 page](https://www.ganeshaspeaks.com/muhurat/2027/marriage-muhurat/), which says it has 96 dates; my script read 94. [Vaya's January to March list](https://vaya.so/tools/muhurat/vivah?y=2027) agrees in all but details and says it follows the method Drik Panchang publishes.

| Published date is, in the app | Days |
|---|---|
| Good or Excellent | 26 |
| Fair | 42 |
| **Avoid** | **26** |

The reason is error 1. With the rule in section 5.1 (judge the hours, not the sunrise) the same code finds **90 of the 94**, misses four windows shorter than an hour, and adds five days.

## 2. Wrong results

| # | What is wrong | Where it shows |
|---|---|---|
| 1 | **Good days: "Excellent" is earned by one star and the "best time" given falls in the next star.** Bangkok, wedding, 11 March 2027: Excellent because the Moon is in Revati at sunrise, best time 12:04–13:58. Revati ended about 12:50 Bangkok time (11:20 in Delhi), and the next star, Ashwini, is not a wedding star. | `goodDays.ts`. In 2027 this hits 4 of 42 good wedding days (12 Feb, 11 Mar, 22 Apr, 12 Nov) and 5 of 34 good moving days (12 and 25 Feb, 11 Mar, 19 Apr, 12 Nov) |
| 2 | **Good days calls days Good inside the four months it says weddings must wait.** The minus 3 for Chaturmas isn't enough to hold the day down. | Wedding, Bangkok 2027: 4, 6 and 20 October, 1 and 3 November. Moving: 4 and 20 October, 1 November |
| 3 | **Wrong month name in the second half of a leap month.** The detail panel for 1 to 15 June 2026 says "Adhika Jyeshtha … Ashadha in the purnimanta count". Prokerala gives Jyeshtha for both counts. | `VedicCalendar.tsx`, both languages: `purnimanta` adds 1 when the waning half begins. Don't add it when `amanta.adhika` is true |
| 4 | **The calendar's best time overlaps its time to avoid every Wednesday and every Friday** (105 days in 2027). Wednesday 23 December 2026, Bangkok: avoid 12:16–13:41, best 11:54–12:39. Prokerala prints "Nil" for Abhijit on every Wednesday I looked at. Good days already knows this rule; the calendar doesn't. | `VedicCalendar.tsx` `DayDetail`, `DayDetailTh` |
| 5 | **The personal line in the calendar still reads the Moon at sunrise only.** Birth A, 2 February 2027: "good" all day, though the Moon enters the most sensitive sign for A at 10:52. Good days was fixed for this, the calendar wasn't (audit item E7). | `panchang.ts` `personalDay` |
| 6 | **Kaal Sarp is called "a modern idea".** That it is missing from the old textbook is right: the words don't occur in the [English BPHS](https://archive.org/stream/ParasharaHoraSastra/BrihatParasharaHoraSastraVedicAstrologyEbook_djvu.txt) I searched. When it began is not known. See 5.7. | `words.ts`, `words.th.ts`, `systems.ts`, `article.ts` |

No wrong birth chart, dasha or matching score was found in the births run. The one scoring table I doubted, temperament (Gana), is right: [the printed bride and groom table](https://www.onlinejyotish.com/articles/marriage-matching/english/gana-kootam.php) gives a Deva bride with a Manushya groom 6 and the other way round 5, as the app does.

**Not an error, but say it.** The app stops weddings while Venus is close to the Sun from 7 July to 17 September 2027 (closer than 10°). [AstroMitra](https://www.astromitra.com/transit/combust-planets/2027/) begins on 6 July; lists that follow Drik begin about 17 July and end 13 September. Families use both.

## 3. What a full practitioner uses

| Technique | State | Note |
|---|---|---|
| Lahiri offset | In, right | The Indian government standard. A choice of offset would only confuse; see section 4 |
| Rising sign, whole-sign houses, aspects, dignity, combustion | In, right | |
| North and South Indian drawings | In, right | House order and the South's fixed signs checked in the code |
| D9 and D10 | In, right formulas | Formulas match BPHS 6.12–14. The reading barely uses them, and nobody is told how easily they change with birth time |
| D2, D3, D4, D7, D12, D16 to D60 | Missing; four wanted | 5.9 |
| Vimshottari to the third level | In, right; thin | Only today's third level is shown, with no dates for the next ones |
| Other dashas (Yogini, Ashtottari, Kalachakra, Chara) | Missing on purpose (my advice) | BPHS 46 itself calls Vimshottari "the most appropriate for the general populace". A second set of dates gives one art two answers |
| Yogas | In, right; badly weighted | 5.7 |
| Neecha Bhanga, Kemadruma and Mangal exceptions | In | |
| Shadbala | Missing on purpose for now | 73 of 91 planets in the 13 births pass the BPHS mark, so "strong" would say little. The figures came from [PyJHora](https://pypi.org/project/PyJHora/), whose sums I haven't checked. Large job, hard to explain |
| Ashtakavarga | Missing, wanted | 5.5 |
| Transits of Jupiter and Saturn from the Moon, Sade Sati | In Year ahead, right | Rahu and Ketu missing; step-backs are folded in silently |
| 27 stars with quarters | In | Quarter changes nothing in the text |
| Five limbs, Rahu, Yama, Gulika, Abhijit | In, right | |
| Choghadiya | In Good days only | Missing from the calendar |
| Hora (planet hours) | Missing in this art | The Western part has the same sequence |
| Dur Muhurta, Varjyam, Brahma Muhurta | Missing | 5.3 |
| Special days (Pushya and so on) | Missing, wanted | 5.8 |
| Dates for weddings, moving, business | In, thin | 5.1. The rising sign of the hour is not used |
| 36-point match with exceptions, Mangal | In, right and kind | 5.10 |
| South Indian ten-point match | Missing on purpose (my advice) | Its Rajju check is read as danger to husband or wife, which part 2 of the culture check rules out |
| Kaal Sarp | In, calm | Wording only |
| Jaimini | Missing | One small piece might be worth it later: the planet furthest through its sign (BPHS 32.3–8). Not in the ten |
| KP | Missing on purpose (my advice) | Another house system and another offset. It would contradict the chart beside it |
| A chart for the moment of a question (prashna) | Missing on purpose | Po: nothing cast |
| Yearly chart (Varshaphal), Lal Kitab, Nadi | Missing on purpose (my advice) | Year ahead does the job |
| Baby name sounds by birth star | Missing | Po ruled out judging names. A list of sounds judges nothing, but ask him |
| Remedies, gems | In, honest | Section 6 |
| Festivals, Ekadashi, Vastu, Indian dreams, shrines, charms | In | Built since the audit. Festival days are worked out for New Delhi, so a fast can fall a day off in Bangkok |

## 4. Schools: which to follow

| Question | The app | Advice |
|---|---|---|
| Zodiac offset | Lahiri | Keep, no switch. Prokerala's pages state the same offset |
| Rahu | Mean node | Keep |
| Dasha year | 365.25 days | Keep |
| Sunrise | The visible edge | Keep, as Drik |
| Lunar months | New moon to new moon, with the other name shown | Keep; fix error 3 |
| Mangal | From the rising sign, six houses including the 2nd | Keep. South India counts the 2nd house, some of the North doesn't |
| Matching score tables | saravali.de by way of PyJHora | Keep |
| Chart drawing | North first | For Thai readers start with **South**: its signs stay in fixed places, as they do on a Thai chart [practice]. Keep the switch |

I found no figures on which school Thai people use. The searches I ran in Thai returned only general pages about Indian astrology.

## 5. The ten that matter most

| Rank | What | Why a Thai user would care | Size | Changes today's answers? |
|---|---|---|---|---|
| 1 | Judge the hours, not the sunrise, in Good days | "Which day, and what time?" gets a right answer; good dates stop being called bad | M | Yes, a lot, for weddings, moving and business |
| 2 | Your own city on Today and the calendar | Times to avoid differ by 20 minutes between Ubon and Bangkok, and by hours for someone abroad | S | Only if they pick a city |
| 3 | A clear "hours of the day" strip in the calendar | One look says when to start and when to wait | M | Fixes errors 4 and 5 |
| 4 | A reading that belongs to this person | Two different charts now open alike | L | Yes, wording |
| 5 | Saturn and Jupiter weighed by the person's own chart | Sade Sati frightens people; this says how heavy it is for you | M | Yes, Year ahead tone |
| 6 | Tell people when the birth time is close to a border | Stops a confident wrong reading | S | Adds a note |
| 7 | Yogas ranked by rarity, and Kaal Sarp worded honestly | "You have five special patterns" is true of almost everyone | S–M | Yes, wording |
| 8 | Special days: Pushya and others | Easy, shareable, good for buying gold and starting savings | S–M | Adds bonus days |
| 9 | Charts for home, children, parents and study | The next four that people ask for | M | No |
| 10 | "How this differs from ดวงไทย", and couples finished | Nobody new to it knows why there are two | S | No |

### 5.1 Good days: judge the hours

For wedding, engagement, moving, business and every purpose with a star list:

1. Walk through the time from sunrise to the next sunrise in steps of five minutes.
2. A step is open when the Moon's star is on the purpose's list, the half-day is not Vishti, and the yoga and lunar day are not barred (table below).
3. Join open steps. Drop stretches under 60 minutes.
4. The day's grade comes from its longest open stretch, with weekday, choghadiya, Abhijit and the personal checks at **that** time. A sunrise star that has gone earns nothing.
5. "Best time" may only be taken from an open stretch. If waking hours are on and the only stretch is at night, say so: "Good only from 23:14, so most people would pick another day."
6. Chaturmas, Kharmas, a leap month and Venus or Jupiter hidden by the Sun cap a wedding or house-warming at Fair, with the reason first. They no longer trade points with other things.

Wedding rule, which found 90 of 94 published dates [run]:

| Limb | Allowed |
|---|---|
| Star | Rohini, Mrigashira, Magha, Uttara Phalguni, Hasta, Swati, Anuradha, Mula, Uttara Ashadha, Uttara Bhadrapada, Revati ([the eleven](https://dekhopanchang.com/en/learn/vivah-muhurta)) |
| Quarter | Not the 1st of Mula or the 4th of Revati (same page). I also left out the 1st of Magha, which I haven't sourced |
| Yoga | Not Vishkambha, Atiganda, Shula, Ganda, Vyaghata, Vajra, Vyatipata, Parigha, Vaidhriti |
| Lunar day | Not the 8th or 15th waxing, nor the 14th waning or new moon |
| Half-day | Not Vishti |
| Sun | Not in Sagittarius, Pisces, Cancer, Leo or Virgo |
| Season | Not from the 11th waxing of Ashadha to the 11th waxing of Kartika, nor in a leap month |

The yogas and lunar days in this table are read off the published list: none of them occurs in its windows, apart from about 40 minutes of Shula. They are not copied from a text. The present code also marks down the 4th, 9th and 14th lunar days for weddings, while the published list uses the 4th, 9th and 14th waxing freely. Drop that penalty for weddings only. Test with the four dates in section 2, then with ten more published dates for moving before changing that purpose.

Later, not now: the rising sign at the hour, with the 7th and 8th houses empty.

### 5.2 Your own city

Today and the Indian calendar offer Bangkok or the birthplace. Good days already has the place search (`PlaceSearch.tsx`). Save one "Where I live now" and use it in all three; keep the birthplace for the birth chart alone. On 22 December 2026 the Rahu time is 15:06–16:31 in Bangkok, 15:19–16:47 in Phuket, 14:47–16:11 in Ubon and 13:56–14:55 in London [run]. Ekadashi and the other fasts should then use that city's sunrise as well.

### 5.3 The hours of the day

One strip from sunrise to sunrise, drawn from the Good days slots so that the two pages can't disagree. First line for everyone:

> เริ่มเรื่องสำคัญได้ช่วง 10:49–12:12 น. ช่วง 15:06–16:31 น. พักไว้ก่อน

> Start something that matters between 10:49 and 12:12. Leave 15:06 to 16:31 alone.

(Sample wording; the times come from the day.) Then the strip, with names in grey. Rules:

- **When two marks fall together, avoid wins.** No Abhijit on Wednesday at all. On Friday show only the part after the Rahu time ends.
- **Choghadiya**: already in `goodDays.ts`.
- **Hora** ([rule](https://dekhopanchang.com/en/learn/hora)): the first belongs to the weekday's planet, then Saturn, Jupiter, Mars, Sun, Venus, Mercury, Moon in a circle. Divide day and night by twelve each; that page counts 24 equal hours from sunrise, so name the choice.
- **Dur Muhurta**: divide daylight into 15. The ones to avoid, counting from 1, are Sunday 14; Monday 9 and 12; Tuesday 4; Wednesday 8; Thursday 6 and 12; Friday 4 and 9; Saturday 3. Read off 58 Prokerala days, seven weekdays, with no exception. Tuesday has one more at night, left out here.
- **Brahma Muhurta**: from 96 to 48 minutes before sunrise (same 58 days).
- **Varjyam**, the bad stretch inside each star, under Details only. Start = star's start + star's length × n ÷ 60; it lasts 4 ÷ 60 of the star. n from Ashwini to Revati: 50, 24, 30, 40, 14, 21, 30, 20, 32, 30, 20, 18, 21, 20, 14, 14, 10, 14, 20 and 56, 24, 20, 10, 10, 18, 16, 24, 30. The table is in PyJHora; it gave the published times on 56 of 58 days (within 4 minutes). The two misses are stretches that cross sunrise. I couldn't open an old text for it.
- **Amrit Kaal**: leave out. My table matched only 46 of 58 days.
- **Personal line**: use every sign the Moon stands in that day: "Good until 10:52. After that keep things calm."

### 5.4 A reading that belongs to one person

I ran 200 random births. Seven of about 43 paragraphs are the same for everybody, and 28% of all paragraphs go to more than a quarter of people [run]. Two weak cases:

- A (Bangkok, 15 April 1994, 09:31, man) and B (Chiang Mai, 2 September 1988, 22:40, woman) both get: "You come across as steady and patient, with a calm, loyal heart, and right now life is about growth and learning." Rising sign, Moon star and long chapter are the same. Their sub-chapters, houses and planets are not.
- "Partnership grows with care and honest talk" and "Love and affection are steady, with ups and downs like anyone's" (A, B and C) tell nobody anything.
- C (Khon Kaen, 20 January 1967, 03:15, man) reads "None of the three warning signs is active" and, two boxes later, "Saturn's testing years: happening now".

What to write, always in this order: what the planet does in this chart, what that looks like, one thing to do.

1. **Name the sub-chapter in the headline.** B: growth, then hard work until December 2027. A: growth, and a second start in April 2027.
2. **Read a chapter by the parts of life its planet rules and stands in**, not by the planet's general meaning alone. A's Jupiter rules the 8th and 11th and stands in the 6th: "Gains come through work problems you solve, and often late."
3. **Join the clocks.** A enters Jupiter–Saturn in April 2027 and Sade Sati on 3 June 2027. Saturn rules A's 9th and 10th and stands strong in the 10th. "Your best stretch for work and your most tiring one start together. Take the bigger job; drop one other thing."
4. **Give the next three sub-chapters** with month, year and one line each, and the nine third-level dates of the present one behind a tap. `subPeriods` already works them out. For A: Rahu from 23 December 2026, the last before April. Third-level dates need a good birth time: at A's Moon speed four minutes moves every date in a 16-year chapter by about two weeks. Say "around".
5. **Use D9 in the love part**: the sign and lord of its 7th, and whether Venus is stronger or weaker there than in the main chart.
6. Drop the seven common paragraphs into one line at the end.

ตัวอย่างหัวข้อของ B: "ช่วงนี้ถึงธันวาคม 2570 งานหนักขึ้นแต่ได้ผลอยู่กับตัวนาน เลือกทำเรื่องใหญ่เรื่องเดียวก่อน"

### 5.5 Saturn and Jupiter, weighed by the chart

Ashtakavarga gives each planet 0 to 8 points in each sign. A planet passing through a sign brings the points it has there ([how it is used](https://jagannathhora.com/gochara)). The tables are BPHS 66, opened in English. In the Sun, Mercury and Jupiter tables the printed list or its scan slips in places (verses 43–55); the matching list of empty places (verses 16–42) settles them. Totals 48, 49, 39, 54, 56, 52, 39 = 337, which is the known sum.

Houses that give a point, counted from each planet's sign at birth (the counting sign is 1):

| Points for | from Sun | Moon | Mars | Mercury | Jupiter | Venus | Saturn | Rising sign |
|---|---|---|---|---|---|---|---|---|
| Sun | 1 2 4 7 8 9 10 11 | 3 6 10 11 | 1 2 4 7 8 9 10 11 | 3 5 6 9 10 11 12 | 5 6 9 11 | 6 7 12 | 1 2 4 7 8 9 10 11 | 3 4 6 10 11 12 |
| Moon | 3 6 7 8 10 11 | 1 3 6 7 9 10 11 | 2 3 5 6 10 11 | 1 3 4 5 7 8 10 11 | 1 2 4 7 8 10 11 | 3 4 5 7 9 10 11 | 3 5 6 11 | 3 6 10 11 |
| Mars | 3 5 6 10 11 | 3 6 11 | 1 2 4 7 8 10 11 | 3 5 6 11 | 6 10 11 12 | 6 8 11 12 | 1 4 7 8 9 10 11 | 1 3 6 10 11 |
| Mercury | 5 6 9 11 12 | 2 4 6 8 10 11 | 1 2 4 7 8 9 10 11 | 1 3 5 6 9 10 11 12 | 6 8 11 12 | 1 2 3 4 5 8 9 11 | 1 2 4 7 8 9 10 11 | 1 2 4 6 8 10 11 |
| Jupiter | 1 2 3 4 7 8 9 10 11 | 2 5 7 9 11 | 1 2 4 7 8 10 11 | 1 2 4 5 6 9 10 11 | 1 2 3 4 7 8 10 11 | 2 5 6 9 10 11 | 3 5 6 12 | 1 2 4 5 6 7 9 10 11 |
| Venus | 8 11 12 | 1 2 3 4 5 8 9 11 12 | 3 4 6 9 11 12 | 3 5 6 9 11 | 5 8 9 10 11 | 1 2 3 4 5 8 9 10 11 | 3 4 5 8 9 10 11 | 1 2 3 4 5 8 9 11 |
| Saturn | 1 2 4 7 8 10 11 | 3 6 11 | 3 5 6 10 11 12 | 6 8 9 10 11 12 | 5 6 11 12 | 6 11 12 | 3 5 6 11 | 1 3 4 6 10 11 |

Some books print a few of the Moon and Venus rows differently [practice]. The app should say it follows Parashara's.

Reading it: 0–3 points heavy, 4 even, 5–8 light. [One teaching page](https://dekhopanchang.com/en/learn/gochar) says 0–2 very weak, 3 below average, 4–5 good, 6–8 excellent. No old text I opened gives a cut, so call it present-day practice. The points move the tone by one step at most, and the running chapter still leads.

Checks for the builder [run]:

| Birth | Total by house, 1st to 12th | Saturn's points, Aries to Pisces |
|---|---|---|
| A | 29 25 31 32 23 29 25 29 30 33 32 19 | 2 3 1 5 4 2 4 2 3 3 6 4 |
| Bangkok 1919 | 30 26 24 29 20 30 25 28 24 32 45 24 | 3 4 3 2 3 1 5 2 5 2 4 5 |
| Chiang Mai 1941 | 38 30 31 26 22 38 21 24 23 28 29 27 | 2 1 4 3 4 7 4 3 2 2 3 4 |

For A, the three stages of Sade Sati have 2, 3 and 1 points: the middle is a little easier than the ends. Without a birth time the rising sign's column is missing; leave the score out.

Also say when Saturn steps back. The app gives A one unbroken stretch from 3 June 2027. Saturn leaves again from about 20 October 2027 to 24 February 2028, and "a rest from October to February" is useful to know. Add the moves of Rahu and Ketu (24 June 2028 is the next) as a plain date with no good or bad mark.

Wording: "ช่วงนี้งานและเรื่องในบ้านอาจหนักขึ้น นอนให้พอ เก็บเงินไว้บ้าง และทำทีละเรื่อง" Never "bad luck for seven years".

### 5.6 Close to a border

Out of 3,000 births at Bangkok's latitude, this share changes sign if the clock was wrong [run]:

| Clock wrong by | Rising sign | Couple chart (D9) | Work chart (D10) | Children chart (D7) | D60 |
|---|---|---|---|---|---|
| 2 minutes | 2% | 15% | 16% | 12% | 96% |
| 5 minutes | 4% | 38% | 40% | 30% | 100% |
| 15 minutes | 12% | all | 96% | 87% | 100% |

So: work out the chart again at 5 minutes before and after. If the rising sign, the Moon's star, D9 or D10 changes, say so beside it: "If you were born five minutes later, this chart changes. Check your birth certificate." Thai birth times are often rounded to 5 or 10 minutes [practice], so never show D60. Where the clock showed the time twice (Los Angeles above), ask which.

### 5.7 Yogas by rarity, and Kaal Sarp

Share of 3,000 random births that has each one in the app today [run]:

| Pattern | Has it | Counted strong |
|---|---|---|
| Raja yoga | 86% | 29% |
| Dhana (wealth) yoga | 76% | 36% |
| Budhaditya | 51% | 19% |
| Yogakaraka | 51% | 31% |
| Neecha Bhanga | 43% | 36% |
| Gajakesari | 34% | 23% |
| Malavya | 10% | 8% |
| Sasa, Ruchaka | 8% each | 8%, 7% |
| Hamsa | 7% | 6% |
| Bhadra | 5% | 3% |

People have about five each. Rules:

1. Headline at most two: strong ones first, then the rarest.
2. Say how common it is: "About 1 person in 12 has this."
3. A weakened yoga goes under Details with its reason. Never count the total in the plain text.
4. Join a raja or wealth yoga to the chapters of its two planets, with years. A yoga with no chapter before 80 is left out.
5. An ordinary Yogakaraka is a fact of the rising sign (six of the twelve have one). Say it in "How you come across" and take it out of the special patterns.

Kaal Sarp: 7% of births have it fully and a quarter "partly". Stop reporting the partial one; one planet outside means it isn't formed. Its age, honestly: it is not in Parashara's textbook; B. V. Raman wrote about it in 1947 and [listed good effects as well as bad](https://www.barbarapijan.com/bpa/Graha/Rahu/Kala_Sarpa_Yoga.htm); that page calls it medieval, [another](https://jagannathhora.com/kaal-sarp-dosha-complete-guide/) reports that Raman and K. N. Rao found no old source. I found no dated first mention. Text:

> It isn't in the main old textbook, and nobody has shown how old it is. You don't need a ceremony for it.

> ตำราหลักเล่มเก่าไม่ได้พูดถึงเรื่องนี้ และยังไม่มีใครบอกได้ว่าเริ่มมีเมื่อไร ไม่ต้องทำพิธีแก้

### 5.8 Special days

| Day | Rule | Say |
|---|---|---|
| Guru Pushya | Thursday while the Moon is in Pushya | People buy gold or start saving |
| Ravi Pushya | Sunday with Pushya | The same, and starting a course of treatment or study [practice] |
| Amrita Siddhi ([table](https://www.prokerala.com/astrology/amrit-siddhi-yoga.html)) | Sun Hasta, Mon Mrigashira, Tue Ashwini, Wed Anuradha, Thu Pushya, Fri Revati, Sat Rohini | A good day to begin |
| Sarvartha Siddhi ([list and dates](https://www.prokerala.com/astrology/sarvartha-siddhi-yoga.html)) | Sun: Ashwini, Pushya, Uttara Phalguni, Hasta, Mula, Uttara Ashadha, Uttara Bhadrapada. Mon: Rohini, Mrigashira, Pushya, Anuradha, Shravana. Tue: Ashwini, Krittika, Ashlesha, Uttara Bhadrapada. Wed: Krittika, Rohini, Mrigashira, Hasta, Anuradha. Thu: Ashwini, Punarvasu, Pushya, Anuradha, Revati. Fri: Ashwini, Punarvasu, Anuradha, Shravana, Revati. Sat: Rohini, Swati, Shravana | Good for most errands |
| Twofold (Dwipushkar, [dates](https://www.prokerala.com/astrology/dwipushkar-yoga.html)) | Sunday, Tuesday or Saturday + 2nd, 7th or 12th lunar day + Mrigashira, Chitra or Dhanishtha | What you do is said to come twice: buy, don't borrow |
| Threefold (Tripushkar, [dates](https://www.prokerala.com/astrology/tripushkar-yoga.html)) | The same days + Krittika, Punarvasu, Uttara Phalguni, Vishakha, Uttara Ashadha or Purva Bhadrapada | The same, three times |

The day runs from sunrise to sunrise and the mark lasts only while the star (and lunar day) lasts. In 58 checked days all 20 Sarvartha Siddhi stretches this table predicts were on Prokerala's page. Its printed list has Ashlesha under Sunday where its own dates use Ashwini; use Ashwini. [Another site's table](https://dekhopanchang.com/en/learn/sarvartha-siddhi-yoga) differs on every day but Sunday. The twofold and threefold star lists are read from Prokerala's 2026 dates, where every star in the table appears.

They add to a day's grade by one step. They don't lift a wedding out of a barred season. No car on a Tuesday and no iron on a Saturday, even then (Prokerala).

### 5.9 Four more charts

BPHS 6 and 7, opened. s = sign number (Aries 1), odd or even by that number.

| Chart | About | Parts | Counting starts from |
|---|---|---|---|
| D4 | Home and property ("fortunes") | 4 of 7°30′ | the sign, then the 4th, 7th and 10th from it |
| D7 | Children | 7 | odd: the sign; even: the 7th from it |
| D12 | Parents | 12 of 2°30′ | the sign |
| D24 | Study | 24 of 1°15′ | odd: Leo; even: Cancer |

Show them behind "More charts", one sentence each in plain words, with the border note of 5.6. No D30 (it is read for misfortune), and nothing about whether someone will have children: "how you get on with children, and what you pass on". Take the planet's sign from the unrounded longitude.

### 5.10 The difference from ดวงไทย, and couples

**A box at the top of the Indian reading, first visit only:**

> ดวงอินเดียกับดวงไทยมาจากรากเดียวกัน ดวงไทยดูจากวันเกิดเป็นหลัก ส่วนดวงอินเดียดูจากดวงจันทร์ตอนที่คุณเกิด แล้วบอกว่าช่วงไหนของชีวิตเป็นเรื่องอะไร ถ้าสองดวงบอกไม่ตรงกัน ไม่ได้แปลว่าดวงไหนผิด

> Indian and Thai astrology share the same roots. Thai astrology looks first at the weekday you were born; Indian astrology looks at where the Moon was, and sets out which years are about what. If the two disagree, neither is broken.

| | ดวงไทย in the app | ดวงอินเดีย in the app |
|---|---|---|
| Planets | the old almanac's arithmetic (สุริยยาตร) | modern astronomy with the Lahiri offset |
| Starts from | the birth weekday, ทักษา | the Moon's star, dasha |
| Day begins | 06:00 by default | sunrise |
| Lucky colour | the weekday's | the planets ruling the person's houses |
| Best used for | colours, names, daily luck | when things happen in life, the day's hours, matching |

Keep them apart in three ways: no วันธงชัย, ทักษา or birth-weekday colour in the Indian pages; no Rahu time in the Thai ones; and when both disagree on a day, show both with one line on why. Say ช่วงชีวิต first and ทศา as the note. The word "Hindu" is for the religion; the art is "Indian", as the app now says.

**Couples.** The 36 points, the exceptions for Nadi and Bhakoot, and a calm Mangal line are built and correct. Add:

- For the same Nadi, one more old exception: the lords of the two Moon signs, or of their D9 signs, are friends (Muhurta Ganapati, on [this page](https://www.onlinejyotish.com/articles/marriage-matching/english/nadi-kootam.php)). And its two lists of exempt stars share Rohini, Ardra, Pushya, Shravana and Uttara Bhadrapada: "some texts set this aside for your star". Neither changes the points. A and B, both Rohini, get 28 of 36 and "mixed" because of this one check; both lists would clear them.
- Both people's chapters side by side for the next five years, and when either is in a Saturn stretch.
- Never "don't marry", never a health or children forecast, never "the woman's fault". When one person has the Mars mark: "one of you decides fast and the other needs time; agree on how you argue."

## 6. Gems

The present line ("This app doesn't recommend buying gemstones") is right; keep it. I found no source with evidence that a stone changes events, and heating of rubies and sapphires is [routine in the trade](https://ruby-sapphire.com/articles/gem-treatment-disclosure-trust). If someone asks anyway: show which planet each of the nine stones stands for as a fact, never "your stone is"; never tell anyone to wear one for a planet that rules a hard house; say to ask for a laboratory report and check its number on the laboratory's site; and offer what costs nothing, which the reading already does.

## 7. The best-known services, by features

| | [AstroSage](https://www.astrosage.com/) | Drik Panchang | [Jagannatha Hora](https://www.vedicastrologer.org/jh/) | Holy Moo |
|---|---|---|---|---|
| Who it is for | everyone in India | almanac users | serious students, Windows only | people new to it |
| Charts | many, plus KP and Lal Kitab | some | the most, very adjustable | three, explained |
| Day hours for a city | yes | yes, the reference | yes | Good days yes; Today and calendar no |
| Dates for events | yes | yes, long lists | tools for experts | yes, with reasons, for 115 purposes and for two people |
| Plain words | mixed with terms | few | none | **the strongest point** |
| Thai | none seen among its languages | not checked | no | **yes** |
| Pushes paid readings | yes, by the minute | not checked | no | **no** |

I read AstroSage's and Jagannatha Hora's own pages. Drik Panchang refused, so its column is from what search results and other sites say about it. Holy Moo shouldn't try to have the most tables. It wins by giving one right answer in Thai with the reason.

## 8. Not verified

- Drik Panchang itself, except the one day already in the tests.
- Muhurta Chintamani, Phaladeepika and Jyotirnibandha in the original; rules from them come through the pages linked. BPHS was read in one English translation, scanned.
- Published moving and business dates against the app; only weddings were compared.
- The start and end of Venus and Jupiter hidden by the Sun against a primary rule.
- Jaimini rules beyond BPHS 32, and shadbala figures.
- The screens themselves and the Android app: this was a study of code and results.
- What share of Thai people use Indian astrology, and which school.

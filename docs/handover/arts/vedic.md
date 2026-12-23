# Indian astrology ज्योतिष

Code: `src/arts/vedic/`. Research: `docs/world-2026/core/vedic.md`.

`vedic.ts` (chart), `yogas.ts`, `panchang.ts` (the daily almanac), `ashtakavarga.ts`, `saturn.ts`, `rarity.ts`, `border.ts`, `moreCharts.ts`, `specialDays.ts`, `goodDays.ts`, `DayDetail.tsx`.

## School choices

- Lahiri ayanamsa; mean nodes; whole-sign houses; dasha year of 365.25 days; Rahu exalted in Taurus and Ketu in Scorpio; compound (panchadha) friendship for dignity; Kuja dosha counted from the 1st, 2nd, 4th, 7th, 8th and 12th houses from the lagna (also shown from the Moon and Venus) with the common cancellations; Ekadashi by the sunrise (Smarta) rule; amanta lunar months, with the purnimanta name shown in the dark half.

- Ayanamsa: Swiss Ephemeris "Lahiri" (23°15′00.658″ true at 21 March 1956, IAU 2006 precession), applied to astronomy-engine's true-of-date positions. Matches swetest (astro.com, version 3.01.01) to under 1″ for the ayanamsa and within 20″ for every planet and the lagna, for 1935 and 1994.

## The reading

- **`ashtakavarga.ts`**: Parashara's tables of points (BPHS 66). `pointsOf(c, planet)` gives 0 to 8 for each sign, `pointsByHouse` the totals. Without a rising sign both are `null` and nothing about points is said. `weightOf`: 0 to 3 heavy, 4 even, 5 to 8 light; that cut is present-day practice, and no old text gives one. About 58 in 100 signs come out heavy for Saturn, so never write "heavier than for most people".
- **`saturn.ts`**: `saturnFacts` is what both the detail and the plain text read. The part of Sade Sati is taken from where Saturn stands now, not from the part's dates, because parts overlap when Saturn steps back. `SaturnPhase.breaks` holds the pauses when Saturn leaves the signs for a while.
- **Year ahead** (`levelAt` in `yearAhead.ts`): the house from the Moon speaks first and the points move it one step at most. The month still changes only when Jupiter and Saturn agree, and the dasha leads. A Saturn stretch is marked hard only when its points are heavy (or unknown), otherwise mixed. New dates: a pause and its end, and Rahu and Ketu changing sign (neutral, no good or bad mark).
- **`rarity.ts`**: `SHARE` holds measured shares of births. If you change a rule in `findYogas`, measure again: `personal.test.ts` checks 3,000 births against the table and fails when it is more than 3 points out. `headlineYogas` picks at most two: clear ones, rarest first, one of each kind. Weakened ones stay in the details. A raja or dhana yoga whose planets have no major period before 80 isn't told in the short reading.
- **The yogakaraka is not one of `findYogas`.** `yogakaraka(c)` gives it, `VedicExtras.helper` carries it, and "How you come across" tells it, since half of all births have one. `Yoga.planets` is new and required.
- **Kaal Sarp** is `present` or `absent`.
- **`border.ts`**: `borders(c)` works the chart out again five minutes earlier and later. The rising sign or birth star changes for about 9 births in 100 and is said at the top and by the main chart. The marriage (D9) or career chart (D10) changes for about 95 in 100, so that is one small line under the drawings and in their own detail. `clockTwice` spots a time that came round twice when clocks went back.
- **Plain text**: what everyone got the same is one line at the end (`plain.remedies.end`). `subjects.ts` takes the plain sentences by position, so keep the order in `love`, `work` and `health`.
- **More charts**: `moreCharts.ts` has D4, D7, D12 and D24 by Parashara; `MoreCharts.tsx` draws them folded. The sentence under each uses only the chart's rising sign (`signPlain`), our own short way of reading it, and is left out without a birth time. `moreBorder` gives the five-minutes note. **D7 never says whether or how many children someone will have**, on the page or in the AI text; a test guards it. No D30.
- **How it differs from ดวงไทย**: `thaiDiffersWords.ts` holds the text and the six rows. Every row is what this app does, so change it when either art changes. The box stands above the Indian reading until "Got it" is pressed (`bazi.vedicVsThai.v1`), then folds to one line under the chart. The article has the same as a section.
- Colours: `vedicRole` in `lucky.ts` gives good, avoid, only or plain. "Only" means a colour for money or love and not every day. Today uses the same function.

## The day

- `bestMidday(d)` is the Abhijit stretch the app may recommend: none on a Wednesday, clear of Rahu Kalam, Yamaganda and Gulika. `d.abhijit` stays the raw stretch; don't show it as a best time.
- `purnimantaMonth(d)` is the North Indian month name. It doesn't move on in the waning half of a leap month.
- `personalParts(nak, sign, d)` cuts the day (sunrise to sunrise) where the Moon enters a new star or sign. It reads what `panchangMonth` already found, so it costs no new planet sums. A star and a sign change within a minute of each other count as one. The day panel leaves out parts that begin after midnight; the export keeps them.
- `personalMark(parts, d)` gives the calendar square one mark: what holds for more than half of the daylight, otherwise none. The "Touchy day" mark shows when the Moon is in the person's 8th sign at any time in daylight, and such a day is never marked good. The half-of-daylight rule is our own way of summing up, not from a text.

**Good days.** `judge(ctx)` in `goodDays.ts` returns the day and its best time in milliseconds.
- For a start, `limbFaults` lists the stretches the star, lunar day or yoga close. What is left between one sunrise and the next, without Vishti and at least an hour long, is "open". The best time is a good slot inside the longest open stretch: by day first, then until 21:00, then (waking hours off) until midnight with a warning. Star, lunar day, yoga, Tara Bala and Chandra Bala are read at the middle of the best time. The cuts are the exact moments, not five-minute steps.
- Purposes that aren't starts (prayer, treatment, haircut) keep their old hour table and are only read at the best time.
- `Tally.hold(text, points)` in `calendar/gooddays/types.ts` caps a day at Fair and puts the reason first. Seasons use it, and so does a day with no usable hour. A wedding or move with no open hour at all loses 2 more, which makes it a day to avoid. That last step is our own choice.
- Weddings have rules of their own: `WEDDING_TITHI`, `BAD_YOGA`, `WEDDING_QUARTER`, and the Sun in Cancer, Leo or Virgo. The lunar days and yogas were read off a published list, not a text. The 4th, 9th and 14th lunar days don't count against a wedding. They still do for moving, because the published moving list (44 dates) never uses them.
- Dur Muhurta (`durMuhurta`) is a bad stretch for every start, in Good days and in the strip. Varjyam is shown under Details only and isn't counted.
- **Special days**: `specialDays.ts` has the tables (Prokerala's four pages) and `specialRuns(day)`, the stretches from sunrise to sunrise. A stretch has one name and `also` for the others that hold at the same time (a Thursday Pushya is three at once). `usableRuns` drops those under half an hour, for the calendar page.
- **In Good days** `specialFor` says whether a stretch helps (+3 points, one grade step), harms (-3) or does nothing for a purpose. It counts only when the day is read inside the stretch. The rarer kinds may move the best time into themselves; Sarvartha Siddhi (about one day in five) may not. Nothing here undoes a ban or a closed season. Exceptions from Prokerala: no car on a Tuesday; with Amrita Siddhi, no moving in or building on a Tuesday and no travel on a Saturday. Weddings and engagements are left alone, so the check against the 96 published wedding dates still holds. That is our own choice.
- **Twofold and threefold** help buying, investing, opening a business and merit, and count against loans, lawsuits and treatment that can wait. The treatment line always says not to delay anything urgent: keep that.

**The hours strip.** `dayHours.ts` joins Good days' own slots for "Any important matter" into one sunrise-to-sunrise day; `DayHours.tsx` draws it. The calendar squares use the same grade (`monthGrades`), so a square and the panel under it agree. `keepDays` hands the month's days to Good days so that nothing is worked out twice. Don't give the strip rules of its own. `PanchangDay.general` (sunrise only) is now used by the export alone.

**Where I live now:** `src/shared/homeTown/`, `bazi.homeTown.v1`. One town for Today, Home's card, the Calendar's marks, the Indian calendar and Good days; `placeOfSaved` reads it first. `on: false` keeps the town in the list. Reminders and festivals keep their own place.

## Couples

- Ashtakoota (Guna Milan, 36 points) from the two Moons, with Mangal dosha. Tables for Vashya, Yoni, Graha Maitri, Gana, Bhakoot and Nadi are the North Indian ones as coded in the open-source PyJHora (after saravali.de); Varna and the Vashya sign groups (Sagittarius and Capricorn split at 15°) follow Drik Panchang. Tara uses the classic count, the 3rd, 5th and 7th stars scoring nothing; PyJHora scores those the other way round, so it was not copied. Read on Drik Panchang's scale: 21 or more good, 17 to 20 middling, the stricter scale when Bhakoot fails; a Nadi dosha or a one-sided Mangal dosha holds a good result at mixed. The tradition reads a groom and a bride: the man takes the groom's side whichever person comes first; for two men, two women or business, the first person does. For business only Tara, Graha Maitri, Gana and Bhakoot count (out of 21).
- `ashtakoota`: `nadiAside` (one star in two signs, or one sign with two stars) and `bhakootAside` (one lord for both Moon signs, or lords who are friends). The points and total never change. The Good/Mixed/Hard mark ignores a dosha that is set aside. The Mars check always gives a line: neither, set aside, both, or one.
- Same Nadi is also set aside when the lords of the two Moon signs are friends (Muhurta Ganapati), or when both birth stars are among the five on both lists of exempt stars. Points never change.

## Checks

- The 14th Dalai Lama's chart as published by Saravali (Moon 20°37′ Leo, Purva Phalguni pada 3, Venus dasha balance, Sun dasha from 1 Aug 1944, Moon dasha from 1 Aug 1950; ours are within 3 days because Saravali used the older Swiss Ephemeris Lahiri constant, 16″ different); Drik Panchang for Bangkok on 15 December 2026 (sunrise, sunset, tithi, nakshatra, yoga and karana with their ending times, all within 2 minutes; amanta month Margashirsha).

## Limits

No shadbala. No D30, and D7 never says whether someone will have children. With no birth time the Moon's sign is the first house. Lists of stars exempt from Nadi differ, so only those on two lists count.

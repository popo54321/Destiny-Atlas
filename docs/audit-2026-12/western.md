# Western astrology audit (id: western)

Test person: 15 Apr 1994, 09:31 Bangkok, male. Calculations were re-run from the app's own code (scripts in `scratchpad/western/a.mjs`, `b.mjs`, `c.mjs`). Nothing in the repo was changed.

## 1. Verdict

The base is sound: planets, angles, Placidus houses, dignities, aspects, void-of-course Moon and planetary hours follow recognised rules, and the plain wording reads well. But the reading is a set of separate placement paragraphs. A master would weigh them, say which planets carry the life, and give a year forecast from a chart. One point (Lilith) is in the wrong sign for everybody, and the timing side is thin: no lord of the year, no solar return chart, no eclipses on the birth chart, and several dates are days out. Outside the reading, Western content is good in Dreams, Signs and Charms, and missing from Festivals, Lucky home and Today's colours.

| Page | Score /10 | Why |
|---|---|---|
| Reading | 5.5 | Accurate positions; no synthesis, no house rulers, no solar return, thin timing |
| Calendar | 6.5 | Moon signs, phases, stations and eclipses are good; void Moon and personal eclipse hits are absent from the art's calendar |
| Today | 6 | Good hours; no Western colour, Moon sign, retrograde or eclipse summary |
| Good days | 7 | Best part: Moon, void Moon, retrogrades, eclipses, hours. No rising sign of the moment, no body-part rule for surgery |
| Year ahead | 5 | One mid-month sample; marks contradict each other; no exact dates |
| Compatibility | 5.5 | Real synastry, but scores run high and there is no composite or house overlay |
| Lucky colours | 6 | Right idea; colours only partly Lilly, days and stones missing |
| Charms and bracelet | 6 | 19 Western crystals and month birthstones; planet and sign stones not linked to the chart |
| Places to pray | 2 | One church in 133 places |
| Dreams | 8 | Miller covers all 53 entries |
| Signs | 8 | 24 of 51 have a Western reading, plus 4 ways to undo |
| Festivals | 0 | None of the 36 is Western |
| Lucky home | 1 | Nothing Western |
| Lucky names | n/a | Thai method; Western name numbers belong to numerology |
| Compass | n/a | Feng shui; says so clearly |
| About the arts | 8 | Honest and well sourced; describes methods the app does not use |
| Export | 6.5 | Good data, but carries the Lilith error and has no exact transit dates |

## 2. Errors and contradictions

**E1. Lilith is 180 degrees out, for everyone. Confirmed.** `src/astro/ephemeris.ts:67-70` (`meanLilith`).
The constant 83.3532465 is the Moon's mean *perigee*. Black Moon Lilith is the *apogee*, so 180 must be added.
- App on 1 Jun 2025: 7 Taurus. Published: Lilith in Scorpio, 27 Mar to 20 Dec 2025.
- App on 1 Oct 2024: 10 Aries. Published: Libra, 29 Jun 2024 to 26/27 Mar 2025.
- App on 1 Mar 2026: 7 Gemini. Published: Sagittarius, 20 Dec 2025 to 14 Sep 2026.
- Test person: app says 0 49' Scorpio, house 5. Correct is 0 49' Taurus, house 11.
- Shown in the planet table, the wheel and the copied/exported text. Aspects involving Lilith are wrong too, though the reading leaves those out. Saved snapshots will need regenerating.
- Sources: https://astrostyle.com/lilith-in-scorpio-astrology-and-horoscopes/ , https://astrostyle.com/lilith-in-libra-astrology-and-horoscope/ , https://astrostyle.com/lilith-in-capricorn-horoscopes-and-astrology/

**E2. A tie is reported as a leaning. Confirmed.** `src/arts/western/reading.ts:50`.
Planets are counted east/west and above/below; a 5-5 split falls through to "western" or "below". The test person has 5 east and 5 west, and is told "You grow most through other people". In 400 random Bangkok charts, 29% had a tie on at least one axis. A tie should say nothing, or "evenly split".

**E3. Return dates are up to 5 days late. Confirmed.** `src/arts/western/western.ts:190-203` (`returns`).
The search steps 5 days and records the end of the step; the comment claims "to within a day". Across 40 random charts the mean lateness was 2.5 days, the maximum 4.9, and 79% were over a day late. Year ahead prints these as exact dates (`yearAhead.ts:63-74`). Fix: bisect after the crossing, as `westernDays.ts` already does.

**E4. "Solar return" is pinned to the birthday. Confirmed.** `src/arts/western/yearAhead.ts:76-80`, words `src/yearahead/words.ts:64`.
The text says the Sun is back where it was when you were born. For 26% of random people in 2027 the real return falls on another calendar date (Bangkok time). For the test person it falls on 14 April in 24 of the 40 years 2020-2059 (2028, for example); in 2027 it happens to match (15 April, 09:12 Bangkok).

**E5. With one art chosen, the month's mark contradicts that art. Confirmed.** `src/yearahead/yearAhead.ts:56-59` (`monthTone`), `src/arts/western/yearAhead.ts:17-21`.
The month mark comes from topic scores; the art's mark comes from counting good and hard contacts. For the test person with only Western chosen: June, July and September 2027 show "Mixed" above "Western: Hard"; August, October and November show "Good" above "Western: Mixed". The page then says "no month stands out as clearly hard". The page's own explanation ("counting the arts that rate it") no longer describes the method. This probably affects other single-art choices; the overall-advice auditor should check.

**E6. "A quiet month" misses events. Confirmed.** `src/arts/western/yearAhead.ts:38` reads only the 15th.
February 2027 says "Nothing big pushes on you from outside", but an annular solar eclipse falls on 6 February at 17 38' Aquarius, 0.6 degrees from an exact trine to the test person's rising sign. Slow planets also pass a point between two mid-months without being dated. E.g. Saturn is exact on Mercury on 21 Jan 2027, and the page gives no date.

**E7. Unknown birth time: Moon links are given to a hundredth of a degree. Confirmed.** `src/arts/western/western.ts:119`.
The filter ends in `|| true`, so it never removes the Moon. With no birth time the Moon could be anywhere from 4 33' to 16 30' Gemini that day, yet the reading prints "Moon sextile Mercury, 0.97" among the strongest patterns. Transits to the Moon and synastry (Sun-Moon carries the top weight) use it too. Compatibility has a note about the rising sign only. Either leave out Moon contacts when the time is unknown, or keep only those that hold all day.

**E8. Day or night birth changes with the house system. Confirmed.** `src/arts/western/western.ts:147` and 135-144.
"Day chart" means Sun in houses 7 to 12. That is right for Placidus, wrong in whole-sign near sunrise and sunset (and in equal houses for the lower/upper tally around noon). On the test date 7 of 288 five-minute steps flipped. When it flips, the Part of Fortune is worked out by the wrong formula. Use the Sun's position against the Ascendant-Descendant line instead. Brennan's definition: Sun above that line.

**E9. The Sun's and Moon's strength is never read. Confirmed omission.** `src/arts/western/reading.ts:10,37,131-138`.
`MINOR` leaves out the two lights. The test person's Sun is exalted in Aries; the table says "at its best" and the text never mentions it, listing only love life, drive and inner strength as smooth. 57% of random charts have a dignified or debilitated Sun or Moon.

**E10. Other arts' content appears when only Western is chosen. Confirmed.**
- Compatibility, "Who does what": "Tester takes the lead (Nine Star Ki)... (Bazi)". `src/match/advice.ts:52-75`, called without the choice.
- Readings, "Lucky colours and numbers" and "Life periods": all arts. `src/pages/readings/ReadPage.tsx:140-154`.
- Today, colours: Thai, Chinese, Hindu and numerology, with no Western block.
Places to pray and Festivals also show everything, because they have nothing Western to filter to.

**E11. The new Moon gets opposite advice. Confirmed contradiction.**
Calendar: New Moon is "a time to begin: set intentions and start small" (`westernDays.ts:24`). Good days: "wait until the crescent shows before starting" and minus 2 points (`goodDays.ts:219`, `goodDaysWords.ts` newMoon). Both are real customs (modern and classical). The app should say so in one line: set the aim at New Moon, act when the crescent shows.

**E12. "Western astrology has no fixed lucky numbers". Likely wrong.** `src/arts/western/lucky.ts:43` and header comment.
The app cites Lilly for its colours, and Lilly says of Jupiter "The number of three is attributed to him": https://www.enochian.org/pages/wiki-articles-astrology-jupiter-by-willian-lilly-ancient-astrology . I opened only Jupiter, Mars and Venus and saw a number only for Jupiter. "Most Western astrologers use none" is safer.

**E13. Venus colours are not Lilly's. Confirmed against the source, low harm.** `lucky.ts:14-23`.
Lilly gives Venus white, milky sky-blue with brown, or a little green; the app gives green and pale pink. Pink is a modern habit. Mercury's "mixed yellow" was not checked. The comment says "simplified", but users see "traditional".

Smaller:
- `ephemeris.ts:35-42`: 29 59.6' of a sign prints as 30 00'. (Confirmed by reading; rare.)
- "This year for you" tells a 32-year-old that turning points fall "around ages 30 and 59" without saying the first has passed.
- `reading.ts:153-167` and the Saturn list give three months in 2053 with no explanation that these are three passes of one return.

School differences, not errors: outer planets counted for the void Moon; modern rulers given dignity; mean rather than true node; Placidus by default.

## 3. What to add, ranked

**A1. Planet of your year (annual profections). M**
- Shows: "Until your birthday in April 2027 your year is about travel, study and beliefs. Saturn runs it, so slow, careful work pays off. In mid-January 2027 Saturn meets your thinking planet: finish papers, choose words with care. From 15 April the theme turns to career, run by Jupiter."
- Working: age 32, 32 mod 12 = 8, ninth sign from Gemini is Aquarius, ruler Saturn. Age 33: Pisces, ruler Jupiter.
- Why: the best-known Hellenistic year method. It also tells the app *which* transits matter, which fixes the flat list in Year ahead.
- Where: Reading "This year for you", Year ahead, Life periods. New `profection.ts`; whole-sign count whatever house system is chosen. Needs a birth time.
- Source: https://theastrologypodcast.com/transcripts/ep-153-annual-profections-an-ancient-time-lord-technique/ ; Valens, Anthology IV. High.

**A2. Dated transits: when it starts, peaks and ends. M**
- Shows: "Saturn meets your core self: strongest around 10 June and 12 October 2027. Cut commitments before June, decide after October."
- Real peaks for the test person: Jupiter trine Sun 19 Jan and 30 Jun; Saturn on Mercury 21 Jan; Saturn on Sun 10 Jun and 12 Oct; Uranus on Moon 7 Aug and 27 Oct; Jupiter opposite the career point 10 Sep.
- Why: "when?" is the first question in any consultation. Text per planet *pair* should replace "a season of X is landing on your Y".
- Where: `western.ts` new `exactTransits()`, Year ahead events, Today ("this week"), Export. Replaces the mid-month sample (E6). Bisect helper exists. High.

**A3. A joined-up summary: what your chart says as a whole. M to L**
- Shows: "Three things stand out. Your drive to act and lead is the strongest thing here: Sun and Mars are both strong in Aries. Your career carries weight and takes time: Saturn sits right on your career point. You think and feel as one: Moon and Mercury are locked together, so talking is how you settle."
- Add: sect (born by day, so Jupiter is the chief helper and Mars the hard teacher), the chart ruler's sign and house (now it says only that it "colours your whole life path"; here Mercury in Aries in the career house), house rulers for love, money, work and home, stelliums and patterns, retrograde Jupiter.
- HANDOVER line 28 lists "patterns", but there is no pattern code in `src/arts/western/`.
- Where: `reading.ts` new first section; `texts.ts`. Source: Brennan above; Lilly, Christian Astrology. High.

**A4. Birthday chart (solar return). M**
- Shows: "Your year starts 15 April 2027, 09:12 in Bangkok. Gemini rises again, as at birth, so it is a year to be seen for yourself. The Moon in the third house puts talking, writing and siblings at the centre."
- Working: rising 13 43' Gemini, Moon 9 49' Leo house 3, Sun house 11, Venus house 10.
- Let the user pick the city they spend it in; default Bangkok. Fixes E4. Where: Year ahead, near the birthday, on Today; `western.ts` plus a card. The method is standard in modern books; pick and open a source before writing texts. High on the maths, medium on wording.

**A5. Eclipses, New Moons and Full Moons on your own chart. S to M**
- Shows: "Solar eclipse, 2 August 2027: it falls in your part of life for talking and short trips and makes easy links to your Moon and Mercury. Say the thing you have been putting off."
- Each month: which of the twelve parts of life the New and Full Moon light up.
- Where: Calendar day panel, Today, Year ahead events. Eclipse search exists in `westernDays.ts`. Medium-high (modern practice).

**A6. Western festivals and turning points of the year. M**
- Shows: "St John's Eve, 23 June: bonfires against bad luck, seven flowers under the pillow to dream of a future partner."
- Candidates: New Year's Eve (twelve grapes in Spain, first-footing in Scotland), Candlemas, St Valentine, Easter, May Day, St John's Eve, Halloween/All Souls, St Nicholas, Christmas, plus the two solstices and two equinoxes as the Sun's entry into Aries, Cancer, Libra and Capricorn (already computed).
- Where: `src/sections/festivals/western.ts`, `data.ts`, `dates.ts` (Easter rule), culture filter.
- Sources opened: https://en.wikipedia.org/wiki/Saint_John%27s_Eve (its Swedish flower custom is marked "citation needed" there, so find a second source). Found, not opened: https://atlasobscura.com/foods/twelve-grapes-new-years-eve . Each entry still needs its own source. High.

**A7. Your planet's stones, day and hour, in Charms and the bracelet. S**
- Shows: "Your planet is Mars (Aries). His day is Tuesday, his colour red, his stones bloodstone, jasper and amethyst. Put the bracelet on in a Mars hour on a Tuesday: next, 14:09." (The hour is an example; compute it.)
- Lilly by planet: Mars bloodstone, jasper, loadstone, amethyst; Venus cornelian, coral, sapphire, lapis lazuli, beryl; Jupiter amethyst, sapphire, emerald, topaz, crystal. Several are already among the 34 stones; bloodstone, jasper, topaz and opal could be added.
- Also a "by zodiac sign" line, labelled as varying: jewellers' lists disagree (Aries is bloodstone in one, diamond in another) and have no authority: https://galleries.com/minerals/zodiac-birthstones.htm
- Where: `arts/western/lucky.ts` (add day and stones), `sections/charms/types.ts`, `BraceletMaker.tsx`.
- Sources: https://www.enochian.org/pages/wiki-articles-astrology-mars-by-willian-lilly-ancient-astrology , https://enochian.org/articles/astrology/venus-by-william-lilly , Jupiter page above. High.

**A8. Compatibility: shared chart, house overlays, and a fairer score. M to L**
- Shows: "Together you make a couple with ... at the centre" from the composite chart, and "Your partner's Sun falls in your part of life for daily work: you will share routines easily." Compute overlays per person.
- Score: in 300 random pairs the median was 74, 241 were "good" (60+), 9 "hard", 21 hit 100. Random strangers should centre near the middle. The test pair scores 100 while the page says "9 smaller links, mostly tense".
- Where: `match.ts` (rescale against random pairs, composite midpoints), `match/words*.ts`. High on the score, medium on composite texts.

**A9. The rising sign of the moment in Good days. M**
- Shows: "Best 25 minutes: 10:05 to 10:30. A steady sign is rising, with Jupiter near the top of the sky." (illustrative)
- Why: elections are timed by the rising sign and its ruler; planetary hours are the smaller tool. Where: `goodDays.ts` slots; `angles()` exists. Source: Lilly/Bonatti electional rules, to be opened before writing. Medium.

**A10. Surgery: the Moon in the sign of that body part. S**
- Shows: "The Moon is in Taurus, the sign of the neck and throat. The old rule avoids operations there today. Your doctor's advice comes first."
- `goodDays.ts:58` even lists Taurus as a *good* sign for all medical dates. Needs an optional "which part of the body" choice. Source: Centiloquy, aphorism 20 https://sacred-texts.com/astro/ptb/ptb76.htm (seen through a search summary; the page blocked direct opening) and https://en.wikipedia.org/wiki/Zodiac_Man . High.

**A11. Long life chapters by zodiac sign (zodiacal releasing) or by planet (firdaria), and solar arc. L**
- Life periods now has one Western row: the progressed Sun, about 30 years a sign. A solar arc hit makes a good example: at 32 Venus reaches the test person's rising sign (0.15 degrees), a classic sign of a year for love or being liked.
- Where: `src/lifeperiods/lifePeriods.ts`, `western.ts`. Do solar arc first (S to M). Medium; open a source first.

**A12. Chiron and a few fixed stars. M**
- Chiron is expected by most Western readers today. astronomy-engine has no Chiron, so a small table or orbit fit for 1900-2100 is needed, tested against a published ephemeris. Fixed stars: only tight conjunctions (1 degree) to Sun, Moon and angles, for about 15 stars. Low priority; interesting rather than useful.

**A13. Places to pray: well-known Catholic shrines. M**
- Only Quiapo Church (Manila) is listed. Holy Redeemer in Bangkok exists (https://en.wikipedia.org/wiki/Holy_Redeemer_Church,_Bangkok), but I found no source for what people ask for there, so nothing should be added until one is opened. St Anthony (lost things, love) and St Jude (hopeless cases) are likely themes.

**A14. Lucky home: Western custom. S**
- E.g. horseshoe over the door, new broom, bread and salt for a house-warming, never leave by a different door. Not researched; each needs a source.

## 4. Improve what is there

1. **Stop reusing the same sign words.** "Bold, direct and pioneering" appears for Sun, Mercury and Mars; Jupiter in Scorpio brings luck through "focus, loyalty and insight into people", the same phrase as any Scorpio placement. `texts.ts` has one set of words per sign for every planet. Write planet-by-sign text (about 7 x 12 for Sun to Saturn) and planet-by-house text (about 10 x 12). This is the largest gain in felt depth. L, can go planet by planet.
2. **Every section should end in something to do.** Only the North Node section does. Example for Saturn on the career point: "Say yes to responsibility at work before you feel ready; expect recognition late, not early."
3. **Group generational placements.** Uranus, Neptune and Pluto signs, and Uranus sextile Pluto, are shared with everyone born within years. Say so, and rank personal contacts first. The test person's "easy pairing" is Uranus and the Node, which says little about him; Jupiter trine the career point is more useful.
4. **"Career points: Pisces"** means nothing to a newcomer. Put the meaning first: "Work that uses imagination and care for others (Pisces)."
5. **Bring the Western day into Today**: Moon sign mood, void Moon hours, retrogrades now, next eclipse, colour of the day's planet. All of it is computed already.
6. **Calendar for one art**: the sentence above the grid is long, and times follow the device's zone while Good days follows the chosen place. Use the place in both.
7. **Year ahead plain text** repeats "A season of hard work and responsibility" for every Saturn contact. Name it once, then say what to do.
8. **Venus and Mars retrogrades** are in the calendar's yearly list but not in Year ahead's dates to note (`yearAhead.ts:82` keeps Mercury only).

## 5. Needs Po's decision

- **Default house system**: Placidus (now) or whole sign (oldest, matches A1). Recommendation: keep Placidus, use whole sign for the yearly planet only, and say so.
- **Lilith**: keep it once fixed, or drop it? The reading never uses it.
- **Christian festivals and saints**: include them as Western belief alongside folk customs?
- **When one art is chosen**: should lucky colours, life periods and "Who does what" hide the other arts? The one-choice rule suggests yes.
- **Horary** (answering a question from the moment it is asked) is close to the divination Po removed. Not proposed. Tarot likewise.

## Not checked

Thai Western text was only skimmed, not reviewed line by line. Miller summaries were not compared with the 1901 book. The Android app, the print view and downloads were not tried. Planet positions were not compared with an outside ephemeris, except Lilith. Snapshots were not searched for the Lilith error's full reach. The Lilly pages were read through a page-summary tool, for Venus, Mars and Jupiter only.

# Vedic (Jyotish) and Indian content: audit

Test person: Taurus lagna 24°27′, Moon 15°29′ Taurus in Rohini pada 2, Jupiter–Jupiter dasha. Second person: Cancer lagna, Moon 25°01′ Pisces in Revati pada 3. Paths are under ``.

## 1. Verdict
The calculation core is sound. I worked through signs, D9/D10, dignities, combustion, compound friendships, dasha dates, Rahu Kalam/Yamaganda/Gulika, choghadiya, nakshatra classes, the koota tables and all nine 2027 festival dates, and found no error in them. The weakness is what surrounds the core. The month-by-month view uses only the dasha, day and hour rules are read at sunrise only, matching ignores the standard cancellations, and the lucky colours contradict themselves for 8 of the 12 rising signs. Outside the art's own folder, Indian culture is thin: no Vastu, no dreams, no naming by birth star, no rudraksha or yantra, 8 festival entries, and Places to pray opens empty for anyone who picks "Indian".

| Page | Score /10 |
|---|---|
| Reading | 7 |
| Panchang calendar | 7 |
| Good days / muhurta | 6.5 |
| Today | 6 (Home line 3) |
| Year ahead | 3 |
| Compatibility | 5.5 |
| Lucky colours, numbers, gems | 4.5 |
| Charms and bracelet | 4 |
| Places to pray | 5 (first view 1) |
| Signs | 6 |
| Festivals | 6 (dates 9, coverage 4) |
| Dreams | 0 (no Indian source) |
| Lucky home | 0 (no Vastu; one line in Signs) |
| Lucky names | 0 |
| Compass | 1 (says it is feng shui only) |
| About the arts | 8 |
| Export | 8 |

## 2. Errors and contradictions
**E1. The same colour is both lucky and to avoid. Confirmed.** `src/arts/vedic/lucky.ts:45-58`. Tester: Money = green, yellow; Love = red, white; Avoid = yellow, red. Running `vedicLuck` for all 12 lagnas, 8 clash (Taurus, Gemini, Cancer, Leo, Scorpio, Sagittarius, Aquarius, Pisces). Cause: the avoid list drops lords of the 1st/5th/9th but not planets already recommended for money, work or love. The bracelet prints it too: "Lucky: ... Yellow and Red / Leave out: Yellow and Red". Also the reading's remedies tell Tester to wear yellow on Thursdays. Fix: leave a planet out of one side, or label it "only for money matters, not every day"; and say that a remedy colour is a different thing from a lucky colour. Today is a third answer: `lucky.ts:96-97` calls Mars (7th and 12th lord) neutral on Tuesdays, while the lifelong row says avoid it.

**E2. Year ahead ignores Sade Sati and names its first months the best. Confirmed.** `src/arts/vedic/yearAhead.ts:42-70`. The reading says Sade Sati starts 3 June 2027. "Dates to note" for Dec 2026–Nov 2027 lists only the 19 Apr dasha change, and the card says "Best months: May 2027, June 2027, July 2027". The tradition itself would mark June as the start of Saturn's test.

**E3. One art, two answers. Confirmed on three pages.** With only Vedic chosen:
- Year ahead: May–Nov 2027 "Good" on the month, "Mixed" inside it.
- Compatibility: "Good. On the whole, the arts favour this match. 0 of 1 arts say good", with the Hindu card "Mixed 53".
- Today: "Very good" at the top, "Good" on the Hindu card.
Cause: the headline comes from the topic engine (`src/core/agree/engine.ts:126`), the art's label from its own grade. With one art, show that art's own grade.

**E4. Home's luck line ignores "What to see". Confirmed.** `src/pages/home`→`src/pages/today/TodayLine.tsx:21-22` combines all nine arts. With Vedic or Indian chosen, Home says "Avoid. Put it off if you can" while Today says "Very good ... do it today".

**E5. Places to pray is empty for "Indian". Confirmed.** `src/pages/pray/PrayPage.tsx:86` sets the country to India, and there are no places in India: "Showing 0 of 133 · Nothing here matches yet." Meanwhile Sri Maha Mariamman (Silom), Hindu Samaj, Erawan and the Ganesha shrines are all in the data as `kind: 'hindu-shrine'`. Start "Indian" on that kind instead.

**E6. The recommended time can run into a bad star or lunar day. Confirmed.** `src/arts/vedic/goodDays.ts:201` on (window loop after "Best window"; only the midpoint star adds points, nothing subtracts). Contract, 20 Jan 2027, "Excellent", best 16:46–18:12, though the app itself says the Moon enters Ardra (a sharp star it calls "avoided") at 17:47. In Bangkok in 2027, 18 of 95 good or excellent contract days have a best window touching a fierce/sharp star, an empty (Rikta) or new-moon lunar day, or the Moon in the 8th. On 16 July 2027 the window touches Moon-8th, which the app blocks outright when it holds at sunrise. Muhurta reads the limbs at the moment of the act. Fix: trim windows at limb changes.

**E7. The personal day is judged at sunrise only. Confirmed.** `src/arts/vedic/panchang.ts:221-227`. 2 Feb 2027: the Moon enters Tester's 8th sign at 10:52, yet the day reads as "good" for him and never mentions it. Fix: "Good until 10:52, then keep things calm."

**E8. Compatibility never applies the cancellations. Confirmed gap; which rule to accept is a school difference.** `src/arts/vedic/match.ts:135-140, 207-208`. Bhakoot is scored 0 for Aries–Scorpio and Taurus–Libra, whose signs share a lord: the most widely accepted cancellation (Muhurta Pradipa verse; https://www.onlinejyotish.com/articles/marriage-matching/english/bhakoota-kootam.php). For Nadi, the text says "an astrologer may find it cancelled" but the app has everything needed to check: same star with different sign, or same sign with different star (Jyotirnibandha verse; https://www.onlinejyotish.com/articles/marriage-matching/english/nadi-kootam.php). For the test pair, that page's Piyushadhara list exempts both Rohini and Revati, though its two star lists disagree, so show it as "some texts". Keep the raw score and state the cancellation beside it.

**E9. The Mangal result is silent. Confirmed.** `match.ts:222-233`. If neither person has it, or if someone's is cancelled, nothing is said, although the card says it checks the Mars mark. For most Indian families this is the first question.

**E10. "Who does what" shows Bazi and Nine Star Ki when only Vedic is chosen. Confirmed.** `src/match/advice.ts:52-75` reads those charts regardless of the choice.

**E11. "Krishna 8 / Shukla 5" in the plain month grid. Confirmed.** Calendar, "For you, in plain words": breaks the no-jargon rule. `plainCalendar.ts` already has "waxing 5 / waning 8" (`lunarShort`).

Not errors (school choices, fine as they are): mean nodes, nodes exalted in Taurus/Scorpio, Kuja from the lagna first, Chal read as fair, Janma tara neutral, 1st-house Moon counted strong.

## 3. What to add, by value
1. **Transits from the Moon (gochar) with Sade Sati in Year ahead and Today.** "From 3 June 2027 Saturn moves next to your Moon sign: the start of seven slower years. Save more, sleep more, finish one thing at a time." Also Jupiter: in Tester's 3rd sign from 25 Jan to 26 Jun 2027 (quieter), 4th before and after. This is how most Indians read a year, and it ends eleven identical monthly texts. Year ahead, Today, Calendar, reading. Plug in: `yearAhead.ts`, using `siderealLon` and `saturnPhases` (both exist). M. https://dekhopanchang.com/en/learn/gochar ; Phaladipika on transits (I did not open the verse). High.
2. **Vastu Shastra in Lucky home, with a Vastu mode on the compass.** "Kitchen: south-east, the fire corner. Prayer shelf: north-east. Main bedroom: south-west. Head to the south or east when you sleep." Add `indian` to `HOUSE_TRADITIONS`; about 15 tips; the compass names the room zone. The 32 door positions come later, as the sources disagree. L (tips alone M). https://housing.com/news/vastu-for-home , https://housing.com/news/vastushastra-tips-kitchen/amp . High for the room zones, medium for toilets and door positions.
3. **Naming by birth star.** "Your birth star gives the sound Va. A baby born when you were would be named with Va-." Shows the four sounds of the star, the exact one highlighted, for a saved person or a baby's date and time, with a Thai spelling and a link to Good days "Naming a baby". Names page: `src/sections/names`. 108 sounds. S–M. https://daanyam.in/baby-names/nakshatra-pada-letters (Rohini O Va Vi Vu; Revati De Do Cha Chi). High; a few stars such as Shravana vary by region.
4. **Matching done properly.** Cancellations (E8), a clear Mangal line for each person, and the seventh houses, Navamsa and running dashas of both. "Neither of you has the Mars mark." "Your lowest score, health and children, is one some texts cancel for your two birth stars." Later: the South Indian ten-point match (Rajju, Vedha, Mahendra, Stree Deergha). M, plus M for the ten-point match. High for the first part.
5. **Special lucky days in Good days and Calendar.** Sarvartha Siddhi, Amrita Siddhi, Guru Pushya and Ravi Pushya, plus Dwipushkar/Tripushkar (what happens repeats: buy, don't lend). "Today is Guru Pushya, the day people buy gold and start savings." Weekday plus star, so easy to compute. Also Brahma Muhurta and Dur Muhurta. `goodDays.ts`, `panchang.ts`. M. https://dekhopanchang.com/en/learn/sarvartha-siddhi-yoga (citing Muhurta Chintamani), https://www.prokerala.com/astrology/amrit-siddhi-yoga.html . High for Amrita Siddhi; Sarvartha lists differ between sites, so check a second table.
6. **Fast days and more festivals.** The 24 named Ekadashis with their purpose and the time to break the fast, Pradosh, Sankashti Chaturthi, and about 14 festivals: Vasant Panchami, Ram Navami, Hanuman Jayanti, Akshaya Tritiya, Guru Purnima, spring Navaratri, Pitru Paksha, Karva Chauth, Dhanteras as its own date, Chhath, Thaipusam, Pongal, Onam, Ugadi. "Sunday 20 December: Mokshada Ekadashi. People fast, or skip rice and beans." The calendar marks Ekadashi today but never says what to do. `src/sections/festivals/hindu.ts` has the date engine. M. https://www.drikpanchang.com/calendars/hindu/hinducalendar.html?year=2027 . High.
7. **More yogas, and the birth-star check families ask about.** Tester already has three the app doesn't list: Anapha (Venus 12th from the Moon), and two "hardship turned to gain" yogas, Harsha (6th lord in the 12th) and Sarala (8th lord in the 6th). Also add Sunapha/Durudhura, Vesi/Vasi, Adhi, Amala, Chandra-Mangala, Lakshmi, Saraswati, Parivartana and Shakata. Gand Mool: the second person is born in Revati, one of the six stars families hold a ceremony for on the 27th day; explain calmly. `yogas.ts`. M. BPHS and Phaladipika; https://www.drikpanchang.com/panchang/gandamool-dates-timings.html . High on the rules; pada effects vary, so leave them out.
8. **Ashtakavarga: a 0–56 score for each life area.** I computed Tester's by the BPHS tables: total 337, as it must be. Career 33 (highest), income 32, home 32, letting go/spending 19 (lowest). "Your career gets the most support in the whole chart; money tends to leak through spending." It also shows whether a transit will be easy or hard, which feeds item 1. New `ashtakavarga.ts`, a card in VedicView. M. High.
9. **Indian dreams.** A fourth reading on Dreams from the Agni Purana's dream chapter: climbing a hill, elephant, horse, bull, white cloth, clear water, fruit tree; when in the night you dreamt it (first watch within a year, dawn within ten days); don't go back to sleep after a good one. Fill only the dreams the text covers. `src/sections/dreams/types.ts`. M. https://www.wisdomlib.org/hinduism/book/the-agni-purana/d/doc1083458.html . High; chapter numbering differs by edition.
10. **Sacred things in Charms.** Rudraksha by faces (1–14), yantra (Sri, Ganesha, Navagraha), red thread, tulsi beads, evil-eye charm, and how each is worn. "Five faces: the everyday bead, for calm." M. https://www.drikpanchang.com/jyotisha/rudraksha/info/rudraksha-recommendation-info.html . Medium: planets for the 6- and 14-faced beads differ between sources, so read Shiva Purana, Vidyeshvara Samhita 25 first.
11. **Your personal deity and soul planet (Jaimini).** Highest-degree planet: Venus at 22°34′. "What your life keeps teaching: love, beauty and fair dealing." Then the Navamsa sign it sits in and a deity to pray to, linked to a shrine in Places to pray. `vedic.ts`, `reading.ts`. M. Jaimini Sutras. Medium-high.
12. **Places in India and shrine links.** Tirupati, Kashi Vishwanath, Vaishno Devi, Siddhivinayak, Shirdi, Meenakshi, the nine planet temples of Tamil Nadu. Content M. Each needs an opened source.
13. **Planet strength (shadbala) and a fuller Navamsa reading.** M–L. BPHS ch. 27. Now a planet's strength is a rough sum of dignity, house and combustion (`reading.ts:65-79`).
14. **Exact rising sign for weddings and house-warmings** (muhurta lagna, 7th/8th house empty). L. Muhurta Chintamani.
15. **Whole-body signs (Samudrika): moles, body marks and the lizard-fall table by body part.** S–M, each with a source.

## 4. Improve what is there
- **Judge a planet for this chart, not only by strength.** Jupiter for Taurus rises as lord of the 8th and 11th. The reading lists the houses, but the plain text says only "growth, learning, teaching, children and faith". Say: "Growth comes through work problems you solve; income arrives late and in lumps; keep health checks up" (Jupiter in the 6th, ruling the 8th and 11th).
- **Give the next sub-periods in the plain reading.** April 2027 to October 2029 (Jupiter–Saturn) is Tester's best career stretch of the decade: Saturn rules his 9th and 10th, is strong in the 10th and forms Sasa yoga. It also falls inside Sade Sati. That tension is what a client pays to hear, and the app never puts the two together.
- **Year ahead repeats one paragraph for 5 months, then another for 7.** Use the sub-sub-period (already computed) for monthly variety even before transits.
- **Love section:** "Partnership grows with care", "ups and downs like anyone's" are vague. Use Rahu in the 7th (unusual or foreign partner), 7th lord in the 11th (met through friends) and the Navamsa.
- **Remedies:** link "Friday, Lakshmi" to the shrine page, and the mantra to a count of 108. Remedies are picked for weak planets even when they rule difficult houses; explain that this is prayer and charity, never a stone.
- **Gems:** the reading says "This app doesn't recommend buying gemstones"; the bracelet then suggests 7 emerald and 7 diamond beads. Offer the usual low-cost substitutes and use one line of advice across both pages. Grammar: "the lucky colours that Indian give your chart".
- **Calendar:** put "New moon" on the date the Moon is actually new, or explain it: 8 December carries the label, but the new moon is 9 December 07:52 in Bangkok (the lunar day covers two sunrises).
- **Names, Dreams, Lucky home, Compass** show Thai/Chinese content under "Indian"; only the Compass says so. Give the others the same note until items 2, 3 and 9 are built.
- **Signs:** the taboo and undo lists have few Indian entries; add the mirror/evil-eye and leaving-home customs only with sources.

## 5. Needs Po's decision
1. Cancellations: keep the raw 36-point score and add a note (my advice), or restore the points?
2. South Indian ten-point matching as well as the North Indian 36?
3. Frightening checks (Gand Mool, Pitra dosha, Kaal Sarp partial): show with calm wording, or only under Details? I advise Gand Mool yes, Pitra dosha no.
4. Lucky colours: which wins when a planet is both money lord and 8th lord? I advise "for money occasions only".
5. Prashna (a chart cast for the moment of a question) and swar/ramal methods are close to the divination ban, so I have not proposed them.
6. Gem suggestions for a person's rising sign: a real part of the art, but against the reading's current "don't buy" line.

## Not checked
Full Thai wording; the Android app; dates before 2026 or beyond 2027; the Year ahead for other charts; every koota table cell against Drik Panchang; Phaladipika, BPHS and Muhurta Chintamani in the original (rules used from memory and secondary pages). I did not open drikpanchang.com itself: links to it come from search results.

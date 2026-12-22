# Region 5: Europe

> **Read this with its checks.** [Source check 2](check-sources-2.md) and the [culture check](check-culture.md) correct parts of this report, and some sizes below were cut. Where they differ, the check is right. The results are in the [summary](README.md).

Researched 22 December 2026 for job J50, from `docs/world-expansion.md`. Notes only: nothing in the app was changed.

"Opened" below means the page or book text was read for this report. "Not opened" means it was only seen in a search result or named by another source. Worked examples are marked as the source's own or as made up here. Thai names marked † are suggestions made for this report, not names found in use, and need checking by the Thai writer.

## Summary

| Tradition | What it answers | What it needs | Source strength | Open or closed | Suggested fit |
|---|---|---|---|---|---|
| Medieval moon book (Latin *lunarium*): each of the 30 days of the moon | Nature of someone born that day, what the day is good or bad for, whether a dream counts | Birth date; the birth evening or time only if born after dusk | **Strong.** Three texts opened in full or nearly so (Old English, French, Middle English), in modern scholarly or 19th-century editions | Open | **Small art, the best new one here.** The only European tradition found with both a birth reading and a good-days rule of its own |
| Hellenistic year lord (annual profections) and life chapters (zodiacal releasing) | Which part of life this year is about; long chapters of body and career | Birth date, time and place | **Strong** for the year lord (Valens and Ptolemy). **One ancient source** for the chapters (Valens) | Open | **Addition to Western astrology**, not a new art |
| Lithuanian and Latvian moon of birth | Looks, health and temper by waxing, full or waning moon; when to start work | Birth date, better with time | **Good.** Scholarly survey with counts of informants, plus a 1952 thesis | Open | **Small art, one card**, on the same page as the moon book |
| Hesiod's Days (Greek) | A few lucky days to be born; days of the moon for work, weddings, building | Birth date or today's date | **Good for the text**, one ancient source | Open | **Small art, one card**, on the same page |
| Egyptian days (medieval Europe) | 24 days a year on which not to begin anything | The date | **Good.** Two lists opened and they agree but for one date | Open | **Small art, one line in the calendar** |
| Weekday of birth (Old English, and "Monday's child") | One line on a person's nature | Birth date | Fair; the two versions contradict each other | Open | Entry |
| Climacteric years (Greek and Roman) | Unlucky or turning-point ages, above all the 63rd year | Birth date | Good: Gellius and Censorinus opened | Open | Entry on the unlucky ages page |
| La Smorfia (Naples) | Lottery numbers for a dream | A dream | Fair: popular and reference pages, no old edition opened | Open | Entries in Dreams |
| Spring thread, St Brigid's cross, Thor's hammer, coin fountains, fern flower and others | Luck and protection | Nothing | Fair | Open | Entries in Charms, Festivals and Places |
| Romani traditions: St Sarah, Ederlezi | Festivals | The date | Fair | **Living, community-owned; take care** | Two festival entries at most |
| Celtic tree zodiac, Norse birth runes, Slavic horoscope, "Gypsy horoscope" | | | Traced to 1948 and 1971; 20th century; 1990s; no source found | | **Leave out** |

**The short version for Po.** Europe has no complete birth-chart art that the app is missing. It does have one real, well-sourced moon book that nobody has turned into a good app page, and an old way of reading "what is this year about for me" that would make the Western art better.

## What the app already does

Read from `src/arts/western/`, its article and HANDOVER.

- Tropical chart with Placidus, whole sign or equal houses, six aspects, dignities (own sign, exaltation, detriment, fall), chart ruler, patterns, Part of Fortune with the day and night formulas, and a note of whether it is a day or night chart.
- Timing by transits, the progressed Sun and Moon, Saturn and Jupiter returns and the solar return.
- Calendar with the Moon's sign and phase, planetary hours, retrogrades, eclipses and the void Moon.
- Festivals hold 14 Western entries (including Midsummer, May Day, Halloween, Candlemas, Christmas and St Nicholas). Charms hold the cornicello, four-leaf clover, horseshoe, nazar and St Christopher. Signs hold magpies, black cats, salt, mirrors, thirteen and more. Dreams use Miller's 1901 book.
- The unlucky ages page covers Thailand and Japan.

It has no year lord, no Lot of Spirit, no life chapters, no bounds or decans, no use of day and night charts to decide which planet helps most, and nothing that reads the day of the moon in a European way.

---

# Part 1: arts proposed, with the ten points

## A. The medieval moon book

### 1. Name

- Latin *lunarium* (loo-NAH-ree-um), plural *lunaria*. English: lunary, or "moon book"; a 15th-century copy is called "Days of the Moon". French *la lunarie*.
- Thai: ตำราวันจันทรคติของยุโรป†. Thai readers already know the idea as ข้างขึ้นข้างแรม, the waxing and waning days.

### 2. Who kept it, and is it still used?

Monks, physicians and ordinary owners of almanacs across western Europe. The copies opened here run from an 11th-century English manuscript (British Library, Cotton Tiberius A. iii) through a French verse version (Trinity College Cambridge O.5.32, 14th to 15th century) to two English copies of the 15th century, one by John Metham about 1449.

It isn't a living practice in England or France. A cousin is alive in Russian: calend.ru gives a character and advice for each "lunar day". That is a modern system which counts from moonrise to moonrise. **No source was found that proves it descends from the medieval books**, so don't claim it. Searches for the Old Russian *Лунник* found nothing usable.

### 3. What it needs and answers

The birth date gives the day of the moon, 1 to 30. For each day most versions give, in this order:

- whether it is good to begin things, and which things
- the nature of a boy or girl born then, often with a birthmark
- whether an illness will pass, whether a thief will be caught
- whether that night's dream will come true, and how soon
- whether to let blood

It says nothing about matching two people, and has no lucky colours, numbers or directions.

### 4. The rule

**Step 1. Find the day of the moon.** The books assume the reader has a church calendar, which gives the moon's age by table. Cockayne's volume includes such rules:

- The *epact* is the age of the moon on 22 March. It grows by 11 a year; whenever it passes 30, take 30 away. After 19 years add 12.
- The moon on this day next year will be today's age plus 11, less 30 if it goes over.

*The source's own example:* in the 12th year of the 19-year cycle the moon is one day old on 22 March and the epact is 1. *Worked here:* the first year is 0, so the 12th is 11 × 11 = 121, and 121 less four thirties is 1. **It matches.**

That is the Julian calendar. The modern church reckoning is the Gregorian epact table, which gives the moon's age from the date alone. It was programmed as a check for this report and its Easter Sundays agreed with a standard Easter formula in 198 of the 200 years 1900 to 2099. The two misses, 1954 and 2049, are the table's known special rule for epact 25, which was not programmed. The leap day in February also needs its own rule.

**Step 2. Decide when the day starts.** The Middle English text answers this. It keeps saying a child born "that day or the night before". So a moon day runs from one evening to the next, and someone born after dusk belongs to the next day.

**Step 3. Read the day.** The four texts were compared line by line. OE is the Old English and Latin book in Tiberius A. iii; Fr is Trinity O.5.32; W is Wellcome 411; G is Garrett 141.

| Moon day | To begin things | What the books favour or warn against | Nature of the person born then, in the milder shared points |
|---|---|---|---|
| 1 | Good in all four | Anything | Wise, well taught, long-lived; careful near water |
| 2 | Good in all four | Buying, selling, voyages, weddings, new clothes | Mild, clever, lucky (OE); respected (G) |
| 3 | **Bad in all four** | Clearing, weeding and taming only | Wants what others have |
| 4 | Good in all four | Starting work, sending a child to school | Pleasure-loving, has troubles but comes through and does well |
| 5 | **Bad in Fr, W, G** | OE: take no oath | Hard lines in all four |
| 6 | Good (Fr, G) | Hunting | Bold, able, lucky |
| 7 | Good in all four | Taming and training, healing | Wise, honest, well taught, good memory; girls talkative |
| 8 | Good in all four | Sowing | No agreement |
| 9 | Good in all four | Making a garden | Well liked, clear-headed |
| 10 | Good in all four | A new house, school | Restless or careless |
| 11 | Good in all four | School and buying (G) | Gets better with age (OE, W) |
| 12 | Good in all four | Weddings, travel, sowing | Kind, loving, wise |
| 13 | **Split:** bad OE, Fr; good W, G | OE: don't quarrel with friends | Bold, proud |
| 14 | Good in all four | Weddings, school | Good at trade |
| 15 | **Bad in all four** | OE: don't be a witness | Kind and brave, takes risks |
| 16 | **Split:** bad OE, Fr; good G; W says both | | No agreement: steady (OE), poor (Fr), loyal (W, G) |
| 17 | Good in all four; W calls it the best so far | Sowing, school, weddings | Wise, friendly, well-mannered |
| 18 | Good in all four | Bringing a partner home | Proud, talkative |
| 19 | Good in all four | Buying, selling, learning | Wise, honest, more prosperous with time |
| 20 | **Split:** bad OE, Fr; good G; W unclear | | A farmer (OE, Fr); clever (W, G) |
| 21 | Bad in OE, Fr, W; good in G | | Bookish (OE, Fr, W) |
| 22 | **Split:** small things only in Fr; bad in G; good in W; OE hiring or buying workers only | Buying and selling (W, G) | No agreement |
| 23 | Good in OE, Fr, G; W only going to law | W and G also: voyages, trade, weddings | No agreement |
| 24 | Good in all four | Trade, travel, weddings | A fighter: strong and bold |
| 25 | **Split:** good Fr; W hunting and sowing; OE and G hunting only | G adds buying and selling; W and G warn against the sea | Wanting more |
| 26 | Bad in W and G; Fr as day 25; OE silent | Hunting only | Good memory (OE); neither poor nor rich (Fr, W) |
| 27 | Good in W and G; Fr unclear; OE silent | Buying, selling, voyages, weddings | Sensible and kind, in all four |
| 28 | Good in W and G; Fr as day 27; OE silent | | Hard-working and loyal in OE, W, G (Fr says careless); girls obedient |
| 29 | Bad in W and G; others silent | | Wise, well thought of |
| 30 | Good in W and G; Fr as day 20; OE silent | School, building, trade, weddings | Mild, wise and well off, in all four |

*Worked example, made up here.* Someone born at midday on 12 August 1990. The church table gives epact 3 for 1990 and a new moon on 24 July, so 24 July is day 1 and 12 August is **day 20**. Same table, as a check on it: the spring full moon falls on 10 April and the next Sunday is 15 April, which was Easter in 1990.

**The same person by a different count.** The exact new moon was on 22 July 1990 at about 03:00 UT (recalled, not looked up). Counting 24-hour days from that moment makes 12 August **day 22**. So the choice of count changes the reading. See point 7.

### 5. Sources

Opened:

1. **Oswald Cockayne, *Leechdoms, Wortcunning and Starcraft of Early England*, vol. 3 (1866)**, a scholarly edition with translation, [Internet Archive text](https://archive.org/download/LeechdomsWortcunningStarcraftV3/LeechdomsWortcunningStarcraftV3_djvu.txt). Dream days and birth days, pp. 155 to 163; "go to the king" list, pp. 177 to 181; the full moon book, pp. 184 to 197; epacts, pp. 227 on. The scan has reading errors, so check wording against page images.
2. **Margarita Egan's Medieval French lunar almanacs**, [Trinity O.5.32](https://lunarybooks.omeka.net/items/show/29), a scholar's transcription and English translation. The site lists several more manuscripts, not opened.
3. **Jesús Romero Barranco, "On Lucky and Unlucky Days"**, *SELIM* 22 (2017), pp. 17 to 43, [PDF](https://reunido.uniovi.es/index.php/SELIM/article/download/13304/12039/28096). A journal edition of two Middle English copies side by side.
4. **K. Cap, MA thesis, University of Wales Trinity Saint David**, [PDF](https://repository.uwtsd.ac.uk/id/eprint/3798/1/Cap_K_MA_Thesis.pdf), on 11th-century Winchester copies.
5. Epacts: [Wikipedia, Date of Easter](https://en.wikipedia.org/wiki/Date_of_Easter) (reference page; find a better source before building).

Not opened: R. M. Liuzza, *Anglo-Saxon Prognostics*; L. S. Chardonnens's edition; work by Laurel Means, Emanuel Svenberg and Max Förster. The master should get Liuzza or Chardonnens.

The four texts are copies in one family, not four separate discoveries. They show what was widely copied, not that it is true.

### 6. How old?

Really medieval. The oldest copy read here is 11th century and rests on a Latin text. Wikipedia's *Lunary* page says such texts were common in the Greek and Roman world from the 2nd century AD; that was not checked further. Manuscripts credit Solomon or Daniel, which is a legend.

### 7. Disagreements

- **Two kinds of birth list.** A short list and the full moon book often clash. Day 2 is "sickly" in the short Old English list and "wise, mild, lucky" in the full book two dozen pages later. Use the full book.
- **Several split days** (13, 16, 20, 21, 22, 25). Show them as mixed and say the old books disagree.
- **How to count.** Church table, first visible crescent, or exact new moon. *Recommendation:* the church table, because the books were written for people who used one, it needs only the date, and it gives one answer everywhere. Say on the page that a modern moon app may differ by a day or two. This is the biggest decision for the expert team.

### 8. Closed, sacred or disliked?

Open. Medieval church writers objected to trusting the moon for weddings and house building (cited in Cap's thesis), though monks also copied these books. No living community owns it.

**The content needs strict editing.** Many days predict early death, crime or madness, and several lines about girls concern chastity or violence. Some give medical advice. Follow the rule the moles page already uses: leave those lines out and say that some old lines are too harsh to repeat. Drop all bloodletting and illness lines. Day 5 has almost nothing kind in any copy, so its reading must say so gently or be left to the "begin nothing" rule.

The books read boys and girls separately. Merge the two.

John Metham ends his copy with a line worth using on the page. In short: don't take any of this as certain, because how a person lives can undo it. The book shows a leaning, no more.

### 9. Fit

**Small art.** It can fill a birth card, Today, Good days (its strongest use: weddings, travel, trade, school, sowing, moving house) and a moon-day mark on the calendar. A dream line could go into Dreams beside the existing time-of-night note. It has no rule for Year ahead, Compatibility, lucky colours or life periods, so it isn't a full art. Let it say nothing there.

### 10. What people in Thailand would get

A ready comparison with ข้างขึ้นข้างแรม and วันพระ: medieval Europe also asked the moon when to marry, move or trade. It is quick, needs no birth time for most people, and is new to nearly everyone.

---

## B. Hellenistic timing for the Western art

This is an addition, not a new art. What each part would add:

| Method | What the user gets | What it adds to today's app | Recommend? |
|---|---|---|---|
| **Year lord** (annual profections) | "This birthday year is about home", or money, partners, work | Year ahead now lists transits by month with no overall theme. This gives one, tied to the birthday, plus a planet to watch | **Yes, first** |
| **Day and night charts used properly** (sect) | Which planet tends to help you most and which is hardest | The app shows day or night but builds nothing on it | Yes, with the year lord |
| **Lot of Spirit** | A point for career and choices, beside the Part of Fortune | Only the Part of Fortune is there | Yes, small |
| **Life chapters** (zodiacal releasing) | Long chapters of career and of body, 8 to 30 years each | Life periods has only the progressed Sun for the Western art | Later, after the year lord |
| Valens's "operative day" | A good or bad mark for one day | Western Good days already has several rules | No, too thin alone |
| Decans, bounds, triplicity lords | Finer planet strength | Detail for astrologers only | No |

### 1. Names

- **Year lord.** English: annual profections, "lord of the year". The word comes from Latin *profectio*, "setting out". Brennan says the ancient writers had no name for the technique itself. Greek *chronokrator* (kro-no-KRAH-tor), χρονοκράτωρ, means "time lord". Thai: ดาวเจ้าปี†.
- **Life chapters.** English: zodiacal releasing. Valens calls it a distribution "starting with the Lot of Fortune and with Daimon". Thai: ช่วงชีวิตตามราศี†.

### 2. Who, where, since when

Greek-speaking astrologers of the Roman world, 1st century BC onwards. Both main sources are 2nd century AD: Vettius Valens and Claudius Ptolemy. The year lord was in general use then. In English-speaking astrology it largely dropped out and has come back in the past few decades. Brennan's 2018 slides say time-lord methods were "only recovered in the past 20 years".

### 3. Needs and answers

Birth date, **time** and place, because everything starts from the rising sign. Without a birth time there is no reading. (Valens also counts from the Sun and Moon, so a version without a birth time is possible but would be the app's own choice.)

### 4. The rules

**Year lord**

1. Use whole-sign houses: the rising sign is house 1, the next sign house 2, and so on.
2. From birth to the first birthday, house 1 is active. Each birthday moves on one sign.
3. House active = (age in full years, divided by 12, remainder) + 1. So house 1 at ages 0, 12, 24, 36.
4. The traditional ruler of that sign is lord of the year. Its state in the birth chart, and any planet in the active house, colour the year.
5. Ptolemy adds months (28 days a sign) and days (two and a third days a sign).

*The source's own example (Valens, book IV, chapter 11).* The 35th year of life. 35 less 24 leaves 11. Chart: Ascendant and Mars in Virgo, Moon in Scorpio, Venus in Capricorn, Saturn in Cancer. Counting 11 signs and including the first:

- from Virgo you reach Cancer, where Saturn is
- from Scorpio you reach Virgo, where Mars is
- from Capricorn you reach Scorpio, where the Moon is

Valens gives the same three. **It matches.** By the modern formula, the 35th year is age 34; 34 leaves remainder 10, plus 1 is house 11, and the 11th sign from Virgo is Cancer. **Same answer.**

Note that Valens reads planet to planet and counts from every point, while the modern version reads house and lord from the Ascendant only. Ptolemy is closer to the modern one: he counts one sign a year from each starting place and takes "the lord of the last sign" as ruler of the year.

*Valens's day rule was also checked (book V, chapter 7).* 36 full years × 5¼ = 189, plus 243 days = 432, less 360 = 72, which leaves nothing over 12, so the 12th sign: Leo, counted from Virgo. **It matches** Valens's answer.

**Life chapters**

1. Find the Lot of Fortune (body, health) and the Lot of Spirit (work, standing). Spirit is Fortune with the day and night formulas swapped. *The swap is standard, but the passage defining it was not found and read in Valens; the master must source it.*
2. Start from the sign holding the lot. Each sign lasts its ruler's years: Aries 15, Taurus 8, Gemini 20, Cancer 25, Leo 19, Virgo 20, Libra 8, Scorpio 15, Sagittarius 12, Capricorn 27, Aquarius 30, Pisces 12.
3. Inside each chapter run the same signs in months instead of years, starting from the chapter's own sign.
4. All twelve come to 211 months, or 17 years 7 months. If the chapter is longer, jump to the opposite sign and carry on.
5. The years are 360 days long.

*Checks.* The twelve add up to 211, as Valens says. His Aries example runs from Aries 15 to Capricorn 27, then the last 11 months go to Aquarius to make 180: **it matches.** His Gemini example jumps to Sagittarius for 12 months and gives the rest to Capricorn: worked here, the rest is 17 months. **It matches the text.**

*His full life example (book IV, chapter 8).* Fortune in Leo: 19 + 20 + 8 + 15 = 62, then Sagittarius. **Matches.** Spirit in Scorpio: 15 + 12 + 27 = 54, then Aquarius, whose months end with Sagittarius at 69 years 4 months. Worked here: 69 years 4 months. **Matches.** One part doesn't come out: for the last Fortune chapter Valens gives everything after Pisces to Aries, 2 years 3 months by the editor's figure, but Aries should hold only 15 months before Taurus takes over.

**Warning for the builder.** The annotated copy used here has a table for Gemini that differs from Valens: it gives Aquarius 11 months where it should give 30, and so ends in the wrong sign. Build from the rule, not from that table.

### 5. Sources

Opened:

1. Vettius Valens, *Anthology*, translated by Mark Riley, in the [reformatted, annotated copy](https://github.com/janegca/latex-valens) (ancient source, scholar's translation, amateur annotation). Riley's own PDF at csus.edu no longer loads. Check rights before quoting.
2. Claudius Ptolemy, *Tetrabiblos*, book IV, last chapter, J. M. Ashmand's translation, [Project Gutenberg](https://www.gutenberg.org/cache/epub/70850/pg70850.txt).
3. Chris Brennan, annual profections [slides](https://theastrologypodcast.com/wp-content/uploads/2018/04/annual-profections-slides.pdf) and [transcript](https://theastrologypodcast.com/?p=5604) (a leading modern practitioner).

Not opened: Dorotheus, Paulus Alexandrinus, Firmicus, Neugebauer and Van Hoesen's *Greek Horoscopes*, Brennan's book.

### 6. How old?

About 1,900 years, plainly documented. The modern style of reading it is a revival and simplifies Valens. The famous "peak" and "loosing of the bond" readings of life chapters are modern teaching built on Valens; no ancient page saying them was read here.

### 7. Disagreements

- One starting point (the Ascendant, now usual) or many (Valens).
- Valens gives Capricorn 27 years though Saturn has 30. Use his figure.
- He says other astrologers continue long chapters from a different sign, and rejects it.
- The app defaults to Placidus houses. The year lord needs whole signs, and the page must explain why its house may differ from the wheel.

### 8. Closed or sacred?

Open. Valens asks readers to swear to keep part of his method secret, but it has been in print for over a century and is taught publicly. Leave out what he says on time and manner of death.

### 9. Fit

Inside Western astrology: the year lord as the opening card of its Year ahead, life chapters in Life periods. Any change to Western's Year ahead score would alter the combined answer, so make the year lord a theme with no score.

### 10. What people in Thailand would get

Thai readers know the pattern already: อายุย่าง and ดาวเสวยอายุ also give each age its own planet. "Your 34th birthday year is about friends and hopes, and the Moon is in charge" is easier to use than a list of transits.

---

## C. Lithuanian and Latvian moon of birth

1. **Name.** Lithuanian *jaunas mėnulis* (YOW-nas MEH-nu-lis, young moon), *pilnatis* (full moon), *delčia* (waning moon); check spellings and sound with a speaker. English: the moon of birth. Thai: ข้างขึ้นข้างแรมวันเกิดแบบลิทัวเนีย†.
2. **Who, and today.** Farming families in Lithuania and Latvia. Vaiškūnas used material gathered on expeditions since 1988 as well as archives, so people still knew it in living memory. He writes that villagers "both in the past and now" set their stores by the new crescent.
3. **Needs and answers.** Birth date; near a change of phase the time too. Answers looks, health and temper, and in general when to begin work.
4. **The rule.** Find the phase at birth.

   | Phase | What people said most often (number of places recorded) |
   |---|---|
   | Waxing | Look young for long (22), easily upset by the evil eye (12), shy (9), cheerful and thrive (8), pleasant (7) |
   | Full | Good-looking and well built (4), strong and healthy (3), well off and happy (3) |
   | Waning | Look older sooner (20), strong (5), quick to anger (5), slow and steady (4); also brave, serious and practical (1 or 2 each) |
   | Thin waning crescent | Live hard (2) |
   | Dark moon | Greedy (1) |

   For work: from after the new moon to half moon, almost everything goes well. From full to last quarter is worst for starting. The thin waning crescent suits storing and preserving. In the two or three moonless days work is "in vain". The source gives **no worked example** and no exact limits for "full".

   *Made-up example:* someone born on 12 August 1990, about six days after full moon, was born under the waning moon, so by this belief looks grown-up early and is strong and serious.
5. **Sources opened.** Jonas Vaiškūnas, "The Moon in Lithuanian Folk Tradition", *Folklore: Electronic Journal of Folklore* 32 (2006), pp. 157 to 184, [PDF](https://www.folklore.ee/folklore/vol32/moon.pdf), scholarly and by a Lithuanian. Maria Paplauskas-Ramunas, *Woman in Lithuanian Folklore* (University of Ottawa thesis, 1952), [PDF](https://ruor.uottawa.ca/bitstreams/e28261ef-34b2-416a-a44e-57bf07c02d30/download), by a Lithuanian from her own collecting and older print; she too has the young-moon child lively and light-hearted, the full-moon child plump and good-natured, the old-moon child older-looking and thoughtful. Latvian parallels come through Vaiškūnas; the Latvian collection itself was not opened.
6. **Age.** Recorded in the 19th and 20th centuries. Real folk belief; how much older is unknown. Call it "folk belief", not "ancient pagan astrology".
7. **Disagreements.** Waxing-moon children are both "weak" and "resistant to illness". Vaiškūnas explains that the weakness is against the evil eye.
8. **Respect.** Open. Kindly worded, but drop "unhappy", "live badly", "greedy" and early death. Vaiškūnas stresses that the belief isn't fixed fate: families picked a waxing moon for the baptism to make up for a waning birth. Say that on the card.
9. **Fit.** Small art, one card. Rules are too few for more. The Western art already reads the birth Moon phase in the modern psychological way, so the two must be labelled apart.
10. **For Thailand.** Easy to grasp and warm. The "how to make up for it" idea is close to แก้เคล็ด.

---

## D. Hesiod's Days

1. **Name.** Greek Ἡμέραι (*Hēmerai*, hay-MEH-rye), "Days", the end of the poem *Works and Days*. Thai: วันดีวันร้ายของกรีกโบราณ†.
2. **Who, and today.** Greek farmers, about 700 BC. Not in use now, though some modern worshippers of the Greek gods mark sacred days of the month (not researched).
3. **Needs and answers.** The day of the lunar month. A few days are good to be born on; more are for work.
4. **The rule.** The month is counted in three tens: waxing, middle, waning.

   | Day | What Hesiod says |
   |---|---|
   | 1, 4, 7 | Holy; the 7th is Apollo's birthday |
   | 4 | Bring a bride home; begin building ships; also guard against grief |
   | 5, 15, 25 | Avoid: "unkindly and terrible" |
   | 6 | Good for a boy to be born, though sharp-tongued; not for a girl |
   | 8, 9 | Good for work; 9 is good for anyone to be born |
   | 10 | Good for a boy to be born |
   | 11, 12 | Both excellent, 12 better; weaving |
   | 13 | Don't start sowing; best for setting plants |
   | 14 | Good for a girl to be born; holy above all |
   | 16 | Bad for plants; good for a boy to be born, not for a girl |
   | 17 | Thresh grain, cut timber |
   | 19 | Better towards evening |
   | 20 | A wise person is born |
   | 24 | Best in the morning |
   | 27 | Open a jar, yoke animals, launch a ship |
   | 30 | Check the work and give out supplies |
   | The rest | "Changeable, luckless, and bring nothing" |

   There is **no worked example** in the poem and no rule for finding the date. The table reads "sixth of the mid-month" as 16 and "fourth of the mid-month" as 14; "the fourth of the ending month" is unclear, because Greeks could count the last ten days backwards.
   *Made-up example:* moon day 20, the person in section A, was born on the day of wise people.
5. **Sources opened.** Hesiod, lines 765 to 828, H. G. Evelyn-White's 1914 translation, [Theoi](https://www.theoi.com/Text/HesiodWorksDays.html). A second, independent source for the rule **was not opened**, so this falls one short of the brief. The checker should add a commentary (M. L. West's is the standard one; not opened).
6. **Age.** Among the oldest texts here, about 2,700 years. Some scholars have doubted that Hesiod wrote this part (from general knowledge, not checked).
7. **Disagreements.** Hesiod admits it himself: everyone praises a different day.
8. **Respect.** Open. Leave out the lines on girls being unlucky to be born or married, and those on gelding.
9. **Fit.** Small art, one card, or a line under the moon book. Only about ten birth days are named; for the others it must say nothing.
10. **For Thailand.** A very old Greek poem doing what a Thai almanac does.

**Suggested page.** Put A, C and D on one page, "Your moon day, the European way", with each people's answer under its own name. Never blend them into one score.

---

## E. Egyptian days

1. **Name.** Latin *dies Aegyptiaci* (DEE-ez eye-gip-tee-AH-kee), English "Egyptian days". Thai: วันอียิปต์ (วันห้ามเริ่มงานของยุโรปยุคกลาง)†.
2. **Who, and today.** Marked in church calendars, prayer books and medical books all over western Europe. No longer kept. Scandinavia has a later cousin, "Tycho Brahe's days".
3. **Needs and answers.** The date. Answers one question: is this a bad day to begin something?
4. **The rule.** Two days a month, the same every year:

   | Month | Days | Month | Days |
   |---|---|---|---|
   | January | 1, 25 | July | 13, 22 |
   | February | 4, 26 | August | 1, 30 |
   | March | 1, 28 | September | 3, 21 |
   | April | 10, 20 | October | 3, 22 |
   | May | 3, 25 | November | 5, 28 |
   | June | 10, 16 | December | 7, 22 |

   *Checked here against the older text.* The Old English list in Cockayne gives the second day by counting back from the month's end. January, "the seventh from the end", is 31, 30, 29, 28, 27, 26, **25**. Done for every month, it gives the same 24 dates except that July's first is the 12th, not the 13th. **23 of 24 match.**
5. **Sources opened.** Cockayne, as above, pp. 151 to 153. Don C. Skemer, "*Armis Gunfe*: Remembering Egyptian Days", *Traditio* 65 (2010), [Cambridge](https://www.cambridge.org/core/journals/traditio/article/armis-gunfe-remembering-egyptian-days/301A38708FAC6A848AD6D67AAE6A9883) (scholarly; opening and notes read). [Wikipedia](https://en.wikipedia.org/wiki/Egyptian_days) for the dates above. Not opened: Robert Steele's 1919 article (the site returned only a shell).
6. **Age.** Skemer has the name in use by the 4th century AD. The link to Egypt is a medieval explanation; don't say the ancient Egyptians made the list. Region 4 covers the real Egyptian lucky and unlucky days, a different thing.
7. **Disagreements.** Lists vary by a day here and there. Some texts keep only three very dangerous days a year. Tycho Brahe lists differ so much that Wikipedia says there is no standard one, and there is no evidence there that Brahe wrote them.
8. **Respect.** Open. Drop the threats of death.
9. **Fit.** A mark in the calendar and a line in Good days for anyone who has chosen the European tradition. It has no birth reading.
10. **For Thailand.** The same job as วันห้าม in Thai almanacs. Today, 22 December, is one of them.

---

# Part 2: shorter notes for section entries

## Unlucky ages page: climacteric years

- **Belief.** Every seventh year of life brings a turn or a danger. Censorinus (AD 238) says astrologers feared 21, 42, 63 and 84 most, while others named 49 (seven sevens) or 81 (nine nines). Aulus Gellius says the 63rd year was the one feared for old men.
- **Published example.** Gellius quotes the emperor Augustus writing on 23 September, happy to have come through the 63rd year and to be keeping his 64th birthday. The Romans counted the day of birth as the first birthday, so his "64th" is our 63rd, and the dangerous year runs from the 62nd birthday to the 63rd. That is the same as Thai ย่าง 63, so the code in `src/sections/birth/ages.ts` already counts it the right way.
- **Sources opened.** Gellius 15.7, Rolfe's Loeb translation, [Internet Archive](https://archive.org/download/atticnightsofaul0003unse/atticnightsofaul0003unse_djvu.txt); Censorinus, Maude's 1900 translation, [Elfinspell](https://elfinspell.com/ClassicalTexts/Maude/Censorinus/DeDieNatale-Part1.html).
- **Fit.** One entry, worded as "a year to look after yourself". **The best-value small job in this report**, because Thai readers already know เบญจเพส.

## Dreams: La Smorfia of Naples

- A list from 1 to 90 that turns a dream into numbers for the Italian lottery: 1 Italy, 3 the cat, 17 bad luck, 25 Christmas, 48 the dead man who speaks, 52 the mother, 90 fear. Books give many more entries.
- **Fit.** The Dreams section already gives Thai number sets, so an Italian line fits well: cat 3, bread 50, pig 4, falling 56, hospital 73, wedding (the bride) 63, money 46. The numbers are looked up, not drawn, so Po's rule isn't broken. Po should still confirm, since the numbers are for a lottery.
- **Care.** Several numbers are crude; leave them out. Regional lists differ: "the dead man who speaks" is 48 in Naples and 47 in Rome.
- **Age.** Oral, then printed. A popular site dates the lottery in Naples to about 1680. The origin of the name (Morpheus, god of dreams) is a guess, and links to Kabbalah are unproven.
- **Sources opened.** [Italian Wikipedia](https://it.wikipedia.org/wiki/La_smorfia) (full list), [Napolike](https://www.napolike.it/la-smorfia-napoletana-numeri-sogni-cabala) (local popular site), [Focus](https://www.focus.it/cultura/curiosita/chi-ha-inventato-la-smorfia) (magazine). No scholarly source or old edition opened.

Also possible: **Artemidorus**, *Oneirocritica* (2nd century AD), and the medieval **Somniale Danielis**, whose Old English version is in Cockayne from p. 198. Both have real dream meanings. Only reference pages were read, plus a glance at Cockayne's text. The moon book's dream lines (section A) are better sourced.

## Weekday of birth

- Old English (Cockayne, p. 163): Sunday carefree and handsome; Wednesday sharp and careful with words; Thursday peaceable and easy; Saturday renowned. Monday, Tuesday and Friday are harsh.
- "Monday's child is fair of face", [recorded in Devon in the 1830s](https://en.wikipedia.org/wiki/Monday%27s_Child), says nearly the opposite for Monday, Tuesday and Friday.
- **Fit.** One entry, shown beside the Thai birth-day reading as a curiosity. Too thin and too contradictory for an art.

## Signs

- **Moles.** A short Greek text linked to the seer Melampus reads moles by place, with left and right and men and women apart. [Wikipedia](https://en.wikipedia.org/wiki/Moleosophy) describes it. The text itself wasn't opened, and the lines described are harsh. Skip unless a translation is found. The longer Melampus text on twitching could suit the eye-twitch entry on the same condition.
- **Dates.** Friday the 17th in Italy (XVII can be rearranged as *vixi*, "I have lived"); Tuesday the 13th in Greece and Spain. Good additions to the existing entry on thirteen. Sources: Wikipedia pages on [17](https://en.wikipedia.org/wiki/Friday_the_17th) and [13](https://en.wikipedia.org/wiki/Friday_the_13th).
- **Moon.** Lithuanians said not to point at the moon (Vaiškūnas, p. 175). It would sit well beside "pointing at a rainbow".
- **Cuckoo.** In Lithuania the number of calls told how long you had to live, and having no money when you heard it meant a poor year ([Laima](https://en.wikipedia.org/wiki/Laima)). Use the second half only.

## Charms

| Charm | What it is | Note |
|---|---|---|
| Martenitsa, mărțișor, March thread | Red and white thread worn from 1 March until the first blossom, stork or swallow | **Best one.** A living custom in Bulgaria, Romania, North Macedonia and Moldova, [listed by UNESCO in 2017](https://ich.unesco.org/en/RL/cultural-practices-associated-to-the-1st-of-march-01287). Close to สายสิญจน์ and the Chinese red thread |
| St Brigid's cross | Woven from rushes on 1 February and hung in the house | [Christian and Irish](https://en.wikipedia.org/wiki/Brigid%27s_cross); treat as religious |
| Thor's hammer (Mjölnir) | Pendant worn in the Viking Age | [Really old](https://en.wikipedia.org/wiki/Mj%C3%B6lnir). Worn by modern believers, and some extremists have borrowed Norse symbols (general knowledge, not checked), so word it with care |
| Vegvísir, "Viking compass" | A sign to keep travellers from getting lost | **Not Viking.** First known from the [Huld manuscript, Iceland, 1860](https://en.wikipedia.org/wiki/Vegv%C3%ADsir). Include only with that date |

## Festivals

Check each against the existing entries first: Imbolc falls beside Candlemas, Beltane beside May Day, Samhain beside Halloween.

- **Baltic and Slavic midsummer.** Latvian Jāņi (23 and 24 June): wreaths, all-night fires, the search for the fern flower that grants wishes. Slavic Kupala is related. Add as a country note to Midsummer. [Jāņi](https://en.wikipedia.org/wiki/J%C4%81%C5%86i), [Kupala](https://en.wikipedia.org/wiki/Kupala_Night).
- **Maslenitsa.** East Slavic "butter week" of pancakes before Lent; the date moves with Orthodox Easter. [Page](https://en.wikipedia.org/wiki/Maslenitsa).
- **St Brigid's Day, or Imbolc** (1 February), Ireland. [Page](https://en.wikipedia.org/wiki/Imbolc).
- **Ederlezi, or Hıdırellez** (6 May). Spring wishes. Shared by Turks, Balkan peoples and Roma of both faiths. [RomArchive](https://www.romarchive.eu/en/terms/djurdjevdan-herdelezi/), the Roma-run archive, calls it one of the most important holidays for Roma in the southern Balkans; [UNESCO](https://ich.unesco.org/en/RL/spring-celebration-of-hdrellez-01284) lists it for North Macedonia and Turkey. Agree with region 3 who writes it.
- **Saturnalia** (from 17 December), ancient Rome. History only; no longer kept as a public feast.
- **Name days.** In much of Europe people celebrate the day of the saint they are named after ([page](https://en.wikipedia.org/wiki/Name_day)). The day is matched to a name but the name isn't judged, so Po's rule may allow it. A list would be large and differ by country. Ask Po, or leave it at one explaining entry.

## Places

- **Trevi Fountain, Rome**: throw a coin over your shoulder and you will return. The city began charging visitors to go up to it in February 2026. [Page](https://en.wikipedia.org/wiki/Trevi_Fountain).
- **Hill of Crosses, Lithuania**: a living Catholic pilgrimage site. [Page](https://en.wikipedia.org/wiki/Hill_of_Crosses).
- **Epidaurus, Greece**: people slept in the temple of Asclepius to be sent a healing dream. History, not a place to pray now; keep clear of health claims. [Page](https://en.wikipedia.org/wiki/Asclepeion).
- **Saintes-Maries-de-la-Mer, France**: see below.

## Romani traditions

- **St Sarah** (Sara e Kali), patron of many Roma. On 24 May her statue is carried to the sea at Saintes-Maries-de-la-Mer. She first appears in a book of 1521 and is honoured in folk Catholicism. [Page](https://en.wikipedia.org/wiki/Saint_Sarah).
- **Fortune telling was a trade for outsiders**, a way to earn, often under laws against it. The idea that Roma have psychic powers is a stereotype. [Page](https://en.wikipedia.org/wiki/Romani_society_and_culture). Don't build any "Romani fortune" page.
- Use "Roma" or "Romani", not "Gypsy". Have a Romani reader check the two entries.

---

# Part 3: leave out, and why

| Item | Why |
|---|---|
| **Celtic tree zodiac, 13 trees** | Built by the poet Robert Graves in *The White Goddess* (1948; one critic dates it 1946). Peter Berresford Ellis, a writer on the Celts, calls the tree zodiac a [fabrication](http://cura.free.fr/xv/13ellis2.html). No ancient or medieval source has it. Popular writers turned the calendar into birth signs later |
| **Celtic tree horoscope, 21 or 22 trees** | A different modern invention, by the French journalist Paula Delsol for *Marie Claire* in **1971**. A 1980s German book passed it off as an old manuscript; a copyright case that reached Germany's Federal Court of Justice in 1991 exposed it. A mistranslation turned the hackberry (*Celtis*) into a cedar, which is how the copies can be traced. Read in [Irish Around the World](https://irisharoundtheworld.com/celtic-tree-zodiac/) and [German Wikipedia](https://de.wikipedia.org/wiki/Baumhoroskop), both resting on Heiss and Leskovar (2013), not opened |
| **Coligny calendar** | A real Gaulish bronze calendar, found in 1897. Months are marked *MAT* or *ANMAT*, usually read as "good" and "not good". About 40% survives, readings are disputed, and it says nothing on births. [Page](https://en.wikipedia.org/wiki/Coligny_calendar) carries source warnings. Could be a short history note |
| **Norse birth runes, "Norse zodiac"** | No Viking Age source gives a rune to a birthday; even [a shop that sells the idea](https://runestonenorway.com/rune-library/article/what-is-a-birth-rune-norse-half-month-system) says so and calls the half-month system modern. **Who first published it was not found.** Search results name Nigel Pennick as the populariser; not confirmed. Reading a zodiac into the poem *Grímnismál* is an old scholars' debate, and the article on it (Langer, 2013) would not open. It is also a rune art, which Po has ruled out |
| **Slavic horoscope** (animals, gods, flowers) | The fact-checkers [FakeNews Tragač](https://seecheck.org/?p=11978) found no source before a 1996 text whose author said he had come across it by accident on a radio programme. Two scholars of Slavic religion told them it is invented tradition. A flower version includes the camellia, which reached Europe in the 16th century. The first author is unknown |
| **"Circle of Chislobog" calendar** | From Ynglism, founded in Omsk by Aleksandr Khinevich in the early 1990s. Its claim to be ancient Slavic comes from him. The movement is described as white nationalist, he was convicted, and other Slavic pagans reject it. [Page](https://en.wikipedia.org/wiki/Ynglism). **Keep well away** |
| **"Gypsy horoscope"** | No source of any kind was found for its origin. The name is a slur to many, and it plays on the fortune-teller stereotype |
| **Runes, tarot, cards, Greek dice and letter oracles** | Drawn or cast: out by Po's decision |
| **Roman black days** | The days after the Kalends, Nones and Ides were unlucky for beginnings. Real, but known here only from search results on Gellius 5.17; two copies of the text would not load. Egyptian days do the same job better |
| **Year forecasts from the weekday of Christmas or 1 January, thunder books, wind on the twelve nights** | Real and old (Cockayne, pp. 163 to 169 and 181), but they predict crops, wars and deaths for whole countries, not a person's luck |
| **Norwegian primstav** | A real carved calendar of saints' days used from about 1200. It gives work and weather days, not fortunes. Possible history note. [Page](https://no.wikipedia.org/wiki/Primstav) |

---

# Part 4: gaps, doubts and what to do next

**Would not open**

- LacusCurtius (penelope.uchicago.edu): its security certificate has expired. Archive.org and Gutenberg copies were used instead.
- sacred-texts.com and academia.edu: behind a robot check.
- Riley's own Valens PDF at csus.edu (the address now shows the university's home page).
- Perseus copy of Gellius 5.17; Steele 1919 on PubMed Central; the Leiden thesis chapter on prognostics (only the page around it loaded).

**Not found**

- Any proof linking today's Russian lunar-day birth readings to medieval moon books.
- The text of an Old Russian *Лунник* or *Колядник*.
- Who first published birth runes, the Slavic horoscope or the "Gypsy horoscope".
- A Baltic or Slavic birth system with more detail than the moon phases.

**Weak points**

- Many section entries rest on one Wikipedia page each. That is enough to choose from, not to publish. Each needs a second source, best from the country itself.
- Hesiod's Days has one source opened.
- The moon book table is a summary of four texts, two of them read through scanned or old spelling. The master should redo it from the page images.

**Suggested order**

1. Climacteric years on the unlucky ages page (small, and it fits code already there).
2. The year lord in Western astrology.
3. The moon page: medieval book first, with the Lithuanian and Hesiod cards beside it and Egyptian days in the calendar.
4. Smorfia numbers in Dreams, and the March thread in Charms and Festivals.
5. Life chapters, if Po likes the year lord.

**Questions for Po**

1. Are Italian lottery numbers for dreams welcome, as the Thai ones are?
2. Do name days count as judging a name?

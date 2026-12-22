# Feng shui audit (id: fengshui)

## 1. Verdict

The chart engine is sound: the 24 mountains, the period, mountain and facing stars, the replacement charts, the Eight Mansions table, the year and month boards and the yearly afflictions all check out by hand. The reading laid on top has one serious fault. It judges every house by the period it was built in, not the period we are in, so every home from before 2024 gets out-of-date advice. After that, the big gaps are practical ones: nothing for a year ahead, no floor plan, little help with a condo, and Thai, Chinese and personal directions that contradict each other with nobody to settle them.

| Page | Score /10 |
|---|---|
| Reading, personal directions (Eight Mansions) | 8 |
| Reading, house chart (engine 9; interpretation 5) | 6 |
| Compass | 7 |
| Lucky home, Chinese tips | 7 |
| Lucky home, Thai and Chinese fit | 4 |
| Calendar (Each art's calendar) | 6 |
| Good days | 7 |
| Today | 6 |
| Year ahead | 1 (left out) |
| Compatibility | 6 |
| Using your elements | 4 (contradicts itself) |
| Charms, Signs, Festivals, Pray (feng shui content only) | 4 |
| About the arts (article) | 9 |
| Export | 8 |

Test person by hand: feng shui year 1994, male, Gua 6, West group. Best west, health north-east, love south-west, calm north-west; worst south. Correct. Compatibility 6 + 2 = 延年, correct. 2026: star 1 in the centre, 5 south, 2 north-west, 太歲 午, 歲破 子, 三煞 north. Correct. 2027: 9 in the centre, 5 north, 2 west, 太歲 south-west, 歲破 north-east, 三煞 west. Correct.

Test home: facing 200°, moved in 2015 (癸山丁向, period 8, replacement chart 6 and 2 in the centre). Chart correct.

## 2. Errors and contradictions

**E1. Homes built before 2024 are read as if their period had never ended. Confirmed; the most important fix.**
- `src/arts/flyingstars/home.ts:42-43` calls `timeliness(star, c.period)`; also `home.ts:106`, `reading.ts:101`, `reading.ts:143-156`, `cellKind` in `plainView.ts`, `sections/compass/reading.ts` (`money`, `rest`), and the "period star visits" line in `FlyingStarsCalendar.tsx:196`.
- The chart (which star sits where) stays with the building. Whether a star is strong or spent is judged by the period now running: since 2024, 9 is at its peak, 1 and 2 are rising, 8 is fading and 7 is spent.
- Test condo: the app says money is in the north-east and the bedroom belongs in the west, both "at its peak" because of star 8. In Period 9 the facing 9 is in the west and the mountain 9 in the north-east, so the main money and bedroom answers swap places.
- A 1995 home facing south: the app names the north "the luckiest spot", "good for work and also for sleep". That square holds 7 and 7, the robbery star, spent since 2004.
- In 2026 the same 1995 home is told the south-west "gets a lift, use it more" because star 7 visits. The app's own Good days calls 7 the robbery star.
- The app contradicts its own article (`article.ts:76`: "Homes that were strong in Period 8 lost some of their luck") and the Lucky home tip "Your house's chart changes with time".
- Sources: https://masteryapfengshui.pages.dev/blog/period-9-flying-stars (natal stars fixed, the shift "affects interpretation"; 9 reigning, 1 favourable, 8 no longer the main wealth star, 7 untimely); https://www.wofs.com/?p=18017 (Period 8 premises "begin to lose their Chi energy and strength"; 9 replaces 8); https://www.fengshuiweb.co.uk/period-9-feng-shui; Master Sean Chan, https://www.masterseanchan.com/zh-hant/blog/風水第九運飛星爲變化做好準備/ . The app's own test already has the right Period 9 table.
- Fix: pass the current period to `timeliness` and keep `c.period` for the chart only. Formation texts must also say when a pattern belonged to a past period ("was the best layout until 2023").

**E2. The Grand Duke's direction is missing from building and moving warnings. Confirmed.**
- `src/arts/flyingstars/goodDays.ts:90-96` adds 五黃, 二黑, 三煞 and 歲破 but never 太歲. The reading's intro (`words.ts:208`) and plain year text (`words.ts:139`) leave it out too, while `words.ts` `visit.taiSui` says "do not dig there".
- Reproduced: Good days, renovation, 10 March 2027 warns about north, west, north-east, north-west and east. South-west, the Grand Duke's side, is not mentioned.
- Sources: https://www.masterseanchan.com/fengshui-2027/ ("Respect this sector; do not renovate it"); https://hao.cnyes.com/post/273365 (太歲方位宜靜不宜大動; plan works outside 太歲, 歲破 and 三煞).
- Small related gap: monthly 三煞 is in the reading but not in Good days (code reading).

**E3. "Keep it busy" and "keep it quiet" for the same room. Confirmed.**
- `reading.ts:143-161`: `money` and `quiet` can name the same square. Home facing 210°, period 8: "keep the south-west busy: a door, a desk or people passing through", then two lines later "Keep the south-west calm and quiet". The compass answer card has the same clash (`sections/compass/reading.ts:148`).
- It should be one combined sentence: in-season money star with a 5 beside it, so use it, but no drilling, and metal nearby.

**E4. The best layout called weak. Confirmed as a contradiction; the exact weighting is a school matter.**
- `reading.ts:120` turns the whole house "challenging" if any pattern is bad. Period 8 at 30° and 210° (and Period 7 at 90°, 105°, 270°, 285°) read "Its layout has some weak spots", then "This is the best layout a home can have".
- A Taiwanese Period 8 house guide counts 丑山未向 and 未山丑向 among the best sittings of 2004 (https://www.rong0922.url.tw/File/8109.doc, seen in search summary only). Say "mostly strong, with one thing to watch".

**E5. "Using your elements" contradicts itself in one card. Confirmed.**
- `src/planner/elements.ts:33,47` and `:107`. Test person: Wood says face "East and south-east"; Earth says use "north-east and south-west" less; then the same card says face north-east for health and south-west for love. His feng shui directions put east under fire, theft and betrayal.
- Two methods, both real, but the card has to settle it. Suggested rule: Eight Mansions decides which way to face, sit and sleep; the element direction is for where to go or which side of town or room to use. Never print a bad Gua direction as one to face.

**E6. Sleeping directions disagree across pages. Confirmed as a contradiction.**
- `src/sections/signs/home.ts:206`: "Feng shui counts head to the north as the best way to sleep". For the test person the app's feng shui says north is gossip and wasted effort. In feng shui the best head direction depends on the person's Gua; the Signs line should say so and link to Your good directions.
- Lucky home tells him Thai custom forbids the head to the west, while the feng shui card above calls west his best direction. He may well turn his bed west.

**E7. Year ahead is a dead end when "What to see" is Feng shui. Confirmed.**
- `src/pages/yearahead/YearAheadPage.tsx:379`: "No art is chosen. Tap Adjust to choose one", then twelve empty months. The art has been chosen. `words.ts:29` explains it away as "reads a home, not a person", but the art does have personal directions and saved homes.

**E8. Other arts leak into Feng shui-only pages. Confirmed.**
- Compatibility, "Who does what": lines from Bazi and Nine Star Ki (`src/match/advice.ts:106`) when only Feng shui is chosen.
- Readings: "More about you" shows Thai, Hindu, Western and other colours under a Feng shui choice. This may be deliberate, because the art has no colours of its own; if so, say so in one line.

**E9. Japanese characters in a Chinese art. Confirmed, minor.**
- `goodDaysWords.ts:60,87,91` prints 五黄, 四緑, 二黒 from the Japanese star table; the reading prints 五黃, 四綠, 二黑. Use `STAR_FS`.

School differences, not errors: the 4.5° limit for replacement charts; five read by the period's palace; Gua 5 as 2 for men and 8 for women; dating the house from moving in; changing the hour star on the solstice itself; 三煞 as a whole side.

## 3. What to add (ranked)

**A1. Feng shui year for you and your home.** Size M.
- See: "2027, from 4 February. Your best direction, west, is disturbed: no drilling or building there. North-west is your clear one: a good way to face for career. Leave the north of the home alone." Then a month list showing when a bad star lands on your bedroom, door or desk.
- Why: the yearly update is what people ask a master for each New Year.
- Where: Year ahead (fixes E7), with a short card on Today and Lucky home. Code: new `src/arts/flyingstars/yearAhead.ts` using `yearOverlay`, `monthOverlay`, `kuaProfile` and saved homes; entry in `src/arts/registry.ts`.
- Sources: https://www.masterseanchan.com/fengshui-2027/, https://www.hk01.com/開罐/60415180/. Confidence high.

**A2. What all nine visiting stars bring.** Size S.
- Now `visitKinds` speaks only for trouble and a few pairs. In 2026 the condo's west and north-east read "visiting star 3 三碧." and "visiting star 4 四綠." and stop.
- See: "North-east this year: star 4, good for study, writing and exams. Put the desk here."
- Add the good pairs too (1 with 4, 6 with 8) and 2 landing on a 3, which is missing although 3 landing on a 2 is there. Same sources as A1. Confidence high.

**A3. Put your rooms on the plan.** Size M.
- See: tap each square and say "front door, bed, desk, stove, toilet". The app answers for your real home: "Your bed is in the south. Head to the north-east if you can. In 2026 this is the year's worst square, so keep it quiet until 4 February."
- Why: 陽宅三要 rests on door, bedroom and stove; a chart without rooms leaves the owner to do the consultation. Today's text says only what rooms suit.
- Where: `Home` in `home.ts` gains an optional `rooms`; used by the reading, A1 and Good days. An overlay on a photo of the floor plan is a possible later job (L).

**A4. A condo path.** Size S-M.
- The compass opens with "stand in the front doorway". In most condos that faces a corridor. The balcony or building-face advice is folded away, and Lucky home (`words.ts:51`) mentions only the doorway.
- See: "House or condo?" For a condo, take two readings (balcony or largest window, and the building's main entrance). If both give the same chart, good; if not, show the two results side by side, with the parts both agree on first.
- Sources: https://www.bowtie.com.hk/blog/zh/租樓置業/買樓-座向/ and https://uptogo.com.tw/?p=1621759 (search summaries; the second refused a direct open). Confidence high that schools differ.

**A5. One bed and door answer from Thai custom and feng shui.** Size S.
- See, for the test person: "Your head to the north-east: feng shui's health direction for you, and not the west that Thai custom avoids. Second choice: south-west, for couples." For the front door: "Thai custom likes north or east, your feng shui likes west. North-east is a fair meeting point."
- Where: "Your good directions" card (`src/pages/house/Directions.tsx`), only when both cultures are in "What to see"; otherwise each by itself with a note. Built from content already sourced. The north-east is not named in the Thai sleeping tip, so word it as "not one Thai custom warns about".

**A6. Good days that know your house.** Size M.
- For moving, renovation, bed and stove: ask which home and which side the work is on. Drop days that clash with the side the house sits on (a house sitting north, 子, avoids 午 days), and warn only if the work side is really afflicted now.
- See (for a home sitting due north, 子): "Skip 22 December for moving: the day clashes with the side your home sits on."
- Where: `goodDays.ts`, `DayCtx`. Source: https://www.rong0922.url.tw/File/819.doc states the sitting clash for burials; a house-specific source must still be opened. Confidence medium-high.
- Also consider 土王用事, the 18 days before each season change when almanacs forbid breaking ground (https://www.masterseanchan.com/auspicious-renovation-dates-january-2027/). It appears nowhere in the code. Size S.

**A7. "What do I do about it?" fixes, with things you own.** Size S-M.
- One card per common trouble: 5 Yellow, sickness star, quarrel star, facing the Grand Duke, beam over the bed. Each says the free fix first (move, keep quiet, lights, plants), then what people traditionally use (six-emperor coins 六帝錢, brass gourd 銅葫蘆), and that nothing needs buying.
- Where: Lucky home tips, linked from the house chart; Charms today covers only stones and the pixiu bracelet. Sources: hk01 2027 article above for coins and gourd.

**A8. Outside the home check.** Size M.
- A short tick list from the window and front door: open space in front, solid behind, road aimed at you, sharp corner, taller block peering over, gap between towers, elevated road or railway. Then combine with the chart: is the money star's side open, is the people star's side solid (收山出煞)?
- Why: masters put 形勢 first, and the app's article says so. Period 9 has no 旺山旺向 and depends on the outside even more.
- Source: Hong Kong Institution of Engineers talk, https://hkie.org.hk/wp-content/uploads/hkie/file1/316a816/風水閒談-家居風水與人的關係Feb2021.pdf (lists lonely tower, facing windows, lift door, peeping block and others). Confidence high.

**A9. More advanced chart patterns.** Size M. 城門訣 (a side door that brings luck), 七星打劫, single-square 伏吟, and 入囚, the year a chart's luck is locked in the centre ("This home's money luck holds until..."). The HKIE document gives 城門 and 入囚 for each Period 9 facing, usable as test data. Mostly for enthusiasts; 入囚 gives the plainest user line.

**A10. Family member per sector.** Size S. `STAR_FS.person` and `.body` are written but nothing in the art uses them. "North-west is the father's corner; the sickness star is there in 2026." The missing-corner tip already uses the same mapping.

**A11. Clash-year guide.** Size S-M; share with the Chinese astrology masters. For 2027 the birth animals said to offend the Grand Duke are Goat, Ox, Dog and Rat (https://news.tvbs.com.tw/life/4066292). The test person is a Dog. Link `signs/undo.ts:119` (安太歲), the แก้ชง temples in Pray, and a Festivals entry, which is missing.

**A12. Office and shop.** Size M. Homes can be saved as "office" but are read as homes: the till, the boss's seat, the meeting table and the shop front are not covered. Needs sources.

## 4. Improve what is there

1. **Reading order.** A new user sees the personal directions, then a dense nine-square grid with up to five numbers a square. Begin each home with three lines: sleep here, work here, leave this alone this year.
2. **Full detail repeats.** The same metal cure of about 35 words comes four times for the test condo. Say it once and refer to it.
3. **Calendar.** The first paragraph uses 日家紫白, 建除十二神 and 破 before any plain meaning. The two "where the bad stars sit" boards are the most useful thing on the page and sit at the bottom.
4. **"Best days this month"** in the plain calendar lists dates with no reason.
5. **Year guidance.** "Sit with your back to the south" is given in 2026 although the south also holds the Five Yellow. Add "but do not disturb it".
6. **Rooms versus directions.** The app separates where a room is from which way you face, but only in the detailed text. Put it on Lucky home: "Room = which part of the home. Direction = which way you face inside it."
7. **Links.** Lucky home's Flying Stars tip should open the saved home if there is one; Good days renovation results should link to the year board; the 5 Yellow line should link to the tips.
8. **Period when you move in.** The form should say that many schools use the year built, or a major renovation, and offer both; today it is one phrase in a long note.
9. **Good directions used in bad years.** The Lucky home card is the same every year. One line, "disturbed in 2027", would prevent mistakes.

## 5. Needs Po's decision

1. **Period for a condo bought second-hand:** year built or year moved in? I suggest year built as the default with moving in as a choice; it changes saved homes' charts.
2. **Condo facing default:** building face, balcony or own door. I suggest balcony or largest window, shown beside the building entrance.
3. **When feng shui and Thai custom clash** (west): show both, or let the "Which tradition do you follow most?" setting decide.
4. **Named cure objects** (coins, gourds): include as belief, or stay with "nothing needs buying" only.

## Not checked

The compass on a real phone; Thai text beyond a skim of Lucky home and Good days; whether 24-mountain charts for periods 1 to 6 match published tables (I relied on the existing tests); other masters' pages. Dreams, Places to pray, Names, Signs, Festivals and Charms were searched for feng shui content, not read in full. Hour stars were checked for the rule and one day. Some web sources were seen only as search summaries, as marked. The sources are mostly practitioners' sites and media, not classical texts.

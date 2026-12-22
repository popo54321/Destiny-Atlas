# Japanese: Nine Star Ki 九星気学, lucky-day customs 暦注 and folk belief

Test person: 1994-04-15, Bangkok, male. By hand: main star 六白 (1+9+9+4 = 23, 2+3 = 5, 11−5 = 6), month star 三碧, tilt 艮宮, 2026 in the north, 2027 in the south-west. The app agrees on all of these.

## 1. Verdict

The star arithmetic and the boards are right, and the plain wording is good. The Japanese calendar is not safe yet: it borrows the Chinese lunar month and cuts solar months at noon China time, so the whole of 6 February to 7 March 2027 carries the wrong 六曜, and some of the famous lucky days are missing. The reading names a square for each year but never says when the person's own star is hit by that year's bad forces, which is the first thing a Japanese reader checks. Outside the calendar Japan is thin: nothing in Lucky home, Dreams, Names or Charms, and 厄年 (unlucky ages) is a general note that is never worked out for the person.

| Page | Score /10 | Page | Score /10 |
|---|---|---|---|
| Reading | 6 | Charms | 1 |
| Calendar | 5 (8 once E1 and E2 are fixed) | Bracelet | 5 |
| Today | 5 | Places to pray (8 of 133) | 4 |
| Good days | 6 | Dreams | 0 |
| Year ahead | 5 | Signs (16 of 51) and undoing bad luck | 6 |
| Compatibility | 4 | Lucky home | 1 |
| Lucky colours and numbers | 5 | Lucky names | 0 |
| Compass | 1 (Chinese only) | Festivals (10) | 6 |
| About the arts | 8 | Export | 7 |

## 2. Errors and contradictions

### E1. 六曜, the old-calendar date and 不成就日 follow China's lunar month. Confirmed.
- `src/arts/ninestar/ninestar.ts:77-82`. `lunar-typescript` works in China time (UTC+8). Japan's almanac uses UTC+9. When the new moon falls between 00:00 and 01:00 in Japan, the month starts a day later in Japan, and every 六曜 in that month moves.
- App, 10 October 2026: 先負; 11 October: 仏滅; 13 October: 赤口. Published: 10 October 先勝, 11 October 先負, 13 October 大安.
- App, 7 February 2027: 友引; 11 February: 赤口 "unlucky except at noon"; 28 February: 大安. Published: 先勝, 大安, 仏滅.
- Worst effect: 28 February 2027 is a 天赦日, and the app praises it as 大安 with "any time of day" when it is really 仏滅. For a wedding, the app's own rule should bar that day. It scores it Excellent.
- Wrong spells, worked out from the app's own ephemeris: 10 Oct to 8 Nov 2026; **6 Feb to 7 Mar 2027**; 26 Jan to 24 Feb 2028; 11 Jul to 9 Aug 2029; 21 Feb to 22 Mar 2031; 9 Jan to 7 Feb 2035; 17 Dec 2036 to 14 Jan 2037. That is 209 days.
- 不成就日 is off by a day in the same spells (published October 2026: 6, 11, 19, 27; app: 6, 10, 18, 26).
- Sources: https://www.bestcalendar.jp/2026/10, https://www.bestcalendar.jp/2027/02, https://news.mynavi.jp/article/20261002-5064129/
- It reaches the month grid, Today, Good days, calendar files and Export. Korean dates already have their own calendar (`koreanMonth`); Japan needs the same.

### E2. Solar-month days use the month in force at noon China time. Confirmed.
- `ninestar.ts:77,80` (`getMonthZhiExact` at 12:00). Japanese almanacs count the whole day on which the solar term falls, in Japan time, as the new month. Any term after about 13:00 Japan time gets the old month's rule.
- 8 October 2026: the app marks 一粒万倍日. Published October list: 1, 11, 14, 23, 26.
- 5 March 2026: the app leaves out 一粒万倍日. It was the best-known lucky day of that year for having four good marks together: 天赦日, 一粒万倍日, 寅の日 and 大安 (https://news.allabout.co.jp/articles/o/111956/).
- 7 August 2025: the app leaves out 天赦日, so it shows five for 2025. Published lists give six and include 7 August (https://zatsuneta.com/archives/10828a1.html).
- Comparing the two rules for 2024 to 2036 gives 31 days whose marks change. Future ones include 8 Oct 2027, 3 Feb 2029 (a false 天赦日), 5 Mar 2029 and 4 Apr 2029. 三隣亡 moves too (5 Mar 2026, 5 Jun 2029).

### E3. The tilt palace is wrong when the main and month stars are the same. Confirmed for the common table.
- `ninestar.ts:110` uses the square opposite the star's home. Several Japanese sites publish one table: 1 離, 2 乾, 3 巽, 4 震, 5 兌 for men and 乾 for women, 6 坤, 7 艮, 8 兌, 9 坎.
- The app gives 2 艮, 3 兌, 4 乾, 6 巽, 7 震, 8 坤. Only 1 and 9 match, so six of eight are wrong, for about one person in nine. I found no source for the "opposite" rule, in the code notes or on the web. Some teachers give no tilt at all in this case; either choice is defensible, the present one is not.
- Double Five is left out on purpose ("schools disagree"). That is honest, but the usual answer exists and could be shown with a note.
- Sources: https://yakumoin.info/about/keisha, https://uranai-laboratory.com/nine-star-ki-doukai

### E4. Good days sends travellers into bad directions of the month and year. Confirmed in the code; which board to use for short trips is a school difference.
- `goodDays.ts:142-154`: for travel only the day board is read; year and month are read only for moving and property.
- Test person, 29 April 2027, travel: "Lucky directions to travel towards today: north-west, west, east, south-east." On the app's own month board that month, west is 五黄殺, east is 暗剣殺 and north-west is 月破. Only south-east is clear on all three.
- The reading (`words.ts`, "trip") tells the same person to stay at least one night, and to check year and month before a move, so the two pages disagree.
- Day trips by day board, longer stays by month and year board, is the usual rule of thumb: https://yakumoin.info/about/distance_and_span gives the day board for day trips up to 200 km, the month board for one to three nights or 200 to 500 km, and the year board for longer stays, overseas and moving. Other teachers draw the lines elsewhere.

### E5. The month star's own direction is called "best". Likely.
- `ninestar.ts:53`: "best" needs the direction's star to suit both stars, and the month star suits itself. But the direction holding your own month star is 月命殺, and the one opposite is 月命的殺, both listed as bad.
- Second test person, 2026: the app marks the south-east "best" with 九紫, which is her month star. Over all star pairs and 36 month boards, the month star's own square is "best" in 756 of 2,304 cases.
- Test person, 2026: the app calls east "good". A checker for exactly his pair (six and three) lists east as 月命的殺 and west as 月命殺: https://yakumoin.info/kyusei/direction_year/id/6/3
- Schools differ: main-star-only tables still give him east (https://bestcalendar.jp/tools/kyusei/roppaku-kinsei). The app should at least never say "best" there. Definitions: https://ja.wikipedia.org/wiki/気学

### E6. "What to see" leaks on three pages. Confirmed on screen.
- **Today**: with Japanese chosen, "Lucky colours and numbers today" shows Thai, Chinese, Hindu and Numerology, and nothing Japanese. `src/pages/today/DayLuck.tsx:27` calls `dayLuck` with no filter.
- **Readings**: with Nine Star Ki alone chosen, the lucky colours, "Using your elements" and Life periods cards still show every art. `src/pages/readings/ReadPage.tsx:166`.
- **Compatibility**: "Who does what" gives Bazi roles when only Japanese is chosen. `src/match/advice.ts:52-64` votes without looking at the arts shown. The page then says both want to lead, one half of which comes from an art the person switched off.

### E7. Year ahead: the month's mark contradicts the only art it is made from. Confirmed.
- With Japanese alone, July 2027 is headed "Good" while the one card inside says "Mixed"; May 2027 is the same. June 2027 is the only month the art calls "Hard", yet it is headed "Mixed", and "Hardest months" names October and January 2027, which the art calls "Mixed".
- Cause: the header averages topic scores (`src/yearahead/yearAhead.ts`, `monthTone`, from `PALACE_TOPICS` in `ninestar/yearAhead.ts:27`), while the card uses `PALACE_THEME.tone`. The help text says the mark comes from counting arts, which is no longer how it works.
- Fix: with one art shown, use that art's tone. Correct the help text for the rest.

### Not errors
- Day stars switch at the 甲子 day nearest the solstice with no rule for the 240-day gap. This is stated in HANDOVER. The next long gap ends on 19 January 2032, so it does not matter now.
- 八方塞がり as "mixed" and not "worst": sources are split on this.
- Main-star lucky directions that include the same element: some tables leave it out.

## 3. What to add, ranked

**A1. Your unlucky ages (厄年) and "boxed-in" years (八方塞がり), worked out for you.** Size S to M.
- User sees: "2027: no unlucky age for you (34 by the old Japanese count). Your next is 41 in 2034, the lead-in to 42 in 2035, which Japanese custom takes most seriously. Your next boxed-in year is 2030. People ask a shrine for protection at New Year."
- Why: it is the one Japanese belief nearly everyone keeps, and shrines post the year's list at the gate. Today the app tells people to work it out themselves.
- Where: a card on the Nine Star reading, dates on Year ahead, a band on Life periods; link to `japanese-yakudoshi` in `src/sections/signs/undo.ts:147`. New `src/arts/ninestar/yakudoshi.ts`: men 25, 42, 61; women 19, 33, 37 (some shrines add 61), one year before and after. Boxed-in year is `yearPalace === 'C'`.
- Source: https://bestcalendar.jp/tools/yakudoshi/2027. Confidence high.

**A2. When your own star is under attack.** Size S to M.
- User sees: "In 2026 your star sits opposite Five Yellow and opposite the year's animal. Trouble is more likely to come from outside and arrive suddenly, so keep promises in writing and postpone big moves. This lifts on 4 February 2027." For months: "March 2027 looks like a harvest month, but your star is on the month's broken square: enjoy it, and expect a cancelled plan or two."
- Why: a year in the north and a year in the north with 暗剣殺 and 歳破 are read differently. The app already works this out (test person 2026 north: 暗剣殺, 本命殺, 歳破; March 2027 west: 月破; June 2027 north: 暗剣殺 and 月破) but uses it only for travel. The second test person carries 暗剣殺 in 2027.
- Where: `reading.ts` year and months, `yearAhead.ts` (lower the tone), chart board, calendar day.
- Sources: https://2996.info/kaiun/episode/9476/, https://sumai-kigaku.com/kyusei-kigaku-unsei/. Confidence high.

**A3. Lucky trip planner (吉方位旅行, 祐気取り).** Size M.
- User sees: "From Bangkok, for two nights: 29 April 2027, south-east. Year, month and day all agree, and it is also a Heaven's pardon day and a tiger day. Towards Rayong (about 145 km). Leave before noon." In the next 180 days this person has 33 days on which all three boards agree: west in February to early March, south-east from 5 April to early June.
- Why: this is what most Japanese people use the art for. The app explains it and gives one direction for the year, but no dates and no places.
- Where: a card on the reading and a purpose in Good days; reuse `yearPeriod`, `monthPeriod`, `dayDirections`. Ask for home and nights away: day trip uses the day board, one to three nights adds the month, longer adds the year. Cardinals are 30° wide and corners 60°. Suggest shrines from Places to pray: `Place.at` exists (`src/sections/pray/types.ts:31`) but only 1 of 133 places has coordinates, so fill those in.
- Custom when there: drink or bathe in local spring water, visit the local shrine (お水取り).
- Sources: https://ja.wikipedia.org/wiki/気学, https://quail-voice.com/2024/06/08/lucky-direction-2/. Confidence high on the idea, medium on nights and distance (schools vary, so show the setting).

**A4. More of the Japanese almanac.** Size M.
- User sees: "Rat-day of wealth (甲子の日), 14 February 2027: the day of Daikokuten, god of wealth. Start saving or visit his shrine."
- Add in this order: 甲子の日, 鬼宿日, 天一天上 (any direction is safe for 16 days; a real help for travel), 大犯土 and 小犯土 with 土用 (no digging; matters for building), 八専, 十方暮, 庚申, and the twelve day officers 十二直 for building and moving. Then 母倉日, 大明日 and 天恩日 as small extras. Show at most three on a cell.
- Where: `dayInfo` marks, `MARK_SHORT`, `goodDays.ts`. The 12 officers are already in `core/almanac`; the 27 or 28 mansions need the Japanese count checked against a published calendar first.
- Sources: https://www.ndl.go.jp/koyomi/chapter3/s6.html, https://www.ndl.go.jp/koyomi/chapter3/s4.html. 鬼宿日 for weddings: sources disagree, so say so. Confidence high.

**A5. Charms from a Japanese shrine.** Size M.
- User sees: "Omamori: a small cloth pouch from a shrine. Pick by wish: exams, love, safe birth, road safety, ward off bad luck. Do not open it. Take it back after about a year and get a new one."
- Add: omamori by wish, ofuda, hamaya, daruma (paint one eye when you wish, the other when it comes true), maneki-neko (which paw), kumade rake, owl, ema board. A "returning old charms" note, with what to do from Thailand.
- Where: Charms holds only stones, so with Japanese chosen it shows 34 stones and nothing Japanese. Needs a new kind of entry beside `Stone`, which Thai amulets, Chinese and Korean talismans can use too; link each to a shrine in Places to pray.
- Source for returning: https://www.mlit.go.jp/tagengo-db/en/H30-00525.html. Each other item needs its own opened source. Confidence high.

**A6. Japanese dreams (夢占い) and the first dream of the year (初夢).** Size M; the first-dream card alone is S.
- User sees: "First dream of the year, usually the night of 1 or 2 January: Mount Fuji is best, then a hawk, then an aubergine, then a fan, tobacco smoke and a blind musician. People slept with a picture of the treasure ship under the pillow."
- Why now: it is ten days away. Dreams has Thai, Chinese and Western only; Japanese shows all 53 with no word of Japan.
- Where: `src/sections/dreams/types.ts` and `data.ts`: add `japanese` where a sourced Japanese reading exists (white snake and money, for example), and a seasonal card on Home and Festivals.
- Source: https://allabout.co.jp/gm/gc/220692/, https://news.allabout.co.jp/articles/o/54876/. Confidence high for the first dream; ordinary dreams need sources.

**A7. Japanese house beliefs (家相): the demon gate 鬼門.** Size M.
- User sees: "Avoid a front door, toilet or kitchen in the north-east (鬼門) or south-west (裏鬼門) of the house, measured from its centre. If yours is there, keep it clean, bright and dry."
- Why: this is the best-known Japanese house rule and the app never mentions it. With Japanese chosen, Lucky home shows Thai and Chinese tips and Chinese directions; the compass says it is Chinese only.
- Where: `src/sections/house/` (new `japanese.ts`), a Japanese overlay on the compass: demon gates (15° to 75° and 195° to 255°), and the person's lucky and unlucky directions this month.
- Also kamidana (home altar), salt cones, and a move-in custom of greeting neighbours.
- Source: https://www.livable.co.jp/l-note/life/g21039/. Confidence high.

**A8. A deeper reading: who and what you meet each year (同会 and 被同会).** Size M.
- User sees: "2027: your star visits Two Black's home, so the year is about patience, mothers, land and basics. What comes to you from others is One White's: quiet talks, a secret, a new friend after dark." (In 2027 the north-west, home of Six White, holds One White.)
- Why: standard practice reads both what you do and what happens to you. The app has only the first half.
- Where: `reading.ts`, `yearAhead.ts`: star at `STARS[honmei].home` on the period's board gives the second half. Nine short texts for each side.
- Also give the life reading: early luck (month star, up to about 20), middle and late, and career, money, love and health for the year with one action each.
- Source: https://uranai-laboratory.com/nine-star-ki-doukai. Confidence high.

**A9. This year's lucky direction (恵方) and more festivals.** Size S.
- User sees: "Setsubun, 3 February 2027: eat the sushi roll in silence facing just north of north-north-west (345°)." The page now says "printed on the packet" (`festivals/japanese.ts:47`). A formula by year stem, with a compass arrow.
- Add 酉の市 (2, 14, 26 November 2027), 夏越の祓 on 30 June (walk through the grass ring), 十五夜 moon viewing (needs the Japan-time lunar month from E1), 土用の丑, winter solstice yuzu bath, 初午 at Inari shrines, 年越の祓 on 31 December.
- Sources: https://www.pondaichi-act2.tech/?p=14115, https://bestcalendar.jp/koyomi/tori-no-ichi. The rest need a source opened. Confidence high.

**A10. More places to pray.** Size M.
- Samukawa 寒川神社 for boxed-in years and bad directions (the shrine for this art: https://www.walkerplus.com/article/1007862/), Ise, Meiji Jingu, Dazaifu, Nikko, Itsukushima, Zeniarai Benten and Enoshima (snake days), Kifune, Kawasaki Daishi and Nishiarai Daishi (unlucky ages), Suitengu (safe birth), Yasui Konpiragu (cutting ties). Add a "Go on" line: snake day for Benzaiten, tiger day for Bishamonten, rat day for Daikokuten, linked to Good days.

**A11. Compatibility worth reading.** Size M.
- Now it is two element comparisons worth 47 points. Add the main star of one against the month star of the other, the two tilt palaces, whose year is up while the other's is down ("2027: Tester lays groundwork while the partner is in the spotlight and under pressure"), and lucky directions both share for a trip or a move. For the test pair in 2027 the shared direction is north-west.

**A12. Signs people still say.** Size S.
- A tea stalk standing up in the cup (茶柱), new shoes first worn at night, first cicada and crow signs, "good things" of the white snake, teru teru bozu for sunshine, crossing fingers from a hearse is there already. Each needs a source.

## 4. Improve what is there

1. **Put plain words first at the top of the reading.** "At a glance" opens with "六白金星 Six White Metal, month star 三碧木星, 艮宮傾斜; this year north palace". `plainHeadline` already exists in `reading.ts`; `src/systems/together.ts:196` uses the technical one. This breaks Po's no-jargon rule.
2. **Show the reason that earned the grade.** Good days, 9 January 2027: "Excellent: Good in the morning, poor in the afternoon." The day is Excellent because of 一粒万倍日, which the short card omits. Sort `Tally` reasons by points.
3. **The best day is described as mostly bad.** On a 天赦日 that is also 赤口 (16 December 2026), the grade is Excellent and the hours are Poor except noon. Say which counts more: "The day itself is lucky; if you can choose, do it around noon."
4. **Month grid.** On a phone "Best day" is cut to "Best …", and only 天赦日 is labelled. Kanji alone (友引, 先負) mean nothing to a newcomer: use the short words in `ROKUYO_SHORT` or one mark per kind, and label 一粒万倍日 and 己巳の日.
5. **"North palace: rest" gives no action.** Add one do and one don't for each square, by work, money, love and home.
6. **Good, rest, care and mixed differ between cards.** The south-west is a resting year in the nine-year strip and "mixed" in the reading; the centre is "mixed" in the text and "Hard" on Year ahead. Use one table.
7. **Months start around the 5th.** Year ahead shows calendar months read at the 15th. Say "from 5 April" so nobody travels on the 2nd by the wrong board.
8. **Word "face".** `words.ts` says "best directions to move, travel or face". This art reads movement from home, not facing. Drop "face"; it collides with the feng shui directions on the same page.
9. **Lucky colours.** Six White's support colours are 2, 5 and 8. Say where to use them, and give the colour of the day star for Today, marked as a modern habit if no source is found.
10. **Links.** Reading's lucky direction to the compass and Good days; unlucky ages to shrines; snake day to Benzaiten shrines; the "undo bad luck" cards to Charms.

## 5. Needs Po's decision

- **Omikuji (fortune slips).** Explaining the grades, and tying or keeping the slip, is culture. Drawing one in the app is casting a fortune, which Po removed. Suggest the explanation only.
- **Name reading by stroke count (姓名判断).** Popular in Japan but needs names in kanji and a stroke table. Few of this app's users would have one.
- **Blood-type character (血液型).** Everyday in Japan and known in Thailand, but it is modern pop belief with no old source.
- **Which direction school.** Main star only (more lucky directions) or main and month star (stricter). I suggest strict, with a small note.
- **Tilt for double Five.** Leave it out as now, or give the usual answer by sex with a note.

## Not checked
- Texts in Thai were seen on Today only; no native-level review of Japanese-art Thai wording.
- Did not run the Android app, print, or a full Export. Did not open the full Nine Star board view on screen; its text was read from the saved snapshot and the code.
- 三隣亡 lists were tested by rule, not against a printed calendar. The 27 and 28 mansion counts were not worked out.
- Web sources for the art are mostly teachers' sites, read through a summarising tool; no printed 高島暦 or Sonoda text was available. URLs marked "needs a source" were not opened.

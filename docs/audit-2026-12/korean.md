# Korean Saju 사주명리 and Korean folk belief

Test person: 1994-04-15 09:31 Bangkok, male. Chart 甲戌 戊辰 辛未 癸巳. Statistics come from 1,200 made-up birth dates (1950 to 2009, Seoul), run through the app's own code.

## 1. Verdict

The chart itself is good. Pillars, hidden stems by days (월률분야), the ruling stem at birth (癸, day 11 after 청명), life stages, the twelve 신살, 공망 戌亥, 대운수 7 and the 삼재 years 2028 to 2030 all agree with my hand working. The Korean lunar calendar in Korean time is better than most apps have. Two judgement steps sit on top of that chart and spoil it: the 'climate' rule for the useful element (용신) gives the wrong kind of element to many people born in summer and winter, and the year verdicts lean heavily towards 'demanding'. Outside the reading, Korea is thin. Choosing Korean leaves Year ahead empty, shows no Korean festival, dream, name or moving direction, and fills the lucky-colour pages with other cultures.

| Page | Score out of 10 | Why |
|---|---|---|
| Readings (Saju) | 7 | Full chart. Wrong 용신 for some, gloomy years, no month luck, shallow love and structure |
| Calendar | 6 | Dates right. Best days ignore 생기복덕, 삼복 missing, 2026 holidays out of date |
| Today | 5 | Hour text contradicts its rating. No personal 일진 reading, other cultures' colours |
| Good days | 6 | 12직, 손 없는 날, 충 and lucky hours are sound. The main personal rule is missing |
| Year ahead | 1 | Empty for this person |
| Compatibility | 5 | Four checks only. Roles come from arts outside the choice |
| Lucky colours and numbers | 2 | No Saju entry, although the reading itself gives colours |
| Charms | 2 | No Korean stones, 부적 types or 노리개 |
| Bracelet | 2 | Says Korean gives no lucky colours, which is untrue |
| Places to pray | 3 | 2 of 133 places |
| Dreams | 0 | No Korean column, no 태몽 |
| Signs | 6 | 9 signs and 4 ways to undo bad luck, well sourced |
| Lucky names | 0 | Thai only |
| Lucky home, Compass | 1 | Nothing Korean, not even the 손 direction |
| Festivals | 0 | No Korean festival exists. CULTURES has four traditions, not five |
| About the arts | 9 | Very good and honest |
| Export | 7 | Complete chart and almanac. Inherits the 용신 fault |

## 2. Errors and contradictions

**E1. The 'climate' rule for the useful element (조후용신) is misapplied. Confirmed.** `src/arts/saju/chart.ts:107-109`
- What it does: for anyone born in 巳午未 or 亥子丑 months it takes the first stem in the 궁통보감 row and calls the result the 용신, without looking at what the chart already holds or how strong it is.
- The table is copied correctly. The fault is in using it. In 20 of the 58 day-stem and month cells where the rule fires, the first stem is not water in summer or fire in winter, so it is not a heating or cooling choice. Examples: 庚 in 未 gives Fire in high summer; 丙 in 子 and 丑 gives Water in midwinter; 甲 and 癸 in 亥 give Metal; 壬 in 亥 and 子 gives Earth. (Some, such as wood for a winter 丁, are reasonable choices, but still not climate.)
- Reach: the rule decided 567 of 1,200 charts. In 178 of those it chose something other than summer water or winter fire. In 239 of 1,200 charts the useful element is one that the app's own strength test lists as unfavourable. Some of those 239 are legitimate (climate can override strength); the 178 are the suspicious group.
- Worst case found: 1992-12-26 10:15 Seoul, 壬申 壬子 丙子 癸巳. Water is 70% of the chart, the self is a very weak fire, and the app says 'climate comes first' and prescribes **Water**. The Chinese lucky-colour card for the same person says Wood and Fire help and to avoid Water.
- Sources: 궁통보감 itself, 11th month 丙: 或水多、有甲、無戊…宜用己土濁壬 (when water is plentiful, use earth), https://zh.wikisource.org/zh-hant/窮通宝鉴 ; the app's own article, `article.ts:52`, says 조후 'warms a cold chart or cools a hot one'.
- Fix: call it 조후 only when it means fire for a cold chart or water for a hot one and that element is not already plentiful (say 30% or more). Otherwise use strength (억부) and show the 궁통보감 list as a note. Everything downstream changes with it: 대운 and 세운 verdicts, colours, work, compatibility and the golden files.

**E2. Year and ten-year verdicts lean gloomy. Confirmed (reproduced); the right balance is a judgement.** `src/arts/saju/daeun.ts:18`, `src/arts/bazi/flow.ts`
- Over 14,400 person-years (2026 to 2037): 16% favourable, 37% mixed, 47% 'demanding'. Ten-year stretches: 13% favourable, 42% demanding.
- `capVerdict` lowers a good year that does not bring the 용신 or 희신, but has no matching rule that softens a hard year that does not bring the 기신 or 구신. 831 of the 6,823 hard years bring neither.
- The test person sees 2027, 2028, 2029 and 2030 all marked demanding and 'None of the next six years stands out as easy'. Water years are his 희신 and never get credit in words.
- Fix: apply the cap both ways, then set the thresholds so that good and hard are about even over a large sample.

**E3. The year text leaves out the reason. Confirmed.** `reading.ts:320`, `words.ts:262`
- 2027 (丁未) says 'It is neither your 용신 nor your 기신. Overall: 주의 (take care)'. But 未 is Earth, his 구신, which the same reading lists as a harmful element, and that is why the year scored badly. Only two of the four elements (용신, 기신) are ever mentioned; 희신 and 구신 are silent.

**E4. Year ahead is empty when the choice is Korean. Confirmed.** `src/arts/saju/yearAhead.ts`, `src/yearahead/yearAhead.ts:130`, `src/pages/yearahead/YearAheadPage.tsx`
- It says 'No art is chosen. Tap Adjust to choose one', over twelve blank months. An art is only counted if it gives a month or an event in the window, and Saju gives only the start of a 삼재 year. So this happens to everyone with no 삼재 start coming up, about three people in four. Adjust has nothing to choose either.

**E5. 'None of the traditions you chose gives lucky colours'. Confirmed false for Korean.** `src/pages/charms/words.ts:34`, `BraceletMaker.tsx:85`
- The Saju reading's Everyday tips give green and blue-green, black and navy, numbers 3, 8, 1 and 6, and east then north. The bracelet ignores that and offers ruby, moonstone and emerald.

**E6. Korean choice shows everyone else's colours. Confirmed.** `src/pages/readings/ReadPage.tsx:162`, `src/pages/today/DayLuck.tsx`
- `personLuck(chart)` ignores the choice of what to see. With Korean Saju chosen, Readings and Today list Thai, Chinese, Hindu, Western, Nine Star Ki and numerology colours, and nothing Korean. This breaks the J16 rule for every art, not just this one.

**E7. Compatibility roles come from arts that were not chosen. Confirmed.** `src/match/advice.ts:52, 104-105`
- With Korean Saju chosen, 'Who does what' says '(Nine Star Ki)' and '(Bazi)'.

**E8. The hour rating and the hour text say opposite things. Confirmed.** `src/arts/saju/goodDays.ts:180` with `calendar/gooddays/hourUse.ts`
- Today, 22 December: 01:20 to 03:20 is **Poor** with 'A lucky hour: good for most things'. 00:00 to 01:20 is **Fair** with 'The worst hour of the day'. The line describes the general hour god, while the rating includes the personal clash. Fix: when a personal clash decides, lead with it ('Lucky for most people, but it clashes with your birth day'), and rate the hour that clashes with the day as poor.

**E9. Korean public holidays are out of date. Confirmed.** `src/arts/saju/almanac.ts:275`
- Labour Day (노동절, 1 May) and Constitution Day (제헌절, 17 July) are public holidays from 2026. https://weekly.khan.co.kr/article/202604281408001 . Substitute holidays (such as 17 August 2026) are a limit HANDOVER already admits. All of them feed the 'offices closed' rule at `goodDays.ts:43`. The Korean list needs start years so earlier calendars stay right.

**E10. Small wording points. Confirmed.**
- `article.ts:64, 132` says 삼재 is a 'nine-year cycle' and comes 'every nine years'; the reading says three years in every twelve. Korean sources do use the nine-year phrase (nine clear years between), but side by side they read as a contradiction. Say 'three years in every twelve, with nine clear years between'.
- With one art chosen, Today still says 'All arts together', '0 of 1 arts good' and 'N of 1'.
- Compatibility prints the same 'Give each other time alone' advice three times.
- The Thai detailed reading names animals in Korean only ('ปี 개 (戌)'). It should be ปีจอ first. `words.th.ts`, wherever BRANCH_TTI is used.

**Not errors (schools differ):** yin-stem 양인; 12신살 from year or day branch; 삼재 from 입춘 or 설날; the late rat hour; reading the top character for the first five years; 신강 rather than 신약 for the test chart.

## 3. What to add, by value to users

1. **Month by month luck (월운) on Year ahead and in the reading.** What he would see: a line per solar month with a theme, a rating and one thing to do, for example 'February 2027 (壬寅): speaking out and new ideas bring money. The best month of the season to ask or launch.' (壬 is his 희신 water and 상관, 寅 his 용신 wood.) Every Korean yearly reading (신년운세) has twelve months. It also cures E4. Code: a month reader in `saju/yearAhead.ts` using `assessPillar`, like Bazi's; solar terms from `almanac.ts`. Size M. Source: standard practice, same method as 세운 in 사주첩경. High confidence. Do E1 and E2 first.
2. **Personal lucky days by age (생기복덕).** The main personal rule of Korean date-picking, checked for weddings, moves and ancestral rites. Eight kinds of day: three good (생기, 천의, 복덕), three plain (절체, 유혼, 귀혼), two to avoid (화해, 절명). What he would see: 'Wed 30 December, a tiger day, is one of your life-energy days (생기일)'; 'Mon 28 December is a day to avoid (절명일)'. For a man of Korean age 33: 생기 丑寅, 천의 辰巳, 복덕 酉, 화해 卯, 절명 子. I derived these from the trigram rule and they match the table. Pages: Calendar, Today, Good days. Code: a new `saengi.ts` and a rule in `goodDays.ts`; HANDOVER:255 lists it as a known gap. Size M. Source: https://m.cafe.daum.net/dowsing8/heZq/5 ; https://www.gunghap.com/taekil/taekil_ilban.php3 . High on the rule and the men's rows; find a second table for the women's rows before building, and decide whether the age turns on 1 January or at 설날.
3. **Korean festivals.** None exist. Start with nine: 설날, 정월대보름, 삼짇날 (or leave out), 한식, 부처님오신날, 단오, 삼복, 백중, 추석, 동지. What he would see today, 22 December 2026: 'Today: Dongji, the little New Year. Eat red bean porridge (팥죽) to keep bad luck away.' The app now shows only the Chinese festival for the day. Almost all dates are already worked out in `almanac.ts`; only 삼복 is new (third and fourth 庚 days from the solstice, first 庚 day from 입추; 2026: 15 July, 25 July, 14 August). Code: add `korean` to CULTURES in `sections/festivals/types.ts`, a `korean.ts` and dates. Size M. Sources: https://www.korea.net/NewsFocus/Culture/view?articleId=166489 , https://dallyeok.com/boknal/ , https://theme.archives.go.kr/next/koreaOfRecord/LunarNewYear.do . High.
4. **Saju lucky colours and numbers.** A Korean entry on Readings, Today and the bracelet: 'Every day: green and teal, 3 and 8, east.' Code: `saju/lucky.ts` from the 용신 and 희신, and add `saju` to ORDER.lucky. Cures E5 and half of E6. Size S. The words already exist in `reading.ts`. High.
5. **A Korean column in Dreams, with 태몽 (baby dreams).** Pigs, dung, fire, ancestors and a dream before a birth are what Koreans actually look up. What he would see: 'Pig, Korean: the best-known money dream; people buy a lottery ticket.' 태몽: 'A tiger, sun or red chilli is said to mean a son; a flower, half moon or bird a daughter. In Gyeonggi a jujube means a son, in Gyeongsang a daughter.' Say plainly that it can't tell a baby's sex. Code: a `korean` field in `sections/dreams/types.ts`, about 25 existing dreams, plus a 태몽 group. Size M. Sources: https://encykorea.aks.ac.kr/Article/E0058917 (opened), https://sports.khan.co.kr/article/201001311832433 , https://folklore.usc.edu/pigs-bring-wealth/ . High for 태몽 and pig; other dreams need a source each.
6. **Fuller compatibility (궁합).** Add: spouse stars, whether the day branch of one repairs or breaks the other's spouse seat, element gaps filled (each person's missing element), 납음 matching for 겉궁합, the month pillars for home life, and good years to marry (years that bring the spouse star or combine with the spouse seat). What they would see: 'Dog and Rabbit pair up, and your day signs 辛 and 丙 combine: this is a strong natural pull.' The article already explains 납음 matching that the app doesn't do. Code: `saju/match.ts`. Size M. Source: 사주첩경 practice; article section 'Marriage matching'. High.
7. **Which way to move (이사 방위).** 손 by lunar day (1-2 east, 3-4 south, 5-6 west, 7-8 north; already in `goodDays.ts` SON_DIR), 대장군방 and 삼살방 by year. What he would see: 'In 2026, avoid moving or building to the east (대장군) and north (삼살); people ignore this for a long move.' Pages: Lucky home, Compass, Good days for moving. Size M. Sources: https://www.gunghap.com/taekil_isa/isa_taekil_ilban.php3 , https://www.ajd.co.kr/contents/basic-tip/detail/2025년_이사방향_찾는_방법-43988 . The two directions for 2026 are from my own knowledge of the rule (three-year season group; the branch opposite the year's 삼합); confirm in an opened source. Medium-high.
8. **A 삼재 card.** Years, which of the three you are in, whether it counts as light (복삼재) or heavy (악삼재) against the 용신, and what families do: the three-headed hawk (삼두매) picture over the door, burning a collar at 정월대보름, a temple rite. What he would see: 'Your three careful years are 2028 to 2030. They start in February 2028, just over a year away.' Pages: Readings, Year ahead, Charms, Signs (undo). Size S. Sources: https://encykorea.aks.ac.kr/Article/E0026787 , https://encykorea.aks.ac.kr/Article/E0035234 . High on customs, low on 복/악삼재 sources.
9. **Korean charms.** 부적 by purpose, 삼두매, 노리개, 복주머니, 하회탈, dried pollack (액막이 명태). Charms has stones only, so this needs a 'charms and talismans' part shared with the Thai, Chinese and Japanese ones. Describe them; don't generate a printable 부적. Size M. Source: https://encykorea.aks.ac.kr/Article/E0024533 (already used in Signs). High for 부적; others need sources.
10. **Korean places to pray.** Now only Gatbawi and Bongeunsa. Add 낙산사 홍련암, 강화 보문사 and 남해 보리암, the three great Gwaneum prayer sites, and 향일암; then 조계사 and 해동용궁사. Size S. Sources: https://v.daum.net/v/0OAl08g2Rx , https://v.daum.net/v/XDV085x2mQ . High for the first four.
11. **Korean names (작명).** A Hangul name checked by the first sound's element (ㄱㅋ wood, ㄴㄷㄹㅌ fire, ㅇㅎ earth, ㅅㅈㅊ metal, ㅁㅂㅍ water) against the 용신. What he would see: 'Your chart wants wood, so ㄱ and ㅋ names help.' A useful extra for Thai K-pop fans: what a Korean nickname would mean for their chart. Leave the 81 stroke numbers for later, because they need a table of Hanja strokes and source elements. Size M for sounds, L with Hanja. Sources: https://m.cafe.daum.net/TAROTcafe/94r3/1 , https://brunch.co.kr/@name/33 . Note the rival school that swaps earth and water. Medium.
12. **Daily 일진 reading.** One personal line on Today: 'A rivals day (겁재): keep your wallet shut, and let others talk.' Today only gives yes or no. Export already works out the day's 십성 and life stage. Size S. High.
13. **Structure and depth in the reading.** 격국 has one untranslated line; say what a 정인격 person is like and what makes it succeed or fail. Add 60 day-pillar portraits (일주론; '신미 일주' is the first thing a Korean reader would say), 종격, 통관 and 병약 as named cases, and his most Korean point: earth is 38.89% of the chart and buries metal (토다매금), which is exactly why wood helps. Size L for the 60 portraits in two languages, M for the rest. High.

## 4. Improve what is there

- **Say so what.** The plain reading is well written but general. End each part with one action tied to the 용신. Move colours, numbers and directions out of 'Show the detail' and up to the top card; they are the first thing people ask for.
- **Note the repeat.** 2021 to 2030 is 辛未, the same as his day pillar (복음). A master would open with that ('a decade of meeting yourself: restlessness, starting again'). The app buries it in a detail line.
- **Weigh the special stars.** Plain text says 'You have a helper sign: people tend to turn up', though 천을귀인 is only counted from the year stem here, which the detail calls secondary; 귀문 and 원진 are 'far apart, so mild'. Drop or soften the weak ones.
- **Links.** 손 없는 날 in the reading should open Good days on Moving. 삼재 should open 'Ways to undo bad luck'. The Korean calendar day should open its festival.
- **Summary card.** 'Korean Saju 신미(辛未) 일주, 신강; 용신 목(木)…' is the first line anyone sees and is pure jargon. Put the plain headline first.
- **'What to do' variety** in Compatibility: one line per topic, not per point.

## 5. Needs Po's decision

1. **토정비결 (the New Year fortune book).** It is **worked out from birth data, not cast**. Korean age and the year give the first number (remainder of 8), the lunar birth month the second (of 6), the lunar birthday the third (of 3), which picks one of 144 readings, each with twelve monthly verses. The same person always gets the same answer in a given year. Worked example: https://www.segye.com/newsView/20060927000592 . So by the letter of Po's line it is allowed. In spirit it is close: it is a book of numbered fortunes built on hexagram-like figures (괘), a cousin of the I Ching that Po removed. My advice: allow it as a once-a-year New Year page, in our own plain words, because it is the best-known New Year custom in Korea. Size L (144 readings, two languages, a public-domain text and checked number tables needed). Not ranked above.
2. **Sun time for Saju.** Korean practice, and the app's own text, count the hour by the sun, about 30 minutes later in Seoul. The app's default follows Bazi (off), so a birth in roughly the first half hour of a two-hour block gets a different hour from a Korean app's: about one Seoul birth in four. Today and Good days already shift the hours, so the app disagrees with itself. I recommend switching it on by default for Saju and telling people whose hour changes. The test person's hour stays 巳 either way.
3. **Changing the 용신 rule (E1)** will change some people's useful element, colours and year verdicts. I recommend it, with a line in the update notes.

## What I did not check
- The second person's reading, and the Thai text beyond one read-through of the Saju page.
- Every cell of the 궁통보감 table: I checked only a handful of rows against the Wikisource text.
- The export file itself: I read the options and the code only.
- Births during Korea's UTC+8:30 years and summer time.
- Most Korean web sources were read through search summaries; the pages marked opened, and the 토정비결 and 생기복덕 pages, were read directly. Open each one before writing content.

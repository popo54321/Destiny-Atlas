# Thai astrology (โหราศาสตร์ไทย): audit, 22 December 2026

## 1. Verdict
The calculation base is strong: สุริยยาตร์ planets, the lunar calendar, the ten standings, planet pairs, ยามอัฐกาล order, ทักษา and มหาทักษา all came out right for the test person (Friday, ขึ้น 5 ค่ำ เดือน 5, ลัคนาพฤษภ 28°, Moon อุจ in the first house, now in ดาวจันทร์เสวย, ดาวเสาร์แทรก). What sits on top is a list of parts, not a consultation: nobody is told about their partner, work, money or health as a subject, and the Year ahead never says whether anything is good or bad. Two rules feed people wrong answers (the rising sign for births outside Thailand, and one year in nine of ทักษาจร), and this year every Monday is shown as both the best and the worst day. The Thai is grammatical and mostly clear, but several plain-mode headings read as translated English, and years jump between พ.ศ. and ค.ศ.

| Page | Score /10 |
|---|---|
| Reading | 6 |
| Calendar | 7 |
| Today | 6 |
| Good days | 7 |
| Year ahead | 3 |
| Compatibility | 5 |
| Lucky colours and numbers | 7 |
| Lucky names (by ทักษา) | 8 |
| Charms and bracelet (birthday link only) | 6 (stone list and lucky-colour data; bracelet screen not opened) |
| Places to pray / Signs / Festivals (astrology links only) | 4 |
| Export | 7 (code read only) |
| Thai language | 7 |

## 2. Errors and contradictions

1. **Rising sign wrong for births far from Thailand. Confirmed.** `src/arts/thai/thai.ts:147` calls `S.natalChart({ at, sunrise })` with no rising-time table, so the library uses อันโตนาทีสามัญ, the Thai-latitude table, everywhere. The library's README says to pass a `table` for other latitudes. The second test person (London 1987) is given มิถุน 27°; the astronomical sidereal ascendant, which the app's own Vedic code gives, is กรกฎ 13.7°. Over 150 sample births per city the Thai and Vedic rising signs disagree: Bangkok 23%, Chiang Mai 19%, New York 27%, Shanghai 27%, London 41%, Sydney 61%. The Bangkok share is a school difference (traditional table against modern astronomy); the excess in London and Sydney is the fixed table. Houses, ตนุเศษ, directions, transits and the ลัคนา line in Compatibility all follow from it. Fix: a rising-time table worked out for the birth latitude, or outside Thailand the astronomical ascendant, with a note.
2. **ทักษาจร landing on the centre is read as Rahu; it should be Jupiter. Confirmed.** `src/arts/thai/reading.ts:194` `landed === 9 ? 8 : landed`. The library's own `planet` field gives 5 (its source: ตำราพื้นฐาน p. 28-29, โคลวิถี p. 82-83), and อ.แอน says the same: "นับแล้วตกตากลาง ๙ ให้ใช้ดาวพฤหัสเป็นบริวาร" (https://sana-anong5.blogspot.com/2015/11/blog-post_49.html). It hits one year in nine for everyone. Reproduced: the test person at running age 39 is told "ambition and risk, sudden gains and losses" where the rule gives growth and protection. Fix: use `c.taksaYear.planet`.
3. **ฤกษ์ number is one too high. Confirmed.** `src/arts/thai/words.th.ts:433` and `words.ts:181` print `n.index + 1`, but the library's index already starts at 1. The test person's โรหิณี shows as "ฤกษ์ที่ 5"; it is the 4th. Someone born in เรวตี is told "28 of 27".
4. **ตนุเศษ explained as a health planet. Confirmed against the source found.** `plainView.ts` `wellPlanet` ("ดาวที่ดูแลสุขภาพของคุณ", "Planet that keeps you well"), the chart legend, and `words.th.ts` / `words.ts` `tanusesh` ("อะไรช่วยให้คุณสบายดี"). ตนุเศษ is the inner self: "นิสัย ความรู้สึก และสิ่งที่ใจปรารถนา" (https://maau.app/learn/tanuset; the pages found through search say the same: จิตใจ สันดาน และความปรารถนา). It should read "ใจจริงของคุณ" / "What you want deep down". The number itself (4, Mercury) is right.
5. **Every Monday until 15 April 2027 is both วันธงชัย and วันโลกาวินาศ, and the app shows both without choosing. Confirmed.** The two really do coincide in จ.ศ. 1388 (Amarin TV and https://horoverse.org/auspicious/2026-09/business/, which marks those Mondays "ควรเลี่ยง"). `goodDays.ts` adds 3 points and blocks the day. The Calendar (`thaiDays.ts` `dayScore`: +2 −3 = −1) calls the same Monday ordinary, adds a green "ดีกับคุณ", and prints "วันดีที่สุดของปี" next to "วันร้ายที่สุดของปี". It comes back every seven years. Fix: when both fall together, one line: "วันนี้ตำราให้ทั้งดีและร้าย ถือข้างร้ายไว้ก่อน งดงานมงคล", in both places.
6. **The home page and Today contradict each other. Confirmed.** With "What to see" on Thai astrology, on 22 December 2026 the home page says "ควรเลี่ยง วันนี้ไม่เหมาะ…" and Today says "ดีมาก… ทำวันนี้ได้เลย". `src/pages/today/TodayLine.tsx` combines every art and never reads the choice. `src/pages/today/DayLuck.tsx` has the same gap: Today's lucky colours list Chinese, Hindu and numerology colours to a reader who chose Thai only, and the lifelong colour list on Readings does too.
7. **April's กาลโยค line is last year's for the whole month. Confirmed.** `ThaiCalendar.tsx`: `const kalayok = days[0]?.rules.kalayok`. In April 2027 the heading says ธงชัย Monday, while from the 16th the cells use Thursday. Show both sets, "ถึง 15 เม.ย." and "ตั้งแต่ 16 เม.ย.". The English line calls 16 April "Songkran"; that is วันเถลิงศก, and Songkran starts on the 13th.
8. **ทลิทโทฤกษ์ is marked harsh for the very things it is for. Confirmed.** `goodDays.ts:46` `BAD_REUK` counts ทลิทโท, โจโร and เพชฌฆาต against every purpose. Two sources give ทลิทโท for "การขอหมั้น ขอแต่งงาน ทวงหนี้ กู้ยืม ร้องทุกข์" and job applications (https://www.komchadluek.net/amulet/518448, https://atime.live/chillon/templeandmutelu/2565). So taking a loan, collecting a debt, proposing and applying for a job lose points on the right days. The first source gives โจโร for short, risky, competitive tasks and เพชฌฆาต for decisive rulings; the second gives เพชฌฆาต for court dates.
9. **People whose กาลกิณี is Rahu are never warned. Confirmed by code.** Calendar days only use planets 1 to 7 (`thaiDays.ts` `dayPlanetOf`). For Friday-born people (the test person) the unlucky "day" is Wednesday night, 18:00 to 06:00. The Calendar promises "ขอบสีแดงคือวันกาลกิณี" and no red edge ever appears; Good days never warns either. The same gap hides the ศรี time of Wednesday-daytime people, although the reading tells them Wednesday night is their day to ask for money.
10. **Monday with Thursday in Compatibility.** The pair is both คู่ศัตรู and คู่ธาตุ, so the page can say "ขัดกัน" and "ทำงานด้วยกันได้ง่าย" as separate lines (`match.ts`). Correct by the text, confusing to read. Merge into one sentence.
11. **Facing directions for desk and shopfront. Likely.** `words.th.ts` `advice.dirs` says "คนไทยใช้ทิศเหล่านี้วางโต๊ะทำงาน ประตู หรือหน้าร้าน". The library's source uses these directions for where a matter lies (where a partner or a journey is), not which way to sit. Reword or source it.

School differences, not errors: อันโตนาทีสามัญ against modern astronomy inside Thailand; กุมภ์ ruled by Saturn or Rahu; the Thai year animal changing at เดือน 5 (see improvement 6).

## 3. What to add, ranked

1. **ดวงรายเรื่อง: partner, work, money, health, children (L).** Reading. Each topic joins the house, its lord, planets in it and the natural planet, and ends with what to do. Test person: "คู่ครอง: ราหูเป็นอุจอยู่ภพปัตนิ และเจ้าเรือนคู่ (อังคาร) ไปอยู่ภพลาภะ คู่มักมาจากเพื่อนหรือวงสังคม ต่างถิ่นหรือต่างแบบกับคุณ อย่ารีบตัดสินใจเพราะหลงเสน่ห์". This is what people come to a โหร for. For women use the husband's planet too: the reading only gives "ภรรยาสำหรับผู้ชาย". Code: `reading.ts`, `topics.ts`, words files. Source: กลวิธีพิจารณาดวงชาตา (2508); ordinary house-lord method. Confidence high on method; exact lines need sources.
2. **A real Year ahead (L).** Year card first: อายุย่าง, ดาวเสวย and ดาวแทรก, ทักษาจร with this year's ศรี and กาลกิณี, and Jupiter, Saturn and Rahu moving sign, then a good, mixed or careful mark per month. Test person: "อายุย่าง 33 ปีนี้พุธเป็นบริวารจร ศรีของปีอยู่ที่ราหู กาลกิณีของปีอยู่ที่อังคาร งานเอกสารกับการค้าเด่น เรื่องใจร้อนกับอุบัติเหตุต้องระวัง". The data is already worked out (`taksaYear.places`, `S.ingresses`, and `S.solarReturn` / `S.anuTaksaYear`, unused in the reading). Today all 12 months say "ไม่ให้คะแนน" and "มีความเคลื่อนไหว". Marks can come from the transit planet's nature, its standing and its pair with the natal planet. Code: `yearAhead.ts`, `yearAheadWords*`. Confidence high.
3. **Birthday card: พระประจำวันเกิด, prayer and กำลังวัน (S/M).** Nothing in the app names the person's birthday Buddha (grep found only Shwedagon's birthday posts). Test person: "คนเกิดวันศุกร์ พระประจำวันคือปางรำพึง กำลังวัน 21". Eight images, with ปางป่าเลไลยก์ for Wednesday night. Place on Reading, with links from Places to pray and Today. Sources: https://www.silpa-mag.com/?p=141009, https://www.thairath.co.th/horoscope/belief/2581715, https://www.pptvhd36.com/news/ไลฟ์สไตล์/190032. Confidence high for the images; chant counts differ, so quote one source.
4. **Years people worry about: เบญจเพส, ตกราหู and changes of ดาวเสวยอายุ, with what to do (M).** Neither word exists as advice in the app. Test person: "ย่าง 33 พ้นเบญจเพสแล้ว ดาวเสวยเปลี่ยนครั้งต่อไปตอนอายุ 42 (15 เม.ย. 2579) เป็นอังคาร คนนิยมทำบุญ บังสุกุล หรือถวายสังฆทานก่อนเปลี่ยน". Link to the existing temples and "22 ways to undo bad luck". Year ahead and Life periods. Source for เบญจเพส ages and customs: https://www.wongnai.com/articles/crucial-age-of-twenty-five. Confidence high.
5. **พรหมชาติ yearly wheel (S).** Twelve pictures (เจดีย์, ฉัตรเงิน, คนคอขาด, เรือนหลวง, ปราสาท, ราหู, ฉัตรทอง, เทวดาขี่เต่า, คนต้องขื่อคา, พ่อมด, แม่มด, นาคราช), counted by running age, men one way and women the other. Test person, male, ย่าง 33: คนต้องขื่อคา, a careful year. It circulates every New Year. Worked out from the birth date, so no casting. Sources: https://thethaiger.com/th/news/810996/, https://www.thairath.co.th/horoscope/belief/2850615. Confidence high on order; count the ages, do not copy a published list.
6. **นาคสมพงษ์ and a fuller สมพงษ์ (M).** Compatibility. Two nāgas, men counted from the head and women from the tail by birth-year animal, with head, middle or tail and same or different nāga. Test pair: จอ (11) male lands on 11, tail of nāga 2; เถาะ (4) female lands on 9, tail of nāga 1; different tails, which the sources read as a pair that may part, so give it gently with a way to ease it. Add ลัคนา, Moon and คู่ธาตุ of each chart and the ปัตนิ lord. Now the Thai match rests on four points. Sources: https://horoscope.mthai.com/horoscope/9678.html, https://www.mokkalana.com/1387/. Confidence medium-high; check the seat numbers against a printed ตำราพรหมชาติ.
7. **Newspaper colour table beside the personal one (S).** When a person is chosen, Today hides the daily table (`thaiDayLuck`) that Thais see everywhere. On a Tuesday the common table gives เดช purple, while the app gives this person yellow and then says to skip it. Show "สีวันอังคารของทุกคน" and "ปรับตามวันเกิดคุณ" together, and say which wins. Code: `lucky.ts`, already written. Confidence high.
8. **ลัคนา close to a sign border (S).** Test person at 28°: born at 09:38 instead of 09:31 he is ลัคนามิถุน and the whole reading, ตนุเศษ included, changes. Nothing warns him. Show "ลัคนาอยู่ท้ายราศี เวลาเกิดคลาดไป 7 นาทีดวงก็เปลี่ยน ลองอ่านทั้งสองแบบ" with both descriptions. Code: `thaiChart`, `ThaiView.tsx`. Reproduced. Confidence high.
9. **เลข ๗ ตัว (M).** Rows for the weekday, Thai lunar month and year animal, 21 named positions. Popular, needs no birth time, and the app already has all three inputs. Start with the plain 7-number, 4-row form. Sources: http://seehorasat.blogspot.com/2009/06/7.html, https://www.horawej.com/_m/article/content/content.php?aid=538960899. Confidence medium: sources use different month numbering, so settle one book first.
10. **Full กาลโยค: ยาม as well as weekday (S/M).** This year ยามธงชัย is the third watch, 09:00-10:30 and 21:00-22:30 (horoverse.org above). It would sharpen best times. Needs a sourced formula for ยาม, ราศี, ดิถี and ฤกษ์.
11. **ดาวย้าย page (S/M).** Jupiter, Saturn and Rahu changes with what they mean for the reader's ลัคนา, plus how people pray (ไหว้พระราหู). Say that dates are by สุริยยาตร์: news sites use modern positions, so dates differ (the app has Jupiter in สิงห์ by สุริยยาตร์ in December 2026).
12. **ปีชงแบบไทย (S).** Thai readers follow ปีชง, but it is only a "how to undo" entry in Signs. Give it a yearly yes or no, labelled as Chinese-Thai, linked from the Thai Year ahead. Coordinate with the Bazi audit.
13. **ดวงพิชัยสงคราม (L).** Real court material (going first or waiting), with little daily use. Last.

## 4. Improve what is there

1. **Stop contradicting inside one paragraph.** Venus is "ประ" ("ได้ผลน้อย") and "อุจจาภิมุข" ("ยิ่งนานยิ่งดี") in consecutive lines. Sun, Moon and Rahu all "แรงที่สุด" although the Sun sits in วินาศ. Weigh standing with house and give one conclusion.
2. **Say what to do.** "มีความเคลื่อนไหว", "ให้วางแผนรอบคอบขึ้นอีกนิด" and the Saturn-in-มีน line repeated in January, March, May, July, September and November should become one entry with one action.
3. **Thai that reads as translated (reader's judgement):**
   - "พลังชีวิตไปทางไหน / พลังชีวิตไหลไปทาง" → "ชีวิตผูกกับเรื่องไหน"
   - "กินพื้นที่ในชีวิตคุณมาก" → "มีผลกับชีวิตคุณมาก"
   - "ด้านต่างๆ ของคุณทำงานร่วมกันอย่างไร" → "นิสัยไหนหนุนกัน นิสัยไหนขัดกัน"
   - "ให้เวลาและพื้นที่กับแต่ละด้านแยกกัน" → "อย่าเอาสองเรื่องนี้มาปนกัน"
   - "ปีนี้เอนไปทางเรื่อง" → "ปีนี้เด่นเรื่อง"
   - "เป็นเจ้าการเรื่อง" → "เป็นตัวแทนเรื่อง"
   - "ราศีมกร" → "ราศีมังกร", the everyday name
   - "ตามใจกิเลส" → "ตามใจตัวเอง"
   - "รายจ่าย และรายได้": drop the space before และ in two-item lists.
4. **Years.** Reading uses พ.ศ.; Year ahead uses "ธันวาคม 2026"; the Thai calendar asks for "ปี ค.ศ." under a พ.ศ. heading; Good days prints 2026-12-22. HANDOVER line 472 says the Thai art uses พ.ศ. Use พ.ศ. in the Thai art's own parts everywhere.
5. **Phones.** The calendar tells people to "ชี้ค้างที่ยาม" (hold the pointer), which a phone cannot do. Print what each watch suits, as Today does.
6. **Year animal.** Someone born in January to early April 1994 is told ปีระกา while most Thais would say จอ. Add one line on when the Thai year turns (`ThaiView.tsx`).
7. **Small display slips.** "โหราศาสตร์ไทย โหราศาสตร์ไทย" twice in a row; "(ดาวศุกร์ (๖))"; "สำหรับTester" and "ของTester" without a space.
8. **Links.** From กาลกิณี letters in the reading straight to Lucky names; from lucky colours to the bracelet; from ดาวเสวยอายุ to the temples for that planet.

## 5. Needs Po's decision
- Births abroad: keep the traditional method with a latitude table, or use the astronomical ascendant outside Thailand?
- Which colours lead on Today: the common daily table or the personal one?
- เซียมซี and any cast ฤกษ์ or ยามสามตา question reading are close to the removed fortune-telling; not in the list above.
- พรหมชาติ wheel: some pictures are frightening (คนคอขาด). Show the names as they are, softened by the text?

## Not checked
Export was read in code, not run. The bracelet screen, printing and the Android app were not opened. ดิถี tables were not compared with a printed book. พระประจำวัน pairings for Monday, Friday and Saturday, and the นาคสมพงษ์ seats, come from tradition and search summaries, so open a source before writing them. Search results, not full pages, back items 4, 6 and part of 9.

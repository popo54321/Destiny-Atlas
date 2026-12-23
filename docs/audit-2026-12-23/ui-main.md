# ui-main: how the main pages look, last audit

Built app at localhost:4391, Chromium, clock 23 Dec 2026 about 08:12 Bangkok. Main test person: 15 Apr 1994 09:31 male, no name; second "นิด/Nid" 2 Aug 1996 20:15. Paths are under `wt/audit`. Screenshots and scripts: `audit/ui-main/` (`cap.cjs` pages, `sheets.cjs` panels, `x1.cjs` taps, `best.cjs` calendar).
"Really bad" = bug-high. Everything else is small.

## A. Wrong or contradictory statements

| id | severity | file:line | what | fix | risk | size |
|---|---|---|---|---|---|---|
| A1 | bug-high | `src/pages/calendar/PlainMonth.tsx:81,219`; `src/planner/month.ts:97` | Calendar "Best days this month" ignores the dots drawn above it. Thai, everything combined, Dec 2026 lists 4, 6, 7, 16, 28: the dots are mixed, red, red, split, red. None is green. The 7-day list on Today also calls 28 Dec "ต้องระวัง". Chinese alone disagrees too: 4 and 7 Dec are listed but their cells are labelled "Needs care". Cause: the list uses only the Bazi `verdict` + day officer, first 5 by date; the dots use the Today engine. Without Bazi, the page already takes the list from the dots (`goodDays`, line 97) | Use the dot-based list always, and keep the Bazi "theme" text beside a day where there is one. Check `PrintYear` / planner for the same `bestDays` use | Changes the days shown; tests and snapshots of the page | S |
| A2 | bug-high | `src/pages/match/words.th.ts:11-28`; `src/match/match.ts` (overall row); `src/core/agree/types.ts:36` | Compatibility says "ศาสตร์ส่วนใหญ่ว่าคู่นี้เข้ากันดี" (most arts say good), and in the next sentence "4 จาก 9 ศาสตร์", average 55, with "60 ขึ้นไปถือว่าดี" below. Under Why, the overall row shows 👎 from 3 of 5 traditions with the badge ดี. English says "On the whole", which is softer. Cause: the headline is the weighted tradition average, good from 0.1 up | Thai: say "โดยรวม", not "ศาสตร์ส่วนใหญ่" (all good* and hard* lines). The cut-offs were calibrated for days, not couples; don't change them in a clean-up | Text only | S |
| A3 | bug-high | `src/arts/javabali/words.ts:230-231`, `words.th.ts:224` (used in `javabali/goodDays.ts:19`) | Good days, English, every art combined: the card for Monday 11 January 2027 says "Today is Monday Pon in Java and Bali." Same on 14 and 20 January | "This day is…", "วันนั้นตรงกับ…" or no word for the day at all. The Tibetan texts have the same wording: `src/arts/tibetan/words.ts:167-175` ("Today is very good for…"), not seen on a future day but the code path is the same `ArtDay` | Text, snapshots | S |
| A4 | bug-high | `src/pages/gooddays/ArtPicker.tsx:25-48`, `choices.ts:42-49` | Good days, Adjust, choice "all" (first nine) + combined: buttons ซูกูโย, พม่า, ทิเบต, ชวาและบาหลี are offered but do nothing. A tap leaves "ทุกตำรารวมกัน" selected (reproduced for all four). The East Asia button says "ทั้ง 6 ศาสตร์" and reads 5 | Show only arts in the header's choice (`inLens`) and count those | Low | S |
| A5 | bug-low | `src/pages/match/words.ts:52`, `words.th.ts:51` | "How the scores work" says overall is good "when clearly more arts lean that way, by at least a third of them". That is the old rule. The engine averages by tradition | Describe the present rule in plain words | Text | S |
| A6 | bug-low | `src/shared/agree/AgreeBlock.tsx:129,182`; `src/core/agree/words*.ts` `agreeCount`; `gooddays/BestDays.tsx:41`, `DayCard.tsx:47` | "ดีมาก … 1 ใน 5 ตำราเห็นตรงกัน" (Very good, 1 of 5 traditions agree). The other four are neutral and left out of the average, but the reader sees a contradiction. On Today, Good days and Year ahead | Say what the rest are: "1 ใน 5 ตำราว่าดี ที่เหลือกลางๆ", or count only traditions with a view | Text, snapshots | S |
| A7 | bug-low | `src/pages/yearahead/YearAheadPage.tsx:162,180` | Year ahead: a closed month says "ดี", and the badge inside says "ดีมาก" (March and April 2027) | Use the five-step word in both | Snapshots | S |
| A8 | bug-low | `src/pages/home/HomePage.tsx:132,152` | Home with "Tomorrow" or "7 days" chosen still has the title "ดวงวันนี้ / Today's luck" and the button "ดูช่วงเวลาดีวันนี้" | Title and button follow the tab, or a title with no day | Low | S |
| A9 | bug-low | `src/pages/calendar/words.th.ts:23` and the legend | Calendar with no person: "จุดสีตอนนี้เป็นดวงทั่วไป" above, and "วันดีของคุณ", "ดวงไทยของคุณ", "เดือนนี้ของคุณ" below | A legend without "ของคุณ" when nobody is entered | Low | S |
| A10 | bug-low | `src/pages/today/EachArtAnswer.tsx` + `javabali/goodDays.ts:24` | Today, arts separate: Java and Bali is "Not marked", then "An ordinary day … fine for everyday things" | No verdict line when the art gives no mark (`noView`) | Low | S |
| A11 | bug-low | Compatibility, arts separate: `MatchPage.tsx:327` | The card has the green edge of a combined "good" though the page says each art answers on its own and shows no combined verdict | Neutral edge when `one` is false | Low | S |
| A12 | bug-low | `src/pages/match/MatchPage.tsx:462`, `words*.ts` | With nobody saved, Compatibility asks for "the second person's details" | "Add two people" when there is no first | Text | S |

## B. Out-of-date text (now 13 arts, 9 cultures)

| id | severity | file:line | what | fix | risk | size |
|---|---|---|---|---|---|---|
| B1 | bug-low | `src/sections/charts/words.th.ts:6` | Home: "ดวงของคุณจาก 9 ศาสตร์" | Drop the number, as the English does | none | S |
| B2 | bug-low | `src/shared/lens/words.ts:37`, `words.th.ts:36` | First question: "the way six cultures do" / "6 ตำรา". The question offers six on purpose (`LensSwitch.tsx:51`), but the sentence is wrong | Drop the number | none | S |
| B3 | bug-low | `src/pages/readings/words.ts:7`, `words.th.ts:6` | "The arts are grouped…" names three families; Burmese, Tibetan, Java and Bali are missing | Add them or don't list | none | S |
| B4 | bug-low | `src/sections/festivals/index.ts:12`; `pages/festivals/words.ts:9`, `words.th.ts:8` | "six traditions / 6 ตำรา". The page also has the rest of the world in a fold | Drop the number | none | S |
| B5 | bug-low | `src/sections/dreams/index.ts:11` | Dreams note names Thai, Chinese and Western only; there are now world dream entries | Reword | none | S |
| B6 | debt-low | `src/shared/lens/words*.ts` `everythingNote`; `LensPanel.tsx:124` | "All six traditions and all nine arts" can no longer show: `HAS_LATER_ARTS` is always true | Remove the word and the branch | Low | S |

## C. Names and English in Thai

| id | severity | file:line | what | fix | risk | size |
|---|---|---|---|---|---|---|
| C1 | bug-high | `src/people/usePerson.ts:58`, `src/pages/match/MatchPage.tsx:105` | "Person 1 กับ นิด" on Compatibility, and 81 times on the page when opened. The line just above says "คนที่ 1". `name` is English on purpose for AI text | Give the page view a label in the page's language; keep `vEn`/`en` as they are. Same cause to be checked on Lucky home | `viewsOf` is cached by name; the English copy must stay English | M |
| C2 | bug-low | `src/people/ProfilePage.tsx:39` | People: "ลบ ไม่มีชื่อ", "ล็อก ไม่มีชื่อ", "Remove Person", while the tab says "คนที่ 1 / Person 1". With two unnamed people you can't tell who is removed (also in the confirm question) | Pass the index | none | S |
| C3 | bug-low | `src/pages/gooddays/SearchControls.tsx:139`, `usePerson.ts:69` | "(คนที่ 1 เกิด 1994-04-15 09:31)": raw date, AD year in a page that uses พ.ศ. | `shortDate` | none | S |
| C4 | bug-low | `src/core/agree/words.th.ts:13`; shown at `AgreeBlock.tsx:188` | "ตะวันตก ว่าดีมาก 👍 Western" on Today, Good days, Year ahead, Compatibility | No native label for Western in Thai | snapshots | S |
| C5 | bug-low | `src/systems/groups.ts` / `regions.ts:180` | "ชวาและบาหลี weton · dewasa": English letters and words nobody knows, in the What to see panel, Good days and Readings | Leave the label out in Thai | snapshots | S |
| C6 | bug-low | People, birth place | Placeholder "Bangkok, Thailand", "ใช้ Bangkok · เขตเวลา Asia/Bangkok" in Thai, though the Today page says กรุงเทพฯ | Use `placeNameIn` and a Thai placeholder | Low | S |
| C7 | bug-low | Readings, Thai culture card (`native: 'ไทย'`) | Heading reads "ศาสตร์ไทย ไทย" | Hide the native name when it repeats the name | snapshots | S |
| C8 | bug-low | `src/shared/lens/words.ts` `artNote.tibetan` | Stray quote at the end: "against this year’’" | Remove | none | S |

## D. Layout

| id | severity | file:line | what | fix | risk | size |
|---|---|---|---|---|---|---|
| D1 | bug-low, but Po's own rule | `src/install/install.css:10` (Home and Settings), `src/pages/match/match.css:77`, `src/pages/home/season.css:9`, People (`ProfilePage.tsx:114-130`) | Buttons under each other with uneven widths: update and download buttons (all widths, both languages); "หาวันแต่งงาน / หาวันย้าย" between two full-width buttons; "See the next 12 months / Check the clash year" (English 390, Thai 360); People: four different widths in English at 360 | One shared rule: a stacked button group has full-width buttons on a phone. The same flex row is written in at least five CSS files | Visual only | S |
| D2 | bug-low | `src/pages/today/RightNowList.tsx`, `.today-arts` grid | "กลางๆ" breaks into "กลาง" and "ๆ" at 390, in Today, Why, "ตอนนี้ในแต่ละศาสตร์" | Wider middle column or no wrap | Low | S |
| D3 | bug-low | `src/pages/readings/readings.css:7,17` | "ตรงไหนที่ตรงกัน", "เทียบกับตำราอื่น" and "ที่มาของศาสตร์" open on a tap but have no arrow (`display: flex` removes it). The first two look like plain text. Other folds have one | Use the shared fold arrow | Visual | S |
| D4 | bug-low | `src/pages/readings/FamilyPage.tsx:51` | A family with one culture shows two near-empty cards in a row, each with "Where it comes from": Burmese / Burmese tradition, also Tibetan, Java and Bali, Western | Skip the family card when it holds one culture | snapshots, "Jump to" ids | S |
| D5 | bug-low | `src/match/types.ts:77` `always`, `MatchPage.tsx:331` | Compatibility, every art: the answer card opens with two Javanese warnings ("This is something to talk about. Nobody should call off a wedding over it…") before any result, so "This" points at nothing | Put `always` lines after the bars, starting with the art's name. They must stay visible (Po's condition for Java) | Test guards the lines | S |
| D6 | bug-low | Calendar grid, `span.mg-label` | Festival names cut in the cells ("แซต…", "เทศกา…", "Winte…"). The full name is in the day panel and in the cell's spoken label | Short names for cells, or a dot | Low | M |
| D7 | bug-low | Calendar, English 390 | "‹ Previous month" wraps to two lines beside a one-line "Next month ›" (fits on Best days by month) | Same button style on both | none | S |
| D8 | bug-low | Tabs, English 360 | "Find a good day for…" takes three lines; the page is then called "Good day finder" and Home says "Good days" | One short name | Text | S |
| D9 | bug-low | Today, lucky colours, `DayLuck.tsx:43` | "ถาม AI" touches the full-width share button above it | A gap | none | S |
| D10 | bug-low | Home hero | "ถาม AI" on the right, main button alone on the left under it | One row, or main button full width | Visual | S |

## Leave alone

- The "all" choice is called "ทั้งหมด" though it holds 9 of 13 arts: deliberate (nobody is signed up for new arts), and the panel says so.
- In "Everything", the boxes under it are empty: a tap starts a new choice (`toggled` in `lens.ts`).
- Good days lists the best score first, so 8 January can stand above 25 December. "Sort by" is in the panel.
- `personLabel` and `usePerson().name` default to English for AI text. Fix the page (C1), not the default.
- Chinese, Korean and Indian names beside the arts are Po's rule.
- "Clear all" in Adjust on Today works, turns into "Show all", and the empty page explains itself.
- The `CUT` numbers were measured over a year of days and approved by Po.

## Not checked

- A real phone and the Android app. In this Chromium the line over ō in "Sukuyō" and "Ōmisoka" sits beside the letter in headings and names; look at it on a phone before changing fonts.
- Lucky home "Person 1" (not in this area; the earlier walk found it).
- Year ahead, Readings and Good days with every fold open: only parts were looked at by eye. Full Readings with all arts open was too tall to photograph.
- 360 and 412: automatic overflow check on all ten pages in Thai (nothing sticks out except D6); by eye only some pages at 360, none at 412.
- One date (23 December 2026) and two birth charts.

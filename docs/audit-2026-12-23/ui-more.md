# ui-more: More pages at 360/390 px, all pages at 768/1280 px

Method: all 20 More pages opened in Thai and English at 360 and 390 px with "Everything, combined" on and every fold open; all 29 pages, folds shut, English at 768 and Thai at 1280. Automatic checks (page too wide, cut, spilling, button rows) on every one; screenshots read by eye for all Thai 360 pages except parts of Pray, Festivals, Dreams, Signs and Settings, all Thai 1280 and English 768 tops. English 360/390 was read as text plus the automatic checks. Scripts and pictures: `audit/ui-more/` (`cap.cjs`, `br.cjs`, `side.cjs`, `s/`).

No page is too wide, nothing sticks out, no script errors, no "same button twice" beyond the intended "Ask AI" per card.

## A. Wrong or out-of-date words

| id | severity | where | what | fix | risk | size |
|---|---|---|---|---|---|---|
| A1 | bug-high | src/arts/javabali/words.ts:230-231, words.th.ts (names, sameName); used by javabali/goodDays.ts:19 | Good days says "Today is Monday Pon in Java and Bali" / "วันนี้คือวันจันทร์ป็อน" on the card of 11 January 2027. Every future best day claims to be today. Seen in both languages. | "This day is ..." / "วันนั้นคือ ..."; keep "today" only if the same line is used on Today | golden snapshots of Good days | 4 lines |
| A2 | bug-high | src/sections/charts/words.th.ts:6 (Home tile, HomePage.tsx:102) | Thai Home says "ดวงของคุณจาก 9 ศาสตร์", directly above nine culture buttons; there are 13 arts. Po asked for "9 ศาสตร์แรก" to go. English has no number. | drop the number, as English does | Home snapshot | 1 line |
| A3 | bug-high | src/pages/festivals/words.ts:9, words.th.ts:8; src/sections/festivals/index.ts:12 (Home tile, both languages) | "The festivals of six traditions" / "6 ตำรา". The same page has a "From the rest of the world (69)" fold. | no number: "from Thailand, its neighbours and the rest of the world" | snapshots | 3 lines |
| A4 | bug-low | src/shared/lens/words.ts:37, words.th.ts:36 (first-launch question) | "reads your fortune the way six cultures do" / "ดูดวงได้ 6 ตำรา"; it is nine. Offering six buttons first is deliberate; the sentence is what is wrong. | reword without a number, point to "More choices" for the rest | lens tests | 2 lines |
| A5 | bug-low | public/manifest.webmanifest description | "your birth chart in nine arts". Shown by browsers when installing. | drop the number | none | 1 line |
| A6 | bug-low | src/pages/compass/words.ts:109 / .th.ts:108 against src/arts/flyingstars/plainView.ts:110, both shown in one fold (CompassPage.tsx:323-327) | "Stand just inside the front doorway", then in small type "stand outside the main door". Contradiction in one fold. | leave out measureNote's first sentence here, or say the same place in both | feng shui reading also uses the note | small |
| A7 | bug-low | src/people/personChart.ts:43-68, chart/formWords*.ts | Birth details, "How does each art count it?", lists the first nine arts only. Sukuyō, Mahabote, Tibetan and Java/Bali are absent, though all are on with Everything. | add a line for them from each art's own day rule | words need the real rules, check HANDOVER | about 10 lines |
| A8 | bug-low | src/pages/dreams/words.ts:8 / .th:7; signs/words.ts:8 / .th:7; house/index.ts:20 | Dreams says three books, but has Korean, Japanese, Greek and others; Signs names six peoples, but has 30 more in a fold; the More row for Lucky home says "Thai and Chinese beliefs" though Vastu, Japanese, Korean and 19 world tips are there. | add "and more from the rest of the world" (as Places to pray does) | snapshots | 5 lines |
| A9 | bug-low | src/pages/export: ExportPage.tsx:161, 200-204; arts/bazi/viewWords*.ts:6 | The page is "Ask AI" (Thai "เอาดวงไปถาม AI") and its first card names Claude, ChatGPT and Gemini; its second card is "Ask Claude about your charts" and the Bazi button "Copy for Claude". Two names for one thing. English More calls the page only "Export". | say AI in both; English "Ask AI about your charts" | words tests, changelog stays | 6 lines |
| A10 | debt-low | src/shared/lens/words.ts:9, .th:8 (`everythingNote`), LensPanel.tsx:124 | "All six traditions and all nine arts" can never show: HAS_LATER_ARTS is always true. | delete the word and the branch | none | 4 lines |
| A11 | debt-low | README.md:3, 24 | "nine traditional arts", lists nine folders. | update | none | 2 lines |

## B. Layout

| id | severity | where | what | fix | risk | size |
|---|---|---|---|---|---|---|
| B1 | bug-high (Po's own complaint) | house/Directions.tsx:98-109 | Lucky home: "ใช้เข็มทิศ" (125 px, outline) with "เปิดผังบ้านของฉัน" (162 px, filled) under it, each in its own paragraph with its note on opposite sides (note above one, below the other). Uneven at every width, 1280 included. | one row of two equal buttons, notes together | low | small |
| B2 | bug-low (Po's own complaint) | people.css:9, 14; dreams.css:19; shelf.css:11; install.css:10; compass.css:4; birth.css:31; chants.css:34 | Rows that wrap at 360/390 leave stacked buttons of different widths. Thai: Birth details (155/146; 156, 144+104, 75), Dreams (162/214), Settings app card (135/207; 232/222/214), Numbers (98+111, 103+100). English: Charms, Compass, Dreams, Numbers, Signs, Birth details, Your birthday, Promises (358x73 over 301x48), Settings. | one shared rule for button rows on phones: two equal columns, or full width when stacked | check each page; do it in one shared class, not eight | medium |
| B3 | bug-low | pages/dreams/DreamsPage.tsx "Does the time of night matter?" and after | (cause: shelf.css:49 `.source-link` is inline-block, 2.75rem tall, top-aligned, used inside a sentence) Source lines don't line up: "จาก" sits higher than its link, and at 360 px the link drops to its own block, leaving ", Thairath (ไทยรัฐ)" alone starting with a comma. | use the shared Sources list, or keep the links inline | none | small |
| B4 | bug-low | app/SideBar.tsx | At 1280x900 the sidebar's list is longer than the window and doesn't follow the page. From More, open Lucky numbers or Settings: the marked item is at y 1101 / 1355 in a 900 px window, so nothing looks selected. | scroll the current item into view inside the sidebar (`block: 'nearest'`) when the tab changes | must not scroll the page | 5 lines |
| B5 | bug-low | yearahead/YearAheadPage.tsx:356, wide.css:84 | The clash-year card is a `<p class="card">`, so the 70ch text limit makes it 640 px wide among 975 px cards. | make it a `<div>` | none | 1 line |
| B6 | bug-low | pages/signs/SignsPage.tsx:44, 275 | "ลางร้าย" (bad sign) and "ลางดี" (good sign) wear the same green pill. On Moves green means good and pink means take care. | give the tags their tone's colour | shared shelf card needs a tone | small |
| B7 | bug-low | intros on Dreams, Places to pray, Chants; Birth details; Settings; Lucky home heading | Thai words split across lines at 360 px: "ของ" as ขอ/ง, "เตรียม" as เต/รียม, "ฮวงจุ้ย" as ฮ/วงจุ้ย (also Settings at 1280), "ไทยกับ" as ไท/ยกับ. This is Chrome's own Thai word list, so Android will likely do the same; iPhone may differ. | a no-break joiner in these words, or small rewording. | search must ignore the joiner; try on a phone | small |
| B8 | bug-low | Match, Good days, Best days by month (all widths); short/ SevenNumbers, LifeGraph, YearWeekdays | "Share as a picture" is a small button above a full-width one on the first three, and full-width above a small right-hand "Ask AI" on the last three. | one width rule for SharePicture | low | small |
| B9 | bug-low | pages/export, period box | "แสดงเวลาตามนาฬิกาของ": first choice stays beside the label, the second drops under it at 360 px. | label on its own line | none | small |
| B10 | bug-low | names/CompareList.tsx:41, dreams folds, Reminders, Wallpaper | Folds with a black triangle in a plain card next to the pink outlined folds, two styles on one page (Numbers). | use the shared Fold | taste-near; do it only with B2 | small |

## C. Seen, for Po to decide

- "Colours of the week elsewhere" sits on Lucky numbers. It is about colours; Wallpaper already uses the same table (HANDOVER J106/J107).
- "Customs only" says Kazakh, Newar and Vietnamese customs are on "Clash year (ปีชง)". They are really the birthday-age customs on that page.
- Thai pages show "weton · dewasa" for Java and Bali (Export, Settings, What to see). It is the art's own word in its own script, but it is English letters to a Thai reader.

## Really bad
A1, A2, A3 and B1. The rest is small.

## Leave alone
- One "Ask AI" per card, and the whole-page one at the foot: by design (J55).
- Card texts ending in "…": the full text opens on tap.
- About the arts narrower than other pages on a computer: reading width.
- Six cultures on the first question: by design; only the sentence is wrong.
- Seollal 7 February against 6 February for Chinese New Year 2027: both right.
- The places-to-pray topics running off the right edge on a phone: a row to swipe.
- "Settings", "Import & export" in the Thai Reminders help: names of Google's own buttons.
- Foreign titles in source lists.

## Not checked
- A real phone, iPhone Safari, the Android app. Dark mode and large system text.
- Detail pages behind the cards (one charm, place, chant, festival, dream), the bracelet maker, mole drawing, compass running, number results, and forms being filled in.
- Pages with nobody saved, with an unknown birth time, or with a single tradition chosen.
- The 1280 px pages in English and the 768 px pages in Thai; folds open at either width.
- At 768, Today and Year ahead were still loading when pictured (busy machine); at 1280 both were fine.

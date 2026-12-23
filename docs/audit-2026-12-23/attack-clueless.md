# attack-clueless: the most clueless customer

Played on http://localhost:4391/ at 390 x 844 (360 x 740 for large text), mostly in Thai. Every finding was seen at least twice, except N8 and N10 (seen once, on the pages named) and N7 (the tap was repeated; that a person means the language is my reading of it). File paths are under `src/`. Scripts and screenshots: `audit/attack-clueless/`.
At Po's request the "anxious person who believes every word" was dropped; nothing here is about how strong a reading sounds.

## Must fix

### A wrong or missing entry is accepted, and the reading looks right (worst class)

| id | sev | where | what happens | smallest fix | risk | size |
|---|---|---|---|---|---|---|
| C1 | bug-high | `chart/engine/places.ts:42` | **No town typed in Thai is ever found.** All 19 Thai spellings tried, such as เชียงใหม่, อุดรธานี, กรุงเทพ, ภูเก็ต and ขอนแก่น, get nothing from the service, because the address always asks `language=en`. The box shows no message, keeps the typed word, and the app goes on using Bangkok (only the small grey line under it says so). Anyone who types in Thai is read as born in Bangkok, including people born abroad. | Ask `language=th` when the query has Thai letters. Checked against the live service: เชียงใหม่, อุดรธานี, กรุงเทพ, ภูเก็ต, นครราชสีมา, ลาว and ลอนดอน all come back. โคราช still finds nothing. | Town names are then saved in Thai; check that text for AI in English reads well with them | 1-2 lines + test |
| C2 | bug-high | `chart/PlaceSearch.tsx` | A place that isn't found (บ้านโนนสะอาด, เชียงไหม่, โคราช) gives no answer at all. The typed word stays in the box, so it looks accepted. Bangkok is used. | One line when the search ends empty: "ไม่เจอเมืองนี้ ลองพิมพ์ชื่อจังหวัด ตอนนี้ยังใช้ Bangkok อยู่" | none | ~6 lines |
| C3 | bug-high | `people/people.ts:103` (`isUnfilled`), `people/ProfilePage.tsx` `onChange` | On a new birth page the first box is the name. **Typing only a name (or tapping only หญิง) turns the example, 1 January 1990, into the person's own birthday.** The "this is only an example" note goes away, and "ดูดวงวันนี้ของ แนน" appears and works. Every page then reads the example's date. | Treat the person as unfilled while the date is still the example's and they haven't pressed "ข้อมูลถูกแล้ว", whatever else was typed | People already saved who really were born on 1 Jan 1990 must not be asked again: mark them `confirmed` once on load | ~8 lines + test |
| C4 | bug-high | `people/people.ts:146` (`updatePerson`) | Date given on Home, then "ใส่เวลาเกิด" and a time typed: the note that the app is *assuming a man born in Bangkok* disappears, though neither was asked. A woman is read as a man for good, and the AI text says "เพศชาย" as a fact. | Keep the note until the sex or the place is touched or "ถูกแล้ว" is pressed; drop only the words about the time. Or, in the new-person form, leave the sex unticked until chosen | `dateOnly` also drives the "date only" lines; give the note its own wording when a time is known | ~10 lines + words |
| C5 | bug-high | `pages/home/HomePage.tsx` | When the saved birth date is half typed or the time is empty (see C6, C8), Home still says **"ดวงวันนี้ของ ยายแดง"** over the general reading that everybody gets. The Today page is honest in the same case ("ดวงทั่วไป ใครดูก็เหมือนกัน"). | On Home, when the person has no chart, drop the name from the heading and show the same "ใส่วันเกิด" line as Today | none | ~5 lines |

### Something is lost without a word

| id | sev | where | what happens | smallest fix | risk | size |
|---|---|---|---|---|---|---|
| C6 | bug-high | `core/ui/DateField.tsx` + `people/ProfilePage.tsx` | Start to retype the year of a saved person ("25"), then leave the page: the **whole birth date is wiped**. Day, month and year are all empty on return. No warning, no undo. | Don't save an unfinished date: keep the last whole date until the new one is whole | The page must show that the date isn't finished yet (C7) | ~5 lines + test |
| C7 | bug-high | `core/ui/DateField.tsx` | A two-digit year (37, 94) or a three-digit one gets no message. On Home the button just stays pale. In **บนไว้ แก้บน**, a promise day of 15 January "70" is saved as "ไม่ได้กำหนดวัน": the date vanishes and no reminder can come. Thai digits (๒๕๓๗) are swallowed and the box stays empty. | One message for every date box when the year has 1-3 digits: "ใส่ปีให้ครบ 4 ตัว เช่น 2537". Turn Thai digits into ordinary ones before filtering. Stop the vow form saving while its date is half typed | none | ~10 lines |

### It breaks

| id | sev | where | what happens | smallest fix | risk | size |
|---|---|---|---|---|---|---|
| C8 | bug-high | `people` form (`chart/ChartForm.tsx:55`) | A birth date after today (typo 2580, a baby due next month) is accepted. **Home, Today and the planet-moves page then stop working**: "หน้านี้เปิดไม่ได้ / on is before birth". Neither ลองใหม่ nor กลับไปใช้ค่าเดิม helps, because the date is the cause and nothing says so. Home is the first page, so the app looks dead. Home's own short form already refuses such dates. | Give this `DateField` the same `max` as `pages/home/QuickStart.tsx`, with the words "วันเกิดยังมาไม่ถึง" | A date already saved or loaded from a file needs the same check | ~4 lines |
| C9 | bug-high | `chart/formState.ts:46` | Untick "ไม่รู้เวลาเกิด" without typing a time (one stray tap): the reading page shows only **"Invalid time value"**, in English. A good Thai message exists but never shows: an empty time gives hour 0 and minute `undefined`, and `Number.isNaN(undefined)` is false. | Test `!f.time` (or `Number.isInteger`) instead | none | 1 line + test |

## Would be nice

| id | sev | where | what happens | smallest fix |
|---|---|---|---|---|
| N1 | bug-low | `app/back.ts`, `App.tsx` | In the browser and on the iPhone home screen, Back with a panel open, or inside an opened dream, prayer or sign, leaves the whole page instead of closing what was opened (from Home it leaves the site). The Android button does this right. | Add a history entry when a panel or an item opens |
| N2 | bug-low | `pages/chants/VowsPage.tsx` | A half-written promise is lost on Back or on a tap in the bottom bar. The dream diary already keeps drafts and says so. | Keep the draft the same way |
| N3 | bug-low | `people/ProfilePage.tsx` | To add the cat, grandma types over her own name and year instead of tapping "+ เพิ่มคน". Every key press is saved; Back doesn't undo; her details are gone. The lock helps only those who know of it. | An "เอาข้อมูลเดิมคืน" link on the page while it stays open |
| N4 | bug-low | `people/ProfilePage.tsx:49` | Opening a wrong file as the people file shows "Unexpected token 'ส' … is not valid JSON". | Catch it and show the existing "ไฟล์นี้ไม่ใช่ไฟล์รายชื่อจากแอปนี้" |
| N5 | bug-low | `people/ProfilePage.tsx` (`personLabel(person)`) | People without a name are "คนที่ 3" at the top, but the buttons and the "delete for good?" question say "ไม่มีชื่อ". With three of them, nobody knows which is going. | Pass the index, as the list does |
| N6 | bug-low | `app/words.th.ts:34` | The app opens in Thai even on an English phone (Po's choice, leave it). In Thai the settings row says only "ภาษา", while the English row helpfully says "Language (ภาษา)". Someone who reads no Thai has only the gear picture. | "ภาษา (Language) …" |
| N7 | bug-low | header pill, Home's "Which tradition do you follow?" | Someone stuck in English sees a button "Thai ไทย" and taps it for the Thai language. It picks the Thai tradition; the app stays English, and the question that might have helped is gone. | A small "ภาษา / Language" link to Settings under that question and in the panel |
| N8 | bug-low | Home, nameless people | With two people without names, Home says only "ดวงวันนี้", so it isn't clear whose it is. Today, Calendar and the 12 months say "คนที่ 2". | Use "ดวงวันนี้ของคนที่ 2" when there is more than one person |
| N9 | bug-low | `chart/chart.css`, header | At about 180% text size on the birth page, the name box pushes the page to 405 px, so the bottom bar starts off the screen. The header pill shrinks to "ไ…" on every page. 130% and 150% are fine. | `max-width: 100%` on the form's boxes; let the pill keep its second line |
| N10 | bug-low | ดวงคู่ | The same person saved twice can be compared with themselves (59 of 100), and the two entries look the same in the list. | One line: "สองคนนี้วันเกิดเดียวกัน แน่ใจว่าไม่ใช่คนเดียวกันนะ" |

## The five people

Taps are worked out from the shortest path that worked, typing not counted. The teenager and the drunk person were also played by a random tapper in both languages.

| who | wanted | got there? | taps | lost, misread, or lost for good |
|---|---|---|---|---|
| Impatient teenager | today's luck, now | Yes, if the year has four digits | 6 | Types "50" for the year, the button stays pale, no reason given (C7). On the birth page types only a nickname and gets the example's fortune as their own; never finds out (C3) |
| Grandmother, very large text | her reading, the cat's, note a promise | Reading yes. Town no, promise date no | 6, then 4 more for the time | เชียงใหม่ not found, read as Bangkok (C1). The promise date is lost (C7). Typed the cat over herself (N3). Read as a man (C4) |
| Reads no English | get back from English | Yes | 3 (☰, last row, ไทย) | Helped by "(ภาษา)". Taps "Thai ไทย" on Home first (N7). Meets English only in the error texts (C8, C9, N4) |
| Reads no Thai | put it in English | Yes, by the ☰ and gear pictures | 3 and a long scroll | No English word on the first screen (N6). |
| Drunk at 2 a.m. | tap everything | Mostly | about 190 random taps in two runs | One raw error, from the "ไม่รู้เวลาเกิด" tick (C9). Year 2580 kills Home (C8). Five taps on "+ เพิ่มคน" make five empty people, each to be deleted one by one |

## Holds up well (leave alone)

- ค.ศ. in a พ.ศ. box and the other way round are both understood, and the other count is shown under the box. 31 February is refused with a clear reason. "พ.ศ. 2537" pasted whole works.
- Dream search answers "เมื่อไหร่จะรวย" and "ฝันเห็นงูกัดเท้า" sensibly. The signs search says plainly that it has nothing and what to try.
- The number checker takes Thai digits, +66, a car plate with its province, and "99/1 หมู่ 3"; words get a prompt, not a score.
- Shared pictures leave out the name and birth date unless ticked. Deleting a person asks first and says it can't be undone. Dream diary drafts are kept.
- Reminders say at the top that the web can't ring by itself. A baby born today works. Unticking every tradition or every art is refused or explained.
- Thai as the first language, and the question about old birth certificates, are deliberate.

## Compactness

Nothing found here that can go; this area only used the app.

## Not checked

- A real phone, the Android app, a screen reader, the phone's own time picker (so AM/PM and noon/midnight mix-ups were not reproduced), and whether a saved calendar file really rings.
- No fix was tried; the fixes come from reading the code. Only C1's was tested, and only against the town service.
- Large text was imitated with the browser's text scaling. C5 was seen in both of its two cases (no date, no time). In N1 the switcher, the lens panel, a sheet and three kinds of opened item were tried.
- Most of the play was in Thai. In English: Home, More, Settings and one random run of 64 taps.
- Learn, wallpaper, compass, house and the monthly good-day pages were opened at most briefly.
- Pasting the AI text into a wrong app.

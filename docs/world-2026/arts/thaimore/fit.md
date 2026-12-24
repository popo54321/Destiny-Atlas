# More Thai rules: where they go in the app

Written 22 December 2026 for J66 by the app expert, from `main` as it was after J56 (`ff102d3` on this branch). A design only: no app code was changed. The rules are in [rules.md](rules.md) and the steps in [calculation.md](calculation.md). Files are named with their functions, because line numbers move.

**What was measured, and how.** In a copy of the app outside the repository I read every day of 2027 with the Thai art, for Po and "London 1987" (the golden files' people) and for nobody. I also drew a rough version of the ยามอุบากอง row and card in Chrome at 360 × 740 px, in both languages.

## 1. In short

| Rule | Place | Score | New key |
|---|---|---|---|
| **1. ยามอุบากอง** | A row on Home's "Your day" card, a card on Today, a line on Good days for trips and a new car | None | None |
| **2. Couples by birth year** | Compatibility, the Thai card, "Partner or marriage" only | None | None |
| **3. Isan วันจม, วันฟู** | Good days, with J57's northern days and one shared setting | Only when switched on | One, shared with J57 |
| **4. Elephant moon rhyme** | Today, a small fold near the end; the Thai calendar's opened day | None | None |
| **5. นางสงกรานต์** | The Songkran page, and one part of Your birthday | None | None |

**Nobody's present answers change.** No grade, order, best time, coloured hour or match score moves for anyone who doesn't switch Isan customs on. All that people see is new lines.

**Size:** five pull requests, about 850 lines of code, 600 of tests and 120 short texts in each language, 48 of them already written in rules.md. No new library, no new Android version.

**One thing to settle before J57 is built:** the name of the shared setting (section 5). A storage key can't be renamed later.

## 2. ยามอุบากอง

### Why it is worth going first

- It needs no birth date. Someone who has just opened the app gets a real answer about now.
- It changes five times by day and five by night, so the page has something new each time it is opened.
- **Every row of the grid holds one box of each mark.** So every day and every night has one best time and one good one. On 182 days of 2027 the general Thai reading says "take care". This gives those days something useful.
- It was visible at once in the test. At 09:20 on 22 December Home told a new Thai reader "วันนี้ไม่มีช่วงดีเหลือแล้ว". The row under it said when the next good time to set out was: 10:48–13:12.

### It gets no score at all

Calculation.md suggests +1 to −1 for trips and meetings. **Leave that out.** Each day's five marks add up to exactly zero with those weights, so a score can't tell one day from another. In the hours it would do harm: `combinedSlots` in `src/pages/today/today.ts` would mix it with ยามอัฐกาล, and the good hours people see now would move.

So the watches never go into `ArtDay.score`, `slots` or `best`, `combinedSlots`, `dayHours`, `dayScore` or the arts' topics.

### Home, inside `YourDay.tsx`

One row, straight after "ช่วงเวลาดี" / "Best hours":

| Now | Thai | English |
|---|---|---|
| In a good time | 🚪 ออกจากบ้าน · ตอนนี้เลย ถึง 13:12 น. | 🚪 Set out · now, until 13:12 |
| Not in one | 🚪 ออกจากบ้าน · 10:48–13:12 น. *ช่วงดีถัดไป* | 🚪 Set out · 10:48–13:12 *the next good time* |

- Never "wait" or "avoid" on Home. The row only says when.
- At 360 px it was one line in Thai (25 px high, 329 px from the top) and two in English (50 px). It is on the first screen on both.
- The times link to Today. Give the link the height of `.yd-link`, 44 px, so the finished row is taller than my rough one.
- It shows when Thai is among the arts the card is reading. If the card is on Chinese only, there is no row. With several arts combined, add the small "(ไทย)" that colours already have.
- It needs nothing from `dayAnswer`. It uses `useClock`, which moves on every 30 seconds.

### Today, a card in `DayReading.tsx`

Directly after the answer card, before the festivals. On a computer it goes in the answer column. New file `src/pages/today/SetOut.tsx`.

```
ออกจากบ้านตอนไหนดี
ตอนนี้: ถ้าไม่รีบ รออีกสักพักค่อยไป (ถึง 10:48 น.)
ช่วงดีถัดไป: 10:48–13:12 น.
[ดี | รอ▮ | ดีที่สุด | เลี่ยง | ธรรมดา]      ← the bar, with a line for now
06:00–08:24   ดี
08:24–10:48   รอได้ก็รอ            ← now, shaded
10:48–13:12   ดีที่สุด
13:12–15:36   เลี่ยงได้ก็เลี่ยง
15:36–18:00   ธรรมดา
มีนัดหรือต้องไปหาหมอ ไปได้เลย ไม่ต้องรอเวลา
▸ คืนนี้ และที่มา
```

- **Size:** 370 px in Thai and 391 px in English, about half a phone screen. Nothing went past the edge at 360 px.
- By day it lists the five day watches, with the night in the fold. From 18:00 it turns round: tonight's five in view, and tomorrow's day in the fold.
- **Colours:** green for the two good marks and the pale gold of an ordinary hour for both "ordinary" and "wait". Only ✕ gets the light red. My test had two reds, and the bar looked like a warning. The words carry the difference, so colour is never the only sign.
- Reuse `.gd-bar`, `.gd-seg` and `.gd-now`. The bar is `aria-hidden`; the list says everything.
- The dots and the cross (●●●●, ✕) go in the fold with the name ยามอุบากอง and the story. **They don't stand alone anywhere.**
- The doctor line is always in view, never in the fold.
- **A tapped day in the Calendar** uses the same component through `DayReading`. It has no "now" line, and it lists the day with its night in the fold.
- If Thai is switched off with Today's own filter, the card goes too.

**Between midnight and 06:00** the watch belongs to the evening before, while the page's date has moved on. Say it: "ก่อน 06:00 น. ยังนับเป็นคืนวันอังคาร" / "Before 06:00 it still counts as Tuesday night".

**Which clock?** Use the phone's own clock and date, never the page's "Times for" place. You leave from where you are. Today's heading says Bangkok time by default, so when the phone's offset differs from the page's, add "ตามเวลาในเครื่องของคุณ" / "By the clock on your phone". For a tapped day the times are clock times and hold anywhere.

### Good days

One line on a day for these eleven purposes, looked up by their own ids and never through `ruleId`: `travel`, `flight`, `boat`, `roadtrip`, `hiking`, `emigrate`, `car`, `vip`, `pitch`, `interview`, `visitfamily`.

- Not `move`, `wedding` or any other ceremony. One teacher says the watches aren't for those. Not `medical`, `checkup`, `visitsick` or `court`: nobody should wait for a lucky hour there.
- **Text:** "ออกเดินทาง: 10:48–13:12 น. ดีที่สุด รองลงมา 06:00–08:24 น." / "Set out: 10:48–13:12 is best, then 06:00–08:24". For `car` it begins "ออกรถ" / "Collect the car". For the four meeting purposes it says "ออกจากบ้าน" / "Leave home".
- It gives the day's two good times. If "waking hours only" is on, a time that starts at 06:00 reads 07:00.
- **On a day graded "avoid"** it begins "ถ้าต้องไปวันนี้" / "If you have to go that day". A good time doesn't rescue the day, and the line mustn't sound as if it did.
- **How:** through `ArtDay.notes`, the field J57 plans, with a new kind `setout`. `thaiDay` fills it. `BestDays.tsx` and `ArtBlock.tsx` draw it. For two people it is the same for both, so it stands once per day.

### Beside ยามอัฐกาล

This is the clash people will see, on the same card. For a trip in 2027, daytime only, Po's best ยามอัฐกาล time comes on 290 days. On 45 of them at least an hour of its hour and a half is in a "wait" or "pick another" watch. For collecting a car it is 108 days of 294.

Say why in one line, only when both times are on screen: "เวลานี้มาจากยามอุบากอง ใช้ดูตอนออกเดินทาง ส่วนเวลาดีที่สุดด้านบนมาจากยามอัฐกาล แบ่งวันคนละแบบ" / "This time is from another old table, used only for setting out. The best time above divides the day differently." On Today the same line goes in the fold. Never average the two or pick a winner.

Suggestion 1 offers a better way: show the time both agree on.

### Ask AI, Export, reminders, calendar files

| Function | What goes in |
|---|---|
| **Ask AI** | Home's row is copied with the card. Today's card gets its own button with `people={[]}`, as it is about nobody, and is also inside the page's own. The fold is copied. Give each mark its words, so no "✕" arrives alone |
| **Export** | One small table of the seven weekdays, once in the file, in `periods` of `src/arts/thai/export.ts`. About 700 characters whatever the number of days. Don't add it to `dayFields`: seven days of all arts is already about 45,000 characters |
| **Reminders** | Nothing. See suggestion 3 |
| **Calendar files** | One line in the notes, for the eleven purposes only: `artLine` in `calendarFile.ts` and `artLines` in `calendarFile.th.ts`. The event's own time stays as it is, and so does its id |
| **Share picture** | Nothing. The time will have passed when the picture is opened |

Nothing in Year ahead, Compatibility, lucky colours or the month grid.

## 3. Couples by birth-year group

### Place

Compatibility, inside the Thai art's card (`ArtCard` in `MatchPage.tsx`), only for `purpose === 'love'`. A small section headed "ปีเกิดของทั้งคู่" / "Your birth years", after "where you rub". The card is under "Why?", as all art cards are.

```
ปีเกิดของทั้งคู่
ปีจอกับปีเถาะ
เริ่มต้นดี เวลามีปัญหาช่วยกันแก้ อย่าหาว่าใครผิด
เป็นความเชื่อเก่า ไม่ต้องล้มงานแต่งเพราะเรื่องนี้
กลุ่มยักษ์ผู้พิทักษ์ · กลุ่มมนุษย์ (สมพงศ์ปีเกิด)      ← small grey
```

About 150 px at 360 px wide, by estimate. No colour, plus sign or mark: the levels A, B and C stay in the code as a comment.

### In the code

- `src/arts/thai/birthYears.ts`: the groups, the 21 pairs, the texts.
- **Give `ArtMatch` its own optional field, `years`, and don't make a `MatchPoint` of it.** `finish`, `topicsOf`, `compare`, `matchAdvice` and `strengths` then never see it, so no score can move. Rules.md allows up to +3 for the best pairs. Leave it out. It would show a number for something we say isn't a verdict.
- **Take the animal from `thaiChart(...)`, never from `S.yearAnimal` directly.** [core/thai.md](../../core/thai.md) wants births before 06:00 to take the animal of the day before, and calculation.md says the calendar date. Whichever the Thai job picks, this then follows the chart.

### Two animals for one birth

The Thai chart changes animal on the first waxing day of month 5, `thaiYearOf` (Your birthday) on 13 April and `chineseYearOf` at Chinese New Year. Of all birth dates from 1930 to 2020, **15% fall in a different group by at least one of the other two rules.** For those, add one line for each other pair: "ถ้านับปีแบบตรุษจีน จะเป็นปีจอกับปีขาล: …" / "If you count from Chinese New Year, it is Dog with Tiger: …". Two extra lines at most, and none when the text would be the same.

**Your birthday stays on 13 April.** Its own text says that is the usual custom for the chedi. On 4.6% of birth dates it names another animal than the Thai chart does. That is so today.

### Beside the Chinese and Korean years

Three of the six Chinese clashes are among the best pairs here: Rat with Horse, Snake with Pig, and Tiger with Monkey. (Rules.md names the first two.) Many Thai readers know ปีชง even if they only read Thai, so show the "read birth years differently" line whenever the pair is a clash, or one of the six harmonies, whatever is chosen in "What to see". Otherwise it goes under Details.

### With nobody saved, or one person

Today the page asks for two people and stops. Two birth years are enough for this rule, so put a small card under that request: two rows of animal buttons (`AnimalButtons` from `src/pages/birth/Buttons.tsx`) and the pair's line. Heading: "รู้แค่ปีเกิดก็ดูได้" / "Only know the birth years?" Nothing is saved. It shows when Thai is chosen.

### Ask AI, Export, reminders, calendar files

- **Ask AI:** copied with the Thai card and with the whole comparison.
- **"Copy for Claude"** (`matchText`): one English line, "Birth years: Dog and Rabbit. … Not counted in the score."
- **Share picture, Export, reminders, calendar files:** nothing. A line about a couple's years shouldn't travel without the sentence that says not to worry.

## 4. The rest of the love pages

Nothing on Readings by subject, `friendsOf` on Clash year, or Good days for two. Old lines about a pair belong on the page where two people chose to look.

## 5. Isan วันจม and วันฟู

### One setting with J57

[lanna/fit.md](../lanna/fit.md) plans a tick box with two month counts and the key `bazi.northern.v1`. Isan has to share it, as a family follows one region. **Change three names before J57 is built:**

| J57's plan | Make it |
|---|---|
| `northern: 'bazi.northern.v1'` | `thaiRegion: 'bazi.thaiRegion.v1'`, holding `chiangmai`, `tailue` or `isan`. No key means off |
| `src/shared/northern/`, `useNorthern` | `src/shared/thaiRegion/`, `useThaiRegion` |
| `NorthernChoice`, a tick box | `RegionChoice`, three buttons: "ไม่นับ" / "Don't count", "ภาคเหนือ" / "Northern", "อีสาน" / "Isan". Under "Northern", the two month counts |

J57 can go out with two buttons, and J66 adds the third. An app that doesn't know `isan` yet reads it as off. If J57 is already out under the old name, keep that key and add the value `isan` to it.

Everything else in lanna/fit.md section 4 holds: the fold under the best days, the card in Settings, `data-no-ask`, and **the five places where kept results need the setting in their key.** Isan adds no sixth.

### What it does

Look up purposes by their own ids. `any` gets nothing.

| Purpose ids | Off | Isan on |
|---|---|---|
| `wedding`, `banquet`, `soninlaw`, `engagement`, `housewarming`, `move`, `groundbreaking`, `firstpillar`, `beam`, `business`, `ordination` | Grey note on วันจม | วันจม: `block`. วันฟู: +1 |
| `car`, `comingofage`, `babyhair`, `spirithouse`, `marriagereg`, `bridalbed` | Grey note on วันจม | Notes only, for both kinds of day |
| Everything else | Nothing | Nothing |

- `merit` is left out on purpose. Rules.md lists merit ceremonies, but in the app that purpose means giving alms, and no page should tell someone to put that off.
- With the setting off, วันฟู isn't mentioned anywhere. Two regions' "choose" and "avoid" on one card would be noise.
- **Pick a region and the other region's notes go away.**
- **Off, both regions on one day:** one line. "เหนือและอีสานเว้นงานมงคลวันนี้ (วันเสีย วันจม)" / "Northern and Isan families keep today free of celebrations (วันเสีย, วันจม)". In 2027 that is 9 days. The north has 93 such days and Isan 53, so 137 days carry a note, for those 17 purposes only.
- วันฟู never lifts a ban: `Tally.block` already wins. On 12 days of 2027 a วันฟู is also a northern วันเสีย, which is why one person can't count both.

**With Isan on**, Po, 2027, Thai alone ("good" is Good or Very good):

| Purpose | Grades that change | Good before, after | Good days that become "avoid" |
|---|---|---|---|
| Wedding | 28 | 67, 65 | 7 |
| Moving house | 28 | 54, 53 | 6 |
| Opening a business | 30 | 70, 73 | 6 |

The first choice stays the same in all three. It is much milder than the north's setting.

**On "any matter"** the grade doesn't move. Love and home on Today are read as an engagement and a move, so those two can. The person asked for that. With several arts combined, the ban goes through the usual rule for firm warnings.

**With nobody saved** it works the same. The days need no birth. **Never beside a birth date.**

### Beside the central rules

When the central books call a วันจม good, use one line for both sides: "ตำรากลางว่าวันนี้ดี แต่ที่อีสานเลี่ยงงานมงคล (วันจม) ถ้าที่บ้านถือ ลองถามผู้ใหญ่ก่อน" / "The central books call this a good day. Isan families skip it for celebrations (วันจม). If yours follows that, ask your elders." The "already booked" line goes at the end of the fold. Call the source "ตำราอีสาน".

### Everywhere else

- **Calendar:** as J57. Setting on: a line under the Thai date in the day panel, and "อีสานเว้นงาน" / "Isan: no events" in the Thai calendar's cell. Off: only inside the Details of `ThaiDayDetail`.
- **Ask AI:** the notes are copied, the setting isn't.
- **Export:** nothing when off. On: `school` says Isan customs are counted, and each day gets the same extra field J57 adds.
- **Reminders:** no new kind. "A good day is coming" follows the setting through the finder. The fault app-fit.md found there, combining arts when the person hasn't, should be fixed first.
- **Calendar files:** off, nothing. On, the reason goes in with the art's other reasons.
- **Second month 8** counts as month 8. Put a comment in the code that no source says so.

## 6. The elephant moon rhyme

### Today

A closed fold, "🐘 ช้างแก้ววันนี้" / "🐘 Today's moon rhyme", after "Why?" and before the lucky colours. Closed it is one 44 px row. Open:

```
ขึ้น 13 ค่ำ
ชนะทั่วแผ่นดิน
วันดีสำหรับเรื่องที่ตั้งใจไว้นาน
ชัยะผาบชมพู · ตำราไชยฤกษ์ คำกลอนเก่าบทหนึ่ง      ← small grey
```

It isn't on Home, where the card already has eight or nine rows.

**Split each text of rules.md in two:** the picture, and what to do. 2027 has 124 lucky elephant days, and the general Thai reading says "take care" on 53 of them (19 have a ban). So:

- **Picture:** always.
- **What to do, on a lucky day:** only when the Thai grade on this page is Fair or better and the day has no ban. Otherwise show the picture alone. Don't explain, and don't write "but".
- **On the other days:** always. Those lines are gentle.

Three texts need care:

- **Day 12** says "พรุ่งนี้เป็นวันดี". Drop that sentence. Day 13 can be a ban day.
- **Day 15** is always a holy day, but the waning 14th of a 29-day month is one too. Use day 15's line when `lunar.holyDay` is true on a 14th.
- **Day 6** says "good for trips". Say "วันดีสำหรับค้าขาย" / "Good for business" and leave trips to the card above, or the two will disagree within one screen.

No drawing in the first version. Days 5, 14 and 15 have no picture line, so they show only the second.

### Thai calendar and the rest

- `ThaiDayDetail`: the picture and the original line, inside Details. No verdict, no cell mark, and `dayScore` stays as it is.
- With nobody saved: the same. The date is the page's own.
- **Ask AI:** copied. **Export, reminders, calendar files, share pictures:** nothing.

## 7. นางสงกรานต์

### The Songkran page

In `FestivalDetail` (`FestivalsPage.tsx`), a part of its own after "When", only for `f.id === 'songkran'`: "นางสงกรานต์ปี 2570" / "The Songkran lady of 2027".

```
มณฑาเทวี
นั่งมาบนหลังลา ทัดดอกจำปา
ดวงอาทิตย์ย้ายเข้าราศีเมษวันพุธที่ 14 เม.ย. ราว 16:55 น. (ตามการคำนวณ)
วันหยุดเริ่ม 13 เมษายนทุกปี แต่ตามตำราดวงอาทิตย์ย้ายราศีวันที่ 13 หรือ 14
[ดูนางสงกรานต์ปีที่คุณเกิด]                      ← opens Your birthday
```

- It follows the page's year. About 200 px high at 360 px, by estimate.
- **It sits right under a line that seems to disagree** ("the 13th is the great Songkran day"). The holiday line is therefore always in view.
- Calculated years say "ตามการคำนวณ" / "calculated", and the pose is left out when calculation.md says so. Palace years say "ตามประกาศสงกรานต์" / "from the palace's notice".
- She needs no person, so everyone sees the same.
- Leave out rain, crops, omens, weapons and food. Add "มีเจ็ดนาง ผลัดกันมาตามวัน" / "Seven sisters take turns, by the weekday".

### Your birthday

In `BirthdayPage.tsx`, a part after the chedi: "นางสงกรานต์ตอนคุณเกิด" / "Your Songkran lady". For the test person, born 15 April 1994: มณฑาเทวี, of Songkran 2537.

- **"คนละเรื่องกับวันเกิดของคุณ" / "This isn't your weekday of birth"** must be the second line. The whole page is about the weekday you were born, and she has a weekday of her own.
- **It is the third year change on this page.** Someone born on 10 January 1990 has the lady of 1989. Someone born on 13 April can have the new animal and last year's lady. Say "ปีของเธอเริ่มตอนดวงอาทิตย์ย้ายเข้าราศีเมษ" in the small print.
- Birth on the day itself with no time: show both ladies. With a time, turn it into Thai time first.
- **With nobody saved**, or a weekday picked by hand, there is no year to go by. Offer one box, "เกิดปีไหน" / "Which year were you born?", in whichever year count the app uses. Say that January to mid-April belongs to the year before. This also helps someone looking up a parent.
- For 1948, 1975 and 2006 add "ตามการคำนวณ" / "calculated" until somebody finds the notices.

**No source gives her a character.** The part ends with "ตำราไม่ได้บอกว่าแต่ละนางทำให้คนเกิดปีนั้นเป็นคนยังไง" / "The old books don't say she makes you any kind of person".

### Ask AI, Export, reminders, calendar files

- **Ask AI:** there is none on Festivals today, and that stays. On Your birthday it is copied. The "no character" line goes with it, or an AI will make one up.
- **Export:** nothing, for the same reason.
- **Reminders:** the Songkran notice stays as it is.
- **Calendar files:** in `festivalEvents`, one line in the notes of the three Songkran days: "นางสงกรานต์ปีนี้คือมณฑาเทวี". Event names and ids stay.

## 8. In the code

| File | What |
|---|---|
| `src/arts/thai/ubakong.ts` (new) | `ubakong(weekday)`, `ubakongAt(date, minute)`, `goodToSetOut(date, waking)`, the purpose ids |
| `src/pages/today/SetOut.tsx` (new), `YourDay.tsx`, `DayReading.tsx` | The row and the card |
| `src/calendar/gooddays/types.ts` | `ArtDay.notes`, if J57 hasn't added it. Kinds `setout` and `isan` |
| `src/arts/thai/goodDays.ts` and its word files | Fill the notes; with Isan on, `block` and `good` |
| `src/arts/thai/birthYears.ts` (new), `match.ts`, `src/match/types.ts`, `match.ts`, `MatchPage.tsx` | `ArtMatch.years` |
| `src/shared/thaiRegion/` | The store and `RegionChoice`, shared with J57 |
| `src/arts/thai/isanDays.ts` (new) | วันจม, วันฟู |
| `src/arts/thai/moonRhyme.ts` (new), `src/pages/today/MoonRhyme.tsx` (new) | The rhyme |
| `src/sections/festivals/songkranLady.ts` (new), `FestivalsPage.tsx`, `BirthdayPage.tsx`, `calendarFile.ts` | The lady, the palace's table, its sources |

- One list of ten watches from 06:00 to 06:00 is enough. The eleven pieces of one calendar day in calculation.md aren't needed.
- Words go in the usual pairs of files, so the plain-words and Thai checks read them.
- Wrap each new call so a failure loses that line and never the Thai reading. The lunar library ends in 2238; the watches have no end.

## 9. Tests

**Golden files.** Some change, because pages gain lines. In the pull request the changes may only be **added lines**: `page-today.html.txt` and `page-match.html.txt`; the `export-*.txt` files (the small table); and `match-london-love.txt` (the new field, one line in the text). **No grade, score, best time or hour may differ.** `today.txt`, `match-tokyo-business.txt` and every `gooddays-*.txt` file must stay letter for letter: none of them reads one of the eleven purposes. Add a small new one for `travel` and `car`.

**Watches**
1. All 35 boxes, day and night, and rows 1 to 8 of calculation.md section 6.
2. Every weekday has each mark once, by day and by night.
3. 05:59, 06:00, 08:24, 17:59, 18:00, 00:00 and 01:12, across a month end and a year end.
4. For every purpose, 60 days and three readers (two people and nobody): score, grade, reasons, warnings, `best`, `slots` and `combinedSlots` are the same with the notes and without.
5. A phone in London at 09:00 gets 09:00's watch and the "your phone's clock" line. A phone in Thailand gets no such line.
6. Home and Today name the same next good time. Neither shows it when Thai isn't chosen.
7. On an "avoid" day the Good days line begins with "If you have to go".
8. The doctor line shows for all five marks. Neither อัปรา nor "unlucky" ever shows.

**Couples**
9. The 144 pairs all give a line; order doesn't matter; two men and two women work.
10. The score, tone and topics of `compare` are the same with `years` and without.
11. Nothing for the other five purposes.
12. Births on 18 and 19 March 2026, in January, and on 10 April: the extra lines and their count.
13. Words that must never show: เลิก, พลัดพราก, ตาย, หึงหวงกัน, "bad match", "divorce".

**Isan**
14. August 2022: วันจม on 1, 8, 15, 22 and 30, วันฟู on 4, 11, 18 and 25.
15. Off changes no score. On changes only the eleven purposes, and `any` never.
16. Switching off, northern and Isan on open pages changes Good days, Today, Calendar and reminders at once.
17. With a region chosen, no line from the other region shows anywhere.
18. An unknown saved value reads as off. `store.test.ts` gets the new key.

**Rhyme and lady**
19. No advice line on a lucky day that is graded "avoid" or has a ban, over all of 2027. Day 14 of a 29-day month.
20. The palace's 20 years, 1864, and births on 10 January and 20 April 1990 and 15 April 1994.
21. Born on the day itself: before, after, and with no time.
22. The Songkran page in 2026 (notice) and 2027 (calculated); one extra line in each of the three calendar events.

**By eye**, web and Android, 360 px, both languages, large phone text: Home and Today by day, at 17:59, 18:01 and 01:00; the Calendar's day panel; printing Good days; Ask AI from each new part.

## 10. The words

Ready in rules.md, to go through the writing check once more: 5 lines for the marks, 21 for couples, 15 for the rhyme (split in two), 7 ladies. The rest, as first versions:

| Text | Thai | English |
|---|---|---|
| Home row | ออกจากบ้าน | Set out |
| Home, now | ตอนนี้เลย ถึง {13:12} น. | now, until {13:12} |
| Home, later | ช่วงดีถัดไป | the next good time |
| Card title | ออกจากบ้านตอนไหนดี | When to set out |
| Card title, another day | ออกจากบ้านตอนไหนดีในวันนั้น | When to set out that day |
| Marks, short | ดีที่สุด · ดี · ธรรมดา · รอได้ก็รอ · เลี่ยงได้ก็เลี่ยง | Best · Good · Ordinary · Wait if you can · Pick another |
| Fold | คืนนี้ และที่มา / พรุ่งนี้ และที่มา | Tonight, and where this comes from / Tomorrow, and where this comes from |
| Where it comes from | มาจากยามอุบากอง ตารางเก่าที่คนไทยใช้ดูเวลาออกเดินทาง ดูแค่วันในสัปดาห์กับเวลา ไม่ต้องใช้วันเกิด เล่ากันว่าอุบากองเป็นนายทหารพม่าที่ถูกคุมตัวไว้ที่วัดโพธิ์สมัยรัชกาลที่ 1 แล้วสอนวิธีนี้ให้คนอื่น | This is ยามอุบากอง (yam Ubakong), an old Thai table for choosing when to leave. It goes by the weekday and the clock and needs no birth date. The story goes that Ubakong was a Burmese officer held at Wat Pho in the first reign, who taught it to others there |
| Safety | ดูเวลาแล้วก็ยังต้องขับรถระวังเหมือนเดิม | Whatever the time, drive as carefully as ever |
| Couples, extra year | ถ้านับปีแบบตรุษจีน จะเป็นปี{ก}กับปี{ข} | If you count from Chinese New Year, it is {A} with {B} |
| Couples, no people | รู้แค่ปีเกิดก็ดูได้ เลือกปีของทั้งสองคน | Only know the birth years? Pick one for each of you |
| Region title | ธรรมเนียมของแต่ละภาค | Regional Thai customs |
| Region help | ที่บ้านถือธรรมเนียมภาคไหน เลือกให้แอปนับตามได้ ถ้าไม่เลือก แอปบอกไว้เฉยๆ ไม่คิดคะแนน | If your family follows a region's customs, choose it and the app counts them. Otherwise it only mentions them |
| Rhyme title | ช้างแก้ววันนี้ | Today's moon rhyme |
| Rhyme, small print | จากตำราไชยฤกษ์ คำกลอนเก่าบทหนึ่ง ไม่เกี่ยวกับคะแนนของวัน | From one of the old rhymes. It has no part in the day's rating |
| Lady, 2027 | มณฑาเทวี นั่งมาบนหลังลา ทัดดอกจำปา | Montha Thewi. She sits on a donkey, with a champak flower in her hair |

Approximate length in letters, Thai and English:

| Group | Texts | Length |
|---|---|---|
| Watches | 26 | 850, 950 |
| Couples | 31 | 1,700, 1,900 |
| Isan and the setting | 14 | 700, 850 |
| Rhyme | 30 | 900, 1,000 |
| Lady | 20 | 800, 950 |

Also: a paragraph in `article.ts` and `article.th.ts` for watches, couples and Isan, with the sources; half a sentence in `ART_PLAIN` and `ART_METHOD`; one news item per pull request in `src/install/changelog.ts`.

## 11. Build steps, in order

1. **Watches on Home and Today.** `ubakong.ts` with its tests, the row, the card, Ask AI, the article. *About 260 lines of code, 180 of tests.* It needs nothing else, so it can go out on its own.
2. **Watches on Good days.** `ArtDay.notes`, the line, calendar files, the Export table. Whoever comes first, J57 or this, adds the field. *120 and 110.*
3. **Couples.** The table, `ArtMatch.years`, the section, then the two-year picker. *190 and 110.*
4. **Isan**, after J57. The table, the third button, the notes, the combined line. *120 and 100.*
5. **Rhyme and lady.** They share nothing with the rest, so they can move forward. **The lady has to be out before April 2027.** *160 and 100.*

Each pull request also updates HANDOVER, ROADMAP and the news. Steps 1, 3 and 5 can be built at the same time.

## 12. Where I differ from the others

| File | It says | I suggest | Why |
|---|---|---|---|
| calculation.md, rules.md | Watches count a little for trips | No score | Every day adds up to zero, and the hours would move |
| calculation.md | Eleven pieces of a calendar day | Ten watches from 06:00 | The rule's own day, and easier to read |
| calculation.md | Local clock where the person sets out | The same, taken from the phone | "Times for" on Today offers only Bangkok and the birth place |
| rules.md | Couples up to +3 | 0 | Section 3 |
| rules.md | Merit ceremonies skip วันจม | Only `ordination` | `merit` means alms in the app |
| rules.md | Rhyme as a picture card on Today | A closed fold | Today is long, and this is the least urgent thing on it |
| lanna/fit.md | A tick box and `bazi.northern.v1` | Three buttons and `bazi.thaiRegion.v1` | One setting for both regions |

## 13. Suggestions

These are mine and not part of the job.

1. **Show the time both clocks like.** For a trip, a good ยามอัฐกาล hour and a good watch overlap by half an hour or more in the daytime on 281 of 365 days for Po, and 293 for the other person. The Good days line could then begin "11:00–12:00 น. ดีทั้งสองตำรา" (made-up times). One answer is kinder than two clocks and a note. No source joins them, so the app must say it is our own reading. I'd build it in step 2 if Po agrees.
2. **Say how long is left:** "อีก 40 นาที" beside the current watch. The clock already refreshes.
3. **A reminder people can switch on:** today's best time to set out, as one more line in the daily notice, off by default. It fits the rule of one notice a day.
4. **The Android widget**, if it is built (gap 10 in [thai-users.md](../../core/thai-users.md)): the next good time to set out changes through the day and needs no birth date.
5. **Change "no good time left today"** on Home. A new reader can see it at 09:20. Offer the next good hours, tomorrow's if need be. It is an old fault, and the new row makes it stand out.
6. **The lady in April's front-page card** (gap 6 in thai-users.md), with a picture to share. That is when people look for her.
7. **One drawing of the jewelled elephant** in the mascot's style, the same for all 15 days, if people open the fold.

## For Po to decide

1. The time both clocks like (suggestion 1). My advice: yes, marked as our own reading.
2. Couples with no score at all, even for the best pairs. My advice: yes.
3. One setting for the regions: off, northern or Isan, one at a time. My advice: yes.

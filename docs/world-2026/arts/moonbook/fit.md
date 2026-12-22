# The moon book: where it goes in the app

Written 22 December 2026 by the app expert, for J60 (step B6 in `app-fit.md`), from the code at `f478fcf`. This is a design: no app code was changed. J47 is changing the interface at the same time, so trust the function names over the line numbers.

**What was measured.** The clash figures come from a script run on a copy of the code, using `calculation.md`'s formula and the app's own calendars. The page and the calendar mark were drawn as mock-ups inside that copy at 360 × 740 px, in English and Thai. The words in the mock-ups are drafts.

## 1. In short

1. **One page inside "Short readings"**, with two buttons at the top: **Your birth** and **Today**. Part 1, the medieval moon book, answers first in both.
2. **One mark outside that page:** the 24 unlucky dates on the Calendar's month grid, with a switch that starts off. Nothing else in Calendar changes.
3. **One small link in Dreams.** Everywhere else shows nothing. Today's answer, Good days, reminders and exports never read this art.
4. **The moon number appears only on this page**, always as "the church's old moon count", with a note that it can differ from the real Moon and from Thai and Chinese dates.
5. It needs step A6 (the Short readings page) and nothing else from the groundwork.

## 2. Where I agree and disagree

| Point | `app-fit.md` or `rules.md` | Here |
|---|---|---|
| Kind, main place, the Calendar mark | Short reading; Short readings page; switch starts off | Agreed |
| One entry per art in `SMALL_ARTS`, with one `OriginId` and one question | `app-fit.md`, part 5 | This art belongs to four peoples and answers two questions. Make them lists: `origins` and `answers`. Its ids are `medieval-europe`, `lithuanian`, `latvian` and `ancient-greek` (the last is new) |
| Readings shows the small arts "from the person's chosen cultures" | `app-fit.md`, part 5 | An `OriginId` such as `lithuanian` can't be ticked, so nothing would match. Give each entry a `withCultures` list. For this art it is `['western']` |
| "One quiet line in Good days" for the 24 dates | `rules.md`, part 4 | **I disagree and side with `app-fit.md`: nothing in Good days.** Reasons are in section 5 |
| Moon day 16: "say only that the poem names the day" | `rules.md`, part 3 | Use the same sentence as every other day with no birth line: "The poem names only a few birth days." It is true for everyone. A special sentence for day 16 makes that reader wonder what was left out |
| Copies "from the 11th century" | `rules.md`, Left out | On the card say "copied between the 11th and 15th centuries", because the lines for days 4 and 28 come from 15th-century copies |
| The number "can be a day or two different" from a moon app | `calculation.md`, section 3 | Right for the sky. Against the Thai and Chinese dates already in the app it is usually lower by one or two, and sometimes three (section 4) |

## 3. The page

### How people get there

- **Short readings** (`#short`, built in A6): a row under "Your birth" and a row under "Today". Both open this page, each with its own button already pressed.
- **Readings** (`ReadPage.tsx`, the `read-more` section): one row when Western is in the choice, or with everything chosen. A6 decides how the two small arts shown there are picked.
- **Dreams** and the **Calendar's day panel** link to the Today side.
- Another page opens it through a small handoff file, as `askFestival` in `src/pages/festivals/handoff.ts` does. Android's back button and "← Short readings" both return to the list (`useBackCloses`).

Page name: **European moon book**, Thai **ดูพระจันทร์แบบยุโรปโบราณ**. The master's ตำราวันจันทรคติของยุโรป is correct, but จันทรคติ is a textbook word. It can go in small grey type.

### "Your birth", from top to bottom

Example: 12 August 1990, 12:00, Bangkok.

| Order | What is on screen | Example |
|---|---|---|
| 1 | Back button, title, one line, the two buttons | |
| 2 | **A medieval moon book.** The birth line in large type | **Clever, and good with the land** |
| | How it was found | You were born on day 20 of the church's old moon count. |
| | What the day suits, on every card | The books disagree on what to do on this day. Some name ploughing, school and new clothes. |
| | Fold: "Why it can differ from the Moon you see" | Section 4 |
| 3 | **Lithuania and Latvia.** The line for the moon's phase | **Strong, thoughtful and steady.** The Moon was shrinking when you were born. In Lithuania a family could change this by holding the christening under a growing moon. |
| 4 | **Hesiod, a Greek poet** | **The day a wise person is born** |
| 5 | John Metham's line, always in view | One writer told his own readers not to take any of it as certain. How you live counts for more. |
| 6 | One fold for the whole page: "Where this comes from" | Four short parts, one for each people |

The unlucky dates aren't on this side at all. Nobody should learn here that their birthday is on that list.

### "Today", from top to bottom

Example: 22 December 2026, before sunset.

| Order | What is on screen | Example |
|---|---|---|
| 1 | As above | |
| 2 | **A medieval moon book.** A good day for starting things, a quiet day, or "The old books disagree about today" | **The old books disagree about today.** Day 13 of the church's old moon count. From this evening it is day 14. Some copies suit it to moving house, trade and travel. |
| | Fold: "Last night's dream" | Comes true. (Then the note in section 5, "Dreams") |
| 3 | **Medieval Europe's unlucky dates.** Is today on the list, and if not, the next date | **Today is on the list**, then the notice from `rules.md` and "Never put off a doctor or medicine because of a date." |
| | Switch: "Mark these 24 dates in my calendar" | Off |
| 4 | **Farm days in Lithuania** | **Nearly everything goes well.** The Moon is almost full: a time for planting vegetables, fishing, spinning and weaving. |
| 5 | **Hesiod, a Greek poet** | **Good for planting out.** He says to leave the first sowing for another day. |
| 6 | One line | Your answers on the other pages don't count anything on this one. |
| 7 | Metham's line and "Where this comes from", as above | |

### What it looked like at 360 px

| | English | Thai |
|---|---|---|
| Your birth, whole page | 1,408 px | 1,129 px |
| Today, whole page | 1,764 px | 1,436 px |

- The first answer was in view without scrolling in all four.
- The mock-up had a source fold on every card. One fold for the page takes out two or three rows of about 60 px, so build it that way.
- "Why the Moon in the sky can differ" broke over two lines and pushed the arrow onto its own row. Fold titles here need to stay under about 28 characters in English.
- Use the `h3` and `.small-head` styles in `small.css` and the shelf's cards. Don't use the `.grade` colours: "good" here must not look like the app's own verdict.
- On a computer, two columns of cards are enough.

### Special cases

| Case | What shows |
|---|---|
| No birth details | The page opens on Today. "Your birth" has one button to add them |
| Birth time unknown | The daytime number, then a button: "Born after sunset? Read day 21." Tapping swaps the card. The two are never mixed |
| Birth within 15 minutes of sunset | The chosen number and the same button |
| Moon day 5 | The headline is what the day suits: **A day for good advice and friends**. Same layout, with nothing about a missing line. This is why every card has the "suits" line |
| Hesiod, a day with no birth line | One line instead of a card: "The poem names only a few birth days." About 87% of people will see this |
| Hesiod, days 5, 15 and 25 | The harsh words are about work. Show them on Today, softened to "a day to take care", and never on the birth side |
| Birth just before or after the exact new moon | "The Moon was almost new, and shrinking", or "and growing", with that card |
| No birth time, and the phase changed that day | Both lines, with "The Moon changed that day" |
| After sunset today | The moon number moves on. The unlucky date stays until midnight. "Last night's dream" also keeps the daytime number until midnight |

"Today" uses the place and date that Today uses (`placeOfSaved` in `dayAnswer.ts` and `nowIn`), so the two pages can't be on different dates. `MayaDay.tsx` uses `todayYmd()`, which is always Thai time. Don't copy that here.

## 4. Clashes with moon dates the app already shows

### Where the app shows a moon date

| Place | Code | Its rule |
|---|---|---|
| Calendar grid, Thai | `thai()` in `src/calendar/month/dates.ts` | Thai lunar calendar, ขึ้น and แรม, วันพระ |
| Calendar grid, Chinese, Korean, Japanese | The same file | The month starts on the date of the new moon |
| Calendar grid, Hindu | The same file | The lunar day at sunrise in Bangkok |
| Calendar grid, Western | `western()` in the same file | The real Moon, with "Full moon" and "New moon" on the exact dates |
| Western calendar, reading and Export | `WesternCalendar.tsx`, `reading.ts` and `export.ts` in `src/arts/western/` | The real Moon, in eight equal parts |
| Home and Today: วันพระ and festivals | `holyToday.ts`, `HolyDays.tsx` | The Thai and festival calendars |
| Reminders: วันพระ | `src/reminders/plan.ts` | The Thai calendar |

### How far apart they are

The book's number compared with the lunar date the app shows for the same day (waning days counted on from 15):

| Compared with | Same | 1 lower | 2 lower | 3 lower | 1 higher |
|---|---|---|---|---|---|
| Thai, 2025 to 2044 | 18% | 57% | 24% | 0.5% | 1% |
| Chinese, 2025 to 2044 | 10% | 54% | 34% | 3% | 0 |
| Hindu, 2025 to 2034 | 25% | 55% | 19% | 0.3% | 0.4% |

On the date of the exact full moon in Bangkok, the book's number was 14 or 15 in 93% of months, and 13 or 16 in the rest. So the brief's "a day" is too small once the Thai and Chinese dates are on the same phone. Most of the gap comes from when each calendar starts its month.

**The Lithuanian and Latvian part clashes in a different way.** It uses the real Moon, as Western astrology does, but with other borders. The Western reading says "full moon" from 157.5 to 202.5 degrees and this one from 168 to 192. For about 6% of births Readings will say "born at the full moon" and this page will say growing or shrinking.

### What to do

1. **The number stays on this page.** It isn't in Calendar, Today, Home, notices, pictures or Export. This removes most of the problem.
2. **Always name the count.** Write "day 20 of the church's old moon count" in full. In Thai say วันที่ 20 ของรอบพระจันทร์ ตามวิธีนับของโบสถ์ยุโรป. Never use ขึ้น, แรม or ค่ำ for it, or วันที่ 20 alone, which means the 20th of the month.
3. **No moon picture and no "full moon" beside the number.** The words for the real Moon belong only to the Lithuanian and Latvian card.
4. **The fold says why:** "Medieval churches worked out the Moon from a table, so this number can be a day or two away from the Moon you see. It is usually a day or two behind the Thai or Chinese lunar date. The calendars start their months at different moments. For วันพระ and festivals, use the Calendar page."
5. **For the 6% of births,** add to the Lithuanian and Latvian card: "The Western reading counts a few more nights as full moon."
6. **No other code may use `moonDay`.** Festivals and holy days keep their own calendars. A test checks this.

### Buddhist holy days and festivals

- Over 20 years, 70 of the 480 marked dates (about one in seven) are also วันพระ. A year has between one and six. In 2027 they are **1 January, 1 March and 28 November**.
- Some are great days. Makha Bucha falls on a marked date in 2032, 2037 and 2040, Asanha Bucha in 2032, 2041 and 2042, and Visakha Bucha in 2040.
- **1 January is on the list every year**, and 22 December is often the Chinese winter solstice festival (ten years out of 20). Chinese New Year's shopping day is marked in 2027.

So the mark must never look like the app calling a holy day bad:

- The วันพระ label, the festival name and their colours stay as they are. The mark never takes the label's place.
- In the day panel, holy days and festivals come first and this comes last before "Your day".
- When the day is also วันพระ, or a festival is listed, add: "This is a separate custom from today's holy day or festival." Thai: "เป็นความเชื่อของยุโรปสมัยก่อน ไม่เกี่ยวกับวันพระหรือเทศกาลวันนี้". Check `toThaiLunar(date).holyDay` itself: when Chinese dates are in the grid, the panel's Thai line doesn't say วันพระ.

## 5. Every function in turn

### Readings
**Shown:** one row in the `read-more` section of `ReadPage.tsx`, with Western or everything chosen, opening "Your birth". The seven numbers and the Maya day keep their places.
**Not shown:** anything inside the Western reading, By subject (`SubjectView`), or the main results card (`summaryOf` in `together.ts`). It isn't part of Western astrology.

### Calendar
**Shown, only with the switch on:**

- **The mark** is a grey dotted line under the date number in `Cell` (`PlainMonth.tsx`). A cell is 44 px wide on a 360 px phone, with a dot at the top right, the Chinese clash at the top left and a label at the bottom, so the number is the only free place. In the mock-up it stayed clear of all three, in both languages, on 7 and 22 December 2026. Draw it as an underline or shadow, because a border pushed the small date down 2 px.
- **Not red, and no new dot.** Red already means "a hard day for you".
- **For screen readers,** `said` gets "on medieval Europe's list of unlucky dates".
- **The legend** gets a line: "Dotted line: a date medieval Europe called unlucky. It doesn't change the dots." with a **Turn off** button.
- **The day panel** (`DaySheet.tsx`) gets a short part after the festivals: the notice, the doctor line, and "More about this", which opens the page. It works for a day with the panel beside the month too.

**With the switch off** the Calendar is exactly as it is now, with no hint that the mark exists. The switch is on the page only, because most people who open Calendar won't want it.

**Not shown:** the moon number, good moon days, Hesiod or farm days in any cell. "European" isn't one of the "Dates from" choices (`DATE_CULTURES`). The arts' own calendars (`src/arts/calendars.ts`) have no mark.

### Today
**Nothing.** The page's own Today side is the place for it. A second, vaguer verdict next to the Today answer would confuse people, and an unlucky date with no way to put it right would only worry them. `dayAnswer`, `HolyDays` and the hours are untouched.

### Good days
**Nothing**, in the list, the best days, the reasons, the wedding customs or the calendar file. This goes against one line in `rules.md`. My reasons:

- Good days answers for a named purpose. The 24 dates have no agreed purpose: some copies forbid only medicine, which the app won't repeat.
- Someone choosing a wedding date would see a warning that no rating includes.
- The moon book calls 19 of 30 days good, so it hardly narrows a search.
- `app-fit.md` says small arts and lists of unlucky dates never join, and notes can come later if people ask.

### Year ahead
**Nothing.** No source gives a year or month reading. The Korean book stays the only small art there.

### Compatibility
**Nothing.** No source matches two people. Don't compare two moon days or two phases.

### Dreams
**Shown:** one line at the end of the fold "Does the time of night matter?" (`About` in `DreamsPage.tsx`): "A medieval European book judges dreams by the day of the Moon. See what it says about last night." It opens the page's dream fold.
**Not shown:** on a dream's own page, in "After a bad dream", in the diary, or in the search. "Comes true" beside a nightmare could frighten someone, and the diary is private. Hide the link whenever the page is showing the care note (`care`).

On the moon page, the dream fold always ends: "This is an old belief about dreams in general. A bad dream is only a dream." Beside it is a link to Dreams.

### Lucky colours, numbers and directions
**Nothing.** No source gives any. The day number is not a lucky number: don't label it as one, and don't pass it to `src/lucky/`, the wallpaper or the bracelet. Some Thai readers will be tempted to play it.

### Export
**Nothing**, as for the other small arts. `EXPORT_ARTS`, the worker and the golden files don't change, and neither do the calendar files (`.ics`) from Good days, Today and Festivals.

### About the arts
**No article.** `LearnPage` and its tests expect one article for each full art. The page's own fold holds the history, the sources, and these three general sentences the culture check asks for: old lines about illness, death and crime were left out on every day; some lists were only about the medical treatments of the time; this isn't an ancient Egyptian list.

### All systems (`SystemsPage.tsx`)
**Nothing.** It lists full arts and opens their readings.

### "What to see"
**Nothing to tick.** It never enters `Lens`, `ORDER` or `TRADITIONS`. The "Short readings" row planned in A7 leads to it. Every reader can open the page whatever they chose.

### Home cards
**Nothing.** The "new art" card in `app-fit.md` offers an art to add to the choice, and this one can't be added. It is announced in the update history (`src/install/changelog.ts`).

### Reminders
**Nothing.** No notice that tomorrow is unlucky, and no new entry in `KINDS`. The วันพระ reminder keeps its own calendar.

### Share pictures
**Nothing in the first version.** The pictures from Today, Good days, Compatibility and Dreams must not mention it, even with the Calendar switch on.

### Settings, saved people, web and Android
- One new storage key, `unluckyDates: 'bazi.unluckyDates.v1'`, in `src/core/store/keys.ts`. It isn't in the people file. An older version of the app ignores it.
- The birth-time settings don't apply. HANDOVER's "How each art counts the birth time" needs one new line.
- Web files only, so no new APK and no change to `package.json`. The page has nothing to print or download. Its source links open in the browser, as they do on the Maya day; try one in the Android app.

## 6. Files

| File | What it holds |
|---|---|
| `src/sections/small/moonBook.ts` (new) | `moonDay`, the birth, today and dream days, the sunset rule, the phase groups, Hesiod's day |
| `src/sections/small/moonBookText.ts` (new) | The 30 days, 16 dream lines, phases, Hesiod and sources, in both languages. Loaded with the page |
| `src/calendar/month/unluckyDates.ts` (new) | The 24 dates, the test for a date, and the saved switch. Kept apart so that Calendar doesn't load the book |
| `src/pages/small/MoonBook.tsx` (new) | The page |
| `src/pages/small/moonBookWords.ts`, `.th.ts`, `.types.ts` (new) | The page's fixed words |
| `src/sections/small/registry.ts`, `src/systems/regions.ts` (from A6 and A3) | One entry; the new origin ids |
| `PlainMonth.tsx`, `DaySheet.tsx`, `month.css`, `words*.ts` in `src/pages/calendar/` | The mark, the legend line and the panel part |
| `DreamsPage.tsx`, `words*.ts` in `src/pages/dreams/` | One link |
| `src/core/store/keys.ts`, `src/install/changelog.ts` | One key; one entry |

Reuse `sunTimes` and `moonPhase(date).angle` from `src/astro/ephemeris.ts`, and `chart.utcMillis` for the birth moment. With no birth time that value is noon, so work out both ends of the day as `calculation.md` says.

## 7. Tests

**Sums** (`src/sections/small/moonBook.test.ts`)

1. The published cases 1 to 10 in `calculation.md`, and made-up cases 14 to 28. Case 11 must give 30.
2. Easter from the count, compared with the usual formula, for 1583 to 2299.
3. Hesiod 29 to 32 and the Lithuanian and Latvian phases 36 to 41. The new moon splits at the exact moment.
4. The 24 dates: exactly two a month, 13 July and not 12 July, 26 February in leap years too.
5. Last night's dream keeps its number after sunset, and changes at midnight.

**Text**

6. All 30 days have a "suits" line and a dream line in both languages, and 29 have a birth line.
7. No forbidden words, in either language, in any text, label or tooltip: death, short life, illness, crime, curse, bloodletting, "don't marry", Egyptian outside the one sentence that denies it.
8. Thai text about the number has no ขึ้น, แรม or ค่ำ. English text beside it has no "full moon" or "new moon", except in the fold.

**Page** (`src/pages/small/moonBook.test.tsx`)

9. The answer comes before how it was found, in both languages.
10. Day 5 has the same parts as day 20. Days 6 and 16 use the same Hesiod sentence as day 2 on the birth side.
11. The birth side never mentions the unlucky dates, even for someone born on 22 December.
12. No birth details, no birth time, birth near sunset, and a day when the phase changes.
13. Today: 22 December 2026 before and after sunset, and 23 December after midnight.

**The rest of the app**

14. Calendar with the switch off is the same as before. With it on, December 2026 marks the 7th and 22nd and nothing else.
15. 1 January 2027 keeps its วันพระ and New Year labels, and the panel shows them above the mark with the "separate custom" line.
16. The dots, Today's answer, the Good days list, notices, shared pictures and exports are the same with the switch on and off. No golden file changes.
17. Nothing outside the page and its registry entry imports `moonBook.ts`.
18. The Dreams link is hidden when the care note shows.
19. By eye, at 360 px in both languages: the page, the Calendar mark on a date with a festival label, and the back button in the Android app.

## 8. Text to write

Every line goes through the two writing skills, and the culture reader checks days 3, 5, 16 and 25 first.

| Text | Pieces | English, words | Thai, characters |
|---|---|---|---|
| Title, buttons, Metham's line, small messages | 10 | 90 | 450 |
| Birth lines | 29 | 260 | 1,150 |
| What each day suits | 30 | 420 | 1,800 |
| Three day headings, the counting and sunset lines | 9 | 120 | 600 |
| Dreams, with the closing note | 17 | 180 | 760 |
| Why it can differ from the Moon | 1 | 90 | 420 |
| Lithuania and Latvia, birth | 5 | 90 | 420 |
| Farm days in Lithuania | 7 | 110 | 490 |
| Hesiod, birth and work | about 22 | 260 | 1,180 |
| Unlucky dates, on the page | 5 | 100 | 450 |
| Calendar legend, panel and screen-reader words | 5 | 70 | 320 |
| "Where this comes from", without the links | 4 parts | 300 | 1,400 |
| Rows, Dreams link, update history | 6 | 90 | 420 |
| **Total** | **about 150** | **about 2,200** | **about 9,900** |

**Starting drafts**

| English | Thai |
|---|---|
| Clever, and good with the land | ฉลาด และเก่งเรื่องเพาะปลูก |
| Strong, thoughtful and steady | เข้มแข็ง คิดรอบคอบ และมั่นคง |
| The day a wise person is born | วันที่คนมีปัญญาเกิด |
| The old books disagree about today | วันนี้ตำราเก่าพูดไม่ตรงกัน |
| A quiet day. Finish what you have started. | วันสบายๆ ทำเรื่องที่ค้างไว้ให้เสร็จก็พอ |
| Never put off a doctor or medicine because of a date. | เรื่องหาหมอหรือกินยา อย่าเลื่อนเพราะวันที่ |
| Mark these 24 dates in my calendar | แสดง 24 วันนี้ในปฏิทินของฉัน |
| Dotted line: a date medieval Europe called unlucky. It doesn't change the dots. | เส้นประใต้วันที่ คือวันไม่ดีของยุโรปยุคกลาง ไม่มีผลกับจุดสี |

"Finish what you have started" is the app's advice and not the book's, so it must not be put in the book's mouth.

## 9. Build steps, in order

Start after J47, J54 and A6. Look up the functions named here again first.

1. **Sources and culture.** `sources.md` and `culture.md` settle days 3, 5, 16 and 25, and the master's own English for the Latin and Middle English lines. Nothing is written before that.
2. **The sums and their tests** (`moonBook.ts`, `unluckyDates.ts`).
3. **The text**, English first, then Thai written from the meaning.
4. **The page and its entry** in the Short readings list, with the row on Readings.
5. **The Calendar mark**: key, switch, underline, legend, panel.
6. **The Dreams link.**
7. **Checks** at 360 px, on a computer and in the Android app, in both languages.
8. **Notes in the same pull request:** ROADMAP, HANDOVER (Small arts, and how each art counts the birth time), the table in `docs/world-expansion.md`, and the update history.

It fits in one pull request. If it has to be split, steps 2 to 4 can go live first, with the switch left out until step 5. J61 (the Maya count) can be written at the same time, but both add an entry to `registry.ts`, so merge them one after the other.

**Size:** seven new code files plus tests, about nine files edited, about 2,200 English words and 9,900 Thai characters. The text is the larger part. No answers, golden files or saved choices change.

## 10. My suggestions

These are mine and aren't in the sources or the brief. None is needed for the first version.

1. **"When does this book like…?"** On the Today side, a choice such as moving home, travel or school, with the next three dates from the master's table by subject. It gives that table a use without touching Good days. Leave weddings out, or put them behind "Ask your own tradition first", so it doesn't compete with a real wedding search.
2. **Read another date.** A date box on the Today side, for yesterday's dream or a day being planned.
3. **A picture to share** of the birth line, naming the book on the picture. The birth line only, never a dream or an unlucky date.
4. **Show the reader's own calendar in the fold:** "The Thai calendar calls that day แรม 7 ค่ำ." A real pair of dates explains the difference better than a paragraph.
5. **Put the switch's state in the Calendar's legend only.** If later small arts want marks too, give Calendar one "Extra marks" panel then, and don't add a second kind of underline.
6. **Leave out the "never finished" moon days**, as the master advises. If it is ever added, keep it on this page.
7. **Drop the hunting lines** when writing day 6 and the two quiet or mixed days that have them. Day 26 would then have no job left, so it needs "no job named" wording that day 29 can share.

## For Po to decide

1. **The unlucky dates in Calendar:** a switch that starts off (recommended), or no mark at all.
2. **Good days:** no line there (recommended), or the quiet line the master suggested.
3. **The Thai name:** ดูพระจันทร์แบบยุโรปโบราณ is a suggestion.

# Year lord, day and night, Lot of Spirit: where they go in the app

By the app expert, 22 December 2026. A design: no code was changed. The meanings are in `rules.md`, the sums in `calculation.md`. Where `sources.md` or `culture.md` differ from `rules.md`, this file follows them. What all new arts share is in `../app-fit.md`.

Checked against `main` at `5988a03`: J47 (new page layout), J54, "Ask AI" on every reading (#194) and the automatic birth time (#195) are all in it. The job is **J58** on `main`'s board; older files here call it J56. Trace the function names again before building.

## The answer in short

| Addition | Main place | Also in |
|---|---|---|
| **Year lord**: what this birthday year is about | **Year ahead**, a card of its own above the months | Western reading ("What this year is about"), Readings by subject, the birthday in "Dates to note", main results, Export, print |
| **Day or night birth**: the planet that helps, the planet that teaches patience | **Readings**, a new part of the Western reading | Readings by subject, Export |
| **Lot of Spirit** beside the Part of Fortune | The same new part of the Western reading | Readings by subject (Spirit in work, Fortune in money and health), Export |

- No new art, page, menu entry, setting or stored choice. Nothing to switch on.
- **No birth time or no birth place: none of the three appears anywhere.**
- **No score moves.** The new text sits in fields that the combining code never reads (part 4).
- It needs none of the groundwork in `app-fit.md` part 6. It adds one shared slot that Tibetan will use too.
- Size: three pull requests, about 2,400 English words and 12,000 Thai characters.

### Where I differ from the other files

| File | It says | I suggest | Why |
|---|---|---|---|
| `rules.md` 7 | Put the year card first in Year ahead | Second, right after the answer card | J18: the page answers "which months?" first. The card still comes before every transit |
| `rules.md` 5.3, `culture.md` 3 | Name the planet in the main lines ("Jupiter helps you", ดาวที่ช่วยคุณ) | In Year ahead, yes. In the plain version of the Western reading, say what the planet stands for, and name it under "Show the detail" | `plain.test.ts` bans every planet name and the word "planet" there, and `thai.test.ts` bans ดาว. Those tests hold Po's no-jargon rule, so I'd keep them |
| `rules.md` 7 | Mark a month's transit when it touches the lord **or is made by it** | Only when it touches the lord | In 400 made-up Bangkok births over 2027, using both marks gave 35% of people six or more marked months. A mark that common says nothing |
| `culture.md` 2 | The patience line only "on the person's own reading" | On the Readings page of whoever is chosen in the header, as with every other "you" there. Never in Compatibility, and left out for the second person in an export | The app can't know who is holding the phone |
| `app-fit.md` 5 | Birth time and place needed "for most of it" | For all of it | `calculation.md` 7 |
| `app-fit.md` 5 | A turning date on the birthday | No new date. The birthday is already in the list; its text changes | Two lines for one day would repeat |

## 1. New code, and three traps

| File | What |
|---|---|
| `src/arts/western/yearLord.ts` (new) | `wholeHouse(chart, lon)`, `yearLordOn(chart, date)`, `yearSpans(chart, from, to)`, `lordSigns(…)` for ease and care, `helpers(chart)`, `lots(chart)`, `linesFor(subject, …)`. All return `null` when `chart.asc` or `chart.birth` is missing |
| `src/arts/western/yearLordWords.ts`, `.th.ts`, `.types.ts` (new) | All text. Types in their own file, as the other words files do, so the two languages don't import each other |
| `src/arts/western/western.ts` | `WesternChart` gains `birth`, `spirit`, `risingEdge` and `dayEdge`. New `westernFromChart(chart, houseSystem?)` |
| `src/core/time/age.ts` (new) | `birthdayIn` and `runningAge`, moved from `src/sections/birth/ages.ts`, which goes on exporting them. Sections sit above the arts, so an art shouldn't import from there |
| `src/arts/types.ts`, `src/yearahead/types.ts`, `src/yearahead/yearAhead.ts` | The slot `yearAhead.year` (part 2, Year ahead) |

1. **`WesternChart` doesn't know the birth date.** It holds only the moment in UTC, which can fall on another date. Six places build the chart by hand: `WesternView`, `WesternCalendar` (`useMe`), `western/export.ts` (`natalOf`), `gdPerson`, `Context.western` in `together.ts`, and `western` in `lifePeriods.ts`. If one of them forgets the date, the feature goes missing there with no error. Let all six call `westernFromChart`, as Indian astrology does with `vedicFromChart`.
2. **`planet.house` and `chart.cusps` are wrong for this.** They follow the reader's choice of houses. Only `wholeHouse` may be used. P12 in `calculation.md` catches the mistake.
3. **`withRanks` in `yearAhead.ts` builds a new object** field by field, and `filterYear` calls it. The new `years` field must be passed through both, or the card disappears as soon as someone hides an art.

"Today" is the Bangkok date, through `ymdOf` in `src/yearahead/dates.ts`, so Readings and Year ahead change on the same day.

`risingEdge` needs the rising sign five minutes either side of the birth. Work it out in `westernChart`, the only place with latitude and longitude.

## 2. Function by function

### Readings: the plain version

`westernReading` in `src/arts/western/reading.ts`, drawn by `WesternView` through `ReadingView`. Two new parts, both only when `chart.asc` is known:

| Part | Place | Plain title | Plain text (at most three paragraphs) |
|---|---|---|---|
| `helpers` | After `aspects`, before `love` | "What helps you, and where to take your time" / "อะไรช่วยคุณ และเรื่องไหนควรค่อยๆ ไป" | 1. Born by day or night, what helps most easily, and in which area of life. 2. The area where an easy pace pays off. 3. What tends to come to you, and where your choices count most |
| `year` | After `path`, before `now` | "What this year is about" / "ปีนี้เรื่องไหนเด่น" | 1. The theme and its dates. 2. How it is going well, then the care line if there is one. 3. The second area, and that everyone your age shares the theme |

- `now` is already titled "This year for you" (ปีนี้ของคุณ). Two headings about "this year" would confuse people. Rename its `plainTitle` to **"What this time is like for you" / "ช่วงนี้ของคุณ"**.
- The Part of Fortune moves from `career` to `helpers`. It is only in the full version of `career` today, so nobody loses a plain line.
- Write dates in the text as `2027-04-14`. `yearsFor` then shows them in the reader's own way, พ.ศ. included, while Export keeps AD.
- Limits set by `plainProblems`: three paragraphs, 32 words a sentence, no percentages. In Thai, put a space at least every 160 characters.
- "Ask AI" appears on both parts by itself, because `ReadingView` adds it to each section.

### Readings: the full version

Under "Show the detail", or with "Full detail" chosen:

- **`year`**: "9th house from the rising sign, Aquarius. Lord of the year: Saturn, in the 10th house (Pisces)", the planets born in the year's sign, and "strong here" or "needs more effort here".
- **`helpers`**: the two teams in one sentence, both lots with sign and degree, and the note that one old book has a line saying the opposite.
- **One note on the wheel**, needed for about nine charts in ten: "This part uses an older way of dividing the chart, so a planet may sit in a different area here than on the wheel." The app's test chart shows it. The career part puts Saturn in the 9th house; the year part puts it in the 10th.
- Notes shown only when they apply: born close to sunrise or sunset; rising sign near its edge. For Thai readers also: some Thai astrologers count in nearly the same way, and day and night here may not match พุธกลางวัน and พุธกลางคืน.

The wheel, the planet table and the house choice stay as they are.

### Readings by subject

`western` in `src/systems/subjects.ts` returns `say`. **Don't put the new lines in `say`.** `meetOf` searches those sentences for shared themes, so words such as "saving", "property" or "patience" would change "Where the arts agree and differ".

Add an optional field `also` to `SubjectReading` in `subjects.types.ts`: `Partial<Record<ArtId, string[]>>`. `ArtCard` in `SubjectView.tsx` shows it under the art's answer. At most two lines, the year first:

| Subject | Year line, when the year's area is | Helper or patience line, when that planet is in | Lot |
|---|---|---|---|
| Love | 7, 5 | 7, 5 | Only if one is in 7 or 5 |
| Work | 10, 6, 11 | 10, 6 | Spirit |
| Money | 2, 8 | 2, 8 | Fortune |
| Health | 1, 6 | 1, 6: helper only | Fortune, energy only |
| Family | 4, 3, 5 | 4, 3 | Only if one is in 4 or 3 |

If the area doesn't match, a lord from `rules.md` 4.8 gives one short line instead. If nothing matches, nothing is shown.

**Health** is the odd one: Western says nothing there today and is listed as silent. Leave `arts` and `silent` exactly as they are, so the test in `subjects.test.ts` and the "one answer" logic don't move. When `also.western` has a line, `SubjectView` draws a small Western card and leaves the art out of the "has nothing on this subject" sentence. The doctor line is already on the page. With Western alone, the "Try another subject" line is hidden as well.

### Year ahead

**The slot.** `yearAhead.year?: (p, from, to, w) => ArtYear[]` in `src/arts/types.ts`, the shape the Tibetan plan asks for: art, first and last date, title, summary, and rows with a name, an optional `mark`, text and term. This job comes first, so it adds the slot. Western never fills `mark`. `YearAhead` gets `years?: ArtYear[]`, left out when there are none.

**The card**, drawn by a new `ArtYearFold` in `src/pages/yearahead/`, between `YearCard` and `KoreanBookFold`:

> **What this birthday year is about** · Western: travel and study
>
> Until 14 April 2027
> **Going further: travel, study, people from elsewhere, what you believe.**
> In this old method, each year from birthday to birthday has one main theme and one planet that goes with it.
> *Your planet this year: Saturn.* Slow work lasts. Build, save, look after what you own.
> *Work and your good name come into it too.*
> Everyone your age has the same theme. The planet is what makes it yours.
> This isn't counted in the marks on the months.
>
> ▸ From 15 April 2027: your work and your name

- A `Fold`, open when Western is the only culture chosen and closed otherwise, with the theme in its `note`. That is how the Korean year book works, and the page stays short with nine arts on.
- Twelve months nearly always cross a birthday. The year running now is open, the next one folded under it. If the window starts on a birthday there is one.
- One colour, no stars, no good or bad word. `ToneKey` isn't touched.
- For readers who also have Thai chosen: "Thai and Western astrology count in different ways, so they can name different planets." Thai puts its own ทักษาจร year on the same birthday.
- Give the card `data-ask`, `data-ask-in` and an `<AskAi>`. The page-wide Ask AI then takes it too; the `Fold` needs `eager` for that, as in `SubjectView`.

**Months.** `yearMonth` keeps its marks, topics and order. When one of the three contacts it names touches the lord, add one sentence before `advice`: "This touches the planet of your year, so you may notice it more." The lord is the one on the 15th. That is 19% of months in the 400 test births. `advice` follows the planet that sets the mark, so it doesn't change.

**Dates to note.** `yearEvents` keeps its birthday line. With a year lord, `birthdayText` becomes "A new year of your life starts. The main theme from today: …". Drop "Going by the exact place of the Sun, your year starts on 14 Apr" from that version, since the theme changes on the birthday itself. The exact moment stays in the small note.

**How each art reads the year.** Add to the Western line in `YA_WORDS`: "and, from your birth time and place, what each birthday year is about".

**Print my year.** `PrintYear.tsx` prints both years, unfolded, after "The year at a glance". The same code serves the web and Android.

**Birth time unknown.** There is no `years` and no card. Western still has its months, so `Silent` doesn't list it. Put one line under "How each art reads the year": "Western can also say what your year is about if you add your birth time and place."

### Calendar

**Nothing changes.** The three additions describe a year or a whole life, and the monthly and daily counts were left out (`calculation.md` 8). `WesternCalendar`, `PlainMonth` and `DaySheet` stay as they are.

### Today and the home card

**Nothing changes.** `DayReading`, `YourDay` and `dayAnswer` read `goodDays`. The year theme would be the same line 365 days running. Planetary hours stay too: no source says to favour the hour of the lord of the year.

### Good days

**Nothing changes.** `westernDay` in `goodDays.ts` reads the natal Sun, Moon and rising sign. No opened source uses the year lord or the helper planet to choose a day, and any use would move grades. The two-person search is the same.

### Compatibility

**Nothing changes.** `westernMatch` compares planets, Ascendant and Midheaven. No source here compares two people's year lords or helpers, and `culture.md` keeps the patience planet out of it.

### Lucky colours, numbers and the wallpaper

**Nothing changes.** `westernPerson` in `lucky.ts` gives the colours of the Sun sign and rising sign. "Colours of your year's planet" is tempting, but nothing in `sources.md` supports it. The wallpaper, bracelet, Today's colours and the colour reminder all read that file.

### Life periods

**Nothing changes.** The Western row in `lifePeriods.ts` is the progressed Sun, in stretches of about 30 years. Ninety one-year bars would hide it. The larger method, zodiacal releasing, belongs here later.

### Export

`src/arts/western/export.ts` and `text.ts`, English only, names of planets and houses allowed:

| Where | Added |
|---|---|
| `profile` (also "Copy chart data") | Day or night birth with its helper and patience planet; Part of Fortune; Lot of Spirit, each with sign and whole-sign house |
| `periods` | One line for each birthday year in the range: dates, age, house, sign, lord and where it stands, planets in the sign |
| `reading` | The two new parts, by themselves |
| `school` | "Annual profections and lots use whole-sign houses, whatever the choice above" |

- `westernText(chart, name)` is also what "Copy chart data" copies, so the text changes there too.
- `reading` ignores the `today` it is given. Pass it on, or an export made for another date shows the wrong year.
- `school` gets the person: leave the new sentence out when there is no birth time. With that, a person without one has the same export as before, letter for letter.
- `exportTasks` in `document.ts` marks the second person, so their patience planet is left out.
- Po's profile text is 1,468 characters today, against an estimate of 1,700. Raise `exportSize.profile` to about 2,000 after measuring. `perDay` stays.

### Main results card

`summaryOf` in `src/systems/together.ts`: one more fact, "What this birthday year is about: travel and study, until 14 April 2027". Zi Wei, Indian astrology and numerology already show their year or period there. Use `x.today` for the Western reading as well; it reads the clock now. `westernNotes` doesn't change.

### About the arts and All systems

- `article.ts` and `article.th.ts`. Three paragraphs mention this: the one on timing says profections "has been revived" as something outside the app; the two in "In Holy Moo" list what the app has. Update all three and add a section of about 200 words: the idea, one made-up example, what it can't say.
- Four "words to know": Annual profections, Lord of the year, Day and night births, Lot of Spirit. The `plain` label must differ from the term (`learn/plain.test.ts`).
- Sources: add Firmicus Maternus, *Mathesis* (4th century AD). Valens, Dorotheus and Ptolemy are listed already.
- `systems.ts` and `.th.ts`: one line in `goodAt`, "What each year of your life is about, from one birthday to the next". `limits` already says that an exact time and place are needed.
- `src/learn/articles/combine.ts` and `.th.ts`: one sentence saying the year's theme isn't counted.

### Reminders and share pictures

**Nothing changes.** Reminders are about vows, festivals, holy days, good days and colours (`src/reminders/plan.ts`). The three pictures (Today, Good days, Compatibility) read none of this. See the suggestions.

## 3. What to show

### Birth time unknown, and the edges

| Case | What the user sees |
|---|---|
| No time, or no place | None of the three. The chart card's `noTime` and `noPlace` lines add "and what this year is about" |
| "Morning" but no hour | The same: the app holds it as no time |
| Rising sign near its edge (about 8% of births) | The full result, with "A few minutes can change this part of the reading. If you can, check the time on your birth certificate" |
| Born close to sunrise or sunset | The answer by the exact line, with the note from `culture.md` |
| Born 29 February | The year turns on 1 March in ordinary years |
| Under 18 on that year's dates | No love, marriage, work or loan lines, and no patience planet when it falls in the 4th house. Houses 2, 4, 5, 7, 8 and 10 need a child's version |

### Ease and care lines

`culture.md` changes step 2 of `rules.md` 4.5: **a care line never stands alone.**

| Signs found | Show |
|---|---|
| Ease only | Going well |
| Care only, or both | Going well, then the care line |
| Neither | Going well; for Mars and Saturn, both lines |

Use its wording for the houses, the seven lords, planets in the sign and the patience lines, and `sources.md` part 4 for the care lines that have a source.

## 4. The combined answers stay the same

| Answer | Read from | Why it can't move |
|---|---|---|
| Months, best and hardest | `ArtMonth.tone` and `.topics`, through `monthTogether` | `ArtYear` has neither, and `monthTone` never receives it |
| Days and hours | `goodDays` | Not touched |
| Readings by subject | `ease`, through `combineSubject` | The new lines carry no `ease` and don't join `arts` |
| Shared points | `say`, through `meetOf` | The new lines are in `also` |
| Compatibility | `match.ts` | Not touched |
| `yearArts` (the filter chips) | Months and events | Western is in both already |

One thing to know: `monthTogether` keeps `ArtMonth.title` as the reason for a score. That is why the new sentence for a month goes in `text`.

## 5. Tests and golden files

I put placeholder text in all these places, on a copy of `main` at `1cdc465`, and ran the whole test suite. **Nine saved files changed.** #195 came in afterwards and touches no Western or Year ahead code.

| File | What may change |
|---|---|
| `src/reading/__snapshots__/readings.txt` | Po and London: two new parts, Fortune moved. All three people: the new title of `now` |
| `src/golden/__snapshots__/readings-th.txt` | The same in Thai |
| `together-western.txt` | One fact each for Po and London |
| `yearahead-test.txt`, `yearahead-london.txt` | `years`, the birthday text, the sentence in some months |
| `page-yearahead.html.txt` | The card, the "how" line |
| `export-test.txt`, `export-london.txt`, `export-test-with-london.txt` | Profile, periods, reading, school |

**These must not change:**

- `export-tokyo.txt` and `yearahead-tokyo.txt`, the person with no birth time. This is the best proof that nothing leaks out. The placeholder run left both alone. Writing `years` as an empty list would add a line to `yearahead-tokyo.txt`, so leave the field out.
- Everything for Good days, Today, calendars, Compatibility and lucky colours.
- In the Year ahead files, every `tone`, `topics`, `together`, `best` and `hardest`. Compare them by script and paste the result in the pull request.

`worker.test.ts` reads the export files, so it passes again once they are updated. `festivals.test.ts` failed in both of my full runs, on the unchanged copy too, and `subjectMarks.test.ts` in one. I didn't look into why, so run the suite on `main` before starting, to know what fails already.

**New tests**

1. `src/arts/western/yearLord.test.ts`: P1 to P15 and M1 to M10 from `calculation.md`, the gaps for M7 and M8 filled in `sources.md`, and its extra night case (Fortune in Aquarius, house 5). Call them by number, with no names or events.
2. The seven rules at the end of `calculation.md`, over a few hundred births, with all three house systems.
3. All six callers of `westernFromChart` give a chart with a birth date.
4. With no time or no place, none of the new words appear in Readings, by subject, Year ahead, print, Export or "Copy chart data".
5. Year ahead with and without `years`: same marks, same topics, same best and hardest months. The card survives hiding another art and goes when Western is hidden.
6. Subjects: `arts`, `silent`, `meet` and the combined result are the same with and without `also`, for the five people in `subjects.test.ts`.
7. No care line without its "going well" line, over all 12 houses, 7 lords, day and night.
8. Words that must never show, in both languages, notes and export included: demon, house of death, enemy, malefic, bad planet, illness, ดาวร้าย, บาปเคราะห์, พระเสาร์, วิญญาณ.
9. Under 18: no love, marriage, work or loan line.
10. Add the new rows to `pages/yearahead/plain.test.tsx` and `yearahead/thai.test.ts`, which read only months and events today.
11. Page tests at 360 px: the fold closed with nine arts, open with Western alone, two years shown, and a health card with no "has nothing" line.

Existing tests that need a look: `plain.test.ts` and `thai.test.ts` in `src/arts/western/`, `groups.test.ts`, `plainViews.west.test.tsx`, `answerFirst.test.tsx`, `learn/plain.test.ts`.

### Two people to check by eye

| | Po, 15 December 2026 | London 1987, the same day |
|---|---|---|
| Born by | Day | Night |
| Helper; patience | Jupiter in house 6; Mars in 11 | Venus in 4; Saturn in 5 |
| Fortune; Spirit | House 3, Leo; house 12, Taurus | House 7, Aquarius; house 6, Capricorn |
| This year | Age 32, house 9, Aquarius, Saturn in 10 | Age 39, house 4, Scorpio, Mars in 3 |
| In the sign | None | Sun and Venus |
| Lines | Going well only | Going well, then care |
| Next year | From 15 April 2027: house 10, Pisces, Jupiter in 6, moving backwards; Saturn in the sign. Both lines | From 3 November 2027: house 5, Sagittarius, Jupiter in 9 |

I worked these out with the app's own code.

## 6. Text to write

Both writing skills, in each language. Lengths are estimates; I count about 5 Thai characters to an English word.

| Text | English words | Thai characters |
|---|---|---|
| 12 yearly themes: a short name and a sentence, plus 6 child's versions | 380 | 1,950 |
| 7 lords: going well, asking for care | 190 | 1,000 |
| 7 planets in the year's sign; the second area | 120 | 620 |
| Helper and patience: 4 planets, 5 subjects | 230 | 1,200 |
| Two lots in 12 areas, and the joint sentence | 220 | 1,150 |
| Year lines for the five subjects | 190 | 1,000 |
| Full versions | 230 | 1,200 |
| Notes: edges, wheel, same age, not counted, Thai count, Wednesday, the opposite line | 200 | 1,200 |
| Card, print, birthday, month and "how" lines, main results | 130 | 700 |
| Article, four words to know, All systems, combine, changelog | 400 | 2,100 |
| Export, English only | 100 | – |
| **Total** | **about 2,400** | **about 12,100** |

**Drafts for the lines seen most.** The Thai follows `culture.md` part 3; Po should read it aloud.

| Where | English | Thai |
|---|---|---|
| Card heading | What this birthday year is about | ปีนี้เรื่องไหนเด่น |
| First line | In this old method, each year from birthday to birthday has one main theme and one planet that goes with it | วิธีดูดวงแบบเก่านี้นับปีจากวันเกิดถึงวันเกิด แต่ละปีมีเรื่องเด่นหนึ่งเรื่อง และมีดาวหนึ่งดวงที่คู่กัน |
| Dates | Until 14 April 2027 / From 15 April 2027 | ถึงวันที่ 14 เม.ย. 2570 / ตั้งแต่วันที่ 15 เม.ย. 2570 |
| Planet row | Your planet this year: Saturn | ดาวเด่นของปีนี้: ดาวเสาร์ |
| Small note | Lord of the year (annual profections), Western astrology | ดาวเจ้าเรือนของปี นับเรือนตามอายุ แบบโหราศาสตร์ตะวันตก |
| Same age | Everyone your age has the same theme. The planet is what makes it yours | คนอายุเท่ากันมีเรื่องเด่นของปีเหมือนกัน ต่างกันที่ดาวของแต่ละคน |
| Not counted | This isn't counted in the marks on the months | ส่วนนี้ไม่ได้นับรวมในผลของแต่ละเดือน |
| Day or night | You were born by day. | คุณเกิดตอนกลางวัน |
| Month | This touches the planet of your year, so you may notice it more | เรื่องนี้เกี่ยวกับดาวเด่นของปีนี้ด้วย จึงอาจรู้สึกชัดกว่าเรื่องอื่น |
| Fortune and Spirit | What tends to come to you / Where your choices count most | สิ่งดีๆ ที่มักเข้ามาเอง / เรื่องที่ขึ้นอยู่กับการตัดสินใจของคุณที่สุด |
| No birth time | Add your birth time and place to see what this year is about | ใส่เวลาและสถานที่เกิด จะเห็นว่าปีนี้เรื่องไหนเด่น |

## 7. Build steps

**Pull request 1: the sums. Nothing to see.**

1. Move the two age functions to `src/core/time/age.ts`.
2. Extend `westernChart`, add `westernFromChart`, and change the six callers.
3. Write `yearLord.ts` with tests 1 to 3. Every golden file must be unchanged.

**Pull request 2: the year.**

4. English and Thai words for the houses, lords, notes and card. Checked against `culture.md`.
5. The `yearAhead.year` slot, `years` through `withRanks` and `filterYear`, and Western's reader.
6. The card, the birthday text, the month sentence, the "how" line, print, Ask AI.
7. The `year` part of the reading and the new title for `now`.
8. The fact in the main results card; Export `periods` and `school`; pass `today` on.
9. Tests 4, 5, 7 to 11. Update the golden files and show that no mark moved.

**Pull request 3: day and night, and the lots.**

10. Their words, the `helpers` part, and Fortune out of `career`.
11. `also` in Readings by subject, with the health card. Test 6.
12. Export `profile`, and the second person.
13. The article, words to know, All systems and combine, in both languages.

Each pull request updates ROADMAP; 2 and 3 also add to HANDOVER and `changelog.ts`. The last one marks the job Done. After 2 and 3, look at both languages at 360 px and on a computer, print a year in both apps, and copy the card with Ask AI. No new Android version is needed: nothing in `android/`, `capacitor.config.ts` or a plugin changes.

PR 2 can go live without 3. If something else is editing `subjects.ts` or `together.ts` (step A2 in `app-fit.md`), let one finish before the other starts.

## 8. My suggestions (not in the rules, for Po to choose)

1. **A line on the birthday itself.** On that one day, the home card could say "Happy birthday. Your new year is about …", with a link to Year ahead. It touches `YourDay.tsx` and Today's golden pages, and changes no answer.
2. **A birthday reminder**, off at first: "Your new year starts today. See what it's about." It fits `src/reminders/plan.ts` as a new kind and works in the calendar file too.
3. **A picture to share of the year's theme**, made with `SharePicture`, without the patience line or the birth date.
4. **"See the next twelve years"** under the card: twelve short rows from age to theme. It costs nothing to work out, and people like to look ahead. It needs a plain line saying that these are themes and not forecasts.
5. **One place for "your year".** Thai (ทักษาจร), numerology (Personal Year) and this all describe "your year". Once the slot exists, those two could fill it, and the card would show one row for each art. Their months stay as they are.
6. **A quiet way to say it isn't right for you.** `culture.md` asks for a line for people who are being hurt at home, and leaves it to Po. If Po wants one, it should be written once and shown under every love and family subject, for all arts.

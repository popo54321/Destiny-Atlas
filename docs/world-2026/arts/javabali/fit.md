# Java and Bali: where the day counts go in the app

Written 22 December 2026 by the app expert for J61. A design only; no code was changed. Where the files in this folder differ, it follows `sources.md` for what may be said, `culture.md` for how, `calculation.md` for dates and `rules.md` for the rest. What all new arts share is in [`../app-fit.md`](../app-fit.md). The shared code changes are the ones in [`../tibetan/fit.md`](../tibetan/fit.md) and [`../mahabote/fit.md`](../mahabote/fit.md), plus three small ones in part 5.

Files and functions were read on `4294be0`, which includes J47, J54, J55 and J56. Trace each name again before building.

**Measured or estimated.** The shares of days, the two-day births, the effect on combined answers and the contrast were run on a copy of the code outside the repository. Text lengths and line counts are estimates.

## The answer in short

- **Yes, one full art, on the small side.** Readings, Calendar and couples carry it. The counting is exact and checked.
- **Good days is thinner than `rules.md` hoped.** For "any important matter" the Balinese book marks 7 days in 210 as good and 97 as "better another day". It has no good days at all for moving house.
- **Two answers are normal.** Of births with a known time, 49% get one day in Java and another in Bali. The page is designed around that.
- **The two islands are never added up.** Each function, and each purpose in Good days, is answered by one of them, and the page says which.
- **In combined answers it has its own voice, `javabali`, at half strength, and only for named matters.** It stays out of "any important matter" and out of the couple score.

| Function | Filled? | What the user gets | From |
|---|---|---|---|
| Readings, plain and full | Yes | The birth day in each island, and what the old lists say | Both |
| Readings by subject | Partly | Work, money and family, only for the days that have a line | Both |
| Calendar | Yes | Own page with two tabs, and the five-day week on the month grid | Both |
| Today, Home | Yes, small | The day's name, one line, and the personal count | Both |
| Good days | Yes, for some matters | Opening a shop (Java); travel, study, projects, moving, building, garden and animals (Bali) | One for each matter |
| Year ahead | **No rule** | Only the date when the 210-day birthday comes round | Bali |
| Compatibility | Couples only, no score | One of eight results and a question to talk about | Java |
| Lucky colours and numbers | **No rule** | A plain line saying so. The colour of the day is on the reading, and isn't called lucky | – |
| Lucky direction | Yes | The direction for going out to work | Java |
| Life periods | **No rule** | The row isn't there | – |
| Export, About, All systems, "What to see" | Yes | As the other arts | Both |
| Reminders, share pictures | Yes, with limits | Part 3 | Both |

### Where this differs from the other files

| File | It says | Here | Why |
|---|---|---|---|
| `app-fit.md` 3 | A chosen art counts in the combined answer | For named matters only | With 7 good days against 97, its vote on "any matter" could only pull people down |
| `app-fit.md` 4 | "Two sums" in Compatibility | One at first. Bali's waits | `culture.md` 6: two of its five results clash between sources, and one source reads it as five-year periods |
| `rules.md` 8 | Six Balinese entries for business | Not used on the Good days page | Java answers for opening a shop. Showing both would make a "Java says yes, Bali says no" card |
| `rules.md` 8 | Good days for a couple moving, first book | No moving sum | `sources.md` 6 found a second source, but the same book has another sum that disagrees on its own example |
| `calculation.md` 5 | Hours after sunset or before sunrise take the next or last day's result | A date's answer is for its daylight, with one line saying when each island changes day | An hour bar with two blocks would look like "good hours", which this art doesn't have |
| `sources.md` 4 | 25 of the 30 weeks may have character text | Number and name only at first | `culture.md` 5 |
| `sources.md` 4 | Pahing "likes to brood alone" should be added | "Also likes time alone" | `culture.md` keeps low moods out. The culture reader hasn't seen this line |

## 1. The pieces

Closest in shape: **the Thai art** (`src/arts/thai/`) for a birth weekday with day rules, and **Nine Star Ki** for its calendar. This art needs no planets and no library.

| New file | Holds |
|---|---|
| `src/core/javabali/cycle.ts` | `dayNumber(date)`, `marketDay`, `neptu`, `week` and the smaller cycles from `calculation.md` 1 to 3. In `core`, because the month grid and Festivals need it and `src/structure.test.ts` keeps `core` free of arts |
| `src/core/javabali/moon.ts` | The Balinese moon calendar, with `null` outside its years |
| `src/arts/javabali/birth.ts` | `javaDay(chart)`, `baliDay(chart)`, each with `day`, `other` (the second possible day) and `why` (`sunset`, `sunrise`, `near`, `noTime`, `noPlace`) |
| `src/arts/javabali/days.ts` | The Balinese entries by day number, the Java business sum, the personal count, and which wins |
| `DayGrid.tsx`, `IslandTabs.tsx` | The 35-day drawing and the two tabs |
| The usual set | `index.ts`, `base.ts`, `JavaBaliView.tsx`, `JavaBaliCalendar.tsx`, `reading.ts`, `goodDays.ts`, `yearAhead.ts`, `match.ts`, `direction.ts`, `topics.ts`, `export.ts`, `article.ts`, `javabali.css`, and the words with their Thai twins |

- Keep the two days once per chart in a `WeakMap`. Add nothing to `gdPerson` in `src/calendar/gooddays/person.ts`.
- **Birth time.** J56 made each art count the time by itself, with nothing to choose. This fits: Java from sunset, Bali from sunrise, at the birth place. Read `input.date`, `input.time`, the zone and the place. Don't read `usedLocalTime`, which is Bazi's sun time.
- Add one line to `birthCount` in `src/people/personChart.ts` and to HANDOVER "How each art counts the birth time": "Java: a new day starts at sunset. Bali: at sunrise."

## 2. One birth, two days

For births spread evenly over a year, in Bangkok and in London, about 24% are already on the next day in Java, 25% are still on the day before in Bali, and **49% have two different days**. So this can't be a footnote. Without a birth time nobody can know.

### What the page shows

```
 Your day in each island
 ┌─────────────────┬─────────────────┐
 │ Java            │ Bali            │
 │ Friday Wage     │ Thursday Pon    │
 └─────────────────┴─────────────────┘
 Why are there two?  In Java a new day starts
 at sunset. You were born at 7 in the evening,
 so in Java the next day had already begun.
 Both answers are right.

 [ Java ]  [ Bali ]
```

(Example from `calculation.md`: Bangkok, 10 May 1990, 19:00.)

1. **Both days stand side by side first,** in two boxes of the same size. Below 340 px they stack.
2. **Then the reason,** open, using only the half that applies to this person. The text is in `culture.md` 10.
3. **Then two tabs.** Everything below belongs to one island: its day, reading, credit and return date. The last tab opened is remembered. Java comes first, as in the name.
4. **When the two are the same day,** the boxes still show both names, "Sunday Legi" and "Sunday Umanis", with "The same day, by two names" and no explanation.

| Case | What the user sees |
|---|---|
| Birth time known | As above |
| No birth time | The day from the birth date in both. One line in each tab: "If you were born after sunset, your Javanese day is Friday Wage", and the same for Bali before sunrise. The other day's reading opens on a tap |
| Within 10 minutes of sunset or sunrise (2.8% of births) | Both possible days in that tab, neither marked as the right one |
| No place, or a sun that doesn't set | 18:00 and 06:00, and the page says so |
| Outside 1800 to 2199 | "This count covers births from 1800 to 2199" |

**Rules that keep it clear**

- Never print "your weton" or "your day" for both at once. Say "in Java" or "in Bali" each time a day is named.
- Compare the two lists ("The two lists differ here") **only when both days are the same**. When the days differ, a comparison means nothing.
- Each function uses one birth day only: couples the Javanese, the personal count the Balinese. The page names it.
- In Thai, add that Thai astrology also has its own start of the day. The app's Thai rule since J56 is 06:00, so the line in `culture.md` 10 about sunrise has to say "ราวหกโมงเช้า" (around six in the morning).

## 3. Every slot and function

### ArtModule, slot by slot

| Slot (`src/arts/types.ts`) | Java and Bali |
|---|---|
| `id`, `culture`, `tradition` | All `javabali` |
| `names` | Short: Java and Bali / ชวาและบาหลี. Native: "weton · dewasa", after the plain name. Method: "opening days from a Javanese village count, other days from a Balinese handbook" |
| `info` | Filled |
| `goodDays` | Filled. `null` for a matter with no rule. No range limit, as the 210 days never break |
| `goodDaysFocus` | Left out. Only Zi Wei needs it |
| `match` | Filled for couples, with no score |
| `export`, `exportSize` | Filled. Expect about 110 characters a day; measure it |
| `lucky` | Left out |
| `dayDirection` | Filled, from the Javanese handbook |
| `yearAhead.month`, `yearAhead.year` | Left out: no rule |
| `yearAhead.keyDates` | The 210-day return, one or two dates in twelve months |
| `topics` | Part 4 |
| `article` | Filled |

### Readings

**Plain version, first.** `JavaBaliView.tsx`, through `src/arts/views.ts`:

1. **"Before you read"**, the five points in `culture.md` 11. Open on the first visit, folded later.
2. **The two days** (part 2).
3. In the chosen tab, **what the old list says**: "At your best" and "What may need care", from the 35 days, with the line that they can't tell you who you are.
4. **Lines on work, money and family**, only where that day has one. No heading and no box where there is none.
5. **When your day comes round:** Java every 35 days, Bali every 210, with the next date. For Bali, the one sentence on otonan.

**Full version**, under the usual "Show the detail":

- **Java tab:** the weekday line, the market-day line, the day's number with "used for sums, not a lucky number", the colour and direction of the market day.
- **Bali tab:** the local day names, the number, week 1 to 30 with its name, and the personal count in one paragraph.
- **How this is counted:** the sums, the four step names together, the eight couple names together. This is the only place they appear.
- **Where it comes from**, with the credit for each list, and what was left out.

Wording that has to change before it is typed in: every line in `culture.md` 4, the rewording list in `sources.md` 9, and Monday Pahing for Java, where "Spends freely" goes because Java's own pages disagree.

On the two lists: `culture.md` calls the shared origin a guess and `sources.md` then found evidence for it. Use, in "Where it comes from": "The two lists are often alike. They seem to come from one older text, so that isn't extra proof."

**The drawing.** A grid of 7 weekdays by 5 market days, 35 boxes, with yours marked and labelled "You". At 360 px each box is about 42 px, too small for a name, so the headings carry the names and a tap shows the day in a line below. It shows at a glance why the pair comes back every 35 days.

**Main results** (`summaryOf` and `notesFor` in `src/systems/together.ts`): the headline is "Java: Friday Wage · Bali: Thursday Pon", then one good line from each island, then the next return. `notesFor` needs a `javabali` branch that returns nothing, because an unknown culture falls through to the Western notes.

**Ask AI** (`AskPart`): wrap each card. The text must carry "in Java" or "in Bali" with it.

### Readings by subject

`READ` in `src/systems/subjects.ts`.

| Subject | Days with a line | Note |
|---|---|---|
| Work | 21 of 35 | |
| Money | 16 of 35 | Friday Kliwon is cut |
| Family | 7 of 35 | |
| Love, health | None | Love is only for two people. Health lines were left out |

- A Javanese line is looked up by the Javanese birth day and a Balinese one by the Balinese day. Many lines have only one source, so somebody with two days may get fewer.
- Tuesday Kliwon's writing line follows its source as "if clever", so write "May have a gift for writing or study".
- Where there is no line, `SubjectView` would print "Java and Bali has nothing on this subject", and `culture.md` forbids that for days whose line we removed. Add a neutral text for this art, the same for every day and subject: **"Java and Bali read a birth day as a whole. See the reading for your day."**
- `ease: null` for all. Nothing in `NEEDS_TIME`.

### Calendar

**Own page**, `JavaBaliCalendar.tsx` in `src/arts/calendars.ts`, with a new key `javaBaliCalendar: 'bazi.javaBaliCalendar'` in `src/core/store/keys.ts`. Two tabs again.

| | Java tab | Bali tab |
|---|---|---|
| In the cell | Market day; "Opening" on the days the business count favours | Market day; one short word: "Travel", "Learn", "Another day" |
| Tapped day | Day name, number, colour of the day, direction for going to work, opening a shop | Day name, week 5 of 30, what the book says the day suits or leaves, your personal count |
| Mark | Your 35-day return | Your 210-day return |
| Line at the top | "The day changes at sunset. The square shows the daylight part." | "The day changes at sunrise. In Bali a specialist also looks at the moon and the month, and those count for more. This page shows only part of it." |

- "Another day" uses the same calm colour as an ordinary day and never red. It is on 98 of the 210 days, so a coloured mark would paint half the month.
- The 37 days around Galungan are one line at the top of the month and not 37 marks: "This Balinese book leaves big undertakings for after these weeks (until 17 February 2027)". Work the date out.
- Entry names such as those with *Kala* appear nowhere, tooltips and screen-reader text included.

**Month grid** (`DATE_CULTURES` and `MAKERS` in `src/calendar/month/dates.ts`):

- The cell shows the market day: "Legi" / "เลอกี". Bali calls Legi "Umanis", so the panel gives both names: "Java: Sunday Legi. Bali: Sunday Umanis, week 3 of 30."
- `gridKey` returns only the Japanese key today. Add one for this culture: "These are the five market days, which come round in order."
- **The Balinese moon** goes in the panel ("Day 5 of the growing moon in the Balinese calendar"), with "Full moon" and "New moon" as labels in the cell. Write "by the Balinese calendar", because it can be a day away from the real moon and from the Western grid.

**Outside the years the moon calendar covers.** It is checked from 16 March 2010 to 4 March 2030.

| Part | Outside those years |
|---|---|
| Market day, week, day number, returns | The same as always |
| Good days | **The same as always.** No rule in this version uses the moon or the month |
| Moon day, full and new moon on the grid | Not shown. One line under the grid: "The Balinese moon calendar is shown from March 2010 to March 2030" / "ปฏิทินจันทรคติบาหลีมีให้ดูตั้งแต่มีนาคม 2010 ถึงมีนาคม 2030" (the year follows the พ.ศ. or ค.ศ. setting) |
| Nyepi in Festivals | No date. `src/sections/festivals/dates.ts` needs a date for every year today, so it has to allow "not known" |

If moon rules are added to Good days later, days outside the range keep today's answer, with "Without the moon for this date" beside the grade. Don't go silent on them, or a search for 2031 finds nothing.

### Today and Home

`dayAnswer`, `DayReading`, `EachArtAnswer` and `YourDay` read `goodDays`, so they pick the art up.

- **The grade is for "any important matter", from the Balinese book,** the same for everyone.

| Day | Share | Words |
|---|---|---|
| Good | 3% | "This Balinese book marks today for starting something new." |
| Nothing marked | 50% | "This book marks nothing special today. An ordinary day." |
| Better another day | 46% | "This book suggests another day for a big step. If your date is fixed, carry on." |

- With the shared words these would be "Good", "Mixed" and "Needs care". Use the small label on `ArtDay` from Mahabote's M1 for the other two: **"Nothing marked"** and **"Better another day"** / "วันอื่นดีกว่า".
- **Your own count** (Bali, with a birth date) is a second line: the heading and sentence from `culture.md` 7, with the next day to act. Everyone has 16 to 19 "act" days in 35. It rests on one modern book, so it never changes the grade.
- **Java's line:** "Today is Sunday Legi", the colour of the day, and the direction. After sunset it reads: "In Java it is already Monday Pahing." Use the place chosen on Today. Yesterday's name stays in Bali until sunrise in the same way.
- **Good hours:** none. `slotsNote`: "These counts look at the whole day, with no better or worse hours." `YourDay` shows its `noHours` line. Check that `TodayTimeline` leaves the art out.
- `YourDay` offers "To feel more at ease: pray, undo bad luck" whenever the grade is Avoid. Hide it when this art is the only one: it is a Thai idea, and the day isn't a warning.
- `NextGoodDay` looks 30 days ahead, and this book can go 65 days without a good one for "any matter". When it finds none, show the next day with nothing marked against it.
- Never write that two arts "both warn" because this one and Thai say wait. They are separate customs.

### Good days, purpose by purpose

**One island answers for each purpose.** Purposes are in `src/calendar/purposes.ts`.

| Purpose | Read by | Good | Nothing marked | Better another day |
|---|---|---|---|---|
| Opening a business, a side hustle (`business`, `sidehustle`) | **Java:** the day's number divided by 5, leaving out the six days in `sources.md` 1 | 64% | 0% | 36% |
| Any important matter, a new job, a promotion, a launch (`any`, `job`, `promotion`, `launch`) | **Bali:** starting or taking up a post, against "leave big steps" | 3% | 50% | 46% |
| A big project (`project`) | The same, with the days for working together and forming a group | 10% | 47% | 43% |
| Travel, all six | Catur Laba days, against the two entries that name travel | 7% | 68% | 25% |
| Starting a course, enrolling, creative work (`study`, `enrol`, `creative`) | Days for learning | 4% | 96% | 0% |
| A craft, music or a sport (`skill`) | The same, with the days for dance and music | 9% | 91% | 0% |
| Moving house, house-warming, moving an office | Days to leave only | **0%** | 64% | 36% |
| Breaking ground, first pillar | Three days left after the checks (33, 63, 123); Monday Landep is mixed | 1% | 52% | 47% |
| Planting, felling a tree, a pet, livestock | Their own entries and the six kinds of week | Few | Most | One week in six, and some single days |
| **No view:** all of love and weddings; children; health, haircut and nails; faith; law; funerals; exams; resigning; money apart from opening; buying anything; games, lottery and posting; repairs; anything not named above | – | | | |

- Look each purpose up by its own id. `ruleId` falls back to a base purpose, and would read separating by the rules for moving house.
- For a matter with no view, with this art alone: "Java and Bali have no rule here for this. Try 'Any important matter', or add another art." Use the shared sentence from A1.
- **Weddings:** the one line in `culture.md` 6 goes in `WeddingCustoms.tsx`: many Javanese families choose the date by a sum of their own, and the app doesn't offer one.
- **The shares for moving** count the house entry, the Balinese "start work, move or travel" entry, the Uncal Balung weeks and the Sunday fire day.

**Which entry wins** (`rules.md` 8): a week entry beats a cycles entry. Two of the same strength that clash give "Nothing marked" with both lines shown. That covers Monday Landep, which the calendar also lists against.

**Points.** Good +1, mixed or nothing 0, another day −1. The grade is Good, Fair or Avoid. There is **no "Very good"**, because the moon and month outrank everything here and the app doesn't use them. **Never use `Tally.block`**: no entry is a ban, so this art can't hold a combined answer down.

**When a matter has no good days.** `bestOf` in `src/pages/gooddays/choices.ts` keeps only Good or better, so a search for moving house would come back empty. With this art alone, show the unmarked days instead, headed: "This book marks days to skip for moving, and none to choose. These days have nothing against them."

**Two people** (`PairDays`): the grade is the same for both, so say it once. The personal count differs and stands under each name.

**Every result ends with** the Balinese limit line or, for opening a shop, "A village expert checks more than this. If today is the only day, go ahead."

### Year ahead

**No rule.** With this art alone, `YearCard`'s month strip and `ToneKey` are hidden and `Silent` says: "Java and Bali count days in rounds of 35 and 210. We found no rule for a whole year or month." Its present text, "has nothing to mark for these twelve months", would be wrong. A button leads to the calendar.

"Dates to note" gets the 210-day return as a neutral date: "Your Balinese birth day comes round again." The 35-day return stays off this page, since it would add ten or eleven dates.

### Compatibility

**Java's sum**, for couples only. `match.ts` returns the heading, "This sum says…" and "Something to talk about" from `culture.md` 6. There are **eight results**, one for remainders 0 and 1 together.

- **No score, bar, colour or tone.** Use the match without a score from `tibetan/fit.md` part 3. It is left out of the average, the count of arts that say good, and the overall row.
- The **two fixed lines** ("Nobody should call off a wedding over it…", "No sum can tell you whether to stay…") are under every result, never folded. They go on the share picture and in the copied text (`matchText`) too.
- A third line, in Details: "Another common way of counting gives this pair a different name." `sources.md` 5 found that the two ways never agree, and many Indonesian readers will have seen the other one.
- It uses the **Javanese** birth day of both people, and shows both days above the result.
- **No birth time:** the result from the printed dates, then one line: "If Qi was born after sunset, the sum gives 'A calm home'." With two unknown times, name the results that are possible without listing which goes with which hour.
- Friends, family, work and business partners: "This sum is for couples." Listed with the arts left out.
- `MATCH_WORDS.headline` must not be used, and nothing goes in `ROLE_ARTS` in `src/match/advice.ts`.

**Bali's sum**, later and only if Po wants it. It gets a card of its own below, headed "Bali counts couples another way", with the Balinese birth days, the softer lines in `culture.md` 6, the same two fixed lines, "Balinese sources differ" and "One source says these stages take turns every five years". The two are never put in one table, and nothing says whether they agree.

### Lucky colours, numbers and direction

- **Colours and numbers: no rule.** `luckyArts` leaves the art out and the page already names the arts with none. The market day's colour is "the colour of your day" on the reading. It is thinly sourced (Wikipedia), so it doesn't feed Wallpaper, the bracelet or the colour reminder.
- **The day's number is the likeliest thing here to be played in a lottery.** Keep it out of the Numbers page, share pictures and Home, and in small type on the reading.
- **Direction: filled.** `dayDirection` gives the Javanese handbook's good direction by weekday, with the use "for going out to work, by an old Javanese handbook". The bad directions are never listed. Not in `HOUSE_TRADITIONS` or the compass.

### Life periods

No entry in `PERIOD_ARTS` (`src/lifeperiods/lifePeriods.ts`). With this art alone the fold disappears, as `hasLifePeriods` already does. The only line found, about money for Friday Kliwon, is cut.

### Export

`export.ts`, English only. First the two birth days with how each was found, the numbers, week and return dates. Then one line a day: `2026-12-22 | Java: Tuesday Pon 10 | Bali: Tuesday Pon, week 8 | opening: … | Bali book: … | personal step 3 of 4`. The same rules hold here: no sign names, entry names, Lara or Pati, and the couple lines come with both fixed lines. Add the art to `MS_PER_DAY` in `src/export/worker/client.ts`; it should be the fastest of all.

### About the arts and All systems

- An article: two islands and two peoples, how the five-day and seven-day weeks fit together, an example worked through (17 August 1945, a Friday Legi), why one birth can have two days, the couple sum and its rivals, what it can't tell you, sources, what was left out, and the religious disagreement in the words of `culture.md` 9.
- `systems.ts` and `systems.th.ts`: one limit is plain. No Javanese or Balinese reader has checked it.
- `combine.ts`: it counts at half strength, for named matters only.
- One closing line on the painted star calendar and why the signs aren't shown (`culture.md` 3).

### "What to see" and Home

- One row under "South and South-East Asia": **Java and Bali** · "Your birth day in two old calendars, and days for starting things". Thai: **ชวาและบาหลี** · "วันเกิดของคุณในปฏิทินเก่าสองแบบ และวันเหมาะสำหรับเริ่มเรื่องใหม่".
- Off for existing users. One card on Home offers it: "New: Java and Bali. In these two islands your birth day has a second name, and it comes round every 35 days." People who combine arts also read: "Your combined answers for some matters will change."
- The culture buttons on Home take it from `GROUPS`. Its `origin` text must not say that one island is the older or purer form.

### Reminders and share pictures

- **Good day:** follows `goodDays`. If the saved purpose has no view, or never a good day (moving), the Reminders page says so and sends nothing.
- **Never** a notice for a slower personal day, and none for the return of a birth day in the first version.
- **Colour:** nothing for this art alone; say so beside the tick box.
- **Festival:** through the Festivals entries.
- **Pictures:** Today and Good days work, with the two new labels. The couple picture has the heading, the question and both fixed lines, with no number and no old name.
- **The cow.** `culture.md` 9 keeps it off this art's pages. `drawCard` in `src/shared/picture/draw.ts` draws it on every picture, and `App.tsx` shows it while a page loads. See part 5.

## 4. Combined answers

### Topics

| Topic | Read as | From |
|---|---|---|
| Work | `project` | Bali |
| Money | `business` | Java |
| Travel | `travel` | Bali |
| Study | `study` | Bali |
| Home | `move` | Bali |
| Love, health | No view | – |

- A missing topic needs the third shared change in `tibetan/fit.md`. Today it falls back to the day's own purpose and would be counted.
- `hour` stays off: no birth detail enters the grade.
- No entry in `BOOST_GROUP` or `BOOST_ID`.
- **Never joins:** the 35-day reading, the personal count, the couple sum, the direction.
- **Java and Bali share one voice** but never answer the same topic, so they are never averaged within a matter.

### Why half, and why not "any matter"

- The Balinese book itself ranks the moon day and the month above everything the app uses, so its answer is partial. Java's comes from one village expert. Use `voice: 0.5`, the setting Mahabote needs.
- For "any matter" it has 97 days against 7, so it would pull days down. With Western and numerology chosen, days to avoid would go from 17% to 36%. Its row still shows, marked "not counted in the combined answer", with the reason one tap away.

Every day of 2027, the app's three test people, the real engine and the real day tables. "Changed" means a different headline.

| Chosen before | Any matter, if it voted at half | Any matter, as proposed | Opening a business | Travel | Moving | Big project | Study |
|---|---|---|---|---|---|---|---|
| All nine arts | 11% | **1%** | 16% | 6% | 3% | 9% | 1% |
| Thai and Bazi | 13% | **2%** | 20% | 8% | 2% | 11% | under 1% |
| Thai alone | 21% | **0%** | 43% | 21% | 22% | 25% | 17% |
| Western and numerology | 40% | **0%** | 72% | 25% | 30% | 41% | 3% |

- No day jumped between good and avoid at half strength. At full strength 12% did for a business with Western and numerology.
- **Opening a business is the one to show Po.** Java has a yes or no for every day, so it moves that answer most. With all nine arts, Split goes from 12% to 18% there.
- Someone with only one or two arts sees large changes on named matters. The new-art card has to say so.
- **Limits:** Burmese, Tibetan and the northern Thai days weren't in this run. Repeat it with them before the card goes out, using the script Mahabote leaves in `scripts/`. Leave `CUT`, `FIRM_TRADITIONS` and the split rule alone until then.

## 5. Shared code changes

**Already asked for by other arts:**

| Change | From | Needed here for |
|---|---|---|
| A match with no score | Tibetan, change 2 | Couples |
| A topic with no view | Tibetan, change 3 | Love, health |
| `voice` on `ArtTopics` | Mahabote, M1 | Half strength |
| A label on `ArtDay` | Mahabote, M1 | "Nothing marked", "Better another day" |

The yearly reading (Tibetan, change 1), `sharedWith` and `vote` aren't needed here.

**New, all optional, and nothing changes for the nine arts:**

1. **`wholeDay: false` on `ArtTopics`.** `dayAgree` in `src/calendar/gooddays/agree.ts` then leaves the art out of the general row when another tradition is present. Alone, its own grade stands. `rowOn` and `nearestAgreedDay` need the same check.
2. **`mascot: false` on `ArtBase`.** `SharePicture` passes no cow to `drawCard`, and the art's own pages show none, when every art on them has this mark. The cow in the app's header, menu and Home stays: it is the app's sign and isn't dressed as anyone.
3. **A neutral line for subjects**, so an art can replace "has nothing on this subject".

## 6. Data and entries

**Tables that ship:** weekday and market-day names, values and directions; 30 week names; 35 days for each island with two sides; the work, money and family lines tagged by source and island; 7 weekday lines and 5 market-day lines; 8 couple results; the business sum and its six days; the personal count; about 30 Balinese entries with rule and strength; the six kinds of week without the one for people; the moon calendar's numbers.

**Tables that don't:** the 35 sign names, week characters, week "suits" and "leave" columns, Tanpa Guru, the weekday rule for starting work, building days 35 and 153, the Balinese couple sum, the moving sum, and every entry name. Entry names may stand in a code comment for whoever checks the table.

**Entries in the sections.** `app-fit.md` asks for at least a festival, a sign or charm, and a holy place before a culture can be ticked. J64 makes `javanese` and `balinese` two peoples, both shown with this culture.

| Section | Entry | State |
|---|---|---|
| Festivals | Galungan, Kuningan and Saraswati from the 210 days; Nyepi from the moon calendar; Satu Suro | The first three can be worked out for any year. Nyepi only 2010 to 2029. Satu Suro has printed dates only, and no "stay in" advice |
| Places to pray | Besakih and the Bali place in `src/sections/pray/asia.ts` and `asiaMore.ts` | Ready: a tag for `balinese`. Something for Java is missing: a mosque or tomb needs J64's new kinds of place |
| Signs, charms, dreams | Nothing sourced here | Take from J64's research, or show the "nothing yet" note with entries folded |

Without one sourced sign or charm the culture shouldn't be offered yet. That is the only thing outside this folder that can hold the art up.

## 7. A look of its own

**Young-rice green with clay and sea blue**, on a pale leaf paper. The drawing is the 35-box grid, like a page of market days, with square cells and thin lines. No temple, mosque, offering, mask, puppet, batik or painted star calendar.

| Theme value | Colour | On paper `#f3f5e4` / card `#fcfdf4` | Needed |
|---|---|---|---|
| `accent` | `#545c14` | 6.5 / 7.0; cream text on it 6.5 | 4.5 |
| `heading` | `#3b4110` | 9.7 / 10.5 | 4.5 |
| `accent2` | `#a8562a` | 4.7 / 5.1; darkened for small text 7.8 | 3 |
| `accent3` | `#2b6b78` | 5.5 / 5.9 | 3 |
| `border` | `#d3d8b4` | Decoration | – |
| Your box | `#e3e8b4` | Text on it 13.1, `accent` on it 5.6 | 4.5 |

- Worked out with the app's own `contrast` function. `groups.test.ts`, `readableColours.test.ts` and `npm run contrast` still have to run on the finished pages.
- Both tabs use the same colours. A colour for each island would soon be read as a religion.
- Compare it on a phone with Thai and feng shui, which are also green.
- No Javanese or Balinese letters on the screen in the first version. Some phones would show empty boxes.

## 8. Text to write

Estimates. Thai is counted as about 5.5 characters for each English word. `culture.md` already has final Thai for the replaced lines, couples, personal days and notes, perhaps a third of the total.

| Text | English words | Thai characters |
|---|---|---|
| 35 days, two lists, two sides | 1,000 | 5,500 |
| Work, money and family lines | 250 | 1,400 |
| Weekday and market-day lines | 200 | 1,100 |
| Eight couple results, fixed lines, special cases | 350 | 1,900 |
| Good days: entries by task, opening a shop, limits, no rule, no good days | 600 | 3,300 |
| Personal days | 150 | 850 |
| Two days, special cases, "Before you read" | 350 | 1,900 |
| Calendar, grid key, names, buttons, headings, screen-reader labels | 500 | 2,800 |
| About the arts, All systems, "What to see", new-art card, changelog | 1,800 | 9,900 |
| Section entries | 450 | 2,500 |
| Export (English only) | 250 | – |
| **Total** | **about 5,900** | **about 31,000** |

Thai drafts for lines `culture.md` doesn't have. The Thai writer should still read them on the page.

| English | Thai |
|---|---|
| Your day in each island | วันเกิดของคุณในแต่ละเกาะ |
| The same day, by two names | วันเดียวกัน แค่เรียกคนละชื่อ |
| Nothing marked | ไม่มีอะไรเป็นพิเศษ |
| Better another day | วันอื่นดีกว่า |
| This book marks days to skip for moving, and none to choose. These days have nothing against them. | ตำรานี้บอกแค่วันที่ควรเลี่ยงย้ายบ้าน ไม่ได้บอกว่าวันไหนดี วันเหล่านี้ไม่มีข้อห้าม |
| This Balinese book suggests another day for a big step. If your date is fixed, carry on. | ตำราบาหลีเล่มนี้แนะให้ทำเรื่องใหญ่วันอื่น แต่ถ้ากำหนดวันไว้แล้วก็ไปต่อได้ |
| Java and Bali read a birth day as a whole. See the reading for your day. | ชวาและบาหลีดูวันเกิดเป็นภาพรวม อ่านได้ที่คำทำนายวันเกิด |
| We found no rule for a whole year or month. | เรายังไม่พบหลักสำหรับดูทั้งปีหรือทั้งเดือน |
| Your Balinese birth day comes round again. | วันเกิดแบบบาหลีของคุณเวียนมาอีกครั้ง |
| Another common way of counting gives this pair a different name. | มีวิธีนับอีกแบบที่ใช้กันมาก และได้ผลเป็นอีกชื่อหนึ่ง |
| Not counted in the combined answer | ไม่ได้นับรวมในคำตอบรวม |

## 9. Tests

1. The 29 cases in `calculation.md` 8, with the full 210-day table, the 22 Galungan and Kuningan pairs, the 2026 full and new moons and Nyepi 2010 to 2027. Add the new published cases in `sources.md` 10. Don't use the 2022 detikJateng page as a test of dates.
2. The market-day order from day 1, Sunday Pahing. Starting at Legi is the likeliest mistake.
3. The two days at sunset and sunrise to the minute, 10 minutes either side, no time, no place, Reykjavik, Tromsø, New York. The chart's sun time changes nothing.
4. All 1,225 pairs of days give one of eight results, and swapping the people changes nothing. Pegat is one text for remainders 0 and 1.
5. The entries against the 17 different printed calendar days, with the drops in `sources.md`. Day 9 is mixed. Days 11, 47, 83, 119, 149 and 185 aren't good for opening.
6. Every purpose answers or returns `null`. No bans and no "Very good". Love and health never reach a combined row. For "any matter", the combined headline from the other arts stands.
7. The moon on 15 and 16 March 2010 and 4 and 5 March 2030. Good days gives the same answer on both sides.
8. **A reminder test:** it fails from January 2029 if the end of the moon calendar hasn't been moved on after checking a new Nyepi date.
9. Forbidden words over readings, tooltips, Export, Ask AI and search text, in both languages: the 35 sign names, Lara and Pati outside the one sheet, the entry names, "star sign", "lucky number", and the general list.
10. Week 27 looks like every other week.
11. Each page with this art alone, with Thai, and `world`, in both languages at 360 px. No cow on its own pages. Existing golden files stay the same, letter for letter.

## 10. Pull requests

**First:** `app-fit.md` A1 to A5, A7 and A8 (J64 plans its own version of A8), and Mahabote's M1. Mahabote and Tibetan come before this art, so all of these should be done.

| PR | What | Needs | People see it |
|---|---|---|---|
| JB1 | The three new shared changes in part 5 | A1, M1 | No |
| JB2 | `src/core/javabali`, `birth.ts`, `days.ts`, tables, tests 1 to 5, 7 and 8 | – | No |
| JB3 | Readings, the two days, the grid drawing, look | JB1, JB2 | No, not registered yet |
| JB4 | Calendar page, month grid, Good days, Today words, direction | JB1, JB2 | No |
| JB5 | Couples, subjects, Export, article, systems text, section entries | JB1, JB2 | No |
| JB6 | Join it: ids, order, registry, culture, voice, golden files for the art alone, the 2027 run, HANDOVER | All above | Only those who add it |
| JB7 | The new-art card, after Po has used the art on his phone | JB6 | Yes |

JB3, JB4 and JB5 can be written side by side. JB6 waits for all of them, because a half-filled art mustn't be offered. Each keeps `ROADMAP.md` up to date. No new APK is needed.

**Size:** medium for a full art, between Mahabote and Tibetan. About 38 new files and 3,400 lines with tests, 400 lines in shared files and 200 for the sections.

**Lines of the finish list with no usable rule**, to write in the pull request: love and health in Readings by subject, Year ahead, lucky colours and numbers, life periods, good hours.

## 11. Does it still deserve to be a full art?

Yes, though not because of Good days. After the cuts:

- **For:** the birth day in two calendars, a reading for all 35 days, a calendar no other art in the app has, a couple sum with a university study behind it, and day tables that match printed calendars.
- **Against:** Year ahead, life periods and lucky things are empty; Good days answers 26 purposes, mostly with "nothing marked"; and the character text goes back to one old list.
- As a short reading it would lose the calendar, Export and couples, which are its best parts. Splitting it would make two thin arts out of one sound one.

If Po wants less work, leave the Balinese task days out of the first version. Good days would then answer for opening a shop only, and the rest of the art stands.

## 12. Suggestions

These are mine and not from any source.

1. **"What's your 35-day name?"** as the picture to share: the two names, no birth date, no number and no cow. The names are fun to compare and say nothing bad about anyone.
2. **Add the two days to the birthday page.** `src/pages/birth/BirthdayPage.tsx` shows the Thai birth weekday. "In Java you were born on a Friday Wage" fits below it for everyone, whatever they chose.
3. **Hide weekday names in the couple share text** unless both people's switches are on. From a Javanese day someone could work back to a few possible birth dates.
4. **A button "Which count did my family use?"** on the reading of an evening birth, opening the reading for the printed date. `culture.md` says that some families simply use that date. It is a second reading and not a setting, so it keeps to J56.
5. **Offer the art around Galungan**, 13 January 2027, or the next one on 11 August 2027, when many pages explain the 210 days. Don't rush for the date.
6. **Ask Po about the Balinese book's copyright line.** `sources.md` 9 says we use about a quarter of its rows, reordered, with the book named. That is a careful reader's view, and the leaner first version in part 11 would avoid the question.

## Not confirmed

- Applying sunset and sunrise to a birth is the app's own inference. The page says so.
- The line counts and word counts are estimates, and the grid hasn't been drawn on a phone.
- The colours were calculated and not seen.
- J64's final names for the peoples and its way of allowing a festival with no date.

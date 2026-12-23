# Good days, the Calendar and calendar files

## Good days

**What it does.** `#gooddays` finds days for a purpose, by one art or by all the chosen ones together. The code is `src/calendar/gooddays/`; each art's scorer is `src/arts/<id>/goodDays.ts`.

- A scorer returns an `ArtDay`: score, grade (Excellent, Good, Fair, Avoid), reasons, warnings, best time and hours (`slots`). `Tally` builds it: `good`, `bad`, `block` (a ban), `hold` (caps at Fair and puts the reason first). A warning that shouldn't move the score is `t.bad(0, …)`.
- **`best` is only picked from hours the slot table rates good, and an hour's `use` line (`src/calendar/gooddays/hourUse.ts`) follows its rating:** a poor hour never says "good for". `reliable.test.ts` checks this for Bazi, Thai, Korean, Western, Hindu and Zi Wei. A warning that shouldn't move the score is `t.bad(0, …)`.
- `anyTime` is a whole sentence with the hours to use on a day that has no `best`. Never put such hours in `best`.
- `noView`: the art has no rule for this matter. Alone, the day shows as Mixed with a line that says so; combined, it pulls nothing. `word` is an art's own word in place of the grade's: print a day with `dayWord(a, lang)`, not `GRADE_WORD[a.grade]`.
- **`ArtDay.notes`** holds what an art tells about a day and never counts. `DayNotes.tsx` draws it, and calendar files print it. A new kind is one more in `DayNote['kind']`. The kind `cremation` is filtered out everywhere but for that purpose. For two people the notes stand once a day, without `own`.
- **Kept results.** `run(art, ctx, purpose = ctx.purpose)` in `calendar/gooddays/agree.ts` is the only function that reads an art for a day. The key holds place (zone, latitude, longitude), waking hours, language, plain words, Thai region and year count, under the person's own object. A test asks in turns for twelve different settings and compares each with a fresh reading. The objects are shared: never change one. At most 6,000 stay per person (about 5.7 KB each; 20,000 was about 110 MB). A new kept value of day results needs all of these in its key.
- **A place's day and clock** (`calendar/gooddays/sun.ts`): `sunDay` (with `seen`: false where the Sun didn't rise or set), `dayClock` (minutes of the day to moments and back, right on clock-change days: never add minutes to midnight), `planetHours` (the 24 planetary hours, for the Indian and Western arts).
- The four word sets of the first nine arts on Good days: `calendar/gooddays/wordSet.ts`. The screen asks for `plain: true`; exports and calendar files don't
- `pages/gooddays/handoff.ts` (`askGoodDays`): another page opens it on a purpose, first day, span, art or second person, for that visit only.
- Times are for Bangkok, the birth place, any town, or the town under "Where I live now".
- Each art's hours are folded (`HoursFold.tsx`) and open for `beforeprint`.
- A day the Thai and Indian arts disagree on gets one line (`thaiIndian.ts`).

- The page keeps its search as one object (`useSearch.ts`); `saveDays` and `savePairDays` in `calendarFile.ts` write the files. A file works the days out as the screen did, the followed tradition included.

### Purposes

115 and more, in 14 groups (`src/calendar/purposes.ts`). A narrow purpose names a `base`; an art looks up its own table by the purpose's id, then the base, then `any` (`forPurpose`, `ruleId`). Old ids never change: choices are saved by them.

- No classical almanac names gaming, posting, streaming, collecting or a first date, so each borrows the nearest old purpose, and says so in its `note`. No invented rules (Po): lottery and gacha read as seeking money; contests as a lawsuit (a winner and a loser); a first date has base `any`, so that wedding customs stay out of it.
- Every art with hours gives every purpose rated hours.

### For two people

`src/calendar/gooddays/pair.ts` is pure: `pairDays(forA, forB)` puts two `findDays` runs side by side. The grade is the weaker of the two; `fit` says who the day is good for; `whyA` and `whyB` are the strongest warning one person has and the other doesn't, `plusA` and `plusB` the same for reasons. `rankPairs` leaves out any day graded Avoid for either. `sharedHours` is the overlap of hours rated good for both, 07:00 to 21:00, at least 30 minutes.
- Page: `GoodDaysView.tsx` holds the second person (`secondId`) for the visit only, with no storage key, so a later search for one person never quietly reads two. The choice is in Adjust for every purpose, and next to the answer for a wedding or a move (`FOR_TWO` in `pairView.ts`). `PairDays.tsx` draws the answer card and the day cards, `pairWords.ts` has the words.
- With several arts read together, each person's day is combined first (core/agree), then the two results are compared.
- **Names, not "you"** (`src/calendar/gooddays/named.ts`): the arts write to the reader, so for two people their finished lines are turned to name the person ("clashes with Ann's birth year"). `named.test.ts` runs every purpose and art through it in both languages, so a new art line with an unusual "you" is caught there. The English calendar file for two keeps "your" under each person's heading.
- `WeddingCustoms.tsx`: what families often keep beyond the day, only for the arts being read.
- **No freezing** (`usePairDays.ts`): the days for two are read one person's day at a time in slices of about 12 ms with a pause after each, like the Calendar's month.
- "Weaker of the two" is our own rule: no source says how to weigh two people.

### The month's list

- `src/pages/monthdays/`, tab `monthdays` in the Calendar place. `monthList` is `findDays` and `rankDays` with the Thai art alone and no person, so it can't say anything else than Good days. With fewer than three good days it adds mixed ones, under their own line. It leaves out the time to set out (`setout`), which Good days shows. The tab is hidden when Thai isn't in "What to see" (`SubTabs.tsx`).
- To add a purpose: its id in `MONTH_PURPOSES` and its words in both files.

### Limits

The points, the cut-offs, the Korean half-point limit, the Zi Wei hour weights and the size of the wedding costs are the app's own judgement. Numerology has no time of day.

## The Calendar

`#calendar` opens on a month grid (`src/pages/calendar/PlainMonth.tsx`, logic in `src/calendar/month/`); the switch above it goes to "Each art's calendar". The choice is `bazi.calendarView.v1`.

- **The grid.** Seven columns, weeks from Sunday, the weekday names above. Each day is one button, at least 44 px tall (3.9rem on a phone, 5rem from 700 px wide; phones asking for the desktop site keep the phone sizes through `html.phone-fix`). It shows the date large, the traditional date small under it, a dot in the top corner and a small label: a festival's name on its first day, or else the calendar's own mark (วันพระ, a solar term, a Korean holiday, Ekadashi, full or new moon). Today has the pink background, Sundays a red date. The cell's `aria-label` reads the whole day in words: the date, the traditional date in plain words, the festivals, the dot and a clash. 
- **Traditional dates** (`dates.ts`, `tradMonth(culture, year, month, lang)`), each from the code of that culture's own calendar: Thai ขึ้น๕ค่ำ, Chinese month.day and solar terms (UTC+8), Korean month.day (UTC+9), Japanese 六曜, Indian tithi at sunrise in Bangkok, the Moon's phase for Western, and Burmese, Tibetan and Java-Bali dates. A new culture needs `DATE_CULTURES`, `MAKERS` and `smallDate`.
- **"Dates from"** (`choice.ts`). Shown only when the choice of what to see holds more than one culture, and it lists only those cultures (`dateCultures`). It starts on the one culture of the choice; else the tradition the person follows, if it is in the choice; else Thai for a Thai reader; else the first culture. Page state only, like the month: no new storage key.
- **The dots follow the choice** (`dotArts`, `dotOf`, `useDayHeads`). With "Combine the arts" on, every chosen art as one answer (as the badge did). Otherwise one art: the main art of the culture whose dates are shown (Bazi for Chinese, Saju for Korean, Nine Star Ki for Japanese, Thai, Vedic, Western astrology), so the dot and the small date come from the same tradition. Arts switched off on Today are left out. Green: Good or Very good; red: Avoid; a grey ring: Mixed; green and red: a split nobody's tradition settles.
- **Calendar's best days** are the five strongest green dots (`PlainMonth.tsx`), so the list waits for the dots. `bestDays` in `src/planner/month.ts` is only for "Print my year", whose grid has the Chinese colours and no dots. `themeOf` is in `src/planner/theme.ts`.
- The Chinese almanac's parts (day words, clash, colours) show only when Bazi is in the choice.
- **The day panel** (`DaySheet.tsx`) comes up from the bottom over a dimmed page (`role="dialog"`, focus moves into it; Esc, Close or a tap outside closes it). It holds the date in plain words in the chosen calendar with its notes, then one line for each other culture in the choice; the day's festivals; the Chinese almanac for you; and the same reading the Today tab gives (`DayReading`). The Chinese part is `src/calendar/month/ChineseDay.tsx`, outside `src/pages/` because pages may not import from inside an art's folder (`structure.test.ts`). The panel sits beside the grid on a computer.

### An art's own calendar

**An art's calendar** is built from small parts in `src/calendar/`; it writes only its title, help, squares and day detail.
- `useCalendarMonth(key)` (`useCalendarMonth.ts`): the month shown (saved), and the tapped day as an ISO date. Another month closes the day.
- `MonthControls` (`MonthCalendar.tsx`): previous and next month, the Year box, the Month list. `min` and `max` are the Year box's limits (1800 to 2200; Java and Bali end at 2199, Bazi has the almanac's). An art's own boxes go in as children: Bazi's time zone, chart and reset, the Indian calendar's place.
- `MonthGrid`: weekdays, empty squares, a button for each day. The art's `cell(day)` returns `{ classes, title, children }`. `weekday` is for an art that adds to a column's head (the Korean weekday, the Tibetan stars). The grid adds `today`, `selected` and the page's mark.
- **Today** is marked only in `MonthGrid`: class `today`, `aria-current="date"`, a ring in the art's second colour, and the key "Today" / "วันนี้" under the month. The rules are in `calendar.css`. In numerology the day of the person's own number already has a gold ring, so there today's ring goes round the outside.
- **Split corners.** `MonthGrid` asks `hook.mark(iso)` for every day each time it is drawn. Don't wrap it in `memo` and don't cache the cells: that call is how `useDayHeads` in `CalendarPage` hears of a new month.
- **Not everyone uses the hook:** Thai and Western keep the tapped day when the month turns back to it, and Bazi's settings hold more than a month. They keep their own state and use the other two parts.
- Draw `hook.panel(iso)` under the day detail: it is the page's reading of the tapped day.
- Each square leads with an everyday word; the terms are a small grey note. `plainCalendar.test.tsx` holds it.

## Calendar files

`src/calendar/ics.ts` writes iCalendar files by hand (no library): `toIcs` with CRLF line ends, text escaping and folding at 75 bytes (Thai text is several bytes a letter, so folding counts bytes, not letters). Timed events are written in UTC: `zonedTime` turns a local date and minute at an IANA zone into a moment, checking the offset twice so a clock-change day comes out right. All-day events use `VALUE=DATE` and are marked free time (`TRANSP:TRANSPARENT`).
- `alert` on an event is a reminder. An event's id is made from its date and what it is about, so a newer file updates the same events. Never change how ids are made.
- Files follow the app's language (`calendarFile.th.ts`); ids and date fields are the same in both. The good stretches of a day are in `src/pages/gooddays/stretches.ts`.

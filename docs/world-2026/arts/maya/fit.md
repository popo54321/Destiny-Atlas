# Maya day count: where it goes in the app

Written 22 December 2026 for J63 (build row B7 in [`../app-fit.md`](../app-fit.md)), from the code on that day. Design only: no code was changed. J47 is changing the interface, so find things by function name, and check the names again before building. `sources.md` and `culture.md` for this art weren't written yet, so their corrections win over the texts here.

## The answer

- **Main place:** the new "Short readings" page (`#short`), as the biggest short reading: your day, today and choosing a day, and the year.
- **It stays on Readings too.** The fold there keeps the same card, so nobody loses it.
- **Small lines elsewhere,** off until the person turns them on: Today, Home (only on the person's own day) and the day panel in Calendar. Good days gets a link.
- **Nothing** in Compatibility, lucky colours, lucky numbers, life periods, Export, reminders, share pictures, "What to see" or the combined answer.
- **The missing "today is your day" is a real fault.** It can be fixed on its own, before the rest.
- **Thailand's date is on purpose** in `todayYmd()`, but the app has three functions with that name and they don't agree.

## What is there now

| Piece | Where |
|---|---|
| Day and next return | `mayaDay`, `nextMayaDay`, `EIGHT_BATZ` in `src/sections/small/tzolkin.ts` |
| The 20 days | `DAY_SIGNS`, `TZOLKIN_SOURCES` in `src/sections/small/tzolkinText.ts` |
| The card | `MayaDay` in `src/pages/small/MayaDay.tsx`; its words are `maya` in `words.ts`, `words.th.ts` and `words.types.ts` beside it |
| Where it shows | The last fold (`read-maya`) in `ReadPage`, `src/pages/readings/ReadPage.tsx`, only when `wide && family === null` and the page is set to "by art" |
| Tests | `src/sections/small/small.test.ts`, `src/pages/small/smallPages.test.tsx` |

Thai readers start on `culture:thai` (`startLens` in `src/shared/lens/lens.ts`), so they never see it unless they choose Everything.

### Faults to fix

1. **A person's own day is never announced.** `nextMayaDay` starts looking at `k = 1`, the day after `from`. Someone born on 15 April 1994 (4 Tz'ikin) who opens the card on 12 January 2027, which is their day, reads only "Your day comes round again on Wednesday 29 September 2027".
   - Keep `nextMayaDay` as it is. "The first day after" is right for the next 8 B'atz' as well, and tests rely on it.
   - Add `sameDay(a, b)` and let `MayaDay` choose the line: "Today is your day", then the next date.
   - The same gap affects `newRound`. On 9 March 2027 the page would skip that day's 8 B'atz'. Say "A new round begins today".
2. **2012 is on the page.** `maya.count` explains the count with "21 December 2012 as 4 Ajpu". Section 9 of the culture check says never to mention 2012. Use 18 January 2025, 8 B'atz', which AGN published. The 2012 date can stay in the tests.
3. **Lines about illness.** Change the four in part 13 of `rules.md` (Iq', Kan, Kej, Kame), with the Thai to match.
4. **The art's word comes first.** The big line is "4 Tz'ikin", which means nothing to a newcomer. Put "The bird" first and the name in small grey type, as Po's no-jargon rule asks.
5. **Today's Maya day is hidden** inside the "Where this comes from" fold.

Faults 1 to 4 don't need the Short readings page. They can go in one small pull request once J47 and J54 are done.

## The todayYmd() question

**`calculation.md` is right about the function the Maya page uses, and it is on purpose.** The function in `src/pages/birth/helpers.ts` adds seven hours to world time, under the comment "Today in Thai time, where the app's users mostly are". It came with #171. The Festivals page has had the same code and comment since #147, and HANDOVER describes that page as "today in Thai time".

**The reason given there, "so it agrees with the other pages", is only partly true.** There are three functions called `todayYmd`, and other pages use other clocks:

| Whose date | Where |
|---|---|
| Thailand's, always | `todayYmd` in `birth/helpers.ts`; `todayYmd` in `FestivalsPage.tsx`; `HolyDays` on Today; `startChoices` and `todayInBangkok` in `YearAheadPage.tsx` |
| Bangkok, or the birth place if the person chose that | Today and Home: `placeOfSaved` in `src/pages/today/dayAnswer.ts`, passed to `nowIn` |
| The device's | `todayIso` and `thisMonth` in `src/calendar/monthShift.ts` (Calendar); `today` in `gooddays/choices.ts`; `todayYmd` in `src/pages/export/options.ts`; `localToday` in `src/people/vows.ts`, which reminders also use |

In Thailand they all agree. Elsewhere:

- London in winter gets tomorrow's Maya day from 17:00, and New York from noon.
- Tokyo gets yesterday's until 02:00, and Sydney until 04:00 in its summer. `calculation.md` mentions only the readers to the west.
- The Calendar can ring the 22nd as today while the Maya card already reads the 23rd.

**What else the one in `birth/helpers.ts` affects:**

| Page | What moves | How much it matters |
|---|---|---|
| `MayaDay` | Today's day, the next return, the next 8 B'atz' | Every day. "Today is your day" would come on the wrong evening |
| `Ages.tsx` | The Thai unlucky age changes on a birthday; the Japanese one with the year | A few hours around those dates |
| `KoreanYearBook` | Which year's verse opens (`tojeongYear`) | One day a year |
| `ChongPage` | Which clash year opens (`startYear`) | One day a year |

**Decision for the Maya count:** don't change the shared function in this job. Give the cards a `today` prop, filled from the date the Today page uses (`nowIn(placeOfSaved(load(), who).timeZone)`). Home, Today, Readings and Short readings then agree, and people in Thailand see no change. Always print the date beside the Maya day, so a traveller can tell which day is meant.

That still gives a reader in London who was born in Bangkok the Thai date, because the app never asks where someone is now. A proper answer is an app-wide choice. See the suggestions.

## The page, in order, at 360 px

One card would have to answer three questions, so it is split under the three headings `app-fit.md` gives. Each part loads when opened. Leave about 300 px for text once margins are taken off; nothing may scroll sideways.

### Under "Your birth": Your Maya day

| # | Block | Open? | Needs |
|---|---|---|---|
| 1 | "The bird", with "4 Tz'ikin" small and grey | Yes | Birth date |
| 2 | Today line, **only on the day**: "Today is your day." In a soft box with words, never colour alone | Yes | Today |
| 3 | What Zunil's daykeepers say of people born on it (one or two sentences) | Yes | |
| 4 | How strongly it shows: the number, in one sentence | Yes | |
| 5 | "Your day shows things you can work on. It doesn't fix who you are." | Yes | |
| 6 | When it comes round next | Yes | Today |
| 7 | **What daykeepers in other towns add**, with something to work on | Fold | |
| 8 | **Love, work, money, family**: only the headings this day has lines for | Fold | |
| 9 | **Born after dark?** A note, only when it applies | Under block 6 | Time, place |
| 10 | **A living tradition**: the three `respect` lines | Fold, with one line of credit always in view | |
| 11 | **Details and sources**: names in K'iche' and Yucatec, the 260 days, midnight, other towns, the general line on what was left out | Fold | |

- Blocks 1 to 6 are what the reader came for. Keep them within one screen, about 90 English words.
- Block 8 has no gaps on show. A day with only work and money lists those two and says nothing about the others.
- Use section 7 of `rules.md` to settle clashes between towns.
- Kame's plain name is "those who came before us". Details explains the word as `rules.md` allows, in the same place where every other day's name is explained.
- **The 13-day group is left out.** `calculation.md` found no highland source that reads a person by it.

### Under "Today": Today in the Maya count

1. The date, then today's day in plain words: "Tuesday 22 December: the jaguar", with "9 I'x" in grey.
2. What the day suits. Things people do and things they ask for in prayer keep separate wording.
3. "Today is your day", when it is.
4. **Choose a day**: a drop-down of what it is for, then the next three days with their dates. No grades, stars or "avoid".
5. The next special day: 8 B'atz' (9 March 2027), 9 B'atz' (18 April) or 1 Ajmaq (23 April).
6. **Show the Maya day on Today and in the Calendar**: a switch, off at first.

### Under "Your year": The Maya year, the same for everyone

1. The kind of year, in one or two sentences, with its dates. In December 2026 that is 1 Kej, from 18 February 2026 to 17 February 2027.
2. The next year: 2 E, from 18 February 2027.
3. "This is about the year itself, for everybody. It isn't worked out from your birthday."
4. Both sources named: don Rigoberto Itzep of Momostenango, and Barbara Tedlock's book on the same town.
5. Details: other communities start the year a day or 40 days later.

## Every function in turn

| Function | Shown | Where, or why not |
|---|---|---|
| Readings | Yes | The present fold, same card as "Your birth" |
| Short readings | Yes | The main place, all three parts |
| Calendar | One line, if switched on | The tapped day's panel, never the cell |
| Today | One line, if switched on | Under the festivals |
| Home | One line, on the person's own day only, if switched on | In "Your day" |
| Good days | A link | For purposes with a sourced rule |
| Year ahead | A link | To Short readings |
| Festivals | Later | 8 B'atz' and the new year, once origins exist (A8) |
| About the arts | No article | "Details and sources" does that job |
| All systems | No | It lists full arts and their buttons |
| "What to see" | No tick box | A link to Short readings, as in `app-fit.md` |
| Compatibility | No | No rule from birthdays exists |
| Lucky colours and numbers | No | None exist |
| Life periods | No | One source, the same for everyone |
| Export | No | See below |
| Reminders | No | See below |
| Share pictures | No | See below |

### Readings

- `ReadPage` keeps `<Fold className="read-maya">` with the same component. Leave its condition alone. When A4 replaces `lens === 'all'` with `isWide`, this one follows.
- Nothing goes in `SubjectView`. It gives marks per art and is typed by `ArtId`. The Maya love, work, money and family lines stay in block 8.
- Add "More short readings" under it with A6.

### Calendar

- `DaySheet`, in the "datesTitle" part after the other dates: "Maya day count: the jaguar (9 I'x)". On special days add a second sentence, such as "A new round of 260 days begins."
- The five days before the new year get "A quiet day before the Maya new year." In 2027 these are 13 to 17 February.
- **Not in the grid.** A cell is under 50 px wide on a phone and already holds the date, the traditional date and a festival.
- Don't add Maya to `DATE_CULTURES` in `src/calendar/month/dates.ts`. It isn't a `CultureId`.
- Put the line in `DaySheet` itself, not in `DayReading`. Today also draws `DayReading`, so a line there would show twice on that page.

### Today and Home

- `TodayPage` passes `after` to `DayReading`. Put `MayaToday` there, after `HolyDays`, loaded the same lazy way. One line: today's day and what it suits, linked to Short readings. On the person's own day it starts with "Today is your day in the Maya count."
- `HolyDays` returns nothing when the week has no festival, so `MayaToday` must stand beside it, not inside it.
- Home: a row in `YourDay`, only on the person's own day. That is once or twice a year.
- `YourDay` returns early when no art can read the day. The row can be missing then; Today still has it.
- Both need the person from the header. With no birth details, Today shows the general line and Home shows nothing.

### Good days

The finder ranks days by arts that give grades. This one gives none, so it stays out of `findDays`, `ART_ORDER`, the calendar file and the combined answer.

- `GoodDaysView`, under `WeddingCustoms`: one link, "Days K'iche' Maya people choose for this". Show it only when the switch is on and the purpose is in the table below. It opens "Choose a day" with that purpose set, by a small handoff like `askGoodDays`.
- The link sits below the best days, so nobody takes it for part of the answer.

| Purpose id in `purposes.ts` | Days | Limit |
|---|---|---|
| `proposal` | B'atz', Aq'ab'al, E, Aj, Kame | B'atz' and Kame on low numbers, Aq'ab'al on 2 to 9 |
| `wedding` | The same day name 40 days after the proposal | Ask for the proposal date first, or show pairs |
| `travel` | E, Ajmaq | |
| `business` | Tz'ikin, Q'anil, Ajmaq | |
| `project` | E, Q'anil | |
| `study` | No'j | |
| `repay` | Toj, K'at | |
| `planting` | Q'anil | |
| `creative` | B'atz' | |
| `groundbreaking` | Aj, Ajpu | |
| `lawsuit` | Tz'i', Kan | |

- Saying sorry, giving a present and time with family have no matching purpose. They appear only in Choose a day. Don't stretch `settle` or `visitfamily` to fit.
- Give nothing for a haircut, treatment, moving house or a car, and nothing for purposes that only borrow a rule through `base`. A flight isn't in the sources.
- **Weddings show pairs.** From 22 December 2026: propose on 17 February 2027 (1 B'atz'), marry on 29 March (2 B'atz'). Credit "Momostenango, in the 1970s".
- **"Low" isn't defined for B'atz' and Kame.** I would use 1 to 5, the band in `rules.md` part 5. That joins two sources, so it is our reading, and the master or historian should confirm it.
- No lottery, gacha or gambling purpose may link here (rule 12 of the culture check).

### Year ahead

`app-fit.md` lets Year ahead show the short readings of the person's chosen cultures. Maya can't be chosen, so it gets only the "More short readings" link. It must not touch the month marks, "Dates to note" or the print page. This differs from part 15 of `rules.md`, which put the year on the Year ahead page: a line "for everybody" would sit there between two things worked out for the person.

### Festivals

8 B'atz' and the start of the K'iche' year are public days and the culture check passed them. They need `OriginId` (A8), because `CULTURES` in `src/sections/festivals/types.ts` holds six cultures. Name the K'iche', describe the day, and don't tell the reader to hold a ceremony. `FIRST_TIME` requires one easy thing to do: "Read about the day" is enough. Festival reminders then follow by themselves for people whose choice includes that origin.

### About the arts and All systems

`ArticleId` is `ArtId | 'combine'`, and `LearnPage` takes its colours from the id. An article would need changes there for one short text. The Details fold covers it: who keeps the count, how it works, how old these readings are (1970s to 2010s), how towns differ and what was left out. `SystemsPage` can end with one link to Short readings, for every small art at once.

### Export

`ExportRequest.arts` holds `ArtId`s, and the other two short readings aren't exported either. The document asks an AI chat to read the charts further. With three lines of Maya text, a chat would fill the gaps from websites, with the credits lost.

### Reminders

Nothing new. `KINDS` has five kinds and a notice a day is the limit. The day comes once or twice a year, and Home already says so.

### Share pictures

`SharePicture` is on Today, Good days, Compatibility and Dreams. None of those pictures should carry a Maya line. Maya authorities have objected to the calendar being turned into a commodity and folklore, and a picture travels without the credit or the "doesn't fix who you are" line.

## Where I differ from app-fit.md

1. **One short reading can have several parts.** `SMALL_ARTS` gives each one a single question. Maya answers three. Let an entry hold a list of parts: `{ question, title, note, load }`.
2. **"Your year" is the wrong heading for this part.** Call the heading "The year" (Thai "ปีนี้"), or keep "Your year" and let the card say "the same for everyone" in its title.
3. **A switch is needed.** `app-fit.md` suggests a link on Today. A day count is most useful as a line, but it isn't in "What to see". One switch, off at first and kept in a new key, `bazi.maya.v1`, keeps everyone's Today page as it is.

Everything else follows it: `OriginId` `maya`, the Americas and the Pacific for finding it, and no place in the lens, voices or golden files.

## Text to write

Drafts, already through the two writing skills once. Read them again when the page is on screen. Lengths are per item, in characters.

| Text | English | Thai | Length |
|---|---|---|---|
| Card title | Your Maya day | วันเกิดแบบมายา | 15 |
| Its note | From the 260-day count kept in Guatemala (Cholq'ij) | จากปฏิทิน 260 วันที่ชาวมายาในกัวเตมาลายังใช้อยู่ | 50 |
| Today is your day | Today is your day. This pair of number and name comes round every 260 days. | วันนี้ตรงกับวันเกิดแบบมายาของคุณ เลขกับชื่อคู่นี้เวียนมาทุก 260 วัน | 75 |
| After that | The next one is Wednesday 29 September 2027. | ครั้งต่อไปคือวันพุธที่ 29 กันยายน 2570 | 45 |
| New round today | A new round of 260 days begins today. | วันนี้เริ่มรอบ 260 วันรอบใหม่ | 40 |
| Number, light | Your number is 4, one of the light ones, so your day's character shows gently. | เลขของคุณคือ 4 อยู่ในกลุ่มเบา นิสัยตามวันเกิดเลยออกมาแบบนุ่มๆ | 80 |
| Number, middle | Your number is 7, in the middle, so your day's character is balanced. | เลขของคุณคือ 7 อยู่กลางๆ นิสัยตามวันเกิดเลยพอดีๆ | 70 |
| Number, strong | Your number is 11, one of the strong ones, so your day's character shows clearly. | เลขของคุณคือ 11 อยู่ในกลุ่มแรง นิสัยตามวันเกิดเลยเห็นชัด | 80 |
| Under all three | A high number isn't luckier than a low one. | เลขมากไม่ได้แปลว่าโชคดีกว่าเลขน้อย | 45 |
| Not fixed | Your day shows things you can work on. It doesn't fix who you are. | วันเกิดบอกเรื่องที่คุณพัฒนาได้ ไม่ได้กำหนดว่าคุณต้องเป็นคนแบบไหน | 65 |
| Credit | Told by daykeepers in Zunil, Guatemala. | เล่าโดยผู้ดูแลปฏิทินที่เมืองซูนิล กัวเตมาลา | 45 |
| Second fold | What daykeepers in other towns add | ผู้ดูแลปฏิทินเมืองอื่นเล่าเพิ่มว่า | 35 |
| After dark | You were born after dark. Some Maya communities start the next day at nightfall, and would say your day is the road (9 E). | คุณเกิดหลังฟ้ามืด ชาวมายาบางชุมชนเริ่มนับวันใหม่ตั้งแต่ค่ำ ถ้านับแบบนั้นวันของคุณคือถนน (9 เอ) | 120 |
| Time not known, Details | If you were born after dark, some communities would count the next day: the road (9 E). | ถ้าคุณเกิดหลังฟ้ามืด บางชุมชนจะนับเป็นวันถัดไป คือถนน (9 เอ) | 90 |
| Choose a day | What is the day for? | จะเลือกวันไปทำอะไร | 20 |
| Wedding pair | Propose on this day, then marry 40 days later. | ขอแต่งงานวันนี้ แล้วแต่งในอีก 40 วัน | 45 |
| Not graded | These are days people pick by custom. The others aren't bad days. | เป็นวันที่คนนิยมเลือกตามธรรมเนียม วันอื่นไม่ได้แปลว่าไม่ดี | 65 |
| Switch | Show the Maya day on Today and in the Calendar | แสดงวันแบบมายาในหน้าวันนี้และปฏิทิน | 45 |
| Good days link | Days K'iche' Maya people choose for this | วันที่ชาวมายากิเชเลือกสำหรับเรื่องนี้ | 40 |
| Year 1 Kej | A forceful year. New people take the lead. Spend with care. | ปีที่มีแรงมาก คนใหม่ๆ ขึ้นมานำ ใช้เงินให้รอบคอบ | 60 |
| Year E | A calm year for making plans and for trade. | ปีที่สงบ เหมาะกับการวางแผนและค้าขาย | 45 |
| Year No'j | A year for thinking. Check an idea before you follow it. | ปีของการใช้ความคิด มีไอเดียแล้วเช็กให้ดีก่อนลงมือ | 55 |
| Year Iq' | A changeable year. Clear out what no longer works and leave some slack. | ปีที่เปลี่ยนแปลงบ่อย อะไรใช้ไม่ได้แล้วก็เลิก และเผื่อเวลาไว้บ้าง | 70 |
| For everybody | This is about the year itself, for everybody. It isn't worked out from your birthday. | เป็นเรื่องของปีนี้สำหรับทุกคน ไม่ได้คิดจากวันเกิดของคุณ | 85 |
| Left out | We left out old lines about death, illness and crime, on every day. | เราตัดคำเก่าที่พูดถึงความตาย ความเจ็บป่วย และอาชญากรรมออกจากทุกวัน | 70 |

The example names in brackets come from the code, and so do all dates.

**Longer sets, from the tables in `rules.md`:**

| Set | Items | Length each | Total English |
|---|---|---|---|
| Short plain name of each day ("the bird") | 20 | 5 to 30 | 300 |
| What other towns add, with something to work on | 20 | 100 to 160 | 2,600 |
| What each day suits | 20 | 60 to 110 | 1,700 |
| Work lines | 20 | 25 to 60 | 850 |
| Love, money, family | 5, 11 and 5 | 25 to 70 | 1,000 |
| Extra line on a number | The 8 numbers with one (3, 4, 6, 7, 8, 9, 13 and 1) | 40 to 80 | 500 |
| Details, year, special days | about 12 | 60 to 200 | 1,500 |

That is about 8,500 characters in each language with the short lines above. Thai comes out about the same. Leave a missing line missing: no filler such as "nothing special for love". In Thai, use the Thai names and keep K'iche' spelling to the Details table.

## Tests

**Sums (`small.test.ts`)**

- The published dates in `calculation.md`, rows 1 to 14.
- Year starts, rows 15 to 26: 29 February 1984, and the number going from 13 back to 1. Every bearer from 1583 to 2199 is Kej, E, No'j or Iq'.
- Today is the person's day: `sameDay` is true, and the next date is 260 days on. Test the day before and the day after too.
- 8 B'atz' on the day itself, 9 March 2027.
- After dark, rows 27, 28 and 36 to 39. Add a place with no coordinates (18:00), one where the Sun doesn't set, and one where it sets after midnight.
- The finder: number limits, three results in order, and every wedding exactly 40 days on with the same name and a number one higher (13 goes to 1).

**Pages (`smallPages.test.tsx`, Today, Calendar, Home, Good days)**

- With the clock at noon in Bangkok on 12 January 2027, a birth date of 15 April 1994 shows "Today is your day" and 29 September 2027. The day before, it shows only 12 January.
- With the clock at 17:30 world time and Bangkok chosen, Readings and Today give the same Maya day.
- The switch is off by default, and with it off Today, Home and Calendar are unchanged. Turned on, each shows one line.
- `culture:thai` still shows no fold on Readings, but the Short readings page works.
- No birth details: "Your birth" asks for them, and the other two parts still work.
- Export, Compatibility and the Good days ranking are the same with the switch on or off. Golden files must not change.

**Words**

- Every text in both languages, no Latin letters in Thai outside Details, no "2012", "Mayan", "zodiac", "horoscope" or "prophecy".
- The words part 2 of the culture check bans, in every set. The general "left out" sentence is the only exception.
- Blank lines stay blank: the 15 days with no love line show no Love heading.
- Each part names a town or a person as its source.

**By eye:** 360 px in both languages with large text, the longest day name (Aq'ab'al), light and dark, the website and the Android app, Android's back button on the page, and outside links in both.

## Build steps, in order

Nothing starts before J47 and J54 are merged.

1. **M1, the fixes.** "Today is your day", 8 B'atz' today, no 2012, the four illness lines, plain name first, the `today` prop. Files: `tzolkin.ts`, `tzolkinText.ts`, `MayaDay.tsx`, the three word files, the two test files. Needs nothing else.
2. **M2, the sums.** Year and bearer, after dark, finder, special days, in `tzolkin.ts` and a new `mayaDays.ts`. For after dark: local noon through `localToUtc` (`src/chart/engine/time.ts`), then `sunTimes(...).set`, and compare with `chart.utcMillis`. Only births from noon to midnight count.
3. **M3, the texts.** Both languages, checked against `sources.md` and `culture.md`. Can be written beside M2.
4. **Wait for A6** (Short readings), with parts allowed per entry. A3 comes before it for the origin.
5. **M4, the cards.** Your day, Today with Choose a day, and the year, each loaded when opened. Keep the finder's code out of the Readings fold.
6. **M5, the lines elsewhere.** The switch and its key, `MayaToday`, the row in `YourDay`, the line in `DaySheet`, the link in `GoodDaysView`.
7. **M6, later with A8.** The two festival entries.

Each one updates ROADMAP. M4 and M5 also update HANDOVER, the table in `docs/world-expansion.md` and `changelog.ts`. It is all web code, so no new APK.

**Size: medium.** M1 is small. M2 to M5 are one new sums file, three cards, five small hooks into other pages and about 8,500 characters of text in each language. The text is the largest part. It is far less than a full art, since no registry, export or golden file changes.

## My suggestions

These are mine. No source or earlier decision asks for them.

1. **Ship M1 early.** It corrects things people can read today, and it is small.
2. **Settle "today" for the whole app in a separate job.** Rename the three functions so each says whose date it gives (`thaiToday`, `deviceToday`). Then decide which pages follow the reader's own date. I would use the device's date for personal pages and Thailand's for Thai holy days. It changes nothing for people in Thailand.
3. **Let people type any date in "Today"**, for a child's or friend's day, without saving a person.
4. **Link to the daykeepers' own PDF near the top**, in the credit line. The culture check asks for a link to their text, and in the sources fold few will see it.
5. **Count the rounds** in Details: "You have lived 45 full rounds of 260 days". It is only a sum and must say so. Hide it for a birth date in the future.
6. **Drop the AtitlanVida link** from `TZOLKIN_SOURCES` if the historian can't tie any line to it. It is a travel site.

## Open questions

- What counts as a low number for proposing on B'atz' and Kame?
- Does the switch need to exist, or would Po rather have the line on Today for everyone? I recommend the switch.
- Whether A6 will accept several parts per entry. If not, make three entries: `mayaBirth`, `mayaToday` and `mayaYear`.

# Mahabote: where it goes in the app

Written 22 December 2026 by the app expert for J59. A design only; no code was changed. It comes after the other files here and follows them in this order: `sources.md` decides what may be said, `culture.md` how it is said, `calculation.md` the dates and `rules.md` the rest. What all new arts share is in [`../app-fit.md`](../app-fit.md), and the shared code changes are described in [`../tibetan/fit.md`](../tibetan/fit.md).

Functions were read on the research branch. `main` has since taken J47, J54 and "Ask AI" (#194), so trace each name again before building.

**Measured or estimated.** The combined-answer shares, the calendar counts, the phone layout and the contrast were run on a copy of the code outside the repository. Text lengths, line counts and file counts are estimates.

## The answer in short

- **A full art, on the small side.** Its home is Readings: one of seven birth houses, from the weekday and the Burmese year.
- **It fills** Readings, Calendar, Today, Good days, a yearly card in Year ahead, Compatibility for couples and business, Export, the articles and "What to see".
- **It leaves empty** lucky colours, lucky numbers, the day's lucky direction, life periods, good hours (apart from a few split Wednesdays), marks on single months, and health, money, love and family in Readings by subject.
- **In combined answers it is a new voice, `burmese`, at half strength.** Its day table gives the same mark for every kind of start.
- **Two rules must be counted once:** the couple lists it shares with Thai astrology, and the slow days it shares with northern Thai วันเสีย (the two agree on 895 of about 900 days).

| Function | Filled? | What the user gets |
|---|---|---|
| Readings, plain and full | Yes | The birth house, the drawn chart, the house this year |
| Readings by subject | 1 of 5 | Work |
| Calendar | Yes | Own page, and Burmese dates on the month grid |
| Today, Home | Yes, the day's mark only | Good day, slow day, or nothing marked |
| Good days | Yes, for starting things | The same mark for every start; more for weddings; a line for travel |
| Year ahead | Yes, as a year | One line, April to April |
| Compatibility | Couples and business | One answer from the birth weekdays, with no score |
| Lucky colours, numbers, direction | No rule | A plain line saying so |
| Life periods | Same as the Thai ones | The row isn't there |
| Export, About, All systems, "What to see" | Yes | As the other arts |
| Reminders, share pictures | Yes, with gaps | Part 2 |

### Where this differs from the other files

| File | It says | Here | Why |
|---|---|---|---|
| `app-fit.md` 5 | Not in Compatibility, unless a rule is found | In, for couples and business | The marriage pairs now have four sources |
| `app-fit.md` 3 | One voice for each new tradition | Yes, but this one counts half | Part 3 |
| `culture.md` 1 and 4 | Five rows for each house, with money and people | Character and work from shared lines. Money and people only under "One Burmese astrologer adds" in the full version | `sources.md`: no money or love line has two voices |
| `culture.md` 3 | Titles for Thike and Puti: "The dreamer…", "The one who shines in good company" | New titles, in part 2 | Each rested on one voice. The other five stay |
| `culture.md` 5 | Year table with work, money, love and people | One line for each house | `sources.md` 4 |
| `sources.md` 4 | Puti's year: "Look after yourself" | "Leave time to rest" | `culture.md` 1: as a health line it marks one house out |
| `sources.md` 5 | "The early part is harder" (Binga, Marana) | Only the better later part | `culture.md` 1: children read this app |
| `calculation.md` 8 | Yan Naing Aye's full good-day table | The two-source table in `rules.md` 8, with the Tagu note corrected | `sources.md` 9 |
| `rules.md` 10 and 11 | A material for each birth day | Left out of the first version | Wednesday has none, so those readers would get a gap |

## 1. The pieces

The Thai art (`src/arts/thai/`) is closest in shape: a birth weekday, day rules, couple lists. Copy how it splits calculation, words, view and calendar. Mahabote needs no planets, no birth sign and no library.

| New file | Holds |
|---|---|
| `src/core/burmese/calendar.ts` | `burmeseYear`, `newYearDay`, `atatMoment`, `burmeseDate`, from `calculation.md` 2, 3 and 7. In `core`, because Festivals and the month grid need it too |
| `src/arts/mahabote/mahabote.ts` | `houseOf(year, weekday)`, `chartOf(year)`, `mahaboteChart(chart)` with the second answer, and `dayMark(date)` |
| `HouseChart.tsx`, `YearHouse.tsx` | The drawing and the year card, for Readings and Year ahead |
| The usual set | `index.ts`, `base.ts`, `MahaboteView.tsx`, `MahaboteCalendar.tsx`, `reading.ts`, `goodDays.ts`, `yearAhead.ts`, `match.ts`, `topics.ts`, `export.ts`, `article.ts`, `mahabote.css`, and the words with their Thai twins |

- Keep each person's chart in a `WeakMap`. Add nothing to `gdPerson` in `src/calendar/gooddays/person.ts`, which works out every art for everyone.
- Don't use `birthWeekday` or the Thai lunar calendar from `suriyayatra`. Both count differently.
- No new setting. Midnight and noon are fixed. The "day start" choice belongs to the Thai art.

## 2. Every slot and function

### ArtModule, slot by slot

| Slot (`src/arts/types.ts`) | Mahabote |
|---|---|
| `id`, `culture`, `tradition` | `mahabote`, `burmese`, `burmese` |
| `names` | Short: Burmese / พม่า. Native: မဟာဘုတ်, always after the English or Thai. Method: "your birth weekday, and the Burmese calendar's good and slow days" |
| `info` | Filled |
| `goodDays` | Filled. `null` for a matter it doesn't cover, and outside 1900 to 2100 |
| `goodDaysFocus` | Left out. Only Zi Wei needs it |
| `match` | Filled for love and business, with no score |
| `export`, `exportSize` | Filled. Expect about 90 characters a day; measure it |
| `lucky`, `dayDirection` | Left out |
| `yearAhead.month` | Left out: no rule |
| `yearAhead.keyDates` | Burmese New Year's Day, when the yearly house changes |
| `yearAhead.year` | The new slot from `tibetan/fit.md` part 3 |
| `topics` | Part 3 |
| `article` | Filled |

### Readings

**Plain version, first.** Four cards in `MahaboteView.tsx`, reached through `src/arts/views.ts`:

1. **Your birth house.** The title, then two or three sentences from the "safely say" column of `sources.md` 5, then one thing to do.
2. **The chart**, with your box marked (part 5).
3. **Your house this year**, with its dates and one line.
4. **Your birthday corner.** "At Shwedagon and many other pagodas, people pour water over the Buddha image at the corner for their birth day", with the corner and the animal, and a link to Shwedagon in Places to pray.

| House (Details only) | Title, English | Title, Thai | Short word on the chart |
|---|---|---|---|
| Binga | The one who goes their own way | คนที่มีทางของตัวเอง | Change · เปลี่ยนแปลง |
| Marana | The one who never gives up | คนที่ไม่ยอมแพ้ | All or nothing · ทำสุดแรง |
| Ahtun | The careful, upright one | คนซื่อตรง ทำอะไรรอบคอบ | Own effort · สร้างเอง |
| Thike | **The kind, generous one** | **คนใจดี มีน้ำใจ** | Kindness · น้ำใจ |
| Yaza | The proud heart with big goals | คนมีศักดิ์ศรี ตั้งเป้าไว้สูง | High aims · เป้าหมายสูง |
| Puti | **The one who gets there by real effort** | **คนที่ไปถึงได้ด้วยความพยายาม** | Moving on · ก้าวต่อไป |
| Adipati | The quick mind who likes to lead | คนหัวไว ชอบเป็นผู้นำ | Leading · ผู้นำ |

Bold titles are new. They and the chart words are mine, made from the shared lines, and the culture reader hasn't seen them. "Change" and "All or nothing" are also what the other schools call those houses.

**Full version**, under the usual "Show the detail":

- the Burmese year, the remainder and how the house was found;
- the house name with the one note `culture.md` 3 gives to all seven;
- "One Burmese astrologer adds…", at most two lines for each house, the same number for all seven, from the lines in `culture.md` 4 for money and for people. Name Nyein Aye Lu there. Use no line that Saya Wayda contradicts;
- the note on Wednesday when Thai is also chosen;
- where it comes from, and what was left out.

**Special cases**

| Case | What the user sees |
|---|---|
| No birth details | `ReadPage` already asks for them |
| No birth time | The house as usual. On a Wednesday, both corners: "before noon, south; after noon, north-west" |
| Born on the last festival day | The main house, and one folded line with the other one |
| Born after midnight and before sunrise | One folded line, only when the house would differ. The app's own idea, so say so |
| Born outside 1900 to 2100 | "This art covers births from 1900 to 2100" |

**Main results card** (`summaryOf` and `notesFor` in `src/systems/together.ts`): the title as headline, then two facts: the house this year and the birth day's corner. Give Burmese its own branch in `notesFor`. An unknown culture falls through to the Western notes today. With Thai chosen too, its note is the Wednesday line from `culture.md` 8. Say nowhere that the arts agree because both use a weekday.

**Ask AI** (on `main` since #194) copies the text of a part, folds included. Wrap each card in `AskPart`. The house name must travel with its note.

### Readings by subject

`READ` in `src/systems/subjects.ts`.

| Subject | Shown |
|---|---|
| Work | One or two sentences, for all seven houses. Below |
| Money, love | Silent. Only one astrologer has lines, and here they would stand beside other arts with no room for that caveat |
| Health | Silent. The old rules tie houses to diseases |
| Family | Silent. Some houses have only harsh lines, so nobody gets one |

`SubjectView` already lists arts that have nothing. Give Work `ease: null`: no house is graded. Add nothing to `NEEDS_TIME`.

| House | Work, a first draft |
|---|---|
| Binga | Plans change, and you come back stronger. Keep going when the first try doesn't work. |
| Marana | You give a job everything. Save some energy for the last stretch. |
| Ahtun | You work hard and learn well. What you build comes from your own effort. |
| Thike | People find you kind to work with. Put agreements in writing before you start. |
| Yaza | You hold yourself to a high standard. Choose one clear goal and finish it. |
| Puti | You get there by real work, even when things move around you. |
| Adipati | You talk well and like to lead. Finish one plan before you start the next. |

The first half of each line follows the shared table. The advice in the second half is the app's own.

### Today, Home and the day panel

`dayAnswer`, `DayReading`, `EachArtAnswer` and `YourDay` read `goodDays`, so they pick the art up.

| Day | Words | Share of days, 2026 to 2035 |
|---|---|---|
| Good | "Burmese calendars mark today as a good day to start something." If it is the reader's own birth weekday, add the line in `rules.md` 8 | 21% |
| Slow | The slow-day sentence in `culture.md` 7 | 25% |
| Good until noon (Wednesdays in Waso and Tabaung) | "Good to start things before noon. Take the afternoon slowly." | 3% |
| Slow after noon (Wednesdays in Tazaungmon) | "Take the afternoon slowly." | 1% |
| Nothing marked | "Burmese calendars don't mark today either way." | 50% |

- Everyone gets the same day. With no birth details it works too, without the birth-weekday line.
- Half of all days have no mark, and `GRADE_WORD` would call them "Mixed". The heading should say **"Nothing marked"**. This needs a small optional label on `ArtDay`, used only when the art stands alone or in its own row.
- A slow day has the shared grade "Needs care" (ต้องระวัง). That is a little stronger than "slow", so the sentence must always stand beside it.
- `slots` are filled only on the split Wednesdays. On other days `slotsNote` says "The Burmese calendar marks the whole day, with no better or worse hours." Check that `TodayTimeline` doesn't draw those days as fair all day.
- "Your day" on Home shows the mark. With Burmese alone it has no colour, number or direction row, and nothing from another art fills the gap.

### Good days, purpose by purpose

**The rule.** The sources mark a day for beginnings and important work and give no list of purposes. So the art answers for beginnings and stays silent on the rest. Which purposes count as a beginning is the app's own choice, and the method line on the page must say so.

| Purposes in `src/calendar/purposes.ts` | Answer |
|---|---|
| Any important matter | The day's mark |
| Wedding, marriage registration, wedding party | The mark, and the month |
| Proposal, engagement, first date, setting up the bridal bed, groom moving in | The mark |
| Home: moving, house-warming, office move, buying, selling, renting, building steps, new bed | The mark |
| Work: all except resigning | The mark |
| Money: opening, sign, launch, announcement, signing, car, investing, loan, stock, machines, new number plate or phone number | The mark |
| Study: starting, enrolling, a skill, creative work | The mark |
| Travel: all six | The mark, and the direction line |
| Modern: side work, a stream or channel, a challenge | The mark |
| Health, haircut and nails; visiting the sick; children; faith; garden and animals; law; funerals; separation; resigning; exams; cleaning, pests, demolition; collecting, repaying, shipping, gold; games, lottery, loot boxes, competitions, posting; anything not named above | **No view** |

- Never put off a doctor, an operation or a funeral because of this table.
- Look each purpose up by its own id. `ruleId` would read separating by the rules for moving house.
- For a matter with no view, with Burmese alone: "The Burmese calendar has no rule for this. Try 'Any important matter' for the day in general, or add another art." Use the shared sentence from A1.

**Points** (the order comes from the sources, the numbers are ours)

| | Points |
|---|---|
| Good day | +2 |
| Good wedding month: Tagu, Kason, Nayon, Thadingyut after the full moon, Tazaungmon | +1, weddings only |
| Buddhist Lent, weddings only | −1 |
| Slow day | −3 |
| Split Wednesday | 0, with a reason, a warning and its hours |

Grades: Excellent from 3, Good from 2, Fair from −1.5. So only a wedding can be "Very good", a good day in Lent is middling for a wedding, and a slow day always needs care. **Never use `Tally.block`**: no source forbids anything, so this art can't hold down a combined answer.

- **Weddings.** Months without a good mark get the neutral sentence in `culture.md` 7. A Lent wedding gets its Lent sentence. The rest go in `WeddingCustoms.tsx`.
- **Travel.** One line by season: "An old Burmese custom was not to set out towards the east in these months." It has no weight, because the app doesn't know where the person is going.
- **Two people** (`PairDays`): the same day for both. Say so in place of two equal rows.
- Dates from 2028 get one line: "Expected. The calendar for that year isn't out yet."

### Calendar

- **Own page:** `MahaboteCalendar.tsx` in `src/arts/calendars.ts`, titled "Burmese calendar", since the marks belong to the calendar and not to Mahabote. Good and slow days carry a word as well as a colour. A tapped day gives the Burmese date, the mark and the reason. New key `burmeseCalendar: 'bazi.burmeseCalendar'` in `src/core/store/keys.ts`.
- **Month grid:** add `burmese` to `DATE_CULTURES` and `MAKERS` in `src/calendar/month/dates.ts`. The cell shows "waxing 5" / "ขึ้น 5", and the month's name on its first day. The panel says "Day 5 of the waxing moon in Nadaw, Burmese year 1388".
- Label the full moon and the new moon. For other Buddhist holy days, don't repeat the Thai วันพระ label: the two calendars can differ by a day.
- **A trap:** a good-day month is a Burmese month. Never look the marks up by the Thai month.

### Year ahead

A card above the months in `YearAheadPage.tsx`: "Your Burmese year", with the dates and one line. The running year is open and the next one folded, because twelve months nearly always cross April.

| House | English | Thai |
|---|---|---|
| Binga | A year of moves and changes. Leave room for plans to shift | ปีที่ขยับตัวบ่อย เผื่อที่ไว้ให้แผนเปลี่ยนบ้าง |
| Marana | Take things one at a time and don't overdo it | ทำทีละเรื่อง ไม่ต้องหักโหม |
| Ahtun | A good year to be seen and to build something | ปีที่คนเห็นผลงาน เหมาะกับการสร้างอะไรสักอย่าง |
| Thike | A good year for earning and for home | ปีที่ดีเรื่องรายได้และเรื่องในบ้าน |
| Yaza | A year for moving up. Seniors help. Go gently in love | ปีที่ได้ก้าวขึ้น มีผู้ใหญ่ช่วย เรื่องความรักใจเย็นๆ |
| Puti | A year of ups and downs. Go steadily and leave time to rest | ปีที่มีขึ้นมีลง ค่อยๆ ไป แบ่งเวลาพักบ้าง |
| Adipati | More duties, and effort pays. Leave time to rest | งานเยอะขึ้น แต่ลงแรงแล้วเห็นผล แบ่งเวลาพักบ้าง |

Under it: "This is for everyone born on a Friday. An astrologer would also compare it with your birth chart." Thai: "คำทำนายนี้ใช้กับทุกคนที่เกิดวันศุกร์ ถ้าไปหาหมอดู เขาจะเทียบกับผังวันเกิดของคุณด้วย"

- No grade and no marks on months. With Burmese alone, hide the month strip and show "The Burmese art reads the year as a whole, so there are no marks on single months." `Silent` must not say that the art has nothing to show.
- With other arts chosen, the card adds "This isn't counted in the monthly answer."
- "Dates to note" gets Burmese New Year's Day as a neutral date.
- `PrintYear.tsx` prints the card, in the web app and the Android app.
- Leave out the planet of the year. Thai ทักษาจร already does something like it by another count.

### Compatibility

`match.ts` gives **one answer**, from the pair table in `rules.md` 7 without the Tuesday and Wednesday morning pair, in the words of `culture.md` 6.

| Relationship | What it reads |
|---|---|
| Couple | All six lists: 10 good pairs, 2 mixed, 8 that need patience, 8 with no rule |
| Business partners | The four partner pairs only. Anything else is "no rule" |
| Colleague, friend, parent, siblings | "The Burmese lists are about couples and business partners." Listed with the arts left out |

- **No score, no bar, no red.** Use the match without a score from `tibetan/fit.md` part 3.
- "Nobody should call off a wedding over it" goes under every answer.
- `MATCH_WORDS.headline` ("A demanding match") must not be used. The answer's own first sentence is the headline.
- A Wednesday birth with no time shows both answers. If they are the same, it shows one.
- Two people born on the same weekday, and the birth houses as a pair: "no rule". For houses, the only old rule forbids matches, so it stays out.
- Details names the list the answer comes from: "partners", "friends", "element partners", "pairs that need patience". No Burmese memory words, there or in search.
- Add nothing to `ROLE_ARTS` in `src/match/advice.ts`.
- The share picture shows the sentence and no number.

### Lucky colours, numbers and direction

No rule. `luckyArts` leaves the art out by itself, and the page already names the arts that have none. The numbers 1 to 8 are the numbers of the days: never call them lucky. The birthday corner is a place at a pagoda. Don't use it in the compass, "Your day" or `HOUSE_TRADITIONS`. Wallpaper and bracelet have nothing to show, and with Burmese alone they should say so.

### Life periods

No entry in `PERIOD_ARTS`. The Burmese periods have the same lengths as มหาทักษา. With Burmese alone the fold disappears, as `hasLifePeriods` already does. The full reading has one line: "Burma and Thailand share the same life periods. You can see them under Thai astrology."

### Export

`export.ts`, English only: the rule and the year change in one line; Burmese year, remainder, weekday, birth house with its title and note, and the second answer if there is one; the house for each Burmese year in the range; one line a day with the Burmese date and the mark. Health words and memory words stay out. Add the art to `MS_PER_DAY` in `src/export/worker/client.ts` after measuring; it should be among the fastest.

### About the arts and All systems

- An article shaped like the Thai one but shorter: what it is, how the house is found, one example worked through (Tin Bo Bo's: U Thant, born 22 January 1909, a Friday, year 1270, remainder 3). It should also say what the art can't tell you, how it sits beside the Thai arts, where it comes from and what we left out. Start from the text in `culture.md` 9.
- U Thant's house is Marana. If that reads badly, use Wayda's example: year 1275, Friday, Yaza.
- Correct two things in `culture.md` 9: the readings now follow what at least two teachers share, and Shway Yoe's 1882 book has the weekday rhymes but not the seven houses.
- `systems.ts` and `systems.th.ts`: origin, how it works, strengths and limits. One limit is plain: no Burmese reader has checked it.
- `combine.ts`: what this art adds to the combined answer, that it counts half, and that shared rules count once.

### "What to see" and Home

- One row under "South and South-East Asia": **Burmese** · "Your character from your birth day, and days for starting things". Thai: **พม่า** · "นิสัยจากวันเกิด และวันดีสำหรับเริ่มเรื่องใหม่".
- Off for existing users, as `app-fit.md` recommends. One card on Home offers it: "New: Burmese Mahabote. Seven kinds of people, from the day and year you were born." Those who combine arts also read: "Your combined answers will change on some days."
- The culture buttons on Home take it from `GROUPS`.

### Reminders and share pictures

- **Good day:** follows `goodDays`. If the saved purpose has no rule and Burmese is alone, the Reminders page says so and sends nothing. Never send a slow-day notice.
- **Colour:** nothing for Burmese alone; say so beside the tick box.
- **Festival:** Thingyan, through the Festivals entry.
- Today and Good days pictures work without change, with "Nothing marked" in place of a grade where it applies.
- No picture shows a house name, only the plain title.

## 3. Combined answers

### Topics

| Topic | Read as |
|---|---|
| Work | `project` |
| Money | `business` |
| Love | `engagement` (the wedding months are for weddings only) |
| Travel | `travel` |
| Study | `study` |
| Home | `move` |
| Health | No view |

`topics.day` holds six topics. The missing one needs the third shared change in `tibetan/fit.md`: today a missing topic falls back to the day's own purpose and would be counted. `hour` stays off.

- No entry in `BOOST_GROUP` or `BOOST_ID`.
- The birth house, the year house and the chart never join. Neither does the Naga direction.

### Why it counts half

All six topics get the same mark on the same day. The app already has a rule for that: an art with one mood for the whole day counts half (numerology). But the half is applied **inside** a tradition, in `traditionViews`, and an art that is alone in its tradition gets its full voice back when the average is taken. Setting `'mood'` would therefore do nothing, and would also bring in a health answer.

Add an optional `voice` to `ArtTopics`, 0.5 here, and multiply the tradition's weight by it in `traditionViews` and `overall` in `src/core/agree/engine.ts`. The nine arts leave it out, so nothing changes for them.

### What it does to the answers

Every day of 2027, the app's three test people, the real Mahabote day table and the real engine. "Changed" means a different headline.

| Chosen before | Purpose | Changed at full voice | Changed at half |
|---|---|---|---|
| All nine arts | Any matter | 21% | 14% |
| | Wedding | 10% | 5% |
| | Moving house | 9% | 6% |
| | Business | 13% | 8% |
| | Travel | 18% | 10% |
| | New job | 17% | 9% |
| Thai and Bazi | Any matter | 18% | 15% |
| | Wedding | 9% | 7% |
| Thai alone | Any matter | 31% | 25% |
| Western and numerology | Any matter | 36% | 34% |

- With all nine arts, a day almost never jumped between good and needs care: under 0.2% at full voice, none at half. With Western and numerology alone it was 3–5% at full voice, and under 1% at half.
- **Split grows**, from 15% to 22% of days for any matter, at half voice as well. The split rule looks at how strong a voice is and ignores its weight. That is the number for Po to look at.
- "Held down by firm rules" doesn't grow, because this art has no bans.
- Someone with one or two arts sees roughly a quarter to a third of days change. That is what the new-art card has to warn about.
- **Limits of this run:** it counted good days in Lent as good for weddings, which part 2 doesn't, and the northern Thai days weren't switched on.

### Thai rules it shares

**Good days.** Burmese good days have nothing to do with the app's present Thai rules. For any matter, Thai says Good or Very good on 24% of Burmese good days and on 25% of slow days. So the worry in `app-fit.md`, that Burmese would only echo Thai, doesn't hold here.

**Slow days and northern วันเสีย.** These are one rule. From 2026 to 2035 there are 902 วันเสีย and 898 full slow days, and 895 are the same date.

- If "Count the northern bad days" is on **and** Thai is in the choice, the Burmese slow day gives no view that day. The Thai side keeps the vote, because that art was there first.
- Both are still shown, and the Burmese row adds: "Northern Thai calendars skip the same day. It is counted once."
- With the switch off, or without Thai, the Burmese slow day counts.
- `lanna/rules.md` says no source states the link between the two. So say that the dates are the same and nothing about who took it from whom.

**Couples.** The four lists of partners, friends, element partners and world enemies are the same 16 entries as คู่สมพล, คู่มิตร, คู่ธาตุ and คู่ศัตรู. Take them away and five pairs are left with an answer of their own (Thursday–Saturday, Monday–Friday, Sunday–Wednesday morning, Monday–Tuesday, Thursday–Wednesday afternoon). **All five need patience.** A Burmese vote made of the leftovers could only pull a couple down.

| Chosen | What Mahabote does in the combined match |
|---|---|
| With Thai | Shown on its own card and **not counted**. Line: "Thai astrology uses most of the same pairs, so this is counted once, on the Thai side." |
| Without Thai | Counts: good pairs +1, mixed 0, patience −0.5 (our numbers), no rule no view. Overall row only, and at half voice |
| Alone | Its sentence, with no overall mark |

- To build it: `ArtMatch` gets an optional `sharedWith: 'thai'` and a hidden `vote`. `compare` and `matchTogether` in `src/match/match.ts` leave the art out of the overall row, the average, "3 of 5 arts say good" and the highlights when the other art gave an answer.
- **Wednesday:** Thai splits it at 18:00 and Burma at noon, and the Thai day starts at 06:00. The same person can be one day in one art and another day in the other. Still count once, and show the note in `culture.md` 8.

### Checking the cut-offs

1. Leave `CUT`, `FIRM_TRADITIONS` and the split rule alone.
2. Keep the script in `scripts/`, so the same run can be done after Tibetan and after Java and Bali. Three people, every day of 2027, seven purposes, choices as in the table above, with the northern switch off and on.
3. Without Burmese chosen, every result must be the same as before.
4. Show Po two numbers before the new-art card goes out: headlines changed, and days split. If Split goes above **one day in four** for any matter with everything chosen, look at the split rule. The limit is my suggestion.
5. HANDOVER's table gives Split as 3.6% for any matter. The code of today gives 15%. Write the fresh table in the same pull request.

## 4. Data, sections and look

### Tables

7 × 7 houses (or the short formula, tested against the table); 8 birth days with planet, corner and animal; 12 months of good and slow weekdays; 6 couple lists; 5 wedding months; 4 Naga seasons; the calendar numbers and their corrections. The owners of the houses, the planet of the year and the ten other day tables don't go in.

### Entries in the sections

`app-fit.md` asks for at least three before a culture can be ticked. Each needs its own source check.

| Section | Entry | State |
|---|---|---|
| Festivals | Thingyan, with the date from `newYearDay` | Rule ready. Text to be sourced |
| Places to pray | Shwedagon, Botahtaung and the other Myanmar places are already in `asia.ts`, `asiaNew.ts` and `more.ts`. Give them the Burmese tag in `traditions.ts`. Later Kyaiktiyo, with the rule that only men may put gold on the rock | Ready, a tag |
| Signs | Hair washing: not on Monday, Friday or Saturday (Shway Yoe) | One source, 19th century; say so |
| Charms | The coconut hung for the house nat: describe it, offer nothing | Needs a source check |
| Dreams, lucky home | Nothing. The "nothing yet" note, with entries folded | |

Unlucky ages: nothing. J64 is planning these sections for the whole world, so fit in with it.

### A look of its own

**Teak brown on thanaka cream**, after the yellow bark paste worn on the face in Myanmar. Boxes have rounded corners like a wooden tray, and your own box is thanaka yellow. No pagodas, Buddhas, monks or gold leaf as decoration.

| Theme value | Colour | On paper `#f8f3dc` / card `#fffdf2` | Needed |
|---|---|---|---|
| `accent` | `#6a4a12` | 7.3 / 7.9; cream text on it 7.3 | 4.5 |
| `heading` | `#4a3410` | 10.5 / 11.5 | 4.5 |
| `accent2` | `#a2662a` | 4.2 / 4.6; darkened for small text 7.2 | 3 |
| `accent3` | `#4f6b2a` | 5.4 / 5.9 | 3 |
| `border` | `#dccf9f` | Decoration | – |
| Your box | `#f6e3a1` | Text `#2a2016` on it 12.5, `accent` on it 6.3 | 4.5 |

I put these colours through `groups.test.ts` and `readableColours.test.ts` on the copy, and both passed. `npm run contrast` still has to run on the finished pages. Compare the look on a phone beside Bazi, Thai and Vedic, which are also warm.

## 5. The seven houses on a 360 px phone

The old drawing has one box on top and three in each of two rows. It fits as it is, so keep the traditional shape. This is year remainder 1, for someone born on a Friday:

```
              ┌────────────┐
              │  Leading   │
              │    Thu     │
 ┌────────────┼────────────┼────────────┐
 │ Own effort │  Kindness  │ High aims  │
 │    Sat     │    Tue     │ Fri  [You] │
 ├────────────┼────────────┼────────────┤
 │ All or     │   Change   │ Moving on  │
 │ nothing Wed│    Sun     │    Mon     │
 └────────────┴────────────┴────────────┘
```

Drawn with the app's own style sheets, its page and card edges, and every box marked "You" to try the widest case:

| Width | Box | Text | Result |
|---|---|---|---|
| 360 px | 86 px wide, 81 to 99 px high | 14 px | Fits in English and Thai. Nothing scrolls sideways |
| 320 px | 73 px wide | 14 px | "เปลี่ยนแปลง" is 10 px too wide. Below 340 px use "เปลี่ยน" |

- `grid-template-columns: repeat(3, minmax(0, 1fr))`, 6 px gaps, and 2 px at the sides inside a box.
- Your box has the yellow, a 3 px edge **and** the word "You" / "คุณ". Colour alone isn't enough.
- **Tap a box** to see its title and who sits there. Each box is a button of at least 76 px. Open yours first. The other boxes show their title only, never a reading, because the art's planets-in-every-house readings were left out.
- No house names and no Burmese letters in the boxes. Some phones may show those letters as empty squares.
- A screen reader hears a list of seven in the traditional order, yours first: "Your house: high aims. Friday."
- The house of the year uses the same drawing at half height, or only its line. On Year ahead use the line.
- On a computer, limit the chart to about 420 px and put the reading beside it.

## 6. Text, tests and build steps

### Text to write

Estimates. Thai is counted as about 5.5 characters for each English word.

| Text | English words | Thai characters |
|---|---|---|
| Seven houses: title, short word, plain reading, work, what to do | 550 | 3,000 |
| "One Burmese astrologer adds", 7 × 2, and seven name notes | 300 | 1,650 |
| Seven year lines, dates, the "everyone born on" note | 180 | 1,000 |
| Days: marks, months, Lent, Naga, no rule, expected dates | 400 | 2,200 |
| Couples | 220 | 1,200 |
| Eight birth days: corner, animal, pagoda line | 150 | 850 |
| Special cases, overlaps with Thai, empty functions | 350 | 1,900 |
| Buttons, headings, calendar, months, screen-reader labels | 400 | 2,200 |
| About the arts, All systems, "What to see", new-art card, changelog | 1,600 | 8,800 |
| Section entries | 400 | 2,200 |
| Export (English only) | 200 | – |
| **Total** | **about 4,750** | **about 25,000** |

Write the seven readings from the shared table in `sources.md` 5, **without Nyein Aye Lu's text open**. That file says the first draft was too close to his.

### Tests

1. All 49 results, against the table and the short formula.
2. The published birth cases that passed, with the three `sources.md` 9 adds: U Thant, Wayda's year 1275, and Tin Bo Bo's year chart for 28 February 2010. Don't use the Patrick Swayze case; its published answer has a slip.
3. New Year's Day from 1900 to 2100, both sides; the last festival day; 11:59, 12:00 and no time on a Wednesday; before sunrise; births in New York and Auckland.
4. The calendar against the 1909 table, the full-moon holidays from 2020 to 2025 and the list for 2027, with first and second Waso and big leap years. Leave out the planet-of-the-year tests.
5. Good and slow days by the **corrected** table. No good day in Tazaungmon, no Thursday in Nayon.
6. Every purpose answers or returns `null`. No bans. Health never reaches a combined row.
7. All 36 couple answers. With Thai chosen, the combined match is the same with and without Mahabote. The five leftover pairs never vote beside Thai.
8. With the northern switch on, one slow day is counted once.
9. The year card changes no month. The existing golden files stay the same, letter for letter.
10. A list of forbidden words over readings, tooltips, Export, Ask AI and search, in both languages, with the Burmese memory words on it.
11. Each page with Burmese alone, Burmese with Thai, and `world`, at 360 px, in both languages.

### Pull requests

**Groundwork first** (`app-fit.md` part 6): A1 optional slots, A2 lists moved into the arts' folders, A3 regions, A4 `world` and `FIRST_NINE`, A5 loading on its own, A7 "What to see", A8 sections by people. A6 isn't needed.

A1 should also hold the three shared changes in `tibetan/fit.md` part 3 (a yearly reading, a match without a score, a topic with no view), since Mahabote comes first and needs all three. The year lord may use the yearly reading even earlier.

| PR | What | Needs | People see it |
|---|---|---|---|
| M1 | Three more small shared changes: `voice`, `sharedWith` with `vote`, and the "Nothing marked" label | A1 | No |
| M2 | `src/core/burmese`, `mahabote.ts`, the tables, tests 1 to 5 | – | No |
| M3 | Readings, chart, year card, look | M2, A1 | No, not registered yet |
| M4 | Good days, Today words, Burmese calendar, month grid | M2, A1 | No |
| M5 | Work by subject, Compatibility, Export, article, systems text, section entries | M1, M2, A2, A8 | No |
| M6 | Join it: ids, order, registry, culture, voice, golden files for the art alone, the 2027 run, HANDOVER | All of the above, A3 to A5, A7 | Only those who add it |
| M7 | The new-art card, after Po has used the art on his phone | M6 | Yes |

M3, M4 and M5 can be written side by side. M6 waits for all of them, because a half-filled art mustn't be offered. Each pull request updates `ROADMAP.md`. No new APK is needed.

**Size:** medium for a full art. About 35 new files and 3,000 lines with tests, 500 lines in shared files and 200 for the sections. For comparison, Nine Star Ki is about 3,700 lines.

### Not every line of the finish list can be ticked

In `docs/world-expansion.md`, "When an art counts as finished", write these in the pull request: subjects other than Work, lucky colours and numbers, life periods, and month marks have **no usable rule**.

## 7. Suggestions

These are mine and not from any source.

1. **"Which of the seven are you?"** as the first line on Home's new-art card and on a share picture: the title and the drawn chart, without a birth date. Two friends can compare in a second, which few of the arts allow.
2. **A strip of seven years.** From one year to the next everyone moves on two places in the traditional order and comes back after seven. Showing this year and next, with "it changes in April", tells someone in a hard-sounding house that it passes.
3. **Offer it in time for Thingyan**, in April 2027, when the yearly house changes and Songkran has everyone thinking about a new year. Don't rush for the date.
4. **Link the birthday page to Shwedagon.** `src/pages/birth/BirthdayPage.tsx` already shows the birthday Buddha. A line "At Burmese pagodas your corner is south-east" fits there for everyone, whatever they chose.
5. **A yearly job each November:** compare the new Burmese holiday list with the app, as `calculation.md` 7e asks. A test that fails from January when no list for the new year has been confirmed would remind whoever is working.
6. **If Po wants it out sooner:** M2 and M3 alone would make a good Short reading, with A6 in place of A7. The day marks and couples could follow.

## Not confirmed

- No Burmese reader has seen any of this, and nobody has read the new titles, chart words, work lines or year lines but me.
- The half voice, the vote of −0.5 for "patience", the good-day points and the list of purposes are our choices.
- The combined run didn't cover Compatibility.
- The chart was drawn in a test browser. No real phone, no Android app.
- **Job numbers clash:** `main` used J57 for "Ask AI", while this branch has J57 for northern วันเสีย. Whoever merges has to renumber.

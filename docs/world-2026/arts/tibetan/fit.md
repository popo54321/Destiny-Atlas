# Tibetan elements and the Mongolian seat: where they go in the app

Written 22 December 2026 by the app expert for J58, from the code at `8e2b11f`. The rules are in `rules.md`, the dates in `calculation.md`, and what all new arts share is in `../app-fit.md`. No code was changed. `sources.md` and `culture.md` for this art weren't written yet, so check this file against them. J47 is changing the interface, so trace every function name again before building.

## The answer in short

- **Yes, a full art**, on one condition: the Tibetan calendar has to be worked out day by day first. `calculation.md` stops at the first day of month 1 and month 11. Without the rest, Good days has only three weekdays per person and is too thin.
- **Its home is Year ahead.** The five forces and their pebbles describe a whole Tibetan year. Year ahead only knows months, so it needs a small new slot for a yearly reading.
- **Its day rules join the combined answer as their own voice. Its yearly pebbles, seat and careful years don't.**
- **Four things stay empty:** lucky colours, lucky numbers, life periods and good hours. So do love and family in Readings by subject.
- The Mongolian seat is a card in Short readings, built last.

| Function | Filled? | What the user gets |
|---|---|---|
| Readings, plain and full | Yes | Animal, five forces, this year, the seat |
| Readings by subject | 3 of 5 | Work, money, health. Love and family have no rule |
| Year ahead | Yes, as a year | Five forces with pebbles. No marks on months |
| Good days, Today | Yes, whole days | No good hours |
| Calendar | Yes | Own page, and Tibetan dates on the month grid |
| Compatibility | Yes, without a score | Four things to talk about |
| Lucky colours and numbers | No rule | A plain line saying so |
| Lucky direction | For the year only | On the seat card, not on "Your day" |
| Life periods | No rule | The row isn't there |
| Export, About, All systems, "What to see" | Yes | As the other arts |

### Where I differ from the other files

| File | It says | I suggest | Why |
|---|---|---|---|
| `rules.md` 5 | Turn pebbles into scores for the shared topics | Don't | The only shared yearly place is the month table. The same score in all twelve months marks no month as better, yet it could change every month's combined answer. The rules also say there is no month rule |
| `rules.md` 13 | Belongs near the Chinese group when combined | Its own voice, `tibetan`, as `app-fit.md` says | What votes is the day reading: weekdays, and the Moon's place from the Indian side of the art. Only the 12-day animals are shared with China. The parts with Chinese roots, the forces and the seat, don't vote |
| `rules.md` 8 | A Mongolian reader before any Mongolian words go live | Everyday English and Thai names, with Mongolian spelling only where `culture.md` passes it | Po works alone and nobody outside is contacted |
| `app-fit.md` 4 | `match` can be left out if an art has no rule | Also allow a match with no score | This art compares people but no source rates the result |
| `app-fit.md` 5 | Good days (weekdays) | Weekdays and the day's combination | The weekday alone never gives a very good day, as measured below |

## 1. Closest existing art, and the pieces

**Nine Star Ki** (`src/arts/ninestar/`) is the closest in shape: a birth date only, a yearly round, directions and a day calendar. Copy its split between calculation, words, view and calendar. Don't copy its lucky colours, its direction for the day or its month marks.

| New file | Holds |
|---|---|
| `src/core/tibetan/calendar.ts` | Constants and steps from `calculation.md`: `losar(year, kind)`, `tibetanYearOf(date, minute, rule)`, `tibetanDay(date)`. In `core`, because the Mongolian card and Festivals use it too and `src/structure.test.ts` keeps `core` free of arts |
| `src/arts/tibetan/tibetan.ts` | `tibetanChart(chart)`, `yearForces(year)`, `pebbles(mine, theirs)`, `seat(age, count)`, `carefulYear(birth, year)`. Kept once per chart in a `WeakMap`. Nothing is added to `gdPerson` in `src/calendar/gooddays/person.ts` |
| `Pebbles.tsx`, `FiveForces.tsx`, `SeatCard.tsx` | The drawings, used by Readings and Year ahead |
| The usual set | `index.ts`, `base.ts`, `TibetanView.tsx`, `TibetanCalendar.tsx`, `reading.ts`, `goodDays.ts`, `yearAhead.ts`, `match.ts`, `topics.ts`, `export.ts`, `article.ts`, `tibetan.css`, and words with their Thai twins |

Use a new element type with `iron`. The shared `Element` type says `Metal`, and its colours and meanings belong to the Chinese arts. `yearStar(Y)` in `src/core/luoshu` can be used for the birth number, given the Tibetan year.

## 2. Every slot and function

### ArtModule, slot by slot

| Slot (`src/arts/types.ts`) | Tibetan |
|---|---|
| `names` | Short: Tibetan / ทิเบต. Native: འབྱུང་རྩིས, shown only after the English or Thai name. Method: "Tibetan weekdays and the day's elements" |
| `culture`, `tradition` | Both `tibetan` |
| `info` | Filled |
| `goodDays` | Filled. Returns `null` for a matter with no rule, or outside 1900 to 2049 |
| `goodDaysFocus` | Left out. Only Zi Wei needs it |
| `match` | Four rows and no score. Needs the small change in part 3 |
| `export`, `exportSize` | Filled. Measure the size; expect about 120 a day |
| `lucky` | Left out: no rule for colours or numbers |
| `dayDirection` | Left out: the directions are for a year |
| `yearAhead.month` | Left out: no rule for months |
| `yearAhead.keyDates` | Losar, with the new year's name |
| `yearAhead.year` | **New slot**, see part 3 |
| `topics` | See part 4 |
| `article` | Filled |

### Readings

`TibetanView.tsx`, reached through `ART_VIEWS` (`src/arts/views.ts`) and `ReadPage`.

**Plain version, first.** Five short cards:

1. **Your sign:** "You are an Earth Horse." Two or three traits and one kindly growing point from the animal table. No reading of the element and animal joined together, because no source prints the 60.
2. **Your year now:** the five forces in a row each, with pebbles and one sentence. The dates stand in the title: "18 February 2026 to 6 February 2027".
3. **One line to sum up**, naming the best and gentlest forces. No total and no single verdict.
4. **A year to go carefully**, only when it is one, with a link to the clash year page. Otherwise one line: "Next: 2033".
5. **Directions for this year**, from the seat.

**Full version**, under the usual "Show the detail": each birth force with its element, how the year's element meets it (feeds, helps, same, is fed, pushes back), the Tibetan names, the birth number as one row, all four good directions, which calendar was used, and what was left out.

With no birth details, `ReadPage` already asks for them. With no birth time the reading is complete. A person born on Losar itself, or between the two possible new years, gets **one** note, as `calculation.md` sets out.

**Main results** (`summaryOf` and `notesFor` in `src/systems/together.ts`): headline "Earth Horse", then three facts: the best force this year, the gentlest one, and your good weekday. `notesFor` needs its own `tibetan` branch that returns nothing. Today an unknown culture falls through to the Western notes.

### Readings by subject

`READ` in `src/systems/subjects.ts`.

| Subject | Shown |
|---|---|
| Work | The Power sentence for this year, starting "Until 6 February 2027:" |
| Money | The Power force again, with its own shorter money sentence and "Tibetans read work and money from the same force" |
| Health | The Body sentence: energy and rest only |
| Love, family | Nothing. `SubjectView` lists the art among those with no answer |

Give `ease: null` for all three. The other arts' marks there are about a whole life, and a mark for one year shouldn't be averaged with them. Add nothing to `NEEDS_TIME`.

### Year ahead

**The main place.** A card above the months in `YearAheadPage.tsx`: "Your Tibetan year". It has the dates, five rows and the one-line summary.

- The twelve months nearly always run across Losar. Show the running year open and the next one folded, each with its own dates.
- In a careful year, one gentle line and the clash year link.
- **Tibetan alone:** the card leads. `YearCard`'s month strip, `ToneKey` and the "Says what each month is about" line are hidden, and one line reads "The Tibetan art reads the year as a whole, so there are no marks on single months." `Silent` must not say "has nothing to mark for these twelve months".
- **With other arts:** the card stands on its own above the months, with "This isn't counted in the monthly answer."
- Losar goes in "Dates to note" as a neutral date.
- `PrintYear.tsx` prints the card in both the web and Android apps.

### Today, Home and the day panel

`dayAnswer`, `DayReading`, `EachArtAnswer` and `YourDay` read `goodDays`, so they pick the art up.

- **General day, no birth details:** the day's combination only.
- **With a birth date:** the combination, then the personal weekday.
- **Good hours:** the art has none. `slotsNote` says "The Tibetan art reads the whole day, with no better or worse hours." `YourDay` shows its `noHours` line. Check that `TodayTimeline` leaves the art out and doesn't draw it as fair all day.
- **Colour, number and direction** rows don't appear on "Your day" when Tibetan is the only art. That is right: other arts' colours mustn't fill the gap.
- The Tibetan date stands in small type in the Calendar day panel, not on the Home card.

### Good days, purpose by purpose

Purposes are in `src/calendar/purposes.ts`. The combination and weekdays are sections 10a and 10b of `rules.md`; the handbook lists are 10d.

| Purpose | Read by |
|---|---|
| Any important matter | Combination, then weekday |
| Wedding | Handbook list, then combination, then weekday |
| Moving house (`move`, `housewarming`) | Handbook list, then combination, then weekday |
| Travel (`travel`, `flight`, `boat`, `roadtrip`, `hiking`, `emigrate`) | Handbook list, then the rest. A weekday that isn't for one direction gets a line: "Friday: not for heading south or west" |
| Proposal, engagement, marriage registration, first date, visiting family | Combination and weekday. Water with Water suits it |
| Wedding party, new clothes, playing games | Earth with Water suits it. Fire with Fire also suits new clothes |
| Building work, buying a home or land | Earth with Earth suits it |
| Repairs | Earth with Earth, or Wind with Wind |
| Opening or running a business, trade, launch, signing | Water with Water, or Fire with Fire |
| Settling a dispute | Wind with Wind, or Fire with Wind |
| Merit and giving, planting | Fire with Fire. Merit also Fire with Wind |
| New job, project, promotion, side work, posting, moving an office, buying or signing for anything else | Combination and weekday: starting something new |
| Health (all, haircut and nails too), study, children, other temple rites, funerals, separation, resigning, court, lottery, loot boxes, competitions, and anything not named above | **No view** |

Look purposes up by their own id. `ruleId` falls back to a base purpose, and would read separating by the rules for moving house.

For a matter with no view, with Tibetan alone: "The Tibetan art has no rule for this. Try 'Any important matter' for the day in general, or add another art." With other arts, Tibetan is listed under "no rule for this" and isn't counted. `ReadPage`, Good days and reminders should share that one sentence, from A1.

**Scores (our choice; the order is sourced, the numbers aren't).**

- Combination: excellent +2, good +1, poor −1, worst −2. Add 1 when it suits the purpose.
- Weekday: best or good +1, the third day −1. It can lower a grade by one step but never to Avoid.
- General and most purposes: Excellent from 3, Good from 1, Fair from −1.
- Wedding, move, travel: weekday, Tibetan date and day animal each give +1 or −1 from the handbook. Double that sum, add half the combination and half the personal weekday. Excellent from 4, Good from 2, Fair from −3.
- **Never use `Tally.block`.** No source says "never" outright, so this art can't hold down a combined answer.

I tried these on every day of 2027 for all twelve animals. Moon places and dates came from ordinary astronomy, so read the shares as rough. They leave out the extra point for a suitable purpose.

| | Excellent | Good | Fair | Avoid |
|---|---|---|---|---|
| Any matter | 9% | 38% | 42% | 10% |
| Moving house | 17% | 38% | 43% | 1% |
| Travel | 6% | 21% | 61% | 12% |
| Wedding | 4% | 8% | 59% | 28% |
| Weekday alone, any matter | 0% | 29% | 71% | 0% |

With no birth details, "any matter" gives no Excellent, 51% Good, 36% Fair and 13% Avoid.

The wedding list is very strict: on about 40 days of 2027 (11%) nothing at all stands against the day. If every unfavourable mark meant Avoid, nine days in ten would be bad. Hence the sum above, and the words "less favoured by this list" on the day card. `artDayLine` and `dayAdvice` still say "not a day for" on Avoid, so a wedding needs the softer line there too.

Leave out 10c (personal Moon places). It rests on a second-hand copy with a known fault for Snake.

### Calendar

- **Own page:** `TibetanCalendar.tsx` in `ART_CALENDARS`, with a new key `tibetanCalendar: 'bazi.tibetanCalendar'` in `src/core/store/keys.ts`. Each day has the Tibetan date and a one-word label such as "Build", "Go" or "Quiet". Your best, good and light weekdays show in the column heads. A tapped day gives the reason and what it suits.
- **Month grid:** add `tibetan` to `DATE_CULTURES` and `MAKERS` in `src/calendar/month/dates.ts`. The cell shows the date number, and the panel "15th day of the 5th Tibetan month".
- **Doubled and skipped dates** are normal in this calendar. Say "the first of two 8ths" or "the 9th is skipped this month", because otherwise it looks like a bug.
- Mark the 1st of the month only. The monthly holy days need a source first.

### Compatibility

`match.ts` returns four rows with two short sentences each: "how you both live", "daily pace", "work and money", "luck and trips". The headline is "What Tibetans compare". It has no score, bar or good or hard mark, and it isn't counted in "3 of 5 arts say good".

- Below it: "Tibetan astrologers compare much more than this. It's something to talk about, and nobody should call off a wedding over it."
- The same rows serve couples, work, friends and family.
- Leave opposite animals and birth-number pairs to the arts that have them.
- With Tibetan alone, the page shows the four rows and no overall answer. The share picture shows the four row titles without a score.

### Lucky colours, numbers and direction

- `Lucky` in `ReadPage.tsx` already says which arts have none. Add one line to About the arts: the elements have colours, but no rule was found for wearing them.
- Never call the element's colour or the birth number lucky. Keep both off the wallpaper, bracelet and Lucky numbers pages.
- **Directions** are on the seat card: "the first choice", "lively", "bringing things home", "travel", then "less favoured this year" with no details. Don't add them to `HOUSE_TRADITIONS`, the compass or `dayDirection`.

### Life periods

No entry in `PERIOD_ARTS` (`src/lifeperiods/lifePeriods.ts`). The rule that moves an animal on with age is sourced but nobody prints what it means. With Tibetan alone the fold disappears, as `hasLifePeriods` already does. The next careful years are in Readings.

### Export

`export.ts`: school, year boundary and calendar in one line; birth year, five forces and birth number; each Tibetan year in the range with its pebbles; the seat; then a line a day with Tibetan date, day animal, combination and personal weekday. Write pebbles as "2 white" or "1 white, 1 black". English only, like the others. Death words from the sources stay out here too.

### About the arts and All systems

- An article in the same shape as Nine Star Ki's: what it is, how it works, a worked example (the published 1978 person in 2025), what it can't tell you, where it comes from, terms and sources. Say that it is Tibetan, shared with Mongolia, with roots in Chinese reckoning.
- One general line on what we left out, never beside a person's own result.
- `systems.ts` and `systems.th.ts`: origin, how it works, strengths and limits.
- `combine.ts`: Tibetan joins with its day reading only.

### "What to see" and the culture button

- One row under "Tibet, Mongolia and Central Asia": **Tibetan** · "Your five forces this year, and days that suit you".
- Off for existing users, offered by the one card in A7: "New: Tibetan elements. See how your energy, work, luck and mood stand this year." Those who combine arts also read that some days will change.
- The Home culture row takes it from `GROUPS`.
- Before it can be ticked, the sections need the entries in part 7.

### Reminders

- **Good day:** follows `goodDays`. If the saved purpose has no rule and Tibetan is alone, the Reminders page says so and sends nothing.
- **Colour:** sends nothing for Tibetan alone. Say so beside the tick box.
- **Festival:** Losar, through the Festivals entry. Turn no careful year into a phone notice.
- `plan.ts` combines the chosen arts even with combining off, as `app-fit.md` notes.

### Share pictures

Today and Good days work unchanged, with grade words and no colour row. Compatibility needs the no-score layout. A year picture is a suggestion in part 10. No prayer flags, holy images or Tibetan script beside the cow.

## 3. Three small changes to shared code

They belong with A1 and change nothing for the nine arts.

1. **A yearly reading.** `yearAhead.year?: (p, from, to, w) => ArtYear[]`, where `ArtYear` has the art, first and last date, title, summary and rows (`name`, `mark`, `text`, `term`). `YearAhead` in `src/yearahead/types.ts` gets `years`; `yearArts` and `filterYear` include them; the engine never reads them. The year lord (J56) can use the same slot.
2. **A match with no score.** `score` and `tone` on `ArtMatch` may be null. `compare`, `matchTogether`, `overallTone`, `matchText`, `MatchPage` and `matchCard` skip it in averages, counts and bars. Returning 50 isn't enough: the picture would print "50".
3. **A topic with no view.** `ArtTopics.day` allows missing topics. `topicRow` and `readInSteps` in `src/calendar/gooddays/agree.ts` must skip them. Today a missing topic falls back to the day's own purpose and would be counted.

## 4. Combined answers

| Topic | Read as | Why |
|---|---|---|
| Work | `project` | The weekday sources name starting projects |
| Money | `business` | They name business, and the combinations name trade and gains |
| Love | `engagement` | The combinations name marriage and friendship. The strict wedding list is for a wedding only |
| Travel | `travel` | Handbook list |
| Home | `move` | Handbook list |
| Health, study | No view | No usable rule |

- `topics.day` holds those five. `hour` stays off: the birth time matters only on New Year's Day.
- No entry in `BOOST_GROUP` or `BOOST_ID`.
- Weight 1. Three of the topics have rules or matches of their own, so this isn't one mood for the day.
- After joining, repeat the 2027 run described in `app-fit.md` with the real rules, and show Po the difference before the new-art card goes out.

## 5. Choices and settings

One tick to add the art, and two optional choices. Nobody has to touch either.

| Choice | Where | Default |
|---|---|---|
| When the Tibetan year starts: Losar, or the 11th month as some astrologers do | Birth details, with the other arts' time choices (`ArtTime`, `tibetanYear`) | Losar |
| Man's count or woman's count | Two buttons on the seat card, saved for that person (`ArtTime`, `tibetanCount`) | Follows Birth details |

- `normaliseGender` turns a missing choice into male, so the app can't tell who never chose. Always print which count is shown, with the other one tap away. The Mongolian card uses the same choice.
- Don't offer the Tsurphu calendar as a setting. The one-line note for people born between the two new years is enough.
- Leave a missing value missing and fill in the default when reading, so saved people and golden files don't change.

## 6. Overlaps

| With | What to do |
|---|---|
| **Nine Star Ki** | The birth number is the same except for births from about 4 February to Losar, about 4% of people. One small row: "Birth number 5, yellow." If Nine Star Ki is also chosen, add "The same number as your Nine Star Ki star. Tibet links it to a different element." No vote, no element or colour carried over, and the ninth-year note stays in Nine Star Ki |
| **Clash year (ปีชง)** | The careful years are the own and opposite animals, which that page already explains. One line and a link to `#chong`. Don't add Tibet's list to `chong.ts`. About 4% of births have a different animal by Losar than by Chinese New Year; for them say which animal each page uses |
| **Unlucky ages** | The own-animal ages 13, 25, 37, 49 and 61 are already on the Thai list (`BENJAPHET_AGES` in `src/sections/birth/ages.ts`). Add nothing, or one warning shows twice |
| **Feng shui directions** | Same pattern, different use. On the seat card: "Feng shui gives you lasting directions. These are only for this year." No blending and no third "average" direction |
| **Nine Star Ki directions** | They also change yearly and will often disagree. Name the art beside each. "Your day" keeps the day's direction only |
| **Bazi** | Never call a Tibetan element "useful", and never reuse the 三合 friends: in this art they are awkward years |
| **Hindu Moon stations** | Same 27 places, possibly one apart. Use the Tibetan calendar's own position |

## 7. Data and entries

**Calculation tables** (all in `rules.md` or `calculation.md`): calendar constants; 12 animals by 4 forces; body and pebble rules; 12 animals by 3 weekdays; 7 weekday elements; 27 Moon-place elements; 10 combinations with what they suit; three handbook lists; 8 seats by 8 directions; two seat orders. The 60-year table and the 300 new year dates are test data and shouldn't be shipped.

**Still missing, and it blocks Good days:** the steps for any day's Tibetan date, doubled and skipped dates, and the Moon's place at dawn, checked against published almanac days. The calculation expert should add them to `calculation.md`. The Moon elements were read from data that starts in 1940, so check that earlier years need nothing different.

**Entries in the sections**, each to be source-checked:

| Section | Entry |
|---|---|
| Festivals | Losar (Tibetan) and Tsagaan Sar (Mongolian), each with its own calendar's date |
| Charms | Prayer flags with the wind horse: described, with nothing sold and no mantra. Dzi beads only without the claims about numbers of eyes |
| Places to pray | Boudhanath and the Lama Temple in Beijing are already in `southAsia.ts` and `asia.ts`; give them the Tibetan tag |
| Signs | Haircut days only if a second source is found |
| Dreams | Nothing sourced. Show the "nothing yet" note |

## 8. A look of its own

**Turquoise and coral, on cool white paper**, after Tibetan jewellery. Rows are stitched with a thin line, corners are square, and one narrow band in the five element colours runs along the top. No fake Tibetan lettering, flags, temples or Buddhas.

| Theme value | Colour | Contrast on paper `#eef2f0` / card `#fbfcfb` | Needed |
|---|---|---|---|
| `accent` | `#0b5f69` | 6.5 / 7.2; cream text on it 6.7 | 4.5 |
| `heading` | `#084a52` | 8.8 / 9.7 | 4.5 |
| `accent2` | `#b4502f` | 4.5 / 5.0 | 3; darkened for small text 7.5 |
| `accent3` | `#8a6a12` | 4.5 / 4.9 | 3 |
| `border` | `#c8d3cf` | Decoration | – |

Element chips, text on background: Wood `#1f5c34` on `#dcebdc` 6.4; Fire `#8e2a1e` on `#f7dcd6` 6.5; Earth `#6b4d00` on `#f6e8bd` 6.4; Iron `#3b4148` on `#ffffff` 10.3, with an outline; Water `#1d4a78` on `#d8e6f3` 7.2.

- I worked these out with the WCAG formula. They still have to go through `groups.test.ts`, `readableColours.test.ts` and `npm run contrast`.
- The accent is near feng shui's green and numerology's blue. The band, square cards and pebbles have to do some of the telling apart. Compare the three on a phone.
- **Pebbles** are drawn as circles, white with a `#2b2f33` outline and solid `#2b2f33`. They don't depend on a font. Black is never red. The label is always written beside them, and a screen reader hears "Two black pebbles: take it gently".

## 9. Text, tests and build steps

### Text to write

Lengths are estimates. Thai should come to about 5 to 6 characters for each English word.

| Text | English words | Thai characters |
|---|---|---|
| 30 pebble sentences, 6 labels, 5 force names and explanations | 650 | 3,600 |
| 12 animals, plain and full | 450 | 2,500 |
| 9 birth-number lines, 8 seats and directions | 350 | 1,900 |
| Work, money and health lines | 250 | 1,400 |
| 10 combinations, weekdays, handbook reasons, plain and term versions | 700 | 3,900 |
| Compatibility | 150 | 850 |
| Notes on year start, count, range, no rule, overlaps | 300 | 1,700 |
| Buttons, headings, calendar, screen-reader labels | 450 | 2,500 |
| About the arts, All systems, "What to see", new-art card, changelog | 2,400 | 13,200 |
| Section entries | 700 | 3,900 |
| Mongolian card and its short article | 400 | 2,200 |
| Export (English only) | 300 | – |
| **Total** | **about 7,100** | **about 37,700** |

Thai drafts for the lines seen most. The Thai writer should still read them on the page.

| English | Thai |
|---|---|
| Tibetan elements | โหราศาสตร์ธาตุทิเบต |
| Well looked after | มีแรงหนุนเต็มที่ |
| Good support | มีแรงหนุนดี |
| Going well enough | ไปได้เรื่อยๆ |
| Even: it gives and it takes | ได้บ้างเสียบ้าง |
| Some friction | ติดขัดบ้าง |
| Take it gently | ค่อยๆ ไป |
| A year to go carefully | ปีที่ควรค่อยๆ ไป |
| The Tibetan art reads the year as a whole, so there are no marks on single months. | ศาสตร์ทิเบตดูเป็นรายปี เลยไม่ได้บอกว่าเดือนไหนดีหรือไม่ดี |
| The Tibetan art has no rule for this. | ศาสตร์ทิเบตไม่มีหลักสำหรับเรื่องนี้ |
| Nobody should call off a wedding over this. | อย่ายกเลิกงานแต่งเพราะผลนี้ |

### Tests

1. All 20 cases in `calculation.md`. Case 13 (Erlewine contradicting himself) and the two weekday differences in case 14 stay as notes, with our chosen answers tested.
2. Losar 1900 to 2049, four calendars where published, both year rules, 04:59 and 05:00, no birth time, and a birth place far from Thailand.
3. The 60-year table, all 25 pebble pairs, and all 64 cells of the seat directions.
4. Published almanac days for the Tibetan date and Moon place, with doubled and skipped dates.
5. Every purpose has a rule or returns `null`. No bans, no hours. Health and study never reach a combined row.
6. The year reading and the unscored match change no combined result. Existing golden files stay the same, letter for letter.
7. Each page with Tibetan alone, Tibetan with Thai, and `world`, in both languages at 360 px.
8. Both languages complete, and the shared list of forbidden words run over readings, Export, tooltips and search text.
9. A saved person with neither new setting reads exactly as before.

### Pull requests

`app-fit.md` groundwork A1 to A5, A7 and A8 comes first, and A6 before the Mongolian card. B3 (Mahabote) also comes first. This is B4 split up.

| PR | What | People see it |
|---|---|---|
| T0 | The three shared changes in part 3, with A1 | No |
| T1 | `src/core/tibetan`, the calculation tables and tests. Needs the day-by-day calendar | No |
| T2 | Animals, five forces, seat, yearly card, Readings, look | No, not registered yet |
| T3 | Good days, Today words, Tibetan calendar and month grid | No |
| T4 | Subjects, Compatibility, Export, article, systems text, section entries | No |
| T5 | Join it: ids, order, registry, culture, voice, "What to see", golden files for the art alone, the 2027 run | Only those who add it |
| T6 | The Mongolian card | Yes |

T2, T3 and T4 can be written side by side after T1. T5 waits for all of them, because a half-filled art mustn't be offered. Each keeps `ROADMAP.md` up to date. No new APK is needed: nothing in `android/` or a plugin changes.

**Size:** large. Nine Star Ki is 45 files and 3,720 lines. Expect a little more than that here, about 4,000 lines with tests, plus about 600 in shared files and 500 for sections and the Mongolian card.

### The Mongolian card

`src/sections/small/mongolianSeat.ts` and its text, `src/pages/small/MongolianSeat.tsx`, one entry in `SMALL_ARTS` under "Your year", with `OriginId` `mongolian`.

- It shows your seat, the year's dates by the Mongolian calendar, one kind line of advice, "Six of the eight seats share this advice", and what the first-steps custom is.
- It gives **no** walking direction. Only the Iron seat's was found. A link leads to the yearly directions, labelled Tibetan.
- It uses Tsagaan Sar whatever the Tibetan setting says. If the two cards give different seats, one line explains the two calendars.
- Year ahead links to it when Tibetan is chosen. It has no part in the combined answer, Good days or Compatibility.
- Leave the Mongolian day animals (rules, section 10) out of the first version. They come from one site in our own translation.

## 10. Suggestions

These are mine and not from any source.

1. **"My Tibetan year" as a picture to share.** Five rows with pebbles suit it well. No name, dates shown, and "a tendency, not a forecast" at the foot.
2. **Two people born in the same Tibetan year get the same yearly reading.** Say so plainly: "Everyone born in your Tibetan year has the same five results." It is honest, and it makes comparing with a classmate fun.
3. **Next year's row beside this year's**, so people see that two black pebbles pass. Forces change each Losar.
4. **Offer it at Losar.** 7 February 2027 is a natural day for the new-art card, if the art is ready. Don't rush it for the date.
5. **If the day-by-day calendar can't be checked**, publish the yearly part as a Short reading with the Mongolian card, and wait with the full art. It would still be the most useful half.
6. **Check the source for the Moon elements in Henning's book** before T3. That one table feeds the reading of every day.

## Not confirmed

- The number of lines, words and characters is an estimate.
- The Good days shares used ordinary astronomy in place of the Tibetan calendar.
- The colours haven't been seen on a phone.
- `sources.md` and `culture.md` may still remove a line or a name used here.

# Today, Home and the welcome

## Today

`#today` (`src/pages/today/`) reads the day for the person in the header, with the Good days scorers and "Any important matter" unless another purpose is picked. `DayReading` reads any day: with an `iso` that isn't today it leaves out "right now" and lists the day's good stretches. The Calendar's day panel is the same component.

- **One place works out the day:** `src/pages/today/dayAnswer.ts`, from the choice of what to see, the arts switched off, the saved purpose and place, and Combine. Use it for anything else that states a day's luck, so no two pages disagree. Its strings may hold the TERM mark.
- From the top: the date, "What for" with Adjust, one card that answers, **Why?** (topics, hours, each art), the lucky colours folded.
- Choices are kept under `bazi.today.v1`. The whole day shows at first, not only waking hours (Po, 17 December 2026).
- `combinedSlots` lays every art's hours over each other: good at a third or more, poor at minus a third or less.
- An hour's words: `src/calendar/gooddays/hourUse.ts`; the page's own plain words: `plainToday.ts`.
- `noViewLine(arts)`: when no art read has a rule for the matter, the page prints the art's own line in place of "an ordinary day".

## The person's own day

- **The frame.** `ArtModule.daily(ctx)` (`src/arts/daily.types.ts`) returns `ArtDaily`: `lead` (the day in a sentence and why), `later` (from which hour it changes), `best` (what the day suits, with a `small` wording for a day to leave big things alone), `areas` (money, work and love: the day's signs, the slow signs, and each reason), `needsTime`, `term` and `how` (Details). To give another art a daily reading, write its `daily` and add it to the art's `index.ts`. Without one an art gets the three rows from its topics, with no reasons; an art with one mood for the day (numerology) gets no rows.
- **It never moves the day's grade**, because Good days, the Calendar and reminders use the same grade.
- **A row's level** is `areaLevel` in `src/pages/today/daily.ts`: the day's signs added up (the art's topic rule, the Moon, the star day). The slow planets decide only when those cancel out, otherwise a row would say the same for weeks. A row is never "good" when Today calls the topic "avoid" (it becomes "good for small things"), and never "take care" when Today calls it good. This adding up is our own, and Details says so.
- Combined: the rows are the combined topics, and `dailyArt` picks who gives the sentence: Thai when it is there, or else the first that can. Not combined: Home shows the picked art, Today adds a card for the first that has a `daily`.
- **Words.** `src/pages/today/dailyWords.ts` / `.th.ts`: eight lines for each area and level (three for "small"), taking turns by date. No line may say "today": the same lines are used for tomorrow and the week (a test holds it). `sayOn` in `src/i18n/thatDay.ts` turns other words about today into tomorrow or "that day".
- **Without a birth time:** no Moon house and no slow planets; the star is counted from noon, and the card asks for the time. With no birth date: rows from the day's topics only.
- `DayTabs.tsx` and `WeekView.tsx` are tomorrow and the week; the week's days are kept outside the shared cache, because seven days of nine arts overflow it.

## Home

`src/pages/home/HomePage.tsx`: the cow's hello, the "Your day" card, five tiles by what people come with, the season, then every page by name ("Everything in Holy Moo"), and one line to the app and its updates.

- **Tiles by need** (`NEEDS`): a big day opens Good days, a worry Places to pray, a dream Dream meanings, "Us two" Compatibility, the year Year ahead. They are plain links, with nothing filled in for the person.
- **The list of pages** shows a picture and a name, no description. The descriptions (`note`) still stand on the More page.
- **App and updates** is on Settings. Home's button calls `askAppCard()` (`src/install/appCardAsk.ts`), so Settings opens at the card.
- **The hours as a graph:** `src/pages/today/HoursGraph.tsx`, from `slotsOf` in `dayCard.ts`, the same hours Today lists. Height says good, mixed or needs care as well as colour. An art that reads no hours has no graph.

- **Card:** `src/pages/today/YourDay.tsx`. It takes its answer from `dayAnswer.ts`, as Today does, with Today's saved purpose, place and hidden arts, so the two can't disagree. Words: `yourDayWords.ts` / `.th.ts`.
- **What it says:** `dayCard.ts`, facts only.
  - `dayActs`: the best-scoring topic the arts call good gives "Do today"; the worst topic they call avoid gives "Leave for another day". Ties take turns by day of the month. When every topic is the same the lines are general. A purpose picked on Today comes first. Health is the last thing told to wait, and its line says to see a doctor as usual if ill. The lines are ordinary advice we wrote, two for each topic; they are not quoted from any art.
  - `dayHours`: the good stretches still to come (two at most), from the same `combinedSlots` as Today. Stretches under 10 minutes apart are told as one.
  - `dayLucky`: colours and numbers of the first art in the choice that has them (the person's own tradition first). Western and Nine Star Ki have no colours for a day, so their lifelong one shows. Zi Wei, Korean and feng shui have none, so the row is left out.
- **All the colours** (Po, 23 December 2026): `dayLucky().all` opens in place from the card (`YourDayRows.tsx`). Keep it one tap away: it is what many Thai readers come for.
- **Direction:** the registry slot `dayDirection` (`src/lucky/direction.ts`): Chinese 財神, Nine Star Ki 吉方位, feng shui's Ming Gua directions with no bad star. The feng shui list of bad stars matches the "travel" list in `flyingstars/goodDays.ts`: change both together.
- **Several arts, not combined:** the card shows one art, picked in a menu (`bazi.homeArt.v1`; Thai first for Thai readers).
- **Next good day** (`nextGoodDay.ts`): the first day in the next 30 that the chosen arts grade Good or better. **Next good hours** (`nextGoodHours.ts`): up to 14 days ahead, in waking hours. `readsHours` says whether an art reads single hours.
- **Holy days:** `holyToday.ts` loads the festivals after the card; วันพระ from suriyayatra, only when Thai is in the choice.
- **Season** (`season.ts`, `SeasonCard.tsx`): one for a date. New Year 1 December to 7 January; ตรุษจีน and ปีชง from 60 days before Chinese New Year to 15 days after (60 is when `startYear` in `chong.ts` turns to the new year: change both together); สงกรานต์ 1 to 15 April; planet moves for Thai. When two meet, the nearer day wins.
- `NewArtCard` and `NewApkCard`: `what-to-see.md`, `platform.md`.

## Nobody saved yet

Until somebody's birth date is saved, every page and link shows one welcome screen (Po, 23 December 2026: "Everything lock. If you don't give your birthday, you cannot use anything.").

- `noOneYet(people)` in `src/people/people.ts` decides. `App.tsx` then draws `SavedNotes` and `src/pages/welcome/WelcomePage.tsx` in place of the header, bars and page. A new page needs nothing for this.
- The address is left alone, so the page the link asked for opens next. When the last person is removed it becomes `#home`.
- The form holds what is typed until the button is pressed, then calls `startWith(form, given)`: the empty person's own record is filled, so anything saved under it stays. `given` says whether sex and place were chosen.
- The second step asks which traditions to see (`what-to-see.md`). Nobody is saved until its button is pressed, so nobody gets past it. Back, in the page, the browser or Android, returns to the birth date with everything typed.
- `NewApkCard` stands above it as well as on Home.
- A test that draws `<App />` saves a person first.

## Long sums never freeze a page

`src/core/steps.ts` and `useInSteps`: `yearAheadInSteps`, `monthPlanInSteps`, `datesInSteps`; the calendar's dots use `readInSteps`. Tests that look at a whole page mock `useInSteps.ts` with `shared/atOnce.ts`. `src/core/almanac/lunarYears.ts` keeps every lunar year the calendar library works out;the library itself keeps one.
- `useProgress` shows how far such work is. `useInSteps` runs a generator after the page has drawn, about 12 ms at a time. `readInSteps` in `calendar/gooddays/agree.ts` stops after each art and topic.

## Limits

One reading of one art can't be split, so the first Indian reading holds a slow phone for about a second. Korean and Zi Wei have no direction of the day.

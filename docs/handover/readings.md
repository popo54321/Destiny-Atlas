# Readings, Year ahead, Compatibility

## Readings

`#read` (`src/pages/readings/`). Each culture has a card of main results, then one closed row an art. The plain reading comes first and the chart after it: an art's view draws `<ReadingView chartBelow>`, then its chart inside `<ChartPart>`.

- **Life at a glance** (`LifeGlance.tsx`, `src/systems/glance.ts`), at the top: love, money, work, health and family as bars of three levels, never a percentage. The marks are the ones "By subject" gives, and a tap opens that subject there. Combined, one set of bars; otherwise one art at a time, the reader's own tradition first. An art with fewer than two marks has no bars (Western, numerology, Nine Star Ki, feng shui), and no mark is made up for it.
- **Green flags and red flags** (`Flags.tsx`, `src/systems/flags.ts`), folded under it: three of each, one art in turn, and all of them art by art in a fold. Each art's lines are in `arts/<id>/flags.ts` (the `flags` slot of `ArtAnswers`), taken from its own texts. In Thai they are ข้อดี and เรื่องที่ต้องระวัง: ธงเขียว and ธงแดง are dating slang. Keep a line short; `flags.test.ts` holds the length.
- The words come from each art's `reading.ts`: sections with an id, paragraphs (detail) and `plain` ones. `ReadingSection` may also have `note` (a small line), `fold` (starts closed) and `rows` (a heading and a text each); they show in the plain view only.
- The AI texts print the detail, so a change there changes exports and golden files.
- **Opening Readings on something:** `askReading({ culture, art? })` in `src/pages/readings/handoff.ts`, for one visit. With an art, that art opens. Use it, not `saveGroupChoice`, from other pages. `openHouseChart` first adds feng shui to "What to see" with `withArt`.
- **Read together** (`src/systems/together.ts`): each art's summary is in `arts/<id>/together.ts`; the notes on where a culture's arts meet are `NOTES`, or `togetherNotes` for a new culture.
- **More about you**, folded: lucky colours, "Using your elements" (`src/planner/elements.ts`), life periods.
- **Life periods** (`src/lifeperiods/`): each art's `lifePeriods.ts`, drawn from birth to 90 years on one line.

**By subject** (love, work, money, health, family).
**Rule.** `subjectReader(chart, opts, lang)` returns a reader for any subject and list of arts. It takes the arts' own `plain` sentences from their readings by section id and index, and keeps the section's full text as `why`. If you reorder an art's `plain` paragraphs in love, work, career, health or life, run `subjects.test.ts`. Each art's part is `arts/<id>/subjects.ts` (`read`, `needsTime`, `also`). Without a birth time Thai uses the ทักษา places (work เดช, money ศรี, family บริวาร; health is always อายุ) and Venus for love.
**Marks.** `ease` is easy, mixed or care, from what the art already works out (house ruler strength, useful elements, star scores). Flying Stars, Nine Star Ki and numerology describe and give no mark. Bazi and Saju give no mark for work, and Saju none for money. Western gives one for love only, from the strength of Venus. `combineSubject` sends the marks through `combineRow` (core/agree), so each tradition has one voice and the reader's own tradition settles a split.
**Shared points.** "Several arts mention rest" is found by word patterns (`THEMES`) on the English sentences shown, in both languages, and only when two or more arts match. If you reword an art's English, check the patterns.
- Health carries one line on seeing a doctor. Western says nothing on health, Nine Star Ki nothing on money and family, numerology nothing on family.

## Lucky colours and numbers

`src/lucky/`; each art's rules are in its `lucky.ts` and return an `ArtLuck`: rows by occasion with colours and numbers, and a short reason. Colours and numbers only, no clothing materials (Po). `personLuck` is for life, `dayLuck` for a day.

- Only arts with a tradition of their own for it appear (`ORDER.lucky`).
- Every row is taken as the person's own by the wallpaper, the bracelet and the reminders, so another school's colours go in the note, never in `rows`.
- "Print my year" and its month grids: `src/planner/`. The printed grids have no all-traditions badge, because a whole year of it would take minutes.

## Year ahead

`#year`: twelve months (`src/yearahead/yearAhead.ts`), the year in one card, dates to note.

- `YearAheadPage.tsx` keeps the choices and the order of the page; `YearCard.tsx` is the answer, `YearGraph.tsx` its graph, `MonthCard.tsx` a month.
- **The graph** has three lanes and a point a month, with a shape for each mark. A month without a mark has no point and the line stops there. A tap opens the month's card. With several arts not combined it shows one art at a time, and the list under it keeps every art's good and hard months. The heights in `yearahead.css` and `YearGraph.tsx` must match.
- Each art fills `yearAhead`: `month` (a tone, a title, a text and a `term`), `keyDates`, and `year` (a card of its own, `ArtYear[]`). The month is read at the 15th; `month` is also given the window. An art with `year` and no `month` is `yearOnly`.
- `withRanks` builds a new object, so a new field on `YearAhead` must be passed through it and `filterYear`.
- Feng shui is shown and never rated: it judges a part of the home, not a person's month.
- **Year ahead:** `monthWord` gives a month's mark, the same word closed, open and printed. An art with no months for an unknown birth time says `yearAhead.needsTime` in its registry entry.
- **Korean** months are judged by the same rule as the year (`pillarMeets`); **feng shui** names the parts with star 5 and star 2 and the best one left.
- An art with no months gets a card with the true reason (`Silent`). `repeats.ts` finds texts that run on for months: the first says it in full, later ones fold.
- **Print my year** (`PrintYear.tsx`): `body` gets the class `printing-year`; A4 landscape. In the Android app `window.print()` opens Android's own print window.

## Compatibility

`#match` compares two saved people, for a partner, family or business (`src/match/`, each art's `match.ts`).

- `MatchPage.tsx` keeps the two people and the comparison; `Answer.tsx` is the answer card and "Why?", `ArtCard.tsx` one art's card.
- Each art starts at 50 of 100 and adds or takes points; 60 or more is good, 40 or less hard. A point says what it is `about` and has a `plain` line, with the art's term under it.
- **Cards:** `src/match/card.ts`: `artCard` sorts an art's points into what goes well, where they rub (by topic) and notes; `tipsTold` makes sure a topic's advice is given by one card only. The advice for strengths is `use` in `advice.words.ts`, chosen by what the good points are about. With one art, or each art on its own, the summary under "Why?" keeps only the roles, since the cards say the rest.
- `years`, `lives` and `now` on `ArtMatch` are words only: no score, topic or advice reads them. `tie`: an art that names a kind of tie in place of a score. `noMark`: a sentence and no badge. `always`: lines under every result, on the page, in the copy and on the picture.
- The groom's and the bride's side (Indian): the man takes the groom's whichever comes first; for two men, two women or business, the first person does.
- **Nothing may tell two people to part, stay, forgive or put up with things**, in any art. Tests hold it for each bond.
- Limits: the weights inside each art are the app's own judgement of what its books stress.

## Tests

`src/reading/snapshot.test.ts` and `src/golden/` hold every word. `src/systems/subjectMarks.test.ts` reads 300 births. A test that needs more than about five seconds of work should be split.

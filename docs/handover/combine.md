# How the arts are combined

Shown only with "Combine the arts" on. The engine is `src/core/agree/` (types, engine, purposes, words), pure and tested in `agree.test.ts`. Po approved the design on 16 December 2026. How the numbers were chosen: `docs/history/HANDOVER-2026-12.md`, "How the arts are combined".

1. **Each art scores each topic** from −2 (strongly no) to +2 (strongly yes), or gives no view (left out, not a no). Day topics: work, money, love, health, travel, study, home and family. Match topics: talking, money, family, passion, and overall.
2. **The arts are grouped into traditions** (`tradition` in each art's `base.ts`): Chinese (Bazi, Zi Wei, Flying Stars), Japanese, Korean, Thai and Indian, Western (with numerology), and one for each later culture. A tradition's score is the weighted average of its arts. A Fair counts inside its tradition; a tradition where every art says 0 is listed and left out of the average.
3. **The traditions are averaged.** ×2 for a tradition known for the purpose, ×2 for the one the person follows (`bazi.tradition.v1`). `purposeBoost` in `purposes.ts` says which count double for what.
4. **The result** (`CUT` in `types.ts`):

| Result | Rule |
|---|---|
| Very good | 0.5 or more |
| Good | 0.1 or more |
| Mixed | between −0.35 and 0.1 |
| Avoid | −0.35 or less |
| Split | some tradition at 1 or more, another at −1 or less, and the combined score between −0.35 and 0.1 |

"N of M traditions agree" counts the traditions on the result's side (for a split, the larger side). A firm rule is an art's ban (Tally.block, `ArtDay.bans`). It scores −2 and is always shown. It caps the result at Mixed only when firm rules come from two or more traditions (`FIRM_TRADITIONS`) or from the user's own tradition (`capsOf`, `RowResult.capped`). A lone firm rule from one tradition shows as "a strong no from one tradition" and does not cap. In ranking (Good days, Year ahead), a result is worth its rank × 10 plus its score: Very good 4, Good 3, Split 2, Mixed 1, Avoid 0, so Split sits below Good and above Mixed. On Good days a split shows as Fair with a two-colour badge.
5. **The headline.** With a purpose, that purpose's row. With none, each art's general reading, with the topics in the sentence under it. A whole day is Split only when most topics are. The person's own tradition settles a split, with a note on the other side; without one the page shows both sides, the nearest day no tradition is against (`nearestAgreedDay`, 60 days) and "Follow …" buttons. A match is never settled.

## Topic scores

- Days: each art's `topics.ts` (registry slot `topics`) names the purpose it reads each topic with. The defaults (`DAY_TOPIC_PURPOSE`) are work = job, money = money, love = engagement, health = medical, travel = travel, study = study, home = move. Bazi reads work as a contract (赴任 falls on about two days a year), and Zi Wei reads home as renovation. Numerology is `mood`: one reading for every topic. A Good days grade becomes a score: Excellent 2, Good 1, Fair 0, Avoid −1, a ban −2 (`calendar/gooddays/agree.ts`).
- Months: each art's `yearAhead.month` gives `topics` (Bazi from the month's Ten God, Hindu from the period lords' karakas, Western from the transited points, Nine Star Ki from the month's palace, Zi Wei from the month palace).
- Matches: each art tags its points with `about` (match/types.ts `on`), and `topicsOf` turns the tagged weights into topic scores (every 6 points one step). Hindu gives its kootas directly. Nine Star Ki and numerology are `mood`. Overall reads the art's 0–100 score: 50 is 0, every 10 points one step.
- Half weight: a one-mood art (numerology on days; Nine Star Ki and numerology on matches, per topic) and an art that needs the birth hour (`topics.hour`: Zi Wei, Hindu, Western) when the hour is not known.

## Which tradition the person follows

"Which tradition do you follow most?" (`TraditionPicker`) offers only the traditions in "What to see", each with only the arts chosen (Po, 25 December 2026). With one tradition chosen it isn't drawn. A saved tradition outside the choice stays saved and counts for nothing until it is chosen again: `useTradition` and `followedIn` (`src/shared/tradition.ts`) see to that, so ask them for an answer, never `getTradition`.

## Rules

- **One art alone** (`solo: true`, `soloVerdict`): the art's own grade, never lifted to "Very good", with no count of arts. `speaksAlone`: an art with no view doesn't turn the one beside it into a combined answer.
- `ArtTopics.voice` is how much a small tradition counts (0.5 for the Burmese art). `'mood'` halves an art inside its tradition.
- `sharedWith`: a rule that is another art's too counts once. `uncounted`: shown, never combined.
- `countedArts(m)` gives the arts that count in a match.
- **`agreeCount(result)`** says where the traditions stand ("3 of 5 traditions say good, 2 say neither"), from `sidesTaken` in `core/agree/engine.ts`.
- **Adding an art moves people's answers.** Run `node scripts/new-art-effect.ts <art>` (about four minutes). Before the later arts, split days for any matter were 17% with the first nine; Mahabote and Tibetan each took it to 24%. One in four is the point at which to look at the split rule again.
- Where it shows: `src/shared/agree/`.

# The later arts, and how to add one

An art added after the first nine loads on its own and joins nobody who didn't ask for it (`what-to-see.md`). Sukuyō is in `japanese.md`.

## How to add an art

1. `src/arts/ids.ts`: the id in `ArtId` (and `CultureId` for a new culture). `tsc -b` then names the next four places.
2. `src/arts/<id>/`: `base.ts`, `index.ts` (the `ArtModule`), `parts.ts` (exports `View`, and `Calendar` and `answers` if it has them), plus what it can do: `goodDays.ts`, `goodDaysMethod.ts`, `match.ts`, `matchNames.ts`, `topics.ts`, `together.ts`, `export.ts`, `article.ts`, `article.th.ts`. Import its `.css` in its own view, not in `src/styles.ts`, so it loads with the art.
3. `src/arts/base.ts`: the import, `ART_BASE`, and every list in `ORDER` it belongs to. Leave it out of the lists for what it can't do.
4. `src/arts/lateArts.ts` and `src/arts/lateParts.ts`: one line each.
5. `src/systems/systems.ts` (at the end, the order of `ORDER.info`) and `systems.th.ts`. The first three `goodAt` lines are the text of the card on Home.
6. `src/arts/articles.ts`: its article.
7. `src/core/store/keys.ts` for its calendar's month, with `store.test.ts` and `src/people/fileParts.ts`.
8. `src/shared/lens/words.ts` and `.th.ts`: `artNote`, the line under the art in "What to see".
9. `src/learn/articles/combine.ts` and `.th.ts`: which tradition it counts in.
10. `birthCount` in `src/people/personChart.ts`: how it counts the birth time.
11. Tests that list or count the arts: `arts/registry.test.ts`, `shared/lens/lens.test.ts`, `lensPages.test.tsx`, and `agree`, `gooddays` and `purposes` in `calendar/gooddays/`.
12. Run `node scripts/new-art-effect.ts <art>` and put the shares in the pull request.

**A new culture as well:** `CultureId` and `TraditionId`; `TRADITIONS`, last; `tradition` and `traditionNative` in `core/agree/words*.ts`; a group and a family of its own in `systems/groups.ts` and `groups.th.ts`; `GROUP_THEME`; `native` in `ORIGINS`; `cultureTells`; `DATE_CULTURES` and `MAKERS` in `calendar/month/dates.ts` with `smallDate`; both combine articles. New cultures go last in `ORDER.culture` and `GROUPS`, which must keep the same order. An art in `ORDER.yearAhead` needs a line in `art` in `yearahead/words*.ts`.

**Rules**

- `goodDays`, `match`, `export`, `yearAhead` and the calendar are optional. An art without one is left out of that list in `ORDER` (`src/arts/base.ts`: `goodDays`, `calendar`, `match`, `export`, `yearAhead`). `hasSlot` and `noneHas` read those lists without loading an art's code, and `registry.test.ts` checks them against the code. When no chosen art does what a page is for, the page shows `src/shared/lens/NoSlot.tsx` ("… doesn't compare two people").
- What an art says for each page is in its folder: `subjects.ts`, `together.ts`, `lifePeriods.ts` (read through `src/arts/answers.ts`), `matchNames.ts`, `goodDaysMethod.ts`.
- `ArtsReady` (`src/shared/arts/`) wraps the page inside the Suspense in `App.tsx`, so the usual loading cow shows until the files are here. `ARTS[id]` throws for an art read too early. If the files can't be fetched, a card says so, the art is left out of `useLens()` for that visit, and "Try again" fetches them again. Cache by `lens.arts`, not `lens.lens`, because the arts can change while the choice doesn't.
- `calendarWords.ts` of a later art loads for everyone, with the month grid: keep the art's other words out of it.
- When it stands beside another art: `uncounted`, `sharedWith`, `noMark`, `noView` and `voice` are explained in `combine.md`, `readings.md` and `calendar-gooddays.md`.
- The tradition picker offers a later tradition only to people who have its art.
- `import '../arts/everyArt.ts'` first in a test that reads the whole registry. An art with nothing to say returns null, never throws: a hidden error fails the tests (`core/text/safe.ts`).
- Never use one art's own numbers for another: the Moon's place in the Tibetan calendar, the Balinese moon day and the old European moon day are fixed counts, not the sky.

## Mahabote

The Burmese art, `src/arts/mahabote/`. The calendar is `src/core/burmese/calendar.ts`.

- **Each November:** compare Myanmar's new holiday list with `core/burmese/calendar.test.ts`, add a correction in `leapWaso` if it differs, and raise `CONFIRMED_TO` (2027 now). Later dates say they are expected.
- **Counting.** The year changes at midnight on Burmese New Year's Day (16 to 18 April). Wednesday splits at noon, unlike the Thai one at 18:00. A second house is offered in a fold to people born on the festival's last day, or after midnight and before sunrise. Births from 1900 to 2100.
- **What a reading may say.** Only what at least two teachers share (`sources.md` 5). Lines only Nyein Aye Lu gives stand under his name in the detail, two for every house. A house's old name shows only in the detail and always with the same note. Never add lines on death, illness, children or poverty, nor the Burmese memory words for the pairs (one is also an insult). `pages.test.ts` holds this.
- **Days.** Good and slow weekdays where two of three sources agree. `STARTS` in `goodDays.ts` lists the matters it speaks to, by their own ids: our choice, and so are the points. Everything else has `noView`. No bans.
- **Left empty, for want of a rule:** colours, numbers, direction, life periods, months, and every subject but Work.

## Tibetan elements

`src/arts/tibetan/`. The calendar is `src/core/tibetan/calendar.ts` (Phugpa).

- **Counting.** The year turns at Losar (Phugpa calendar) for everything, a day begins at 05:00 where the person was born, and births and dates are read from 1900 to 2049. There is no setting for it (J56: nothing for the reader to choose). A birth that another count would put in another year gets one note, from `otherCount` in `reading.ts`: Tsurphu calendar, the astrologers' 11th month, or New Year's Day with no birth time.
- **What a year may say** (`docs/world-2026/arts/tibetan/culture.md` parts 3 to 6; `pages.test.ts` holds it). The five parts always stand in one order, with no count, total or score. Vitality is never "life" (never พลังชีวิต), and the body is only rest. Drive or rest is never the only thing to go gently with. A year with nothing white (Fire Monkey, born 1956 and 2016, in 2026) gets the short form and no careful card on top. A careful year is told for the present year and the next, never as a list and never in Export. Pebbles stand only in the table under the reading, always with their key.
- **Harsh names.** The third weekday, the "quiet" pair, the poor pair "burned" and the four other directions have harsh Tibetan names. Never show or translate them.
- **Days.** The day's pair of elements (weekday and Moon place) is the same for everyone; the birth animal adds a best, a good and a light weekday; moving, trips and weddings also read a handbook's lists. `READS` in `goodDays.ts` lists the matters it speaks to by their own ids; everything else is `noView` (health, study, children, funerals, parting, gambling). The points are ours. No bans. A wedding is never "avoid": at worst the day is Mixed with the word "Less favoured". About half of all days are less favoured or quiet, as in Henning's lists.
- **The Moon's place** is a calendar value. Never take it from `src/astro` or the Indian art.
- **Combined answers.** Only the day rules vote, with a voice of its own (`tibetan`). The yearly results, the directions and the match never do (`uncounted`).
- **Directions** (`SeatCard.tsx`) and the Mongolian card share `core/tibetan/seat.ts` and `shared/seat/` (the two buttons, man's count and woman's count). They open on the count from the birth details, always say which, and the choice isn't saved.
- Left empty, for want of a rule: love, family, colours, numbers, life periods, hours, months.

## Java and Bali

`src/arts/javabali/`. The count is `src/core/javabali/cycle.ts` (210 days) and `moon.ts`.

- **How it counts the birth time.** Java: a new day starts at sunset. Bali: at sunrise. Both by the sun at the birth place, from the clock time as typed, never from Bazi's sun time. About half of all births have two different days, so the page shows both side by side first. No birth time, or a birth within ten minutes of the change: the other possible day stands beside it. No place, or a sun that doesn't set: 18:00 and 06:00. Applying this to births is our own step, and the page says so.
- **The islands are never added up.** Couples and opening days are Java's, from the Javanese day. The personal count is Bali's, from the Balinese day.
- **By January 2029:** `moon.ts` covers 16 March 2010 to 4 March 2030. Check the new Nyepi date, then move `MOON_TO` on. The printed calendar is a fixed count, a day away from the real moon more than one time in three; don't replace it with `moonPhase`.
- **What may be said** (`culture.md`, `sources.md`): never the 35 sign names (some are funeral words); the steps Lara and Pati only together with the other two under "How this is counted"; the eight couple names the same; nothing on death, illness or luck in games; no word on Java's religion. The Javanese "good direction" for work was left out too: its only source is a handbook named after Adam, read through a thesis on Islamic teaching. `pages.test.tsx` holds the names and words.
- **Good days:** `business` and `sidehustle` only. Everything else is `noView`, "any important matter" too. Six days of the 210 are left out as the village expert does.
- **Couples:** `noMark` and `uncounted`, always. The two fixed lines go under every result, on the page, in the copied text and on the picture.
- **Left empty, for want of a rule:** Year ahead (the 210-day return is on the reading and the calendar), colours, numbers, direction, life periods, love and health.
- **If Po wants the Balinese task days later:** `rules.md` 8 has the tables, corrected by `sources.md` 1 and 7. They need the eight-day and other small cycles of `calculation.md` 3, which `cycle.ts` doesn't have.
- `javanese` and `balinese` have `withCultures: ['javabali']`, so their festivals show and are told to people who add the art.

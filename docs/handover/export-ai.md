# Export and "Ask AI"

## Ask AI on every reading

Po: "I want every page every section about reading have it own export to AI button... just what it is on that section." The code is `src/shared/askai/`.

- **To add one:** put `data-ask` on the element that is the section and `<AskAi title="…" />` inside it. The button turns that element into text as it stands on the screen (`sectionText.ts`), folded parts included, so the copy and the page never differ. It is in the reader's language. In lists and detail pages, `Part` and `ShelfDetail` (`src/pages/shelf/Shelf.tsx`) take `ask`.
- **A button that takes parts with buttons of their own** needs `whole="page"` or `whole="all"`, so it says how much it takes and stands apart in the middle. Two buttons that look the same confused Po (#203).
- **What the text doesn't say itself** (the art, date, purpose, animal, year) goes in `data-ask-in` on an element around it.
- **Inside a card,** `AskPart` marks a part. A new art view puts its chart cards inside `ChartPart` (`src/reading/ChartPart.tsx`).
- **To adjust a copy** (the full list is at the top of `sectionText.ts`): `data-no-ask` leaves something out, `data-ask-cols` turns a grid into a table, `data-ask-as="line"` puts a card on one line, `data-ask-keep` keeps a button or hidden part that holds reading text, and `data-ask-say="…"` puts given words in place of an element. Anything told only by a colour or a shape needs words this way.
- **Who it is about:** the person in the header, or `people={[a, b]}` for a couple, or `people={[]}` for nobody. The reader can leave out the name and birth details. A bank account's digits are never copied, and diary dreams that show the "whom to call" card have no button.
- **The panel** is drawn at the end of the page (a portal), so no column can cover it. In the Android app "Send to another app" uses the share sheet (`shareText` in `native.ts`).
- `SendText.tsx` holds the copy, send and save buttons. Copy with `copyText` (`src/core/text/copy.ts`), never `navigator.clipboard`: a phone can refuse, and then the old way is tried and the reader is told.

## One question

- **One question** is the first card on the Export page: `src/pages/export/OneQuestion.tsx` (card), `oneQuestion.ts` (facts and text) and `oneQuestionWords*.ts`. It works out nothing new. The subject comes from `src/systems/subjects.ts`, "today" from the Today page's `dayAnswer` (read for no one purpose, so each subject has its own row), and the months from Year ahead. It follows What to see and Combine the arts: with Combine off, each art answers by itself.
- **Under 3,000 characters** (`ONE_MAX`): each art gets its first line, then the arts take turns adding a reason or a further line while there is room. One reason is cut at 260 characters. A new art with a long first line can use up the room; the test tries every subject, time and language with all the arts and the longest question allowed.
- The name is left out unless ticked. Birth details are in unless unticked. The text stands in full above the Copy button. It ends by asking for a calm answer with no death, illness or paid rites.
- The tab is called "Ask AI" in English, and its buttons say "Copy for AI".

## The big export

`#export` builds one English Markdown document for a person, or two (`src/export/calendar/`): profiles, periods, a line a day and, if asked, Good days, for up to 10 years.

- Each art's part is its `export.ts` (an `ArtExport`), built from the art's own chart, calendar and text functions; nothing is worked out anew. `exportSize` in its registry entry holds the size and time estimates.
- **It runs in workers** (`src/export/worker/`): `client.ts` shares the steps out, `runner.ts` does them, `protocol.ts` lists the messages. A worker has no storage, so it gets a copy of the page's. With no worker, or one that fails to load or answers `unable`, the page does the work itself.
- `workerCount`: one fewer than the processors, 4 at most, 2 on a device with little memory, 1 for a small export.
- Workers are modules (`worker.format: 'es'`), so a later art is a file of its own there. A worker loads the ticked arts before it answers `ready`.
- The preview shows the first 300,000 characters; Copy and Download use the whole text.
- `personLabel` and `personFor` get `'en'` here, whatever the page's language.
- `worker.test.ts` holds the export made in workers to the golden files, to the byte.
- "Copy chart data", and Bazi's "Copy for Claude" (`docs/claude-export.md`), are the raw charts.

## Limits

The Thai calendar always uses Thai time and the Korean one Korean time, whatever place is chosen. Zi Wei has no day lines without a birth time.
- `ExportPerson.second` marks the second person, whose private lines are left out.

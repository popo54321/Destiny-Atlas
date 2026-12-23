# Languages, words, years and "today"

## Languages

- English and Thai (`src/i18n/lang.ts`, `bazi.lang.v1`). Thai is the default until someone chooses; in the tests it is English. Anything new comes with its Thai. `<main>` is keyed by the language, so every component reads the new one.
- **Where words live.** A view's words stand in a file beside it, read with `useWords(TABLE)` or `pick(TABLE, lang)`. Big sets are three files (`x.ts`, `x.th.ts`, `x.types.ts`), and the Thai file takes its shape from the types file, never from the English one. Small sets hold both languages in one file. `useLang()` in a component, `getLang()` outside React.
- **Readings.** Rules stay in `reading.ts`, words in the art's word set, sentences as functions that take facts. Never cut English apart (`.split('.')[0]`): Thai has no full stops, so a short form is an entry of its own.
- **Proof that English did not change:** `src/reading/snapshot.test.ts` writes every reading, detailed and plain, for three people, to `src/reading/__snapshots__/readings.txt`. Moving words must leave this file unchanged. If a wording change is meant, run the test with `-u` and check the diff.
- **Thai checks:** `plainProblems(reading, banned, 'th')` checks Thai plain mode: no Chinese, Japanese, Korean or Devanagari script, no percentages, no "undefined", and no run of more than 160 characters without a break. Each translated art has a `thai.test.ts` that reads many charts in Thai and fails on English words left behind.
- `renderToString` always reads English from `useLang()`, so a page test in Thai sets `bazi.lang.v1` and mocks `useLang`.
- **Exports for an AI stay English**, and so do the `*Text` functions. "Ask AI" and calendar files follow the app's language.
- **Give a language numbers and lists, and let it make its own sentence** (`ofSayGood(good, rated, hard)`). Never pass pieces of English and Thai side by side. `useBoth()` is for a text with both languages.
- A word file is read once, so a text with a year in it must be a getter.

## How to write

- All text goes through the skills write-like-a-human-english and write-like-a-human-thai. Before writing Thai, read `docs/thai-style.md`.
- **No jargon on its own** (Po). Everyday words first; the art's own term after them in small grey type (`PlainTerm`, `.today-term`, `.form-term`), in a tooltip or under "Details". Tests called `plain` on each page fail on a bare term.
- **A plain string with a term** is everyday words, then U+2063, then the term (`src/calendar/gooddays/term.ts`: `withTerm`, `splitTerm`, `TermText`), one at most.
- **Rating names.** One set: Very good, Good, Mixed, Needs care (ดีมาก, ดี, กลางๆ, ต้องระวัง), plus Split and Not rated, in `src/core/tone/words.ts` and `src/core/agree/words*.ts` (`tone.test.ts`). The keys in code are still `Excellent`, `Fair`, `Avoid`. Don't invent new names for good or bad.
- **Indian, Vedic, Hindu.** The art and its tradition are "Indian". "Vedic" stays in articles, sources and AI exports; "Hindu" is for the religion, gods, temples and festivals.
- **Names, not "you"**, wherever two people are read (`src/calendar/gooddays/named.ts`, checked by `named.test.ts`).
- **A name in its own script beside a name:** `<Native of name>` (`src/shared/Native.tsx`). It shows nothing when the two are the same, or in Thai when it has English letters.
- `thaiList` joins Thai lists, `thaiOf(name)` puts the space in "ของ Tester".
- Nothing reads as fate: no death, illness, poverty or someone's virtue, whatever the old book says. Many `pages.test.ts` files hold the words.

## Years and dates

Po: "Thai years: พ.ศ. make it a choice in setting, not use with Thai language". The choice is `bazi.years.v1` (`be` or `ad`); with none, Thai shows พ.ศ. and English AD. Dates are kept, sent and worked out in Western years; only what is shown changes.

- **A year in a sentence:** `yearIn(y, lang)`, or `thaiYear(y)` in Thai words. With its label: `eraYear(y, lang)`. Never add 543 by hand. A word file is read once, so a fixed text with a year in it must be a getter (`get yearExample() {…}`).
- **A date:** `longDate`, `shortDate` and `monthYear` (`src/i18n/dates.ts`).
- **A finished reading** has Western years in it: put it through `yearsFor(x, lang)` as it is shown (`ReadingView`, the Read together card, Year ahead). Don't do it in the art's own words, because the text copied for an AI chat uses the same words and stays in Western years.
- **A year typed into a text** (places to pray, articles): write พ.ศ. in Thai, and `tr` and `pick` turn it (`writtenYears`). ค.ศ. in Thai always stays. English may give both counts, "2345 BE (1802)", and the reader sees one. Any other year in English history stays AD.
- **Typing a date:** `DateField` (`src/core/ui/DateField.tsx`), day, month and year. Either count is understood, since 2537 and 1994 can't be confused.
- `thaiYear` and `typedYear` (`src/i18n/thai.ts`): boxes for a year take 2558 or 2015, and save the Western one.
- `src/i18n/langChoice.ts` stands apart from `lang.ts` so that the years can read it without an import loop.
- **Labels:** พ.ศ. and ค.ศ., BE and AD, BC. Never CE or BCE (Po).
- `node scripts/years.ts` opens every page in the four combinations and lists years shown in the wrong count. The hits left are right: the other count shown under a date box, source titles, and history.
- Month and weekday names are in `src/i18n/dates.ts` only.

## One rule for "today"

- **The rule:** today is the date on the reader's own phone or computer, on every page, in every art and in the reminders. It lives in `src/core/time/today.ts`: `todayYmd()`, `todayIso()`, and `todayAt(timeZone)`, which adds the clock of the place the hours are for.
- **Never work today out by hand.** `today.test.ts` fails on world time plus seven hours, or on `new Date().toISOString().slice(0, 10)`.
- **The hours still belong to a place.** In New York from noon in winter, Bangkok is already on the next date. `todayAt().minute` is then null: Today shows the hours of the date with "times are for Bangkok" and no "right now", and Home lists the day's good hours without "now until". Turn-of-the-year sums that follow the Sun (Start of Spring and so on) still use their own clock, since they are moments and not "today".
- **"Today" on another day.** On a day that isn't today, pass the arts' text and their notes (`ArtDay.notes`) through `thatDay`, wherever it is shown. `sayOn` turns words about today into tomorrow.

## Search

`src/core/text/search.ts` is the engine andknows nothing about the entries. `searchIndex(entries)` gets each entry's id and words; `search(index, query)` gives ids, best first. English is matched as whole words in a plain form (teeth/tooth, chased/chasing). Thai is cut with the entries' own words, a filler list and a list of everyday words that hold a shorter word (ทะเลาะ holds ทะเล), longest first. Where `Intl.Segmenter` exists, a short word beside unknown text must also fit its word edges; without it the cut decides alone, and the tests run both ways. The longest phrase uses up its words ("house on fire" is a fire). If nothing matches: part of a phrase, the start of a word, then a close spelling, which the page shows as "Did you mean".

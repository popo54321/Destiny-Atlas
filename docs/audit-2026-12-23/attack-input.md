# attack-input: breaking the app through what a person or a file puts in

Tested on the built copy at localhost:4391, Chromium, phone size, English unless said. "Seen" = done in the browser; "read" = from the code only. Scripts are in `audit/attack-input/` (`fin.cjs` replays the main ones: `node fin.cjs nullname,nullfirst,far,tabs2,leftover,width,thaimsg`).

Counts: bug-high 5, bug-low 11, debt-low 2.

## 1. The app dies or loses data

| id | severity | file:line | what | smallest case | fix | risk | size |
|---|---|---|---|---|---|---|---|
| I1 | bug-high | src/people/people.ts:35 (`normaliseForm`), :215 (`importPeople` checks only that the date is text) | A people file whose person has a name that isn't text blanks the whole app, and a reload doesn't cure it. Only clearing the site's data does. Seen. | `{"kind":"bazi-iching-people","people":[{"id":"<id of the only/active person>","form":{"name":null,"date":"1994-04-15"}}]}`: every address is a blank page. With an id that isn't the active one: Birth details and Export show the error card on every visit (so the bad person can't be removed), and tapping the person switcher blanks the page until reload. The app never writes such a file itself; it takes a damaged, hand-edited or hostile one. | Check every field in `normaliseForm`: name, date, time and the manual boxes as text, place as a whole valid place or the default. `load()` uses the same function, so it also repairs what is already saved. | Low; keep unknown extra fields. | 25 lines + tests |
| I2 | bug-high | src/people/people.ts:215 | A date with a five-digit year is accepted. Once that person is chosen, Home hangs: over 25 s, 2 min of processor time and 2.3 GB of memory when left running, and the same on every later opening of the app. Seen. Year 20000 takes about 10 s, 9999 about 4 s (busy machine). The date boxes can't produce it, only a file. | `"date":"99999-01-01"` | Same check as I1: a real date from 1800-01-01 to 2200-12-31 (DateField's own limits), else ''. An empty date already gives "Enter a birth date". | Low | with I1 |
| I3 | bug-high | src/people/people.ts:42-70, src/people/useSyncMe.ts:13 | Saved people that can't be read are destroyed just by opening the app. `load()` falls back to the empty example, then `useSyncMe` calls `setMe`, which saves the example over the old text at once. No copy, no message. Seen with a text cut short, a later shape (people as an object) and ids that are numbers. If only one person in the list is bad, that one is dropped at the next save (read). How often storage gets damaged is unknown; a later format followed by an older cached version is the likelier way. | `bazi.people.v1` = valid JSON minus its last 30 characters | When the text is there but unreadable, copy it to a new key (for example `bazi.people.unread.v1`) before anything is saved. Same for the diary and vows, which clean away what they can't read. | Low; new key only | 10-15 lines |
| I4 | bug-high | src/people/people.ts:224 (`importPeople`, merge) | Opening an older file silently puts old birth details over newer ones. Vows and diary entries keep the newer copy; people don't, though each has `updated`. Seen: a 2020 copy replaced a 2026 one, message "Loaded 1 person". Ordinary ways to meet it: opening a backup to get one removed person back, or opening a partner's file that holds an old copy of you. | Save a file, correct a birth time, open the file: the correction is gone | Keep the newer `updated`, as vows do. Someone may want the backup to win, so say in the message how many were kept as they are. | Medium: a changed rule; needs words in both languages | 10 lines + words |
| I5 | bug-high | src/people/people.ts:74, vows.ts:46, dreamDiary.ts:69 (no `storage` listener anywhere in src) | Two windows (a browser tab and the installed web app, or two tabs) each keep their own copy and save all of it, so the last to save wipes what the other added. Seen for people and for promises; the diary has the same code (read). | Open My promises in two tabs, add one in each: only the second is kept | Listen for the browser's `storage` event in `createStore`, drop the cache and notify. | Medium: must not disturb a form being typed in | 15-25 lines |

## 2. Smaller faults

| id | severity | file:line | what | fix | size |
|---|---|---|---|---|---|
| I6 | bug-low | src/people/people.ts:177 (`removePerson`) | "Remove" leaves the person's full birth name (`bazi.numerologyNames.v1`), phone numbers and plates (`bazi.numberLists.v1`) and homes (`bazi.flyingstars.homes.v1`) on the device, out of sight for good. Seen. Privacy: the question names only the diary and promises. | Clear those lists for that id too | 10 |
| I7 | bug-low | people.ts:76, vows.ts:48 | Storage full or blocked: people and promises look saved and are gone next time. Only the diary says so. Seen. A file too big for storage also says "Loaded 1 person" and keeps nothing (seen with a 6 MB name). | Return whether it was kept, as dreamDiary `save` does, and show its message | 15 + words |
| I8 | bug-low | src/people/ProfilePage.tsx:47 | A half-saved or empty file shows the browser's own English error, also in Thai: "Expected double-quoted property name in JSON at position 49 (line 1 column 50)". Breaks the no-jargon rule. Seen. Nothing is lost. | Catch the parse error and use the "not a people file" message | 3 |
| I9 | bug-low | people.ts:215 | A date or time that doesn't exist in a file (`2023-02-30`, `2023-13-45`, `99:99`) puts Birth details behind the error card, the one page that could fix or remove it. Other people can still be chosen. Seen. | Covered by I1 | 0 |
| I10 | bug-low | people.ts:215, formState.ts:60 | A place from a file with coordinates that aren't numbers or are impossible gives "Could not summarise: undefined" in readings or "NaN° east" on Birth details; a time zone that is an object crashes Birth details. Seen. | Covered by I1 | 0 |
| I11 | bug-low | src/core/store/hooks.ts:23 (`useMonthState`), src/arts/bazi/BaziCalendar.tsx:42 | A saved month outside 1-12 crashes the calendar of 8 of the 13 arts (Bazi, Zi Wei, Flying Stars, Nine Star Ki, Sukuyō, Saju, Thai, Mahabote) on every visit; `chart` as a number crashes Bazi's. Seen. I found no way to reach it by tapping. | Check year and month when read | 6 |
| I12 | bug-low | src/shared/PageGuard.tsx:9 (`VIEW_KEYS`) | "Reset this page's view" clears four Readings choices only, so it can't cure I11 or I13 (read). | Add the month, calendar and page keys. Never people, diary, vows, homes, names or numbers | 5 |
| I13 | bug-low | src/pages/names/lists.ts:9 | A saved number list that isn't text crashes Names and numbers on every visit. Seen. No way to reach it by tapping. | Keep text only | 3 |
| I14 | bug-low | src/core/ui/DateField.tsx:127, src/shared/NumberInput.tsx:46 | Digits typed in Thai (๒๕๓๗) or full width vanish as they are typed, with no word why. Seen in the year box; read for number boxes. Thai longitude digits are refused with a message about the range. | Turn ๐-๙ into 0-9 before cleaning | 5 |
| I15 | bug-low | src/people/people.css:5 | A name with no spaces pushes Birth details sideways on a phone: 20 wide letters by 9 px, 40 by 309 px. A long Thai name with spaces fits. Export overflowed by 52 px with a 200-character test name and far more at 5,000, but not at 100. Home grows very tall with a 5,000-letter name. Seen. | `overflow-wrap: anywhere; max-width: 100%` on `.person-chip` and the notes; a name length of about 80 | 3 |
| I16 | bug-low | src/pages/gooddays/ics.ts:46 (`icsText`), src/shared/askai/askText.ts:11 | Line breaks inside a name or place (only a file can put them there) are kept. In Ask AI they start new lines of the prompt, so someone else's file can add words to it (seen). A lone carriage return isn't escaped for calendar files, which can carry both names for a pair (read, not reproduced). | Replace control characters with a space in I1's check; `/\r\n\|\r\|\n/` in `icsText` | 2 |

## 3. Compact

| id | severity | file:line | what | saved |
|---|---|---|---|---|
| I17 | debt-low | people.ts:211-223, ProfilePage.tsx:43, dreamDiary.ts:120 | The `'replace'` way of opening a file is never used by the app, only by tests (borders.test.tsx:168, firstMinute.test.tsx:161 and the people tests). | about 12 lines; move those tests to merge first |
| I18 | debt-low | dreamDiary.ts:22, vows.ts:29 | The "is it a real date" check is written twice and lets 30 February through (`Date.parse` accepts it in Chrome). One shared check would also serve I1. | about 3 lines |

## Held up

- HTML, script, markdown, right-to-left and zero-width text in names, places, promises and dreams, on 28 pages: nothing ran, no stray image tag. The only raw HTML in the app is the Thai chart drawing (ThaiView.tsx:53).
- Share picture with hostile names: drawn as plain text, and names and birthdays stay off until ticked.
- Reminder calendar file: 90 events, lines folded, no stray line breaks, no promise text in it.
- 21 odd addresses after #, including broken % codes and 100,000 characters: all open Home.
- 18 junk values in every key except language and people, on 28 pages; plus shaped junk for homes, lens, vows, diary, export, match and home town: no crash beyond those listed. The full-key run for one value (`"__proto__"`) was a separate shorter run.
- Files: wrong kind, empty list, 20,000 levels deep, `__proto__` keys and ids, repeated ids, 3,000 people: refused or opened, people already saved were kept.
- With storage blocked completely, all 12 pages tried still drew.
- Real double taps on saving a promise or a dream made one copy. Removing a person asks first, by name, each time.

## Leave alone

- Three clicks fired inside one script made three promises and three dreams. A finger can't do that; the real double tap made one.
- Two fast taps on "+ Add person" add two empty people, and on "Save people to a file" two files. Harmless.
- Fuzz values that need developer tools and only show an odd word, not a crash (`NaN BC`, `[object Object]`).

## Not checked

- Android app and iPhone (their own share, file and storage behaviour); Safari and Firefox, where dates and storage limits differ.
- The export document's contents with hostile names (its name line is not escaped; a name holding three backticks could close the prompt block).
- The good-days-for-two calendar file with hostile names, end to end.
- Search boxes: Dreams, Signs, Places, Charms and Names were tried with 16 odd texts and held; Compass, Songkran year and the export question were not.
- Double taps on every single button: only those that add, save, remove or download on Birth details, promises and dreams.
- Opening a file on a new phone leaves the empty example chosen beside the restored people (read); left to the flows area.

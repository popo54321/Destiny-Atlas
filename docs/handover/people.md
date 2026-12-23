# People, saved data and the birth time's privacy

## Rules

- **Never rename or drop a storage key**, and never change what is stored under it. Every key is in `src/core/store/keys.ts` with a line on what it holds; `store.test.ts` holds the names. Keys nothing reads any more stay in the list, so that a name is never used twice.
- **Everything stays on the device.** There is no server. Many Thai people don't tell others their birth time (ตกฟาก), so this promise must stay true (Po, 23 December 2026). Nothing about a person may go into an address or a request.
- Male and female only (Po). Older saved people with neither load as male. On the welcome screen neither is ticked until one is chosen.
- **The privacy note is said in one way** (`PRIVACY_NOTE`): beside the birth time and at the foot of Birth details. `privacyNote.test.ts` fails if any text claims more. Leaving out the time is always fine.
- A new key needs a line in `keys.ts`, `store.test.ts` and `src/people/fileParts.ts` (whether it goes into the people file, and why).

## Who is read

One person for every page: the avatar in the header sets `activeId` in `bazi.people.v1`. `usePerson()` (`src/people/usePerson.ts`) gives name, chart, birth place and `views` (each art's view of the chart, worked out once). "Me" (`meId`) is a label, and whose day the reminders read.

**Is there a real person yet.** `isUnfilled(person)` in `src/people/people.ts` is the one place: no birth date, a birth date still to come, or the old untouched example (nameless man, 1 January 1990, noon, Bangkok). A new person opens with `NEW_FORM` (`chart/formState.ts`): empty date, no time. `DEFAULT_FORM` only recognises the old example. Anyone saved with 1 January 1990 and anything else filled in is real and isn't asked. `updatePerson` sets `confirmed` when real details equal the old example.
**The birth form's pieces.** `src/chart/BirthFields.tsx`: `BirthDate`, `BirthTime`, `BirthSex`, `BirthPlace`, each with its own messages; any screen can use them. `BirthDate` takes 1900 to today. 1900 is the one earliest year, because Mahabote and the Tibetan calendar start there. Pass `keep` where the date is saved as it is typed: only whole dates come out, so the last whole one stays. Leave it out where a button sends the date.
**`DateField`** says what is wrong for every date box: short year (a quiet hint while typing), impossible year, too early, not come yet (`past`), no such day, half filled in. It uses the browser's own form check, so a form with a submit button can't be sent with half a date. Thai digits work.
**`dateOnly` on a person** is `true` (place and sex both assumed), `'place'` or `'sex'` (that one still assumed). A birth time no longer clears it, nor does a guessed time. `updatePerson(id, form, given)` takes what the person has just said, even if it equals what was there (tapping Male when it is ticked, picking Bangkok). `timeGuess.dateOnly` is only read from older data.
**A time box left empty** with "I don't know" unticked is read as an unknown time, not as an error.
**Town search** (`src/chart/engine/places.ts`). The letters typed decide the language asked (the service finds Thai letters only with `language=th`); each town's name in the other language comes from a second request by its number. A place keeps `name` in English and may have `th`; show it with `placeNameIn(place, lang)` or `placeLabel`. Known towns: `BUILT_IN_PLACES`, `thaiTowns.ts` (77 provinces and holiday towns, with short names such as โคราช) and `worldTowns.ts` (654 towns, 16.5 KB zipped, its own file, loaded when the box is first touched). They answer alone when the service can't be reached or takes over 8 seconds, and the box says so. The service gets the letters typed or a town's number, a language, a count and a format: no birth details, name, saved place, cookie or referrer. `places.test.ts` holds this.

- An empty person beside a real one (after "Add person") still gives pages their "enter birth details" state, so those words stay.
- `src/people/OpenPeopleFile.tsx` (button and message) and `src/app/LangButtons.tsx` serve the welcome screen, Birth details and Settings.

## What people type in

**What people type in (`src/core/store/saved.ts`, `createSaved(key, clean)`).** People, promises, diary, names (`arts/numerology/names.ts`), numbers (`people/numberLists.ts`) and homes (`arts/flyingstars/homes.ts`) each go through it. `change(fn)` reads the key again first, so another window's change is never written over and a deletion stays deleted; `fn` may run twice, so make ids and times outside it. It returns false when the browser kept nothing. Such changes are made again on top of what another window saves. `fresh()` reads the key again (homes use it, as the export worker is handed the storage late). A `storage` event redraws the other windows. Each window keeps the person it shows; "me" is shared. Settings (what to see, language, years and so on) stay on `createStore` and are not followed between windows on purpose: a change of them redraws the page and would lose a half-typed form.
**One check on a person (`src/people/cleanPerson.ts`, `cleanPerson` and `cleanForm`).** Storage, people files and the oldest chart form all pass through it. Name: one line, 200 characters at most. Date: a real one from 1800 to 2200, else empty. Time: a real one, else empty. A place that can't be used becomes "no place", keeping its time zone. A time that was never given stays empty. Someone with neither a name nor a date is left out. `dateOnly` is `true`, `'place'` or `'sex'`, anything else is dropped; the old `timeGuess.dateOnly` is read here and written no more; a damaged place that nobody gave goes back to Bangkok and is still said to be assumed. A new field on a person or form must be checked here; unknown fields are kept.
**`bazi.unread.v1`** is a list of `{ key, text, at }`: the old text of anything that couldn't be read whole, copied before it is saved over. With no room for the copy, nothing is written over the damaged text. `src/app/SavedNotes.tsx`, above every page, says so and offers "Save the copy to a file" and "Delete the copy". The same file shows the full or blocked storage line on Home, Birth details and Promises. Removing a person does not touch these copies.

**Settings:** `createStore(get, key, forget)` lets a choice's store read its key again (`retake`); a new choice needs its key passed there.

## The people file

The kind is `bazi-iching-people`, version 1, for good: older apps open newer files and ignore what they don't know.

**Opening a people file (`importPeople`).** Always joins. The later `updated` wins, a locked person stays, someone here with no birth date gives way to the same person with one. It returns `{ loaded, stayed, left, mended, kept, choices }` for the message. Where nobody is filled in yet (`isUnfilled` for all), the file's people, active person, "me" and choices take over, and a form nobody touched (`isUntouched`) goes unless something is saved under it.
**What the people file holds (`src/people/fileParts.ts`, `IN_FILE`).** The file is the only way to a new phone. Every key in `keys.ts` says there whether it goes in: `'person'`, `'choice'` or the reason it stays. The type and `fileParts.test.ts` ask it of a new key. The parts beside `people` are `names`, `numbers`, `homes` (each by person id) and `choices` (storage key to its saved text).

| Key | In the file | Why |
|---|---|---|
| people, vows, dreamDiary | yes, by person | saved diary entries only; a half-written one stays on the device, as before |
| numerologyNames, numberLists, flyingstarsHomes | yes, by person | their own writing and measuring; homes with rooms, shared beds and what stands outside |
| lang, years, lens, newArts, customs, tradition, thaiRegion, homeTown, reminders | yes, as choices | how someone set up the app |
| chantSize, readingMode, homeArt, vedicStyle, westernHouses | yes, as choices | letter size, plain or detailed, Home's art, chart style, house system |
| myChart | no | worked out again from the person |
| unread | no | damaged text, with a save button of its own |
| oldChartForm, oldFlyingStarsGender, shared | no | old, already moved or unused |
| fortuneArt, plumHistory, liuyaoHistory | no | fortune telling was taken out; nothing can show them |
| birthWeekday | no | only for someone with no birth date |
| helpChange, vedicVsThai | no | notes already read or closed |
| learn, system, group, groupOpen, calendarArt, calendarView, goodDaysArt | no | the page last open |
| today, yearAhead, match, calendarExport, vedicCalendarPlace | no | a page's own filters |
| calendarSettings and the twelve other calendars | no | the month last open (and a typed chart in the Bazi calendar) |

Names, a person's numbers and each home carry `updated`; the later copy wins, one without it is the oldest, and between two without it the one here stays. Choices are taken only where nobody is filled in, so a friend's file changes no settings. `createStore(get, key, forget)` lets a choice's store read its key again (`retake`); a new choice needs its key passed there. If reminders come along on Android, the message says to turn one off and on, as Android has to be asked again.
**Remove** also clears names, numbers, homes, that person's place in others' shared beds, and the oldest chart form (`bazi.chartForm.v1`).

## The diary, vows and numbers

- **Dream diary** (`src/people/dreamDiary.ts`, `bazi.dreamDiary.v1`): `{ entries, drafts }`. What someone is typing is their draft at every change; drafts are never in the file. The text never leaves the device except in that file, and never feeds a reading. Words about harm show the helplines in the form and under the saved entry, with no dreams offered. A test fails if another file starts to read the diary.
- **Vows** (`src/people/vows.ts`, `bazi.vows.v1`). `VowsDue.tsx` shows at most three open ones from 7 days before the day. The words never speak of bad luck for a late vow.
- **Number lists** (`bazi.numberLists.v1`): never a bank account. Lists of names people saved before stay there unread.
- For all three: the newer copy wins, a file without them takes none away, and a removed person takes theirs along.
- Nothing is locked: anyone who can open the device can read it, and the diary says so.

## The old birth-time choices

`useTrueSolarTime`, `ziHourRule` and `artTime` in a saved form, and `bazi.shared.v1`, stay stored and are not read.

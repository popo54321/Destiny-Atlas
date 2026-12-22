# How the app has to change to hold the new arts

Written 22 December 2026 by the app architect for J52, from the code at `a8a76d6`. It covers what the seven approved arts share. Where one art goes, screen by screen, is in that art's own `fit.md`.

This is a design. No code was changed. J47 is changing the interface at the same time, so files are named with their functions, and line numbers are left out where they would soon be wrong.

**What was measured, and how.** The build, the phone screen and the day results were run on a copy of the code outside the repository. The results for new traditions use invented arts with random answers, because no real rules exist yet. They show roughly how much the answers move. They say nothing about any real art.

## The recommendations in short

1. **Six regions for finding things** instead of three families: East Asia; South and South-East Asia; Tibet, Mongolia and Central Asia; the Middle East and Africa; the West; the Americas and the Pacific.
2. **Regions are only for the menu.** A saved choice is stored as cultures and arts, never as a region, so adding a culture can't change what someone already chose.
3. **"What to see" becomes a list that folds by region**, one row per culture, with the choice and the Done button always in view.
4. **New arts start switched off for everyone who already uses the app.** They see one card about each new art, with a button to add it. Nobody's answers change until they tap it.
5. **A new art joins the combined answer only when the person has chosen it.** Small arts never join.
6. **Small arts get a page of their own**, called "Short readings", with one list in the code that every other page reads.
7. **New arts load on their own.** Today all nine load together on the home page, even for someone who only looks at Thai.
8. The shared groundwork is seven pull requests, before the first new full art. None of the seven changes an answer.

## 1. Culture groups and regions

### What is there now

- `CultureId` in `src/arts/ids.ts`: six cultures. `GROUPS` in `src/systems/groups.ts` builds each one's art list from `ART_BASE`.
- `FAMILIES` in the same file: `east`, `south` (Indian and Thai) and `west`.
- A family can be a saved choice: `family:south` in `bazi.lens.v1`, and `group:south` in `bazi.goodDaysArt`. If Burmese were simply added to `south`, everyone who had saved it would get Burmese without asking. If the id were removed, `isLens` in `src/shared/lens/lens.ts` would reject the saved value, and `getLensState` would forget the choice and ask the first-launch question again.

### Recommended regions

| New id | English | Thai | Cultures: now, **first group**, *second group* |
|---|---|---|---|
| `east` | East Asia | เอเชียตะวันออก | Chinese, Korean, Japanese |
| `southseasia` | South and South-East Asia | เอเชียใต้และเอเชียตะวันออกเฉียงใต้ | Thai, Indian, **Burmese**, **Java and Bali** |
| `highasia` | Tibet, Mongolia and Central Asia | ทิเบต มองโกเลีย และเอเชียกลาง | **Tibetan** (with the Mongolian card), *Turkic* |
| `mideastafrica` | The Middle East and Africa | ตะวันออกกลางและแอฟริกา | *Jewish*, *ancient Egypt*, *Fon (Bénin)* |
| `west` | The West | ตะวันตก | Western, with the **medieval moon book**, **Lithuania and Latvia** and **Hesiod** |
| `americaspacific` | The Americas and the Pacific | อเมริกาและแปซิฟิก | **K'iche' Maya**, *Aztec (Nahua)*, *Native Hawaiian* |

A region shows only when it holds something. After the first group there are five; the Middle East and Africa appears with the second.

Why these six:

- Every art in both groups has a place, and so do those on hold: Persian and Zoroastrian in the Middle East and Africa, Malagasy, Akan, Somali and Borana there too.
- Ancient Egypt belongs to both Africa and the Middle East, and here it needs no choice between them.
- The region name is a signpost only. Each art's own page names its people, as part 2 of the culture check asks: "Fon", not "African".

| Other way | Why not |
|---|---|
| Keep three families and add "Rest of the world" | It lumps most of the globe into the leftovers, and it only grows |
| One region per continent | Africa, the Americas and the Pacific would each hold one or two small arts, and Asia would hold nine cultures |
| Group by shared roots, as now | True for Chinese, Korean and Japanese. For the new arts it would mean claiming links nobody has sourced |

The families have an `origin` text that says the cultures share a root ("Chinese, Korean and Japanese astrology share one root"). The new regions must not say that. Write one line on what is in each, and leave shared history to the cultures' own pages.

### Two kinds of culture in the code

Adding all ten new cultures to `CultureId` would break pages. A choice of `culture:maya` would hold no full art, so Today, Year ahead and the home card would have nothing to show, and `startCulture` in `src/calendar/month/choice.ts` would return nothing for the calendar.

- **`CultureId`** stays the list of cultures with a full art, and grows by three: `burmese`, `tibetan`, `javabali`. Only these can be ticked in "What to see".
- **`OriginId`**, new, is every people an entry or small art can belong to: `CultureId` plus `maya`, `mongolian`, `lithuanian`, `latvian`, `medieval-europe` and so on. Festivals, charms, signs, dreams, holy places and small arts carry this one.
- One table in `src/systems/regions.ts` gives each `OriginId` its region, its English and Thai names and its own name for itself.

A people moves up from `OriginId` to `CultureId` if it ever gets a full art. Its id stays the same.

This also gives the nazar and hamsa charms a proper home. They are tagged `western` in `src/sections/charms/charmsIndiaWest.ts`, and the culture check wants them credited to their own peoples.

### Rule for saved choices

- Stop writing `family:` and `group:`. `lensOf` saves a ticked region as a mix (`mix:thai+indian`), and `lensLabel` shows the region's name when the mix happens to match one.
- Read old values through a fixed table that never changes: `east` is Chinese, Korean and Japanese; `south` is Indian and Thai; `west` is Western. Use the same table in `src/pages/gooddays/choices.ts` for `group:`.
- `OLD_THAI_CHINESE` in `lens.ts` already does this for one old value, so there is a pattern to copy.

## 2. "What to see" on a 360 px phone

### What it is like now

Measured at 360 × 740 px with Thai and Chinese chosen:

- The panel shows 627 px of a list 1,186 px long in English (1,022 px in Thai). That is nearly two screens for six cultures.
- East Asia alone is 364 px, because long chips such as "Feng shui Flying Stars your home and its directions" wrap onto their own rows.
- The Done button is at the very end, after the switch for combining.

Three more cultures laid out the same way would add another screen, by my estimate.

### Recommended layout

From top to bottom:

1. **A bar that stays put:** "What to see", a line with the choice ("Thai, Chinese: 4 arts"), and Done.
2. **Everything**, one row.
3. **Your choice:** the ticked cultures as rows, so they can be taken off without hunting.
4. **One row per region**, folded: "South and South-East Asia · 1 of 4 on". A region with something ticked starts open. The others start closed.
5. **Inside a region, one full-width row per culture**, at least 48 px high: tick box, name, its own name, and one line on what it tells you. A culture with several arts has a small arrow that opens them.
6. **Short readings**, one row at the end that opens their page. They are not ticked here.
7. **Combine the arts into one answer**, when two or more arts are chosen.

Rows replace chips because they line up, they don't wrap at 360 px, and there is room for a plain sentence in Thai.

**Search:** not yet. Nine cultures in folded regions fit on one phone screen. Add a search box when the list passes about fifteen cultures, matching names in English, Thai and the culture's own script.

**First launch** (`LensWelcome` in `LensSwitch.tsx`): today it lists all six cultures and "Thai + Chinese". Keep those, put "More traditions" under them, and open the same list from it.

**The header button** already shortens a long mix ("Thai + 2 more", `shortLensLabel`). J47 is adding the words "What to see" to that button, so build this after J47.

**Other rows of culture buttons** need the same care: `HomePage.tsx` ("cultures", from `GROUPS`), "Dates from" in `PlainMonth.tsx`, the filters on Signs, Charms and Festivals, and the family and culture rows in `ReadPage.tsx`, `CalendarPage.tsx`, `ArtPicker.tsx` and `ArtsFieldset.tsx`. Use the drop-down `Picker` in `src/pages/shelf/Shelf.tsx` once a row passes seven choices. Places to pray already does.

## 3. New arts and the combined answer

### How it works now

`src/core/agree/types.ts` has five voices: Chinese, Japanese, Korean, Thai and Indian, Western. Arts are averaged inside their voice, then the voices are averaged. Three rules use fixed counts, so they behave differently as voices are added:

- **Split** needs one strong yes and one strong no. More voices make that likelier.
- **A firm rule** holds a result down when two voices have one (`FIRM_TRADITIONS`).
- **The cut-offs** (`CUT`) were set for the voices there were in December 2026.

### How far the answers move

Every day of 2027, the two test people from the golden files (Po and London), 730 results per row, combined with all nine arts:

| What | Any matter: headline changes | Wedding | Moving house |
|---|---|---|---|
| Add 1 invented voice | 22–26% of days | 13–15% | 12–13% |
| Add 3 invented voices | 42–47% | 22–26% | 20–24% |
| Take out the real Japanese voice | 27% | 28% | 18% |
| Take out the real Western voice | 23% | 9% | 7% |

- The range is with no firm rules, and with firm rules on 15% of days.
- For any matter, three voices that ban on 15% of days raise "held down by firm rules" from 27% of days to 47%.
- With three voices and no bans, Split goes from 13% to 22%.
- Going straight from good to avoid, or back, is rarer: 1–6% for any matter and under 1% for a wedding or a move.

Removing a voice the app already has moves things about as much, so this comes from how the combining works and isn't a fault of new arts. Even so, somebody who picked a wedding day last week shouldn't open the app and find a different answer without having done anything.

The table in HANDOVER ("How the arts are combined") gives Split as 3.6% for any matter. This run gives 13%. Japanese became its own voice after that table was made, and J25 changed several day rules. The table needs a fresh run before anyone tunes from it.

### Switched on or off for people who already use the app

**Recommendation: off, until they add it.**

| Saved choice | What happens if nothing is done | With the recommendation |
|---|---|---|
| Everything (`all`), or never chosen in English | Every new art appears, and the combined answer changes | Stays on the nine arts. One card offers the new art |
| A culture, one art, or a mix | Nothing changes | The same |
| A family (`family:south`) | Changes if a culture is added to it | Read as its old cultures. Nothing changes |

How to build it:

- `all` keeps meaning the nine arts it meant when it was saved. Keep that list in a constant, `FIRST_NINE`, in `src/arts/base.ts`.
- A new value, `world`, means every art the app has, including later ones. Its button says so: "Everything, and new arts when they come". Thai: "ทุกตำรา รวมถึงตำราใหม่ที่จะเพิ่มทีหลัง".
- Once a new art is out, `all` is labelled "The first nine arts" (Thai: "9 ศาสตร์แรก"), because "Everything" would no longer be true.
- Until someone chooses, `startLens` stays as it is: Thai for Thai readers, `all` for the rest. "Show me everything" on first launch saves `world`.
- Replace each `lens === 'all'` test with a helper, `isWide(lens)`. There are tests in `lens.ts`, `lensLabel.ts`, `LensNote.tsx`, `LensSwitch.tsx`, `ReadPage.tsx`, `GoodDaysView.tsx`, `choices.ts` and `books.tsx`.
- `chosenArts` in `choices.ts` and the defaults in `forPerson.ts` and `artsFor` (`dayParts.ts`) fall back to every art in the app, whatever the choice. Give them the choice's arts, or new arts leak in there.
- In a mix, `lensOf` turns "all nine ticked" into `all`. It must also know `world`. Until the first new art is out, both hold the same arts and both are called "Everything".

**The card.** Shown once per new art on Home, never as a pop-up: what the art tells you, where it is from, "Add it" and "Not now". If the person combines arts, it also says "Your combined answers will change on some days". The answer goes in a new storage key, `bazi.newArts.v1`. Somebody on `world` gets a card too, saying the art is now included, with "Leave it out".

### How an art joins

1. **It counts once it is chosen.** With "Combine the arts" on, a chosen art is part of the answer. Leaving it out while it is ticked would be harder to explain.
2. **One voice for each new tradition:** `burmese`, `tibetan`, `javabali`. Don't put Burmese in with Thai and Indian. That would change the answers of people who already use those two.
3. **No rule, no view.** An art with no sourced rule for a topic gives no answer there, and the engine already leaves it out.
4. **Firm rules only when a source says "never".** Use `Tally.block` for those. Everything else is an ordinary warning.
5. **Double weight for a purpose** (`BOOST_ID` and `BOOST_GROUP` in `purposes.ts`) only with a source that says the tradition is known for it.
6. **Small arts, saints' days, lists of unlucky dates and moon days never join.** Their dates can be shown as a note.
7. **Additions to Thai and Western must not move existing scores.** This is the easiest surprise to miss. If northern วันเสีย went into the score, the default page of every Thai reader would change. Show it as a line under the day, with a switch "Count the northern bad days" that starts off. The year lord is a new paragraph in Year ahead, with no change to the month marks.

### Checking the cut-offs

Leave `CUT`, `FIRM_TRADITIONS` and the split rule alone until the first new art is real. With five voices or fewer the result must stay exactly as it is today. I tried two rules that scale with the number of voices. They kept today's results for five, but with eight voices firm rules almost stopped counting, so neither is ready to use.

After Mahabote, and again after Java and Bali, run every day of 2027 for three people and six purposes. Compare Very good, Good, Split, Mixed, Avoid and "held down" with the five voices of today. Change the rules for six voices or more only if Split or "held down" has grown past a limit that Po has seen.

The combined text also has to be right about numbers. "What to see" says "4 of 6 traditions agree", but there are five voices, so that can never appear.

## 4. Build checklist

"By itself" means the page picks the art up from the registry. "By hand" means a file has its own list, and the art is missing or the build fails until it is added.

### A full art

| Area | Files | How |
|---|---|---|
| Id, culture, order | `src/arts/ids.ts`; `ORDER` and `ART_BASE` in `src/arts/base.ts`; a new `src/arts/<id>/base.ts` | By hand |
| The art's code | `src/arts/<id>/` with `index.ts`; `src/arts/registry.ts`, `views.ts`, `calendars.ts` | By hand |
| Culture and region | `src/systems/groups.ts`, `groups.th.ts`, `regions.ts` (new); `GROUP_THEME` in `src/systems/themes.ts` | By hand |
| Combined answer | `src/core/agree/types.ts` (`TraditionId`, `TRADITIONS`), `purposes.ts`, `words.ts`, `words.th.ts`; the art's `topics.ts`; `artsIn` and `TraditionPicker` in `src/shared/agree/AgreeBlock.tsx` | By hand, then by itself |
| About the art | `src/systems/systems.ts`, `systems.th.ts`; `article.ts`, `article.th.ts`; `src/learn/articles/combine.ts` and `combine.th.ts` (they say nine arts and five traditions) | By hand |
| What to see | `src/shared/lens/words.ts` and `words.th.ts` (the counts, `artNote`) | By hand |
| Readings | `src/arts/views.ts`, then `ReadPage.tsx`, `FamilyPage.tsx`, `GroupPage.tsx`, `SystemsPage.tsx` in `src/pages/readings/` | By itself |
| Readings by subject | `READ`, `NEEDS_TIME` and the shared-point patterns `THEMES` in `src/systems/subjects.ts`; `subjectWords.ts` and `.th.ts` | By hand |
| Main results card | `summaryOf` and `notesFor` in `src/systems/together.ts`; `togetherWords*.ts`. An unknown culture falls through to the Western notes | By hand |
| Person | `src/calendar/gooddays/person.ts` works out every art for everyone. Don't add to it: keep a new art's chart in its own folder, one per person | Avoid |
| Today and Home | `src/pages/today/dayAnswer.ts`, `DayReading.tsx`, `EachArtAnswer.tsx`, `YourDay.tsx` | By itself, through `goodDays` |
| Good days | The art's `goodDays.ts`; `ART_PLAIN`, `ART_METHOD` and `ART_METHOD_TH` in `src/pages/gooddays/artWords.ts`; `src/calendar/gooddays/words*.ts`; `WeddingCustoms.tsx` and `pairWords.ts` when there is a custom | By hand |
| Calendar page | `src/arts/calendars.ts`; `names.calendar` in `base.ts` | By hand, then by itself |
| Date on the month grid | `DATE_CULTURES` and `MAKERS` in `src/calendar/month/dates.ts`; `src/calendar/month/words*.ts` | By hand |
| Year ahead | The art's `yearAhead.ts`; `src/yearahead/words.ts`, `.th.ts`, `.types.ts`; `needsTime` in `YearAheadPage.tsx` | By hand |
| Compatibility | The art's `match.ts`; `artName` and `method` in `src/match/words*.ts` and `plainView*.ts`; `ROLE_ARTS` in `src/match/advice.ts` | By hand |
| Lucky colours and numbers | The art's `lucky.ts` and `ORDER.lucky`. Wallpaper, bracelet, share picture and reminders follow | By hand, then by itself |
| Lucky direction | `dayDirection` in the art's `index.ts` | By itself |
| Life periods | `LpArt`, `PERIOD_ARTS` and the reader list in `src/lifeperiods/lifePeriods.ts`; `words*.ts`; `lifeperiods.css` | By hand |
| Export | The art's `export.ts`; `exportSize`; `MS_PER_DAY` in `src/export/worker/client.ts` | By hand, then by itself |
| Reminders | `src/reminders/plan.ts` and `input.ts` read the choice. Festival lines use `src/sections/festivals/` | By itself |
| Share pictures | `src/pages/today/shareCard.ts`, `gooddays/shareCard.ts`, `match/shareCard.ts`; `src/shared/picture/draw.ts` shrinks the text to fit, so check twelve arts | By itself |
| Home culture buttons | `src/pages/home/HomePage.tsx` | By itself |
| Look | `theme` in `base.ts`; `src/systems/artStyles.css`; the art's own `.css` in `src/styles.ts` | By hand |
| Festivals | `CULTURES` in `src/sections/festivals/types.ts`, a new data file, `CULTURE_ICON` in `FestivalsPage.tsx`, `words*.ts`, `festivalCultures` in `src/calendar/month/festivals.ts` | By hand |
| Charms | `FINDER_TRADITIONS` in `charmTypes.ts`; `CHARM_TRADITIONS` and `STONE_TRADITIONS` in `traditions.ts`; `braceletGuide.ts` | By hand |
| Signs | `TRADITIONS` in `src/sections/signs/types.ts`; `src/pages/signs/words*.ts` | By hand |
| Dreams | `DreamTradition` and `OtherTradition` in `src/sections/dreams/types.ts`; `countries.ts`; `BOOK_ORDER`, `FLAG` and `cultureOf` in `src/pages/dreams/books.tsx` | By hand |
| Places to pray | `Country` in `src/sections/pray/types.ts`; `OF_KIND`, `OF_COUNTRY`, `ALSO` and `PRAY_TRADITIONS` in `traditions.ts` | By hand |
| Lucky home | `HOUSE_TRADITIONS` in `src/sections/house/types.ts`, only with a sourced house rule | By hand |
| Unlucky ages | `src/sections/birth/ages.ts`, only with a sourced rule | By hand |
| Counts in the text | "Nine arts", "six cultures" and the like in `lens/words*.ts`, `sections/festivals/index.ts`, `pages/festivals/words*.ts`, `sections/charts/words*.ts`, `learn/articles/combine*.ts`, `index.html` and `public/manifest.webmanifest` | By hand |
| Storage | The new calendar's key in `src/core/store/keys.ts` | By hand |
| Tests | `src/arts/registry.test.ts` (expects nine), `lens.test.ts`, `oneAnswer.test.tsx`, `groups.test.ts`, `month.test.ts`, `plainViews*.test.tsx`, `readableColours.test.ts`, `everyArt.test.ts`, `subjectMarks.test.ts`; `scripts/contrast.ts` has to open `world` | By hand |
| Golden files | New files for the art alone in `src/golden/`. See part 7 | By hand |
| Notes and news | HANDOVER, ROADMAP, the table in `docs/world-expansion.md`, `src/install/changelog.ts` | By hand |

**Gaps a new art will fall into**, because all nine arts now fill these slots:

- `goodDays`, `match`, `export` and a calendar are required in `src/arts/types.ts`. Make each one optional.
- If the only chosen art has no Good days rule, `pageChoice` in `choices.ts` falls back to the saved art, which may be one the person didn't choose. The page needs a plain "This art doesn't choose days".
- `match.skip` can only say "couldn't be read" or "needs the birth time". Add "this art doesn't compare people".
- `startCulture` returns the first culture with dates, and nothing when there is none. Fall back to the ordinary calendar with the Moon.
- `MATCH_WORDS.headline` in `src/match/words.ts` has lines such as "Hard to work side by side". The culture check forbids telling couples not to marry or that they will part. New arts need their own gentler heading and the line "nobody should call off a wedding over this".

### A small art

With the list in part 5 in place:

| Step | Files |
|---|---|
| Rules and words | `src/sections/small/<id>.ts` and `<id>Text.ts`, with its sources in the same file |
| The card | `src/pages/small/<Name>.tsx`, loaded when opened |
| One entry in the list | `SMALL_ARTS` in `src/sections/small/registry.ts` (new) |
| Its people | `OriginId` and `src/systems/regions.ts`, if new |
| About | A short article, or the "Where this comes from" fold on its own card |
| Entries | Festivals, charms, signs and so on, tagged with its `OriginId` |
| Tests | Published dates, both languages, the card at 360 px, nothing from part 2 of the culture check |
| Notes and news | ROADMAP, HANDOVER, the progress table, `changelog.ts` |

Unlike a full art, it touches none of `ArtId`, `ORDER`, `TRADITIONS`, the lens, Export or the golden files.

## 5. Where each of the seven belongs

A first guess. The art's own `fit.md` decides.

| Art | Kind | Main place | Also | Not |
|---|---|---|---|---|
| Northern Thai วันเสีย (J57) | Addition to Thai | Good days, a line on the day card for a wedding or a move | The day panel in Calendar; the wedding customs fold | The Thai score, unless the switch is on. Compatibility |
| Year lord, day and night charts, Lot of Spirit (J58) | Addition to Western | Year ahead: "What this birthday year is about", from birthday to birthday | Western reading (day or night birth, Lot of Spirit); Export; a turning date on the birthday | Month marks, combined answer. Needs a birth time and place for most of it |
| Burmese Mahabote (J59) | Full art, `burmese` | Readings | Today, Good days, Calendar | Compatibility and life periods, unless the master finds a sourced rule. The house named for death never shows as a bare name |
| Tibetan elements (J60) | Full art, `tibetan` | Year ahead, since the five forces are compared with the year, and Readings | Good days (weekdays), Tibetan date on the grid, Losar in Festivals | Life span, illness. Asking for sex when the part shown doesn't need it |
| Mongolian seat of the year | Short reading | Short readings, "Your year" | A link from Tibetan in Year ahead | The combined answer. It is labelled Mongolian |
| Java and Bali (J61) | Full art, `javabali` | Calendar, since it is a day count, and Readings | Today, Good days, Compatibility in gentle words | Any verdict that a couple should part. Mixing the two peoples' customs without saying whose is whose |
| Medieval moon book, with Lithuania and Latvia, Hesiod and the unlucky dates (J62) | Short reading | Short readings, "Your birth" and "Today" | A small mark in Calendar for the 24 dates, with a switch that starts off | Today's answer, Good days. Each people keeps its own name on the page |
| Larger Maya count (J63) | Short reading, the biggest | Short readings, "Your birth" and "Today" | Festivals (8 B'atz'), a link from the Today page | "What to see" and the combined answer, until it has enough to be a full art |

### A home for short readings

There are three today, each placed by hand. The seven numbers and the Maya day are folds at the bottom of `ReadPage.tsx`; the Korean New Year book is a fold in `YearAheadPage.tsx`. The Maya day only shows with everything chosen, so most Thai readers have never seen it. With both groups built there would be about twelve.

**Recommendation:** one page, "Short readings" (Thai: "คำทำนายสั้น ๆ"), address `#short`, first in the More list and linked from Readings.

- **`SMALL_ARTS`** holds, for each one: id, `OriginId`, name and note in both languages, what it needs (birth date, time, sex, or only a date), which question it answers (your birth, today, your year) and the card to load.
- **The page has three headings:** "Your birth", "Today" and "Your year". People come with a question, and most won't know the name of a people's calendar. A region filter comes later, when there are more than about ten.
- **Readings and Year ahead show at most two**, the ones from the person's chosen cultures, then "More short readings".
- The three that exist stay where they are as well, so nobody loses one.
- Each card says in one plain line whose custom it is, near the top.

## 6. Order of the code work

Nothing starts before J47 and J54 are merged. Every row leaves the app working and can be published.

| PR | What | Needs | Changes what people see |
|---|---|---|---|
| A1 | **Optional slots.** `goodDays`, `match`, `export` and calendar become optional, with a plain "this art doesn't do that" on each page. Tests use a pretend art that has only a reading | – | No |
| A2 | **Move the hand-kept lists into each art's folder:** subjects, main results, life periods, Compatibility names, Good days method, export speed. Files: `subjects.ts`, `together.ts`, `lifePeriods.ts`, `match/words*`, `artWords.ts`, `client.ts` | A1 | No |
| A3 | **Regions and origins:** `OriginId`, `regions.ts`, saved families read as mixes | – | Region names only |
| A4 | **`world`, `FIRST_NINE`, `isWide`,** the golden files tied to the first nine | A3 | No |
| A5 | **Load each new art on its own,** in the page and in the export worker | A2, A4 | No |
| A6 | **Short readings:** `SMALL_ARTS`, the page, the three existing ones moved into the list | A3 | A new page |
| A7 | **"What to see" as folded rows,** and the card for new arts | A3, A4 | Yes: the panel |
| A8 | **Sections read `OriginId`:** Festivals, Charms, Signs, Dreams, Places to pray; nazar and hamsa credited properly | A3 | Two charms |
| B1 | J57 northern วันเสีย | – | Yes |
| B2 | J58 year lord | – | Yes |
| B3 | J59 Mahabote, then a run of the combined answer | A1 to A5, A7, A8 | Yes, once added |
| B4 | J60 Tibetan, with the Mongolian card | B3, A6 | Yes, once added |
| B5 | J61 Java and Bali, then the second run | B4 | Yes, once added |
| B6 | J62 moon book | A6 | Yes |
| B7 | J63 larger Maya count | A6 | Yes |

The groundwork before Mahabote is A1 to A5, A7 and A8. A6 can come later, but it is needed for the Mongolian card, the moon book and the Maya count.

**What can run at the same time**

- B1 touches Thai and Good days, and B2 touches Western and Year ahead. They can go together, and beside A3.
- A1 and A2 share files with each other, so one person does them in a row. A3 can go beside them: it works in `groups.ts` and the lens.
- After A3: A4 then A7 in one line, A6 and A8 beside them. A6 and A7 both add words to `lens/words.ts` only if the "Short readings" row is built in A6, so build that row in A7.
- For the full arts, everything inside `src/arts/<id>/` and the section entries can be written at the same time. The pull requests that join them up go one after another, because each edits `ids.ts`, `base.ts`, `registry.ts`, `agree/types.ts` and the words.
- B6 and B7 can be written together.

`world-expansion.md` says to finish and publish one art before the next starts. This keeps that rule for publishing. Only the writing overlaps.

ROADMAP lists J57 first. B1 and B2 need none of the groundwork, so they still go first and give Po something new to look at while it is being built.

## 7. Risks

### Download size

`world-expansion.md` says to load an art only when it is opened, "as the others do". The others don't. The pages load separately, but every art's code is in one file:

| Build of 22 December 2026 | Raw | Compressed |
|---|---|---|
| `registry` (all nine arts) | 2.0 MB | 559 KB |
| `index` (the app itself) | 1.1 MB | 367 KB |
| `export.worker` (its own copy of all the arts) | 3.2 MB | 913 KB |
| The whole app | 9.9 MB | not measured |

- **Home loads `registry`**, because the "Your day" card reads it. A Thai reader who only looks at Thai downloads all nine.
- A new full art the size of today's average adds roughly 60 KB compressed to that. Three would add about a third to what the first visit fetches for arts.
- `gdPerson` in `person.ts` adds to the work: it works out something from nearly every art for each person, chosen or not.

**What to do (A5).** The pages call `ARTS[id].goodDays(…)` directly, so the art has to be there first. Leave the first nine as they are. Load a new art when it is in the choice, before the page draws (`lazyPage` is the place), with the page's usual "loading" cow. The tests and the command-line tool import everything as now. Splitting the first nine the same way would help every phone, and it is worth a job of its own later.

Two cautions. `ART_VIEWS` and `ART_CALENDARS` import every view, so new arts need lazy entries there too. And on the website, a file that hasn't been opened isn't stored for offline use (`precache` in `public/sw.js` stores only what `index.html` links to), so fetch a new art's file as soon as it is added.

### Golden files

There are 54 of them, about 15 MB. They read `ORDER`, `ART_ORDER`, `EXPORT_ARTS` and the default choice, so one new art would rewrite most of the "all together" files and hide a real mistake among thousands of changed lines.

- **Tie today's files to `FIRST_NINE`** in A4. From then on they must stay the same, letter for letter, when an art joins. That is the proof that existing users keep their answers. (J57 and J58 add lines to Thai and Western on purpose, so those two do change some files. Grades and scores in them must not move.)
- **Add for each new art:** alone, in Good days, Readings, Calendar and Export, in both languages.
- **Add one small file for `world`:** 14 days, one person, any matter and a wedding.
- With no browser, pages draw with `SERVER` in `lens.ts`, which is `all`. That stays on the first nine too.

### Saved choices

- Never change what a saved value means: `all`, the three old families, `group:…`, and `culture:western`. The ids `fortune`, `iching` and `herbs` stay unused.
- `bazi.today.v1` and `bazi.yearahead.v1` list the arts a person has **hidden**, so a new art would show there by default. With new arts off until chosen, this is harmless.
- `bazi.tradition.v1` drops an id it doesn't know. The three new voices need ids that never change.
- **Going back to an older version:** if an update fails, the Android app falls back to the files inside the APK. That older code doesn't know `culture:burmese` or `world`, so it would show the first-launch question. It doesn't overwrite the saved choice unless the person answers. Write a test that newer code still reads everything older code could save.
- `src/reminders/plan.ts` combines all the chosen arts for "tomorrow is a good day", even when "Combine the arts" is off. Adding an art therefore changes a person's reminders. Fix that before B3, or say so on the card.

### Android

- No new APK is needed: the seven arts are web files only, and the app updates itself. `package.json` changes only if `android/` or a plugin does.
- The Android app downloads **every** file, opened or not, so a new art counts twice there: once for the pages and once in the export worker. Files that haven't changed are copied. `registry` and `export.worker` change with every art edit, so each small fix costs 5.2 MB of files. A5 cuts that by keeping new arts out of `registry`. Building the worker as modules would let it do the same; that has to be tried in the Android app before relying on it.
- Try on a real phone: the taller panel with Android's back button, printing with twelve arts, sharing a picture with twelve arts, and fonts. Burmese, Tibetan, Javanese and Balinese letters may show as empty boxes on some phones. Nobody has checked, so always put the English or Thai name first and never use the script alone.

### Speed

Export measured Western and Vedic at 6 to 7 thousandths of a second a day on a fast computer. The new arts are weekday and calendar sums, so they should be far cheaper. "Two people, 120 days" on Good days is the slow case to test on a cheap phone.

### Empty pages

Choosing Burmese alone and opening Signs today would give "There is nothing here from the Burmese tradition yet, so everything is shown" (`LensNote.tsx`). That is honest, but it can't be the answer on five pages. Before a culture can be ticked, it needs at least its new year in Festivals, one charm or sign, and one holy place, each source-checked. For a page with nothing, show the note and keep the entries folded.

### Clashes with J47

J47 touches the header button, Good days cards, Year ahead, "Everything" on Readings and Birth details. A7 and A6 meet it head on. Start them from `main` after J47 is merged, and trace the names in this file again first.

## 8. Suggestions

1. **Measure Mahabote against Thai before giving it a full voice.** Both start from the weekday of birth, Wednesday split included. If they agree on nearly every day, "two traditions agree" would be the same rule counted twice. The run after Mahabote (part 3) shows it.
2. **A birth-date-only test person with no sex given.** The culture check wants sex asked only when needed. The app's form holds male or female today, so Tibetan and Mongolian need a way to show both counts.
3. **One shared list of forbidden words as a test.** Part 2 of the culture check lists what must never show: death, short life, illness, curses, danger to parents, childlessness. Run it over every new art's words in both languages, including Export, search text and tooltips. A person still reads the text, because a word list misses things.
4. **Each new art's page gets the same "Where this comes from" box:** whose custom, how old the source is, what we left out, and that some followers of the local religion disagree. Po has no outside reader, so this is where the reader can see how sure the app is.
5. **Write the numbers in the text from the code.** "Nine arts" and "six cultures" are typed by hand in at least a dozen places, and some already disagree with the engine. A test should compare them, or the words should take the count as a value.
6. **A quiet first week for each full art.** Publish it with its own pages first, looked at by Po on the phone, and put out the card that offers it to everyone in the next update. A mistake is then seen by few people.
7. **Make the Maya day easy to find now.** It is hidden unless everything is chosen. A6 fixes that, and it could go in early since it needs only A3.
8. **Refresh HANDOVER's combining table** in B3, with the script kept in `scripts/`, so the next person can run it again.
9. **Decide when to stop adding voices.** By eight or ten, a combined answer is an average of people who never met. For a mix that big, the page could lead with "what your own tradition says" and put the average underneath.

## For Po to decide

1. **New arts off for existing users, with one card each.** Recommended: yes.
2. **Northern วันเสีย:** a note with a switch that starts off (recommended), or counted for all Thai readers.
3. **The name of the page for small arts:** "Short readings" and "คำทำนายสั้น ๆ" are suggestions.
4. **The names of the six regions,** above all in Thai.

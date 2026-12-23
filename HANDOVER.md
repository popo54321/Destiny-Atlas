# Handover: Holy Moo

How the app is built and how to work on it. **What to do next is at the top of `ROADMAP.md`: read that first.** Then read this file, and from the table below the topic file for your job. Older notes, whole and unchanged: `docs/history/HANDOVER-2026-12.md`.

## The app

Holy Moo (มู as in มูเตลู; "Destiny Atlas" until December 2026) reads a person through thirteen traditional arts, and holds charms, places to pray, dreams, signs, festivals, numbers, chants and customs from around the world. English and Thai. Tagline: "Good fortune from every tradition", รวมทุกเรื่องมู จากทั่วโลก.

- Owner: Po (GitHub `popo54321`), in Bangkok. Prefers plain, direct British English.
- Live: https://popo54321.github.io/Destiny-Atlas/, published at every push to `main`. Repository `popo54321/Destiny-Atlas`. An Android app with the same files inside.
- Everything runs on the device: no server, no paid AI, nothing sent about a person.
- Built with Vite, React, TypeScript, Vitest and oxlint. Sums: `lunar-typescript` (Chinese calendar), `astronomy-engine` (planets), `suriyayatra` (Thai).

## Where to find the rule for…

| Topic | File | Code |
|---|---|---|
| Offline, install, Android, updates, fonts, builds | [platform](docs/handover/platform.md) | `public/sw.js`, `src/install/`, `android/`, `vite.config.ts` |
| Look, colours, the cow, panels, menus, the computer layout | [look](docs/handover/look.md) | `src/app/`, `src/shared/`, `src/mascot/` |
| Which arts and customs show, peoples, new arts' card | [what-to-see](docs/handover/what-to-see.md) | `src/shared/lens/`, `src/systems/regions.ts` |
| Thai and English, plain words, years, "today", search | [language](docs/handover/language.md) | `src/i18n/`, `src/core/time/` |
| Saved people, storage, the people file, diary, vows, privacy | [people](docs/handover/people.md) | `src/people/`, `src/core/store/` |
| Birth details and how each art counts the time | [birth-time](docs/handover/birth-time.md) | `src/chart/` |
| Today, Home, the welcome screen, long sums | [today-home](docs/handover/today-home.md) | `src/pages/today/`, `src/pages/home/` |
| Good days, the Calendar, calendar files | [calendar-gooddays](docs/handover/calendar-gooddays.md) | `src/calendar/` |
| How several arts give one answer | [combine](docs/handover/combine.md) | `src/core/agree/` |
| Readings, by subject, lucky colours, Year ahead, Compatibility | [readings](docs/handover/readings.md) | `src/reading/`, `src/systems/`, `src/yearahead/`, `src/match/` |
| Export, "Ask AI" | [export-ai](docs/handover/export-ai.md) | `src/export/`, `src/shared/askai/` |
| Reminders, pictures to share, wallpaper | [reminders-pictures](docs/handover/reminders-pictures.md) | `src/reminders/`, `src/shared/picture/` |
| Charms, places, dreams, signs, home, festivals, numbers, chants, birthdays, compass, articles | [sections](docs/handover/sections.md) | `src/sections/`, `src/pages/` |
| Short readings | [small-arts](docs/handover/small-arts.md) | `src/sections/small/`, `src/pages/small/` |
| One art | [bazi](docs/handover/arts/bazi.md), [saju](docs/handover/arts/saju.md), [ziwei](docs/handover/arts/ziwei.md), [flyingstars](docs/handover/arts/flyingstars.md), [japanese](docs/handover/arts/japanese.md) (Nine Star Ki, Sukuyō), [thai](docs/handover/arts/thai.md), [vedic](docs/handover/arts/vedic.md), [western](docs/handover/arts/western.md), [numerology](docs/handover/arts/numerology.md) | `src/arts/<id>/` |
| Mahabote, Tibetan, Java and Bali; adding an art or a culture | [later](docs/handover/arts/later.md) | `src/arts/` |

Other documents: [docs/README.md](docs/README.md).

## Rules that hold everywhere

1. Every change works in the web app and the Android app, and needs no internet after the first visit.
2. Never rename or drop a storage key, a tab id, an entry's id or the Android package id.
3. No content from the Abrahamic religions. Entertainment built on belief: never soften a reading or add warnings (Po). The entertainment notice stays on every page.
4. Everyday words first, in both languages, no jargon on its own, no slang.
5. "Today" is the date on the reader's own device, from `src/core/time/today.ts` only.
6. Years are shown through `yearIn`; never add 543 by hand. AD, never CE.
7. Two people are called by name, never "you".
8. No text tells of death, illness or having children, or tells a couple to part or stay.
9. Text on any background reaches 4.5:1.
10. One question has one answer. Two pages that say the same thing call the same function.
11. When sources disagree, say so. Our own numbers and choices are called ours.
12. A golden file changes only on purpose, with the reason in the pull request.

## Folders, and who may import whom

`src/structure.test.ts` and oxlint's `import/no-cycle` hold this.

| Folder | Holds | May not import |
|---|---|---|
| `src/core/` | shared blocks: `almanac`, `ganzhi`, `luoshu`, `lunisolar`, `agree`, `store`, `text`, `time`, `tone`, `ui` | pages, arts, sections |
| `src/arts/<id>/` | one art; `index.ts` is its registry entry | another art, as a rule |
| `src/arts/*.ts` | the doors to the arts: `ids`, `base` (names, `ORDER`), `registry` (`ARTS`), `views`, `calendars`, `answers`, `lateArts`, `lateParts`, `articles`, `personData`, `thaiRules`, `koreanRules`, `japaneseDays`, `planetMoves` | |
| `src/sections/<id>/` | data and rules of the sections | |
| `src/pages/<page>/` | one tab's page, loaded when it opens | anything inside an art's folder |
| `src/calendar`, `yearahead`, `match`, `export`, `reminders`, `lucky`, `lifeperiods`, `planner`, `systems` | engines the arts plug into | pages |
| `src/people`, `chart`, `i18n`, `astro`, `install`, `shared`, `app`, `fonts`, `mascot` | people, the birth chart, languages, planet positions, install and updates, shared parts, the shell | |
| `src/golden`, `src/testing` | saved outputs; what the page tests share | |

- Every import names its file in full (`./words.ts`), so Vite, Vitest and plain Node read the same paths. Single quotes, no semicolons.
- Two art folders that need the same rule get it from `core/`.

## Use these, don't write your own

- month and weekday names: `src/i18n/dates.ts` (`MONTHS_*`, `SHORT_MONTHS_*`, `DAYS_*`, `SHORT_DAYS_*`)
- `weekdayOf`, `mod`, `ymdNumber`, `shiftMonth`, `thisMonth`, `YearMonth`, `deviceOffset`: `core/time`
- `ANIMAL_TH` by branch and `ZiHourRule`: `core/ganzhi`; `OFFICER_ORDER`: `core/almanac/officers.ts`
- `yearPillar`, `clashes`: `core/ganzhi/pillars.ts`. `kuaNumber`, `mansions`: `core/luoshu/kua.ts`. `SOLAR_MONTH_START`: `core/luoshu/monthStart.ts`
- `ageOn`, `isAdult`: `core/time/age.ts`. `fmtTime`: `core/time`
- `andList`, `ordinal`, `cap`, `lowerFirst`, `safe`, `safeOr`, `copyText`, `download`: `core/text/`
- `houseFrom`, `phaseAt`: `astro/ephemeris.ts`. `bisect`: `astro/bisect.ts`. `sunDay`, `dayClock`, `planetHours`: `calendar/gooddays/sun.ts`. Sunset for the small arts: `sections/small/sunset.ts`
- `lazyPage`, `NumberInput`, `DateField`, `goTo`: `core/ui/`
- `ymdOf`, `weekdayOf`: `core/time`. `makeAsk` (`shared/makeAsk.ts`): what a page asks the next one to open with. `useDialog` (`shared/sheet/`): a panel over the page

## Run, test, publish

```bash
npm ci
npm run dev        # local server
npm test           # every test, in world time on every computer
npm run lint       # 0 warnings
npm run build      # type check and build
npm run contrast   # every page in Chromium: text too faint to read
npm run offline    # by hand before a release: one visit, then every page and art with no internet
```

Chromium once: `npx playwright install chromium`. Other scripts, run by hand: `years.ts` (years in the wrong count), `new-art-effect.ts`, `calendar.ts` (the almanac on the command line), `fonts.py`, `summer-time.py`, `make-icons.ts`.

One branch a change from `main`, a pull request with Before / After / How, the "build" check, then squash-merge. The merge publishes the web app. A new APK goes out only with a new `version` in `package.json` (`platform.md`).

**Tests**
- `src/testSetup.ts` runs before every test file: world time (set in `vite.config.ts`), a phone's width, an empty storage, React's test flag.
- A page test draws with `src/testing/page.tsx`: `draw`, `redraw`, `drawLoaded`, `clear`, `reset`, `choose` (what to see), `savePeople` and `PO`. It clears the page after each test. Add a helper there only when several files need it.
- A test must pass on any day. Set the clock (`vi.setSystemTime`) when the page shows "today" or "the next 12 months". To try another day: `faketime '2027-03-12 00:20:00' npx vitest run`.
- Golden files change only on purpose (`npx vitest run src/golden -u`, then read the diff). Good days, Today and the pages are saved with each long text once and a mark such as `⟦c0Vw1xk⟧` where it comes again; `src/golden/fold.ts` says how to read such a file whole.
- An error an art hides (`safe`, `safeOr`) fails the test (`src/testSetup.ts`). A test that reads all the arts loads the late ones first.
- Tests that look at a whole page mock `useInSteps.ts` with `src/shared/atOnce.ts`.

## When you finish a job

Change the rule where it stands: in the topic file, not in a part of your own at the end. No job number in a heading. What was done and why goes in the pull request and in one line of `ROADMAP.md`; how it used to be needs no line. `src/handover.test.ts` fails when a file named in these documents doesn't exist.

## Open limits

- Never tried on a real phone: reminders, share pictures, the wallpaper, the APK over an older one, the compass (`docs/last-check.md`).
- No practitioner has checked the app's own points and cut-offs, and no reader of the smaller peoples their texts.

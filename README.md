# Holy Moo

Good fortune from every tradition. Holy Moo (มู as in มูเตลู, with a cow for a mascot) is a web app that reads a person's birth chart in thirteen traditional arts, grouped by where they come from: Chinese (Bazi, Zi Wei Dou Shu, Feng shui Flying Stars), Japanese (Nine Star Ki, Sukuyō), Korean (Saju), Thai, Indian (Vedic), Western (astrology, numerology), Burmese (Mahabote), Tibetan (elements), and Java and Bali. Each tradition has one page where its arts are read together.

Every art has its own calendar and its own light colour theme. A bar at the bottom of the screen leads to Today (the day's good and poor hours), Me (your readings and the year ahead month by month), Calendar (a month grid with each tradition's own dates, and a good-day finder) and Together (compatibility between two people). More holds the other sections and the tools: the Export page writes a person's charts and calendar for a chosen period as one document for Claude to read. On a computer the same places sit in a sidebar. Everything runs in the browser, and the same app installs on Android.

Besides the birth charts there are Charms (34 lucky stones), Places to pray, Chants and promises, Dream meanings, Signs and everyday beliefs, Lucky home, Festivals and offerings, Lucky numbers, the feng shui compass, and pages on your birth day and year. A "What to see" choice narrows the whole app to one art, one culture, one family of cultures or everything.

Fortune telling (Plum Blossom I Ching, three coins, finger reckoning and Great Six Ren) was taken out on Po's request on 16 December 2026. Herbs and remedies were scrapped on 17 December 2026, also at Po's request, so the app is only about fortune and faith (สายมู).

Live: https://popo54321.github.io/Destiny-Atlas/ · What to do next: [ROADMAP.md](ROADMAP.md) · Full project notes: [HANDOVER.md](HANDOVER.md)

Stack: Vite + React + TypeScript, tests with Vitest, calendar maths with [lunar-typescript](https://github.com/6tail/lunar-typescript), planets with [astronomy-engine](https://github.com/cosinekitty/astronomy), Thai calculations with [suriyayatra](https://www.npmjs.com/package/suriyayatra).

```bash
npm install
npm run dev      # local dev server
npm test         # run tests
npm run build    # production build
```

## Layout

- `src/arts/` – one folder per art (`bazi`, `saju`, `ziwei`, `flyingstars`, `ninestar`, `thai`, `vedic`, `western`, `numerology`, `sukuyo`, `mahabote`, `tibetan`, `javabali`), each with its chart, reading and words, calendar, Good days scorer, Year ahead, Compatibility, Export section and article; `registry.ts` lists them, and pages reach an art only through the files at the top of `src/arts/`
- `src/core/` – shared building blocks with no art or page code: the Chinese almanac (`almanac/`, also used by the command-line calendar `scripts/calendar.ts`), stems and branches (`ganzhi/`), the Lo Shu board (`luoshu/`), how the arts are combined (`agree/`), dates and time zones, saved settings (`store/`, every storage key) and small text helpers
- `src/chart/` – the birth details form; maths in `src/chart/engine/`
- `src/sections/` – the sections registry; one folder per section (`charts`, `charms`, `pray`, `dreams`, `festivals`, `signs`, `names`, `house`) with its data and its tabs
- `src/pages/` – one folder per page (Today, Readings, Year ahead, Compatibility, Good days, Calendar, Export, About the arts, the home page and each section), loaded when the page opens; `src/pages/shelf/` holds the parts the section pages share
- `src/app/` – the shell: the bottom bar, the computer sidebar, the More and Settings pages and the list of tabs
- `src/shared/` – parts several pages use: "What to see" (`lens/`), the bottom panel (`sheet/`), the answer-first parts (`answer/`) and the combined verdict (`agree/`)
- `src/calendar/` – the day-choosing rules and words the Calendar and Good days share, and the month grid's traditional dates (`month/`)
- `src/yearahead/`, `src/match/`, `src/export/calendar/`, `src/lucky/`, `src/lifeperiods/` – the engines behind Year ahead, Compatibility, Export, lucky colours and life periods
- `src/systems/` – the cultures and families (`groups.ts`), the "Read together" notes (`together.ts`) and each art's colour theme (`themes.ts`)
- `src/people/` – saved people, download and load
- `src/astro/` – Western planet positions and houses
- `src/planner/` – "Using your elements" and "Print my year"
- `src/mascot/` – the Holy Moo cow, drawn as SVG; `scripts/make-icons.ts` draws the app icons from it
- `src/install/` – installing the web app, the Android app's own updates and the "App and updates" card; the Android project is in `android/`
- `src/i18n/` – English and Thai
- `docs/decisions.md` – the Bazi rules and defaults chosen, and why; `docs/architecture.md` – the step 12 review that led to this layout (a record)

## How the chart is calculated

- The birth time is converted to an exact moment using the birth place's time zone (daylight saving and historical offsets included).
- Year and month pillars change at solar terms, which are fixed moments, so they are read in Beijing time (lunar-typescript's reference frame). A birth in Bangkok at 16:00 on 4 Feb 2024 is therefore after the Start of Spring (15:27 Bangkok time).
- Day and hour pillars follow the local clock, or true solar time if that option is ticked (longitude plus the equation of time).
- The 23:00–00:00 hour can count towards the next day (default) or the same day. This one setting is shared with the calendar.
- Luck pillars use the classical "3 days = 1 year" rule. Ages shown are Western (completed years) in the pillar's start year.
- Element and Ten God strengths use a 10-point scheme: each stem 10 points, each branch 10 points shared among its hidden stems, the month branch doubled (`docs/decisions.md`, decision 4). The "Copy for Claude" text still adds the older 1 / 0.5 / 0.3 count of hidden stems, for tools that read it.

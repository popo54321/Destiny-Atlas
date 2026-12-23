# Holy Moo

Good fortune from every tradition. Holy Moo (มู as in มูเตลู, with a cow for a mascot) is a web app that reads a person's birth chart in thirteen traditional arts, grouped by where they come from: Chinese (Bazi, Zi Wei Dou Shu, Feng shui Flying Stars), Japanese (Nine Star Ki, Sukuyō), Korean (Saju), Thai, Indian (Vedic), Western (astrology, numerology), Burmese (Mahabote), Tibetan (elements), and Java and Bali. Each tradition has one page where its arts are read together.

Every art has its own calendar and its own light colour theme. A bar at the bottom of the screen leads to Today (the day's good and poor hours), Me (your readings and the year ahead month by month), Calendar (a month grid with each tradition's own dates, and a good-day finder) and Together (compatibility between two people). More holds the other sections and the tools: "Ask AI" writes a person's charts and calendar for a chosen period as one document for an AI to read, and every reading has a button for its own part. On a computer the same places sit in a sidebar. Everything runs in the browser, and the same app installs on Android.

Besides the birth charts there are 25 short readings, charms and stones, a bracelet maker, places to pray, chants and promises, dream meanings, signs and everyday beliefs, lucky home, festivals and offerings, lucky numbers, the feng shui compass, reminders, a lucky wallpaper, and pages on your birth day and year, with customs from around the world. A "What to see" choice narrows the whole app to one art, one culture, any mix of them, or everything. Everything works with no internet after the first visit, and nothing about a person leaves the device.

Live: https://popo54321.github.io/Destiny-Atlas/ · What to do next: [ROADMAP.md](ROADMAP.md) · How it is built, and where to find each rule: [HANDOVER.md](HANDOVER.md) · Documents: [docs/README.md](docs/README.md)

Stack: Vite + React + TypeScript, tests with Vitest, calendar maths with [lunar-typescript](https://github.com/6tail/lunar-typescript), planets with [astronomy-engine](https://github.com/cosinekitty/astronomy), Thai calculations with [suriyayatra](https://www.npmjs.com/package/suriyayatra).

```bash
npm ci
npm run dev      # local dev server
npm test         # run tests
npm run build    # production build
```

## Layout

One folder an art in `src/arts/`, shared blocks in `src/core/`, one folder a page in `src/pages/`, the sections' data in `src/sections/`, and the Android project in `android/`. The whole map, and who may import whom, is in [HANDOVER.md](HANDOVER.md), "Folders, and who may import whom".

## How the Bazi chart is calculated

- The birth time is converted to an exact moment using the birth place's time zone (daylight saving and historical offsets included).
- Year and month pillars change at solar terms, which are fixed moments, so they are read in Beijing time (lunar-typescript's reference frame). A birth in Bangkok at 16:00 on 4 Feb 2024 is therefore after the Start of Spring (15:27 Bangkok time).
- Each art counts the birth time in its own way, with nothing to choose. Bazi and Zi Wei count by the sun at the birth place, with a new day at 23:00; `docs/handover/birth-time.md` has the others.
- Luck pillars use the classical "3 days = 1 year" rule. Ages shown are Western (completed years) in the pillar's start year.
- Element and Ten God strengths use a 10-point scheme: each stem 10 points, each branch 10 points shared among its hidden stems, the month branch doubled (`docs/decisions.md`, decision 4). The "Copy for Claude" text still adds the older 1 / 0.5 / 0.3 count of hidden stems, for tools that read it.

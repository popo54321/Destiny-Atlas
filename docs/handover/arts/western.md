# Western astrology

Code: `src/arts/western/`, `src/astro/` (positions, shared with the Indian art). Research for the year lord: `docs/world-2026/arts/yearlord/`.

## Rules

- Make a chart with `westernFromChart(chart, houseSystem?)`, never `westernChart` by hand: it passes on the birth date as typed, and without that the year part goes missing with no error.
- **Sums:** `src/arts/western/yearLord.ts` (`yearLordOn`, `yearSpans`, `helpers`, `lots`, `lordSigns`, `wholeHouse`). Always whole signs from the rising sign. Never read `planet.house` or `chart.cusps` for this: they follow the reader's choice of houses. Everything gives `null` or an empty list without a rising sign or a birth date.
- `birth`, `spirit`, `risingEdge` (the rising sign changes within five minutes) and `dayEdge` (a night birth close to sunrise or sunset) are on the chart.
- **Texts:** `yearLordText.ts` puts the sentences together for each page; the words are in `yearLordWords.ts`, `.th.ts` and `.types.ts`. A lord's `care` line is only said after its `well` line. Under 18 (on that year's dates) the `child…` versions are used, love and work say nothing by subject, and the planet that teaches patience is left out when it is in house 4.
- **The theme changes on the birthday itself**, not at the Sun's return. A 29 February birthday is 1 March in ordinary years (`src/core/time/age.ts`).
- **By subject:** the lines are in `SubjectReading.also`, apart from `say`, because `meetOf` searches `say` for shared themes. Health has a small Western card this way, while Western stays listed in `silent`.
- The year lord, the two lots and day or night births are in the reading and Year ahead only. No source uses them for matches, Good days or colours.
- Return dates are found by bisection. Day or night follows the horizon. With no birth time the Moon shows both signs if it changed sign that day, and stays out of the match and Good days.
- **Good days:** surgery, treatment, dental and cosmetic dates name the body part of the Moon's sign. The app doesn't know which part is treated, so this takes no points, except teeth when the Moon is in Aries (the head).
- The Moon is void of course after its last Ptolemaic aspect to any body from the Sun to Pluto (the modern majority).
- **Planetary hours** (`planetHours` in `calendar/gooddays/sun.ts`) in the calendar are for the town where the person lives now, else the birth place, else Bangkok.
- **Matches:** helpful contacts are scaled down (0.49 to 0.64 by bond) and hard ones up by 1.25, measured over 400 random pairs a bond. These numbers aren't from a book.
- Colours: the traditional rulers of the Sun and rising signs, plus Venus for love and Jupiter for money. No numbers, because the tradition has none.

## Checks

Void Moons of December 2026 against Cafe Astrology's table, within a minute. Mercury retrograde 9 February to 3 March 2027 (almanac.com).

## Limits

The returns list isn't grouped by year. Nothing on health but one line.

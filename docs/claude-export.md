# Copy for Claude export

The "Copy for Claude" button puts one block of text on the clipboard, ready to paste into a Claude chat:

1. **Reading prompt**: tells Claude how to read the chart (trust the pillars, judge Day Master strength, Ten Gods, luck pillars, current year, reply language, keep the chart for follow-up questions). An optional user question is appended.
2. **Readable chart**: birth details, Day Master, a four-pillar table (stems, branches, Ten Gods, hidden stems), element counts, luck pillars with the current one marked, and the current year's pillar.
3. **Machine-readable JSON** (`schema: "bazi-chart/v1"`): the inputs only, so Claude (or a later tool) can reread the exact data.

## Input

`BaziChartInput` in `src/arts/bazi/claude/types.ts`. The chart generator only supplies the four pillars (Chinese characters), birth details, and optional luck pillars and notes. Hidden stems, Ten Gods, element counts, current luck pillar and current year are derived in `src/arts/bazi/claude/derive.ts`.

## Changing the schema

Only add optional fields within v1; anything that renames or removes a field becomes `bazi-chart/v2`. `buildClaudePayload(chart)` returns the same `bazi-chart/v1` object, including `derived`. It was written with a possible Claude connector in mind (an MCP tool such as `get_bazi_chart`), but Po decided against a connector: everything runs in the browser.

## How the derived parts are worked out

- The current year pillar changes at the exact moment of 立春 (Start of Spring, 3–5 February), read in Beijing time (`yearPillarFor` in `derive.ts`; `docs/decisions.md`, decision 5).
- The "including hidden stems" element count weights hidden stems 1 / 0.5 / 0.3 (main, middle, residual qi). This is one common convention, and schools differ. The app's own strength reading uses the 10-point scheme instead (`docs/decisions.md`, decision 4); the export keeps the old count so existing readers of `elementCounts` still work.
- The current luck pillar is picked by its exact start date when every pillar has one, and by start year otherwise (`docs/decisions.md`, decision 6).

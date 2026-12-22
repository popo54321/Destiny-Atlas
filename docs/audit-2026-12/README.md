# What the masters found (22 December 2026)

Po asked for a master of each art to go through the whole app and say what is lacking, what to add and what more can be done. Thirteen agents each took one art or section. Their full reports are in this folder; the jobs that came out of them are J22 to J44 in `ROADMAP.md`.

The reports are working papers. They are the agents' own findings, and many of their sources were only seen as search results. Open a source before writing content from it, and reproduce a fault before fixing it.

| Report | Covers |
|---|---|
| `bazi.md` | Bazi, date selection, general Chinese beliefs |
| `ziwei.md` | Zi Wei Dou Shu |
| `fengshui.md` | Flying Stars, the compass, Lucky home |
| `japanese.md` | Nine Star Ki, Japanese lucky days and customs |
| `korean.md` | Saju and Korean customs |
| `thai.md` | Thai astrology, and the Thai wording |
| `vedic.md` | Vedic astrology and Indian customs |
| `western.md` | Western astrology and customs |
| `numbers.md` | Numerology, lucky names, phone numbers and plates |
| `charms.md` | Charms and the bracelet maker |
| `dreams-signs.md` | Dreams and signs |
| `pray-festivals.md` | Places to pray and festivals |
| `whole-app.md` | Gaps between the pages, and arts the app lacks |

## Checked a second time

These were reproduced after the reports came in, by opening the page, running the app's own code or working out the date:

- Places to pray shows 0 of 133 places when "Indian" is chosen (`src/pages/pray/PrayPage.tsx`).
- With only Zi Wei chosen, Home said "Avoid" while Today said "Mixed" (`src/pages/today/TodayLine.tsx`).
- With only Western chosen, "Who does what" on Compatibility shows Bazi and Nine Star Ki (`src/match/advice.ts`).
- Year ahead says "No art is chosen" for a feng shui choice, and for the test person with a Korean choice.
- The Thai Year ahead rates no month ("Not rated").
- 六曜 follows the Chinese lunar month. The new moon of February 2027 falls at 23:56 on the 6th in China and 00:56 on the 7th in Japan, so 28 February 2027 is 仏滅 in Japan; the app has 大安 (`src/arts/ninestar/ninestar.ts`).
- The app misses 一粒万倍日 on 5 March 2026 and marks it on 8 October 2026; it misses 天赦日 on 7 August 2025.
- Lilith is the Moon's nearest point, where it should be the farthest (`src/astro/ephemeris.ts`, checked against the Moon's position at four apsides).
- 081 465 6545 totals 44, and the same number written with +66 totals 56. 065 165 4565 is graded weak with six good pairs out of six. 1กข 4567 has a digit total of 23, counting the digit before the letters.
- For 8 of the 12 rising signs, the Hindu lucky colours list a colour as both lucky and one to avoid (`src/arts/vedic/lucky.ts`).
- "My ex", "being chased", "exam" and "drowning" find no dream; ผีเสื้อ (butterfly) finds Ghost, and "cheating husband" finds Rice.
- The Thai bracelet for the test person, born on a Friday, is ruby, emerald and yellow sapphire.
- 22 December 2026 is a 破日, and 14 October 2027 has an almanac list of funeral work ending in 餘事勿取. `src/arts/bazi/rateDay.ts` has no rule for either.

Read in the code but not run: old homes judged by the period they were built in (`src/arts/flyingstars/home.ts`), the yearly ทักษา centre read as Rahu (`src/arts/thai/reading.ts`), and the 용신 climate rule that takes the first stem of the table (`src/arts/saju/chart.ts`). Everything else rests on the agents' own checks.

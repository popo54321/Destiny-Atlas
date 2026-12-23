# Feng shui 玄空飛星 (Flying Stars)

Code: `src/arts/flyingstars/`. The board and the year, month and day stars are in `src/core/luoshu/`. Research: `docs/world-2026/core/ziwei-fengshui.md`. The compass: `sections.md`.

- `flyingstars.ts` (24 mountains, 下卦 and 替卦 charts, formations, 太歲 歲破 三煞), `home.ts` and `homes.ts` (a home and its store, `bazi.flyingstars.homes.v1`, by person), `rooms.ts`, `place.ts`, `RoomPlan.tsx`, `core/luoshu/kua.ts` (`kuaNumber`, `mansions`).

## Rules

- **Two periods.** A home's chart (`natalChart`) keeps the period it was built in. How strong each star is follows `periodAt(date)` in `src/arts/flyingstars/flyingstars.ts`: 8 until early February 2024, then 9, then 1 from February 2044. `readSector` and `readSectors` take that period as a required argument (`now`), so a caller cannot forget it. The reading, the home view, the calendar, the compass page (`houseAnswer(..., today)`) and the Good days stars all use the date being read.
- Four patterns are about the building's own period star (旺山旺向, 上山下水, 雙星到向, 雙星到坐). They fade when that period ends: `isPastFormation`. The text then says "From 2004 to 2023 …" and sends the reader to the room notes. The other patterns stay.
- `layoutMood` gives the opening sentence. A layout with a good and a bad pattern is "mostly strong, with one thing to watch", and `mainFormations` always names that thing.
- The Sickness Star 2 is out of season in Period 9, though it is two steps ahead (`timeliness`). Counted as rising, it offered rooms with a 2 and a 5 as bedrooms.
- `touchyMoney`: a part with a money star in season and a 5 beside it gets one sentence (use it, no drilling, something metal). It is left out of the "busy" and "quiet" lists.
- **`homeAdvice` is the only place that picks a bedroom and a workroom.** The layout section, the compass page and the room plan use its choice. It passes over every part with a 5 for sleeping. It accepts `null` for "no person".
- `visitKinds` always says something, for every star, with or without a home (`VisitList.tsx`). "Good luck arrives" is for the star of the period now.
- 太歲 joins 五黃, 二黑, 歲破 and 三煞 in the warnings for building, moving and the bed, not for trips. The month's 三煞 counts for renovation only.
- An element's direction (`src/planner/elements.ts`) is a side of town or of a room. Which way to face is decided by the Eight Mansions directions only.
- `cellKind` `uneasy`: good for rest, with a 5 in it. `roomFacts` grades the part `homeAdvice` names as a good place.
- `homeFront(h)` is the side a home is read from. Use it, not `h.facing`.
- `dayStar` in `core/luoshu/days.ts` is for this art; `japaneseDayStar` is Nine Star Ki's. Don't merge them.

**Rooms, stove, beds and outside**

- Doors, desks and living rooms want the money side, bedrooms the restful side. A toilet or storage can use up a weak part. A kitchen, toilet or storage in the middle needs the most care. Nothing is graded worse than "Needs a little care".
- Every room gets something free to do. The year's note follows (五黃, 二黑, or no building work, until 4 February). Something metal comes last, as a custom, with "you don't have to buy anything".
- The bed never points west (as on Lucky home), and the desk never faces the year's 太歲.
- A condo's front is the balcony or largest window (Po's decision). What both readings share is said first. Where they differ, the page says to go by the balcony.
- Vastu and Japanese notes always say the room can stay. Neither writes "demon gate"; 鬼門 is a small note.
- Stove: `stoveFacts` follows 坐凶向吉 and is tested against the published table for all eight numbers. The first line in the kitchen card is about safety. A rented home gets no advice on moving, replacing or turning the stove. A stove in the middle of the home keeps its old text.
- Shared bed: `bedForTwo` gives one way, never west. It is good for both, or good for one and not 絕命 or 五鬼 for the other. The order inside those limits is our own. `freshBeds` updates the other person from the saved people when the house chart opens, and saves the result, because the reading and the AI export only see the saved home.
- Luck on pause (入囚): `restingLuck` compares the middle square with the period running now. It has its own section, `home-<id>-resting`, because a plain card holds three lines at most.
- Outside: the home's own stars and the 20-year rule for north and south (零神, 正神) are both shown and never added up. The 20-year rule is only known for periods 9 and 1.
- A condo's front (Po): the balcony or largest window, unless `shut` is set and `door` is known.

**What a home holds.** Optional fields beside the direction and year: `rooms`, `kind: 'condo'`, `entrance`, `door`, `shut`, `rent`, `studio`, `beds`, `outside`. `cleanHome` drops only what it can't read, so older homes come back unchanged. The full reading and the AI text gain their parts only when the home has them.

## School choices

Shen school (沈氏玄空). Five borrows the period's palace for its flight. 替卦 is used when the facing is more than 4.5° from the middle of its mountain (any 兼, inside or across a palace); the replacement star flies by the original mountain's yin or yang; five is never replaced. Within 1.5° of a mountain line the chart is flagged 空亡 (大 between palaces, 小 inside one). The Gua 5 rule is male 2, female 8. A star is 當旺 in its period, 生氣 for the next two, 退氣 for the one before.

## Sources

- All 24 Period 9 normal charts match Wikibooks "Flying Star Feng Shui/Period 9"; Period 8 壬山丙向 matches the Skillon calculator; Period 9 has no 旺山旺向 (Master Sean Chan); the Period 8 旺山旺向, 上山下水, 三般卦 and 合十 charts match the classic lists.
- Replacement charts match 陳益峰's worked examples (163.com), fengshuied.com's substitute-star example and aqioo.com's Period 7 example. The replacement verse table is checked mountain by mountain.
- Gua numbers agree with the Bazi `mingGua` for every year from 1920 to 2039; the eight directions follow the 大遊年歌.
- Teachers opened for the period rule, the year's stars, stoves and condos: `docs/history/HANDOVER-2026-12.md`, J24, J42 and J86, and `src/sections/house/sources.ts`.

## Limits

- No hourly stars, no 城門訣, 七星打劫 or 收山出煞. The calendar's verdicts come from the almanac, not a full 擇日 against the home's chart.
- Teachers disagree on whether an old home keeps its period; the app keeps it and changes only the strength. A big renovation isn't a new period.
- The 20-year rule for north and south is only known for periods 9 and 1.

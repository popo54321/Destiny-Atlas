# Short readings

The small arts: old ways of reading with one card each.

`SMALL_ARTS` in `src/sections/small/registry.ts`. The Short readings page (`src/pages/small/ShortPage.tsx`, tab `short`), Readings and Year ahead all read it. A small art has no `ArtId`, is not in "What to see" and never joins the combined answer.

**To add one:**
1. Rules, words and sources in `src/sections/small/`, the card in `src/pages/small/`.
2. One entry in `SMALL_ARTS`: `id` (never change it), `origin` (an `OriginId`; a new people is one line in `systems/regions.ts`), `name` and `note` in both languages, `answers` (`birth`, `today` or `year`), `needs` and `load`.

One entry is one card for one question. An art that answers two (the moon book and the larger Maya count: your birth, and today) gets two entries.

**`needs`.** `date`, `time` or `sex`: only what the card can't do without. A card that needs the time asks for it when it is unknown. The app always holds a sex (the form's default), so `sex` is only named, not asked for. Empty means the card rests on today's date alone: it shows before anyone has given birth details, and must not read its props, as there are none.

**The frame.** `SmallArtFold` in `src/pages/small/SmallArts.tsx` draws the fold, the line saying whose art it is and what it uses, and the card. Each card is a file of its own, fetched when the page is up, so it opens at once and later works offline. If it can't be fetched, the fold says so with "Try again" and the rest of the page stays.

**On Readings and Year ahead.** `smallArtsBeside` picks the small arts of the cultures on the page (`withCultures` in `regions.ts` counts), or of any people when everything is chosen, two at most, then a link to all. It takes the first two in the list, so new entries go below the first three or one of those would drop off these pages.

- **The first three entries are fixed** for Readings and Year ahead: a new entry goes at the end.
- Own arts stand under their questions; the rest are in the world fold by region.
- `SmallArt.beside`: cultures whose Year ahead or Readings show an art too, without bringing that people's festivals along.
- A new people is one line in `src/systems/regions.ts`.
- Read words with `pick(…)` in `SmallArts.tsx`, not `useWords`: the page snapshots draw Thai that way.

## What to watch for in each

| Entry | Rules file | Watch for |
|---|---|---|
| `seven` | `sevenNumbers.ts` | Thai เลข ๗ ตัว, nine rows. The answer reads rows 1 to 3 only. Hard totals say only "be patient" |
| `life-graph` | `lifeGraph.ts` | The advice is ours; the levels and parts are the sources'. Its picture leaves out the age |
| `year-weekdays` | `yearWeekdays.ts` | A weekday that is good and bad at once is never green |
| `korean` | `tojeong.ts` | 토정비결. Dates by the Korean lunar calendar; opens on the next year from 60 days before Seollal. Editions differ in a few verses |
| `careful-years` | `carefulYearsWords.ts`, `arts/saju/koreanYear.ts` | A quarter of people are in their careful years, and the card says so |
| `maya`, `maya-today`, `maya-year` | `tzolkin.ts`, `mayaDays.ts` | GMT 584283; the day changes at midnight. Dates only: no grade, no "avoid". A subject with no sourced line is left out. In Thai ชาวมายา, never มายา alone. No Maya lines on Home, Today or Good days (Po) |
| `moon-book`, `moon-baltic`, `moon-book-today`, `greek-days`, `unlucky-dates` | `moonBook.ts`, `moonBookText.ts`, `oldEuropeText.ts` | The moon day is the 1582 European table, not the sky: no other page may use it, and it is never called ขึ้น, แรม or ค่ำ. No good or bad on a birth card. Never list the 30 birth lines together |
| the Mongolian card | `mongolianSeat.ts` | Turns at Tsagaan Sar. No walking direction, no day animals |
| `turkic-year` | `turkic.ts` | The year turns at the real March equinox. From 1 March until then the card also names the next animal, since some books start on 1 March. The dragon's line is Hakkı's for mid-year births, and the card says so |
| `akan-weekday` | `akan.ts` | Never a day name, praise name or soul's title (Po). `akan.test.ts` checks it |
| `zoroastrian-day` | `zoroastrian.ts` | Fasli first, Shahanshahi and Qadimi in a menu; the choice lasts while the app is open and is not saved. "Look up another date" only names a day: no birth reading, no "guardian", nothing drawn. The year's last five or six days get one line |
| `new-moon-sight` | `crescent.ts` | First evening with the Moon at least 24 hours past new at sunset (our own margin). Uses "Where I live now" if it is on, else 18:00 by the device's clock |
| `benin-days` | `benin.ts` | Day 1 is the new moon's date in Bénin (UTC+1), and every new moon restarts the count. `own` marks lines that are the app's: Maupoil gives a use for days 1 to 3 only |
| `hawaiian-night` | `hawaii.ts` | Hawaiʻi island's names. A month begins on the first evening the Moon stands 8.3 degrees up at sunset in Honolulu; that number was fitted to 38 printed months, matches 36 and is a day late on two. The last night is always Muku, and a short month drops Mauli. Prayer nights follow Malo's section 23 (1 to 3, 27 and 28, 23 and 24). The night is that of the reader's own date. His Hua nights (12 and 13) are not shown, as he names no god for them |
| `vainakh-week` | `vainakh.ts` | See below |
| `egypt-days` (today) | `egypt.ts` | Two papyri. Nine days on which they are opposite have no verdict, 21 are lost, 34 come from the second papyrus alone. The year starts on 11 or 12 September: our choice, and the card says so. `LINES` leaves out births, death, illness, women to avoid and gods at war. A test holds every line to the day's marks. Never mention a church in connection with the calendar |
| `aztec-day` (birth) | `aztec.ts` | Uses `mayaDay` for the arithmetic, since Caso's match falls on the same days; the meanings are never shared. A poor day always comes with the day families waited for, or with the book's own answer when its group has none. Miquiztli ("death") never shows without the line that it is only a name. No couple's match: it isn't Nahua |
| `babylon-days` (today) | `babylon.ts` | A day off the list is "not listed", never bad. The month starts when the young moon could be seen from Babylon; the year at the first month to begin on or after the March equinox (our choice). The thirteenth month gets no verdict. `A.Seasons` misreads years 0 to 99, so don't use the file for those |
| `eight-stars` (today) | `eightStars.ts` | An imagined star, one direction a day. Never "don't travel": the card always gives another way to set off. Days 9 and 10 of the round have no direction but keep their own advice (no digging or planting; no climbing or building). Day 1 is the new moon's own day only if it falls before midday by the device's clock |

**The Caucasus week** leaves out most of the research, because of Po's rule on the Abrahamic religions. Madaeva herself puts the lucky Monday, Thursday and Sunday and the heavy Wednesday down to Islam; the Ossetian list is of saints; the Karachay one rests on St George and other saints. What is left is Dalgat's older list for the Chechens and Ingush: five days, with nothing for Friday and Sunday. Don't fill those two, and don't add the others back. For the same reason the new moon card doesn't mention what devout Muslims looked at.

**The Maya cards**

- The finder lists dates only: no grade, no "avoid", no link to the reader's birth day. Nothing for legal matters, haircuts, treatment, moving or cars.
- Proposals leave out Kame (its reason can't be printed). "Low" for B'atz' is 1 to 3. The 40-day wedding belongs to Momostenango; E is Zunil's and has no wedding day.
- Don't use Tedlock's scan as a link. The source list links to the book at its publisher.
- 2012 and named modern counts are left out of every text, and `mayaCards.test.tsx` checks it. In Thai write ชาวมายา, never มายา alone.
- `nextMayaDay` never says the day itself, so ask `sameMayaDay` first.
- Take out "no Maya reader has checked this page yet" only when one has.

**The moon book**

- **The day of the moon** (`moonDay`) comes from the 1582 European moon table, not the sky. It is usually a day or two behind Thai and Chinese dates; a test holds that no other page uses it. In text call it "the old European moon count" / "รอบพระจันทร์ ตามวิธีนับของยุโรปสมัยก่อน", never ขึ้น, แรม or ค่ำ. The table was the church's; the app doesn't say so (Po's rule), only the source paper's own page does.
- **Birth:** the number changes at the birth place's sunset (18:00 by the clock with no place). With no birth time, or within 15 minutes of sunset, a button swaps to the number next door. The Bazi and Thai day-start settings don't apply.
- **Rules for the text:** never show good, quiet or mixed on a birth card. Never list the 30 birth lines together. Day 5 has no kind line in any book, so its line says what the day is for; don't point that out. Hesiod shows on a birth only for days 9, 10, 14 and 20. No reminder for the unlucky dates, and none on a birth card.

**토정비결**

- Upper = (counted age + year number) mod 8, middle = (days in the birth month that year + month number) mod 6, lower = (lunar birth day + day number) mod 3; 0 reads as 8, 6 or 3. Numbers from the tables of 만복가 (after 김중순) and Encykorea. Dates by the Korean lunar calendar (`UTC9`). Leap-month births read as the ordinary month; day 30 in a 29-day month reads as day 29.
- Editions differ in a few verses (221, 243, 331, 343, 353, 522). Text from nangwol.com/post/5332 (National Library manuscript beside a modern printing). Yi Ji-ham's authorship is doubtful and the page says so. A newspaper example (1975-03-15, 2006, 422) disagrees with the published tables and isn't used.

**Life graph and the year's weekdays**

- **Nine rows** (`nineRows` in `src/sections/small/sevenNumbers.ts`): tested on 7dara's worked example. `LATE_PLACES` names the boxes of rows 8 and 9 and `SUMS` the totals of row 4, 3 to 21. The hard totals (3 7 8 10 12 20) say only "be patient": the old lines are about courts, accidents and loss. The answer above the table still reads rows 1 to 3 only, so nobody's reading changed. Rows 5 to 7 have no reading in the sources.
- **กราฟชีวิต** (`lifeGraph.ts`, `lifeGraphText.ts`, `src/pages/small/LifeGraph.tsx`, id `life-graph`): tested on LoveHoro's worked example. The advice for low, middle and high is ours; the levels, the parts and "13 − n" are the sources'. Drawn as bars, since the twelve parts are separate things. A test holds that every birth has a high and a low part.
- **The year's four weekdays** (`yearWeekdays.ts`, `yearWeekdaysWords.ts`, `YearWeekdays.tsx`, id `year-weekdays`): needs no birth details, and shows on Short readings and on Year ahead with Thai. A weekday that is good and bad at once is never green. The sums for ยาม, ฤกษ์, ราศี and ดิถี are not built: the research says ยาม can only break a tie. Good days is unchanged.

Research: `docs/world-2026/gaps/` and `docs/world-2026/arts/`. Where files differ, a `rules.md` wins over a gap file, and `sources.md` and `culture.md` win over both.

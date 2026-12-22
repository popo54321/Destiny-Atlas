# Lanna days: where they go in the app

Written 22 December 2026 for J52 by the app expert, from `main` at `1cdc465` (after J47, the last check and Ask AI). A design only: no app code was changed. The rules are in [rules.md](rules.md) as corrected by [sources.md](sources.md), the dates in [calculation.md](calculation.md), and the words in [culture.md](culture.md). Files are named with their functions, because line numbers move.

**What was measured, and how.** I put a rough version of the rules into a copy of the app outside the repository and read every day of 2027 for Po, the first person in the golden files, with the switch off and on.

## 1. In short

- **Where:** Good days, inside the Thai art. It isn't a new art or a new page, and it doesn't join "What to see".
- **Off, which is how everyone starts:** a grey line beside a day when it matters for what the person is planning. No score, grade, order or best time changes.
- **On:** the days the north keeps free of celebrations become "avoid" for 15 purposes, all of them celebrations, and days on the Chiang Mai wedding list get a small lift.
- **The switch and the month count** are one small block of controls, shown in two places: a fold under the best days, and Settings. Nothing is added to the Adjust panel.
- **Size:** about 350 lines of code, 250 lines of tests and 25 short texts in each language. One pull request. No new library, no new Android version.

**Is "a separate line, scored only when switched on" right? Yes.** Readers outside the north mostly don't follow this custom (our judgement; no source counts them), and a quarter of all days would turn to "avoid" for them. One addition is needed. **The line has to be on the best days card too, and not only in the fold below it.** With the switch off, two of Po's three best wedding days for 2027 are days the north keeps free: 12 August and 23 December. A northern family would otherwise pick one without a word from the app.

## 2. What the switch does to the answers

Po, every day of 2027, Thai art alone unless stated. "Good" means Good or Very good.

| Purpose | Grades that change | Good before, after | Good days that become "avoid" | Best three days |
|---|---|---|---|---|
| Any important matter | 0 | 73, 73 | 0 | The same |
| Wedding | 55 | 67, 50 | 24 | Two of three change |
| Moving house | 45 | 54, 35 | 19 | The same |
| Opening a business | 49 | 70, 46 | 24 | The same |
| Buying a car | 49 | 55, 37 | 18 | The same |
| Wedding, all nine arts together | 22 | 52, 47 | 2 | All three change |
| Moving house, all nine together | 22 | 54, 47 | 1 | One of three changes |

2027 has 93 days the north keeps free, 83 with the Chiang Mai wedding mark, and 62 that one northern calendar or the other keeps free of cremations.

**With the switch off, nothing changes for anyone.** The rough version adds its note in a field of its own, outside the score, reasons and warnings. All the golden files (saved example answers) came out the same, with 423 tests passing across Good days, Calendar, Today, reminders and Export. The rough version covered the rules only, not the screens.

## 3. The rules as the app uses them

In this file a **free day** means วันเสีย, the day northern custom keeps free of celebrations. It is a word for the builder and never goes on screen.

One table in the code says what each purpose gets. **Look it up by the purpose's own id and never through `ruleId` or `forPurpose`.** Those fall back to a broader purpose, so "Buying a house" and "Separating" would pick up rules that no source gives.

| Purpose ids | Switch off | Switch on |
|---|---|---|
| `wedding`, `banquet`, `soninlaw` | Note on a free day; note on the wedding list | Free day: `block`. Wedding list: +2, only when ดิถีเรียงหมอน hasn't already given its 2 |
| `engagement`, `housewarming`, `move`, `business`, `car`, `groundbreaking`, `firstpillar`, `beam`, `ordination`, `comingofage`, `babyhair`, `spirithouse` | Note on a free day | Free day: `block` |
| `marriagereg`, `bridalbed` | Note on a free day | The same note, no score |
| `cremation` | Note on either วันเก้ากอง | The same note, no score |
| Every other purpose, `any` included | Nothing | Nothing |

How well these stand:

- Weddings, house-warming, shops and new cars are named in the sources. Building a house rests on one maker. Ordination, coming of age, a baby's first haircut and a spirit house come under "every auspicious event".
- Engagement is our choice, as sources.md says. So is `move`: the sources name house-warming, and the app's Thai rules already treat the two as one matter (no moving in on a Saturday).
- The +2 and the ban are our numbers. No source gives weights.
- **Tai Lue and Tai Khuen count:** it changes only the free days. The wedding list and both วันเก้ากอง stay as they are.
- `block` is the app's firm rule. On its own it makes the Thai grade "avoid". Combined, it holds the result down only when a second tradition also has a rule against the day, or when the person follows Thai and Indian most.

**วันเก้ากอง has no score even with the switch on.** Culture.md allows a light minus. Leave it out: the northern calendars disagree by a day, and the family often can't choose.

**Holding back the wedding mark.** `northernDay` returns `wedding: true` only when the day is on the list and isn't วันเสีย, one of the three other marks in sources.md section 5, or a day between วันสังขานต์ล่อง and วันพญาวัน. Working out วันสังขานต์ล่อง isn't worth the code: hold the mark back on the two days before วันพญาวัน. This can only withhold a suggestion, never add one. The three names stay out of every text, and the code says why in a comment. For 2025 and 2026 my version leaves 164 marks of the 203 or 204 on the list that aren't free days, in line with the 39 that sources.md found.

## 4. The switch

**One component, `NorthernChoice`, in a new file `src/shared/northern/NorthernChoice.tsx`.** A tick box, "Count northern Thai customs". Once ticked, two buttons appear under it: the Chiang Mai count (chosen already) and the Tai Lue and Tai Khuen count, with one line of help.

| Place | When it shows | Why there |
|---|---|---|
| **A fold under the best days**, "Days the north keeps free of celebrations", in `GoodDaysView` | Thai is being read and the purpose is one of the first 17 in the table. Closed at first. It holds the "What is this?" text, the switch and the Details | This is where the grey line makes someone ask |
| **Settings**, a small card after the years, in `SettingsPage.tsx` | Thai is in "What to see" | To find it again and turn it off |

- **Not in Adjust.** That panel is about one search, and this choice also reaches Today, Calendar and reminders. It already has ten controls.
- **Not in Birth details.** The days have nothing to do with a birth, and the setting is for the whole device.
- The fold doesn't show for `cremation`. The note there is complete by itself.
- When the switch is on, the fold's title says so: "Northern Thai customs: counted". The person can then see why the grades differ from a friend's.
- The two controls carry `data-no-ask`, as `TraditionPicker` does, so Ask AI doesn't copy them. The notes themselves are copied, which is right.

**Storage.** One new key in `src/core/store/keys.ts`: `northern: 'bazi.northern.v1'`, holding `chiangmai` or `tailue`. No key means off. Turning it off removes the key. Anything else saved there reads as off. The store itself goes in `src/shared/northern/northern.ts` and copies the shape of `src/shared/tradition.ts`: `getNorthern`, `setNorthern`, `useNorthern`.

### The trap: saved results

`thaiDay` reads the setting itself, through `getNorthern()`. All pages, reminders and Export then agree, and no page can forget to pass it on. But the app keeps results it has worked out, under names that don't mention this setting. Without the changes below, someone could flip the switch and still see the old answer:

| File | Change |
|---|---|
| `run` in `src/calendar/gooddays/agree.ts` | Add the setting to `key` |
| `memoBy` in `src/shared/agree/memo.ts` | Add the setting to every key inside the function. This covers `dayAnswer.ts`, `nextGoodDay.ts`, `DayReading.tsx` and the dots in `CalendarPage.tsx` (`useDayHeads`) at once |
| `GoodDaysView.tsx`, `read` | Read `useNorthern()` and list it among what `read` depends on. The two-person search follows, since `usePairDays` starts again when `read` changes |
| `tradMonth` in `src/calendar/month/dates.ts` | Add the setting to the cache key |
| `plan` in `src/reminders/notify.ts` | Add the setting to `from`. Otherwise Android keeps the old reminders, because the plan looks the same |

`src/export/worker/client.ts` (`storageCopy`) hands every saved setting to the workers, so Export needs nothing for this.

`getNorthern` must be safe with no browser, as the command-line calendar and the tests have none. `read` in the store already is.

## 5. Every function in turn

### Good days

| Purpose group | What is shown |
|---|---|
| Weddings | A free day: grey note. A day on the wedding list: grey note. When the central books and the north differ, the two-sided line from culture.md |
| Engagement, new home, building, opening a shop, new car, ordination, coming of age, first haircut, spirit house | A free day: grey note |
| Registering a marriage, the bridal bed | A free day: grey note, whatever the switch says |
| Cremation | The วันเก้ากอง note, with "if the date is already set" under it |
| Funeral rites, burial, graves, exhuming, end of mourning, preparing a grave | Nothing. Some people will choose Funeral rites when they mean the cremation, and they won't see the note |
| Any important matter, work, money, study, health, travel, prayer, garden, games, law, haircuts, proposals | Nothing. No source gives a rule |

Where on the page:

- **Best days card** (`BestDays.tsx`): one short grey line under the day: "Northern custom: no celebrations (*wan sia*)". For a cremation, the วันเก้ากอง note. The wedding list isn't mentioned here, to keep the card short.
- **An opened day** (`ArtBlock.tsx`, used by `DayCard.tsx` and `PairDays.tsx`): the full sentence, after the reasons and warnings, as a plain grey line. It has no green or red and no "Good:" or "Avoid:" in front. On a day the central books rate Good or better, use the sentence that names both.
- **Switch on:** the same facts move into the Thai art's reasons and warnings and the grey lines go, so nothing is said twice. The switched-on sentence is the short one.
- `PurposeNote`, `ArtPicker`, the search, the sort and the share picture: nothing changes. The picture lists dates and grades, which follow the switch.
- `ART_PLAIN` and `ART_METHOD` in `artWords.ts`: half a sentence more for Thai, "northern Thai customs only if you turn them on".
- `SchoolsNote.tsx`: one sentence under Details saying that northern customs are separate.

### The wedding day for two

- `pairDays` compares two people's lines and drops the ones they share. A northern day is the same for both, so it never shows as "good for one of you only".
- The note shows on `PairBest` items and in each opened block, as for one person. In `PairDayCard`, show it once per day and not once for each person.
- Don't put the notes through `nameIn` or `nameDay`. "If you have older relatives from the north" would turn into bad English with a name in it. `nameDay` copies unknown fields as they are, so this works by itself. Keep a test.
- With the switch on, a free day drops out of the best days for both, through `rankPairs`. In the full list, a day that both should avoid for a shared reason says "Little in its favour" today. That is already so for วันอุบาทว์. See suggestion 1.
- `WeddingCustoms.tsx`: one more sentence in the Thai line of `pairWords.ts`: many northern families prefer an even northern month and wait until after Buddhist Lent. This is the only place that says so.

### Calendar

- **Month grid** (`PlainMonth.tsx`): no mark in the cells. A mark twice a week would crowd out festivals and วันพระ, and with the switch off it would mean nothing to most people. The dots follow the grades, so they change only with the switch on.
- **Day panel** (`DaySheet.tsx`), switch off: nothing in the dates part. If the day is being read for a wedding, a new home or another purpose in the table, the note is among the Thai art's reasons (see Today).
- **Day panel, switch on:** one line under the Thai date: "Northern custom: no celebrations (*wan sia*)", with "northern month 3" beside it in small grey. It comes from `thai()` in `dates.ts`, as a `note`.
- **Thai calendar** (`ThaiCalendar.tsx`), switch off: the opened day (`ThaiDayDetail`) has one line inside its Details with the northern month and whether the day is kept free. The people who open that already read the terms. No verdict and no colour.
- **Thai calendar, switch on:** the line moves up beside the lunar date, and the cell gets two small grey words, "เหนือเว้นงาน" ("North: no events" in English), as printed northern calendars mark theirs. Not "เสีย" alone: culture.md rules that out as a label. Don't touch `dayScore` or the word that sums up the day. They speak for the central books.
- Never the cremation note, in any calendar.

### Today and Home

- **Today is read for "Any important matter" unless someone changes it, and that purpose gets nothing.** So nothing is new on most people's page.
- If the person has chosen one of the 17 purposes, the note is in the Thai art's folded reasons (`TodayArt.tsx`). The cremation note is held back there, as culture.md asks. This is why each note carries its kind.
- **Switch on, any matter:** the Thai grade doesn't move. But "love" is read as an engagement and "home" as moving house (`DAY_TOPIC_PURPOSE` in `src/core/agree/purposes.ts`), so those two topics are marked down on a free day, and "next good day for…" skips it. That is what the person asked for. With all nine arts combined, one headline in 365 changed.
- `YourDay.tsx`, the lucky colours, the picture to share: nothing of their own.

### Year ahead

Nothing. It is about a person's year, and these days are the same for everyone. Don't add a count of free days or a best month.

### Export

- **Switch off:** the file stays as it is, letter for letter.
- **Switch on:** `school` in `src/arts/thai/export.ts` says that northern customs are counted and by which month count. Each day's line gets one more field, the northern month and "free of celebrations" or "-". `dayFields` in `src/export/calendar/arts/types.ts` is plain text now, so let it be a function as well. The Good days part follows the switch by itself.
- No northern note is written when the switch is off, and the วันเก้ากอง note never is, even in a file about a cremation. The Good days list in the file holds grades and times, and the note has neither.

### Reminders

- "A good day is coming" goes through the same finder, so with the switch on a free day is no longer sent as a good day for a wedding, when Thai is the only art chosen.
- App-fit.md found that this reminder combines every chosen art even when "Combine the arts" is off. For someone with Thai and Chinese, a day that Thai bans can still be announced as good. That is so today for วันอุบาทว์ and it would be so for the northern days. **Fix it as its own small job before this one.** If it isn't fixed, the Settings card mustn't promise anything about reminders.
- With the switch off, a reminder doesn't mention the north. There is no new kind of reminder for free days: it would come twice a week.

### Calendar files

- **Switch off:** the same files as now. The person has read the note on the page before ticking the day.
- **Switch on:** the grades follow, and the reasons come through `artLine` in `calendarFile.ts`. It takes only the first warning, so on a day the central books also ban, the northern line may be left out. That is fine.
- **Cremation:** an event for that day carries no note. A calendar is often shared, and it isn't the place for it.
- The ids of the events stay the same, so a file saved again updates the old event.

### About the arts

- `article.ts` and `article.th.ts`: one paragraph and one word to know, under "Schools and disagreements", and the calendars under the sources. Not a section of its own. The heading test in `src/learn/plain.test.ts` applies.
- No cremation custom there.
- `systems.ts`: nothing.

### Everywhere else

| Function | Why nothing changes |
|---|---|
| Readings, main results, life periods, Birthday, unlucky ages | The custom isn't set by birth. Never beside a birth date |
| Compatibility | It says nothing about a couple |
| Lucky colours, numbers, wallpaper, bracelet, compass, home | No rule |
| Festivals | Nothing in this job. See suggestion 2 |
| Chinese, Indian and the other arts | Only `thaiDay` changes |
| Search | No new entries. The names shouldn't come up under other subjects |

## 6. In the code

| File | What |
|---|---|
| `src/arts/thai/northernDays.ts` (new) | `northernDay(date, count)` gives `{ month, second, free, wedding, phayaWan, noCremation, noCremationOther }`; the purpose table; which note a day gets for a purpose |
| `src/arts/thai/goodDays.ts`, `thaiDay` | After the customs and before the Moon's ฤกษ์: with the switch on, `block` or `good`; otherwise put the notes in `notes` |
| `src/calendar/gooddays/types.ts`, `ArtDay` | `notes?: { kind: 'free' \| 'wedding' \| 'cremation'; text: string; short: string }[]`. Leave the field out when there are none |
| `src/arts/thai/goodDaysWords.ts` and `.th.ts` | The sentences, in all four sets (plain and ordinary, both languages) |
| `src/shared/northern/` (new) | The store, `NorthernChoice`, its words |

- **วันพญาวัน** is the first day of a new จุลศักราช: `S.csOfDay(date)` differs from the day before. Don't write 16 April into the code.
- **The 12-day round:** `b = (day number + 1) mod 12` with the Julian day number at noon. It gives 11 (亥) for 1 January 2026, as the printed calendar does.
- **Dates outside the library's years** already drop the Thai art. Wrap `northernDay` so that a failure there leaves out only the note and never the whole Thai reading.
- `ArtDay.notes` is general. The year lord (J56) or a later art can use it for things that are told and not scored.

## 7. Tests and golden files

**Golden files.** With the switch off, none of the present files changed in my run. The Good days files print reasons and warnings but not `notes`, and the days in the Today and Export files need no note. So the rule for the pull request is simple: **if a golden file of Good days, Today, Calendar or Export changes, something is wrong**, unless it is only a changed sentence about the Thai method. Add one new file, `src/golden/gooddays-northern.test.ts`: January 2027, wedding and moving house, Thai alone, both month counts, both languages.

**Existing tests that need a line:** `src/core/store/store.test.ts` (the list of keys), `src/calendar/gooddays/named.test.ts` (notes keep their words), `src/pages/calendar/plainCalendar.test.tsx` (it draws `ThaiDayDetail`), `src/reminders/reminders.test.ts` (a new plan when the switch changes), and the word checks in `plainWords.test.ts` and `thai.test.ts`, which should also read `notes`.

**New tests**

1. `northernDays.test.ts`: the published rows in calculation.md section 7 and sources.md section 4. I ran 14 of the dates that matter most (New Year, both months 10, 26 July and 6 October 2026, 21 and 22 December 2026) and they come out as printed.
2. No free day is shared by the two month counts, 2022 to 2031.
3. **Off changes nothing:** for every purpose, 60 days of 2027 and two people, the score, grade, reasons, warnings, best time and hours are the same with the note code and without it.
4. On: only the purposes in the table change, `any` never does, and `cremation` keeps its score.
5. `property`, `renovation`, `separation`, `burial` and `funeral` get neither note nor score.
6. The switch reaches every page at once: change it with Good days, Today and the Calendar's results already kept, and read again.
7. A damaged or unknown saved value means off.
8. Words that must never show, over every note in both languages: วันมัจจุ, วอดวาย, วันไหม้, ปรัสสทา, "unlucky", "danger", ห้าม, and any mention of relatives dying.
9. The cremation note shows for `cremation` in Good days and in no other place.
10. `NorthernChoice` with a keyboard and a screen reader, at 360 px, in both languages.

Check by eye in the web app and the Android app: the fold, Settings, printing an opened day, Ask AI from an opened day.

## 8. The words

Use the texts in section 6 of [culture.md](culture.md) as they stand. The first group is already written there.

| Text | Where | Length, Thai and English |
|---|---|---|
| Free day, short | Best days, calendar panel | 30 and 45 letters |
| Free day, full | Opened day | 45 and 70 |
| Central good, north free | Opened day | 125 and 155 |
| Wedding list | Opened day | 55 and 75 |
| Wedding list, central says avoid | Opened day | 135 and 155 |
| Two cremation notes and the line under them | Cremation | 45 to 145 each |
| Already booked | End of the fold | 75 and 85 |
| "What is this?" and Details | The fold | About 700 and 850 altogether |
| Switch, help, count, two choices, help | The fold and Settings | About 330 and 480 altogether |

Still to write. These are first versions, ready to go through the writing check once more:

| Where | Thai | English |
|---|---|---|
| Fold title, off | วันที่ทางเหนือเว้นงานมงคล | Days the north keeps free of celebrations |
| Fold title, on | ธรรมเนียมเหนือ: นับอยู่ | Northern Thai customs: counted |
| Registering a marriage | ตามธรรมเนียมเหนือ วันนี้เว้นงานมงคล (วันเสีย) ถ้าไปจดทะเบียนอย่างเดียว ไม่มีข้อไหนพูดถึง | Northern Thai custom keeps this day free of celebrations (*wan sia*). It says nothing about signing the register |
| Wedding customs, added to the Thai line | ทางเหนือหลายบ้านนิยมแต่งในเดือนคู่ตามปฏิทินเหนือ และรอให้ออกพรรษาก่อน | In the north, many families prefer an even month of the northern calendar, and wait until Buddhist Lent is over |
| Calendar, small grey | เดือน 3 แบบเหนือ | Northern month 3 |
| Thai calendar cell, switch on | เหนือเว้นงาน | North: no events |
| Method, added to Thai | ธรรมเนียมเหนือนับให้เมื่อเปิดไว้เท่านั้น | Northern Thai customs count only if you turn them on |
| About the arts | ทางเหนือมีธรรมเนียมเลือกวันของตัวเอง นับเดือนเร็วกว่าภาคกลางสองเดือน และเว้นบางวันของแต่ละเดือนไว้ ไม่จัดงานมงคล คนเหนือเรียกว่า วันเสีย แอปบอกไว้ข้างวันที่ค้น และนับเป็นคะแนนเมื่อเปิดไว้ | The north has its own way of choosing dates. Its month numbers run two ahead of the central ones, and each month has certain days with no celebrations, called *wan sia*. The app mentions them beside a day, and counts them only if you turn them on |
| Word to know | วันเสีย: วันที่ทางเหนือเว้นงานมงคล | วันเสีย: a day northern custom keeps free of celebrations |
| Update history | วันดีของทางเหนือ: เวลาหาวันแต่งงาน ขึ้นบ้านใหม่ เปิดร้าน หรือออกรถ แอปจะบอกว่าวันไหนทางเหนือเว้นงานมงคล ถ้าที่บ้านถือธรรมเนียมเหนือ เปิดให้นับเป็นคะแนนได้ | Northern Thai days: when you look for a day to marry, move in, open a shop or collect a new car, the app says which days northern custom keeps free. If your family follows it, you can have those days counted |

"Many families" and หลายบ้าน rest on the calendars' advice, not on a survey. If the culture reader prefers, write "northern calendars advise".

## 9. Build steps, in order

1. `northernDays.ts` with its tests. Nothing uses it yet.
2. The storage key, `northern.ts`, and the setting in the five kept-result keys (section 4), with test 6.
3. `ArtDay.notes` and the off side of `thaiDay`. Run every golden file: none may change.
4. The on side, with test 4 and the new golden file.
5. The notes on `BestDays`, `ArtBlock`, `PairDays` and `TodayArt`.
6. `NorthernChoice`, the fold in Good days and the card in Settings.
7. Calendar panel, Thai calendar, Export.
8. The article, the method lines, the wedding customs line, then both writing checks.
9. HANDOVER ("Good days" and "Export"), ROADMAP, `src/install/changelog.ts`, the progress table in `docs/world-expansion.md`. Look at it in the web app and the Android app.

It needs none of the shared groundwork in app-fit.md, so it can go first. These are web files only, so no new Android version is needed either.

**The job number has to change.** On `main`, J55 is now the Ask AI button, which is done (#194). This branch still uses J55 for the northern days, so renumber the seven new arts when the branches meet.

## 10. Where I differ from the others

| File | It says | I suggest | Why |
|---|---|---|---|
| app-fit.md | Name the switch "Count the northern bad days" | "Count northern Thai customs" | Culture.md rules out "bad day" |
| app-fit.md | A line in the Calendar's day panel | Off: only when the day is read for one of the 17 purposes. On: always | On a quarter of all days it would tell every Thai reader about a celebration they aren't planning |
| app-fit.md | J55 adds lines to Thai, so some golden files change | None need to | The note has its own field, and none of the golden days needs one |
| culture.md | A line when the central books say avoid and the north doesn't | Leave it out | It would sit on most of the days to avoid and read like permission |
| culture.md | A light minus for วันเก้ากอง with the switch on | A note only | Section 3 |
| rules.md | +0.5 for an even northern month | No score. One sentence in Wedding customs | It is the same for a whole month, so it can't help choose a day in it |
| rules.md | วันทุน, +0.5 | Left out | Sources.md and culture.md |
| rules.md | Show the line for cremation on วันเสีย, and a note on Tuesday and Wednesday | Left out | Culture.md, section 1 |

In all the rest this file agrees with app-fit.md: a note, a switch that starts off, and no change to anyone's score.

## 11. Suggestions

These are mine and not part of the job.

1. **Say the shared reason in the list for two.** On a day both should avoid for the same reason, `OneSide` in `PairDays.tsx` says "Little in its favour". It should give the shared reason. This is an old fault, and it will be seen more with the switch on.
2. **วันพญาวัน in Festivals.** The Songkran entry covers 13 to 15 April. The northern New Year usually runs to the 16th, which northern calendars count as a good day. It needs its own source check for that page.
3. **"Funeral rites" and "Cremation".** One line under Funeral rites could point to Cremation for anyone choosing that date. It would help with the central Friday custom too.
4. **Check it once a year.** When Chiang Mai University and RMUTL publish the calendars for 2027 and 2028, compare the free days by script. The library is worked out ahead, and the printed calendar can still move a day.
5. **Look at a ban for house-warming again in a year.** If northern readers say it takes too many days from them (35 good days left of 54), make it a strong minus there and keep the ban for weddings.

## For Po to decide

1. The switch starts off, with a grey note for everyone who reads Thai. My advice: yes.
2. The cremation note: in, as a note only, or out altogether. My advice: in.
3. The Tai Lue and Tai Khuen count in the first version. My advice: yes. It is one more line of code and four short texts, and for those families the other count is wrong every time.

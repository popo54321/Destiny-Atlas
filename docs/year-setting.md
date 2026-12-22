# Handover: the year setting (พ.ศ. or ค.ศ.)

Written 22 December 2026, about 14:30 Bangkok time, when Po moved the work to Claude Code. Half built, on the branch **`claude/year-setting`**. Nothing of it is live. This page is enough to finish it from a chat with no other history.

**To carry on, say this in a new Claude Code chat with this repository attached:** "Read ROADMAP.md, HANDOVER.md and docs/year-setting.md, then finish the year setting on the branch claude/year-setting."

## What Po asked for (Po's own words, 22 December 2026)

- "Thai years: พ.ศ. make it a choice in setting, not use with Thai language, some people prefer international year even when they prefer thai and vice versa."
- "Also for international year we use AD for English okay? Since we all about spiritual and believe I don't think using CE is appropriate it is too academic."

What follows from that:

- The choice stands apart from the language. All four combinations work.
- Until someone picks, nothing changes for them: Thai shows พ.ศ. and English shows AD. After a pick, changing the language leaves the years alone.
- Labels: พ.ศ. and ค.ศ. in Thai, BE and AD in English. Before AD 1 it is BC. Never CE or BCE, anywhere in the app.
- Saved birth dates never change, only how they are shown.
- Years that belong to an art, such as จ.ศ., stay as they are.

## When to start

Now. The Thai wording (J48, #183) was merged on 22 December 2026. It rewrote the same lines, so start by merging `main` into this branch. A trial merge clashed in six source files (`src/app/words.th.ts`, `src/arts/bazi/ChartView.tsx`, `src/arts/ninestar/plainView.ts` and `cycle.test.tsx`, `src/arts/numerology/words.th.ts`, `src/arts/ziwei/ZiweiView.tsx`) and one saved text. Keep the new Thai words from `main` and the year helpers from this branch. #183 also uses a `yearIn` in `src/i18n/dates.ts` in many more places than before; point it at the setting and most of them follow.

## What works on the branch

| What | Where |
|---|---|
| The setting, saved as `bazi.years.v1`, and its helpers `yearIn`, `eraYear`, `typedYear` | `src/i18n/years.ts` |
| Every full date, short date and month name follows it | `src/i18n/dates.ts` |
| Years inside a finished reading are turned as it is shown | `src/i18n/yearText.ts`, used in `ReadingView`, `TogetherCard`, `SubjectView`, `VedicView` |
| "How to count years" on the Settings page; every page opens afresh after a change | `src/app/SettingsPage.tsx`, `src/App.tsx` |
| Dates typed as day, month, year, with พ.ศ. or ค.ศ. beside the year and the other count under it. A year typed in the other count is understood (2537 and 1994 are the same) | `src/core/ui/DateField.tsx`, in the birth form, vows, dream diary, export and Good days |
| `thaiYear()` in Thai sentences follows the setting | `src/i18n/thai.ts` |

Two small fixes ride along and are not live either: English words no longer run into each other in the Chinese chart on a phone (`src/chart/chart.css`), and the first year on the life periods line is no longer cut off for someone born in a round year such as 2000.

## What is left, in order

1. **Rebase on `main`** once #183 is in.
2. **Thai words that add 543 by hand.** Replace each `+ 543` with `thaiYear(y)`, and each "พ.ศ. ${y + 543}" with `eraYear(y, 'th')`. Find them with `grep -rn "+ 543" src`. On 22 December they were in the words of Korean and Nine Star Ki "together", the Thai art (`words.th.ts`, `ThaiCalendar.tsx`, `ThaiView.tsx`), birthday, chants, festivals, the small arts, the month plan (`src/planner`) and `PlainMonth.tsx`. Leave `sections/festivals/dates.ts`, `arts/thai/thai.ts` and `arts/thai/export.ts` alone: those are sums, not text.
3. **English words that print a plain year.** These still show AD when BE is picked: home (version dates and Update history), readings (life periods, Nine Star Ki board, together facts, Hindu month dates), year ahead, the month plan, together, the clash year page, house, compass, festivals.
4. **The year box in all nine art calendars** still takes and shows AD numbers only.
5. **Places to pray and other pages with พ.ศ. written into the text** need to show ค.ศ. when that is picked. `yearsIn()` already does it for a piece of text; the easiest place to call it is `tr()` in `src/i18n/lang.ts`. Watch for book titles that hold a year (พจนานุกรม ฉบับราชบัณฑิตยสถาน พ.ศ. 2554): those must stay. Sentences with a modern year typed into them, as of #183 (line numbers may have moved): in `src/sections/pray/`, `more.ts` 64, 74, 123, 164, 269; `southAsia.ts` 274, 308, 332, 348, 389; `asiaNew.ts` 79, 101; `asia.ts` 289; `thailandCentral.ts` 113; `thailandEast.ts` 351 to 360. Also `src/sections/chants/gods.ts` 207 (this one goes out of date), `src/pages/small/words.th.ts` 45, `src/sections/house/chinese.ts` 38, 257, 260, `src/sections/house/thai.ts` 82, `src/sections/signs/home.ts` 91, 195, `src/sections/signs/taboos.ts` 180, `src/pages/compass/words.th.ts` 37, the title in `src/planner/words.th.ts`, and the articles (`src/arts/*/article.th.ts`), where the history of other countries says ค.ศ. on purpose.
6. **History in English articles** ("The shrine went up in 1956") is an open choice. My suggestion is to leave it in AD whichever count is picked, because a plain rule would also catch numbers that are not years.
7. **CE and BCE to AD and BC**: `src/arts/vedic/article.ts`, `src/arts/thai/article.ts`, and a comment in `src/sections/small/tzolkin.ts`. AD goes before the year: "AD 499".
8. **Write it down**: two rows in `docs/decisions.md` (the AD and BC rule; the year setting), a top entry in `src/install/changelog.ts` in both languages, a line in ROADMAP.md, and take this page out or mark it done.

Text copied for an AI chat, calendar files and saved dates keep the Western year on purpose: an AI could take 2569 for a year far in the future. Tell Po, since they may want it otherwise.

## How to test it

- `npx vitest run src/i18n src/core src/app` covers the setting, the date boxes in all four combinations, and that a language change leaves the years alone.
- `node scripts/years.ts` opens every page in all four combinations and lists years shown in the wrong count. It is finished when only the hits named at the top of that file are left. `node scripts/years.ts th ad` runs one.
- By hand: Settings, pick ค.ศ. in Thai, then open Birth details. 15 เมษายน must show 1994 with "ตรงกับ พ.ศ. 2537" under it, and the chart must be the same as before.
- `npm test`, `npx oxlint` and `npm run contrast`, as for every pull request.

## The last check of the live app (a job of its own, after everything is merged)

Po asked for one more pass over the live app once the reminders, the Thai wording, this setting and the clarity check are all in. Nobody has done it yet.

1. Open https://popo54321.github.io/Destiny-Atlas/ on a phone-sized screen (360 px wide), in Thai and in English, with a saved person and without one. Go through every page and open everything that folds.
2. Look for: anything wider than the screen, words on top of each other, buttons that do nothing, empty cards, and strips that can't be scrolled.
3. Do the same at 1200 px wide and on a tablet width (820 px).
4. Look hardest at what came in after the bug hunt: reminders, pictures to share, the lucky wallpaper, the numbers page without names, and the rewritten Thai, which can be longer than the old text.
5. Then a real phone, for the list at the end of this page.

## What was never checked

- The setting on a real phone, or in the Android app.
- The whole test set since the last rebase. The saved page texts (`src/golden`) will change once step 3 is done; read each difference before accepting it.
- The reminders and the pictures to share (#177). They came in after this was built, so look at the years in both.
- The live site itself could not be opened from the cloud computer this was built on. The bug fixes that are live (#178, #179, #181) were checked in a phone-sized browser and by GitHub's deploy result.

## Left over from the bug hunt

Fixed and live: #178 (ten-year cards), #179 (home page on a computer), #181 (sixteen smaller ones). Seen and not fixed, all wording:

- Festivals: "88 รายการ" beside "เพิ่ม 89 วันนี้ลงปฏิทิน". 89 is right, since one festival falls twice, but the line reads as "today".
- Festivals and places to pray: "แสดงทั้งหมด 40" and "ตอนนี้มี 40 รายการ" say the same thing twice.
- Signs: a few carry two opposite tags for the same tradition, such as ลางร้าย and แล้วแต่กรณี, both for ไทย.
- Calendar: tapping another day, the Zi Wei line still says วันนี้.

Only a real phone can show: how scrolling feels, the compass, installing, printing, the Android update, and large letter sizes set on the phone.

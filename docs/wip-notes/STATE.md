# Where the unfinished jobs stand (22 December 2026)

Work stopped when the plan's limit ran out. Everything was committed as it stood and pushed. #173 (J32 to J35 and J42) is live, so its branches aren't listed. Nothing here is live unless it says so.

## Branches

| Branch | Holds |
|---|---|
| `claude/wip-integ4` | The fourth batch, joined together: J30, J36, J37, J38, J41, J44, J45, on top of everything in #173. Start here. |
| `claude/wip-j30-j36` | J30 and J36. All of it is in `wip-integ4`. |
| `claude/wip-j37` | J37. One newer commit isn't in `wip-integ4`. |
| `claude/wip-j38` | J38. One newer commit isn't in `wip-integ4`. |
| `claude/wip-j41` | J41. One newer commit isn't in `wip-integ4`. |
| `claude/wip-j44-j45` | J44 and J45. All of it is in `wip-integ4`. |
| `claude/wip-j39` | J39, not joined to anything. |
| `claude/wip-j40` | J40, not joined. |
| `claude/wip-j43` | J43, not joined. |
| `claude/wip-notes` | This folder. |

### Merging without false conflicts

The batches were squash-merged, so git doesn't see that these branches already hold what is on `main`. Record it first, or dozens of false conflicts appear:

- In `wip-integ4`: `git merge -s ours 69f6a3f` (#173; `wip-integ4` already contains the same content). Then merge `origin/main`. A trial showed one conflict, `src/shared/lens/oneAnswer.test.tsx`, with #174.
- Then merge `wip-j37`, `wip-j38`, `wip-j41`: no conflicts in a trial.
- `wip-j40`, `wip-j39` and `wip-j43` into `wip-integ4`: real conflicts, a few files each (J40: `places.ts`, `tabs.test.tsx`, `channel.test.ts`, `changelog.ts`, `GoodDaysView.tsx`, `MatchPage.tsx`, `profileWords`; J39: the festivals page and list, `TodayPage.tsx`, `today.css`, `today/words.types.ts`; J43: `PrayPage.tsx`, `thailandCentral.ts`).
- Use `-s ours` only for a commit whose content the branch really has. Never use it for #174.

#174 lets people tick any mix of traditions. The branches were written before it, so check that J30, J36, J37, J39, J43, J44 and J45 show the right things for a mix.

## Job by job

"Checked" means the builder's own checks unless it says otherwise. No job was tried on a real phone.

### J30 Home: your day
- **Branch:** `wip-integ4`.
- **Done:** all of it. One "Your day" card; when a day says avoid, what is still fine and the next good day.
- **Left:** the culture buttons (42 px) and the "Get the app" link (21 px) on Home are under 44 px. Both are older than J30.

### J36 Year ahead for every art
- **Branch:** `wip-integ4`.
- **Done:** every art has 12 months.
- **Left:** Zi Wei read by layered decade, year and month charts, left out. Some Thai months repeat similar lines.
- **Our own rules, not from a book:** the Thai month mark (กาลกิณี hard; ศรี, เดช, มนตรี good; the rest mixed), and Hindu months move one step only when Jupiter and Saturn agree. Feng shui months are never rated.

### J37 Readings by subject
- **Branch:** `wip-integ4` has the first version; the last commit on `wip-j37` has the fixes.
- **Done in the last commit:** marks and sentences that agree (`subjectTone.ts`, with a test over 300 births), and the love link worded for couples.
- **Left:** that commit wasn't reported on and its tests weren't confirmed. Only the type check was run on it (clean). The builder was still looking for a Good days purpose that suits single people too.
- `wip-integ4` changes one test in `subjects.test.tsx`: Thai now rates months, so the "do not rate the months" check uses feng shui.

### J38 A wedding day for two, and fuller Compatibility
- **Branch:** `wip-integ4` has the first version; the last commit on `wip-j38` has the fixes.
- **Done in the last commit:** the Good days calendar file in Thai, reasons that name the person, and the work for two people done in small slices so the page doesn't freeze.
- **Left:** the builder's report on that commit never came. Type check clean; run its tests and refresh the match, Good days and export snapshots. Today's calendar file is still in English.
- **Decisions:** a day takes the mark of the person it suits less. Western scores were scaled down (middle score 74 to 50). นาคสมพงษ์ is left out: no second source, harsh outcomes.

### J39 Festivals and holy days
- **Branch:** `wip-j39`. One commit with everything, made at the stop.
- **There:** Korean, Chinese shrine days, Hindu, Thai and Western days, a "first time" part, holy days on Today, a calendar file.
- **Left:** no report and no notes exist. Read the diff against the job's line in ROADMAP. Type check clean, tests not run. The Thai texts have had no cultural check. HANDOVER and ROADMAP text still to write.

### J40 Reminders, share cards, wallpaper
- **Branch:** `wip-j40`.
- **Done:** all three parts, Android 2.1.0 with `@capacitor/local-notifications`, `version` and `minNativeVersion` raised.
- **Left:** connect vows by setting `VOWS` in `src/reminders/vows.ts` (the line is in the file; J35 is live). Count the storage keys again in `channel.test.ts`. The APK has never been built. Add the two new pages to `scripts/contrast.ts`. No cultural check of the Thai.
- **On a real phone:** the permission question, a notice while the phone sleeps, the icon, a restart, the share sheet.
- **Decisions:** at most one notice a day, all off at first, 14 days planned ahead, so reminders stop after two weeks without opening the app. The web and iPhone get a calendar file instead.

### J41 Name finder
- **Branch:** `wip-integ4` has the first version; the last commit on `wip-j41` has the cultural check.
- **Done in the last commit:** names taken out (checked: none from the three lists is left as a name), older names lower for a baby, the page lines, the district office line.
- **Left:** compare the commit with `thai/check-j41.md` part 5 (names file lines and the 15 names for the left-out test). Type check clean, tests not run.
- **Decision:** the names under "your choice" in the check are left out too: when in doubt, leave a name out.

### J43 Places to pray
- **Branch:** `wip-j43`. A finished-looking commit (ad5281e) and a small one made at the stop.
- **There:** search, gods to choose by, fuller entries, how to give thanks, and new places in India, Nepal, Myanmar, Japan, Korea and others.
- **Left:** no report and no notes exist. Check against the job's line in ROADMAP (it also asks for Sri Lanka). Type check clean, tests not run. The Thai texts have had no cultural check. HANDOVER and ROADMAP text still to write.

### J44 Small arts, and J45 토정비결
- **Branch:** `wip-integ4`.
- **Done:** moles, unlucky ages, เลข ๗ ตัว, the Maya day, and the Korean New Year book with 144 verses.
- **Left:** `thai/check-j44.md` is finished and **none of it is applied**.
- **Decisions:** no new tabs. 토정비결 has no monthly verses (added after 1945). Mole lines on early death, poverty or women's virtue are left out.

### J46 Communication expert
- Not started. Waits for the content jobs and J48. Reads every page in both languages as someone who knows none of the arts.

### J47 UX and UI experts
- Not started. Only if the communication expert finds the design in the way. Two different agents, one for UX and one for UI, who decide together with the communication expert.
- For their list: on a phone the "ดูศาสตร์ไหน" button shows only an eye and the current choice, but texts tell people to press it by name.

### J48 The Thai version
- **Review done, fixes not applied** (only the 26 most disrespectful lines in Places to pray went live, in #170). Apply after the content jobs, to old and new text together.
- **Files:** `thai/guide.md` (the rules, version 3), then `findings-culture.md`, `findings-language.md`, `findings-genz.md`, `findings-geny.md`. Find rows by their "now" text; line numbers have moved.
- **Settled wording:** สมพงษ์ to ดวงคู่, ปีข้างหน้า to ดวง 12 เดือน, ส่งออก to เอาดวงไปถาม AI, ดวงฮินดู to ดวงอินเดีย, ปรับ to เปลี่ยนตัวเลือก, แตะ to กด. The name finder's Thai text quotes the ปรับ button, so change both.
- **Still in the app:** ไท่ส่วย in `sections/signs/undo.ts` and `sections/pray/`; Western years in Thai Bazi and Saju ranges; ย่าโม has the kind `spirit-shrine` and should be `royal-shrine`.
- **Facts to check against a source:** which part of the body a relic is, the ten-years line in `thailandCentral.ts`, the rule on alcohol on holy days, and เจ้าแม่ทับทิม's tree.

`check-j28.md`, `check-j33.md` and `check-j35.md` are applied and live. They are here for reference.

## Before the fourth batch goes live
- ROADMAP, HANDOVER and the update history aren't written for it. The text for each job is in `jobs/` (ROADMAP line, then HANDOVER section).
- Run the whole suite after the merges. On `wip-integ4`, before the newer commits, all parts passed except the tests below.

## The slow Good days test
- **No fix was written.** `src/golden/gooddays-together.test.ts`, "any", takes about 20 seconds alone, the same before and after the fourth batch. The limit is 30 seconds, so it fails when other work runs beside it. It passes alone.
- The speed tests `slots-westjap.test.ts` and `slots-thaivedic.test.ts` also fail only on a busy machine. Alone, `slots-westjap` takes about 0.3 seconds, the same as before; `slots-thaivedic` passed in a later run with fewer tests.
- If CI fails on the first one, split it into parts or make the search faster. Don't skip it.

## Decisions made in the chat that aren't in ROADMAP
- All dates in Thai are in พ.ศ.; ค.ศ. is only for history abroad, and labelled.
- Dreams of rape, suicide or miscarriage show helplines and no reading.
- One belief notice a page, not one per item.
- แผ่เมตตา is printed without "อะหัง อะนีโฆ โหมิ", which five of eight sources leave out; a note gives the line.
- Nine Star Ki calls the month star's own direction "best" (audit E5). No job covers this yet.

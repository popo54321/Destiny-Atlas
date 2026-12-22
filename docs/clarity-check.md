# Handover: the newcomer read of every page (J46, then J47)

Written 22 December 2026, about 15:00 Bangkok time, when Po moved the work to Claude Code. The rewriting is done, on the branch **`claude/clarity`**. None of it is live.

## What Po asked for

A communication expert who makes sure everyone can understand every page, and a user experience (UX) and a visual design (UI) expert to work with them if the design turns out to be in the way (22 December 2026). The standing rule behind it, in Po's words: "Nothing will just be jargon, everything need to be able to understand for everyone who use it."

## What is on the branch

Four readers went through every page in English and Thai as someone who knows none of the arts, and rewrote what they couldn't follow: about 1,300 lines in 195 files. Examples:

- "Mercury sits in เดช" is now "the colour of Mercury, your planet for this".
- "Day Master: 甲, yang Wood / Strength: Weak (49% support)" is now "Your own element: Wood / How strong that element is: Weak, so you do best with support".
- "Keep the five precepts" is now "Keep the five Buddhist rules (no killing, stealing, cheating on a partner, lying or alcohol)".
- "Download all / Load from file" is now "Save people to a file / Open people from a file".

It already holds everything in #183. The type check and the linter are clean. The full test run gave 30 failures out of 2,030, every one a saved copy of page or export text (`src/golden`, `src/reading/snapshot.test.ts`, `src/export/worker/worker.test.ts`). They fail because the words changed, but nobody has read those differences yet.

## What is left, in order

1. Merge `main` into the branch, with the year setting (J53) in it if that went first. Both touch `src/app/words.th.ts`, `src/arts/bazi/ChartView.tsx`, `src/arts/ninestar/plainView.ts`, `src/arts/numerology/words.th.ts` and `src/arts/ziwei/ZiweiView.tsx`. Keep the new words from this branch and the year helpers from the other.
2. Read through the whole difference once (`git diff origin/main -- src ':!*.txt'`). Look for a changed meaning. The readers added a few explanations from general knowledge, such as the one-door "Maha-Ut" chapel and rooster and pig days being one day in twelve: check those or take them out.
3. Update the saved texts: `npx vitest run src/golden src/reading --update` (put `--update` last), then read the difference. Text written for an AI chat (`src/golden/export.test.ts`) should change only where a shared sentence did.
4. Delete `src/zz-dump.test.tsx`. It is a tool, not a test: it writes every page's text to a folder so that a reader can go through it. Keep it until J47 and J54 are done if it helps, but not on `main`.
5. The usual: ROADMAP, an entry in `src/install/changelog.ts` in both languages, full tests, pull request, merge.

## Design problems the readers found (this is J47's list)

Po has said yes to design changes that come out of this check. Most useful first:

1. **Full reading:** the chart tables come before the plain reading. Put the reading first.
2. **Places to pray:** "What do you want to ask for?" is hidden behind the Adjust button. Show those buttons above the list. Each of the 172 cards also carries a whole paragraph: show the first sentence.
3. **Good days:** ten open cards of 13 hours each. Fold the hours.
4. **Birth details:** the birth-time options are all open, though most people can skip them. Fold them. "Which tradition do you follow most?" also looks like the "What to see" question: show it only when Combine is on.
5. **Header:** the button shows only an eye and the choice, while pages call it "What to see". Add the label.
6. **Year ahead:** up to nine arts a month, with the Hindu text repeating for months. Say it once.
7. **One rating, several names** (challenging, demanding, takes extra effort, needs care). Use one set.
8. **Today, "Why?":** the reasons for each hour still use the arts' own terms. Good days has a plain set of words that can be used here.
9. **Calendar, Chinese dates:** 廿三 can't be read by most people. Show 11.23, as the Korean calendar does.
10. **Everything** is one very long reading page. Add links that jump to each culture.
11. **Places to pray:** many steps start at "Light incense". Add a short "First time at a temple?" box for each kind of place.
12. **Smaller ones:** Festivals' "Today" button shows only one of two festivals; Moles is hidden in a third tab under Signs; the clash year page shows its advice even when your animal is clear; the "Using your elements" guide sits far from the line it explains; Western months say what is happening but not what to do.

## Bugs they found, not fixed

- "Copy for Claude" is in English on the Thai page.
- The same art is called Vedic, Hindu and Indian in English. Pick one (Thai already uses ดวงอินเดีย everywhere).
- Your birthday starts the Thai day at sunrise, and Lucky numbers says 06:00.
- The Korean Saju birth time defaults to the clock, but its note says the sun is usual.
- An hour can say "lucky star: good for…" and still be rated Fair, because it clashes with the birth year. The advice doesn't mention the clash.

# Roadmap: Destiny Atlas

Updated 22 December 2026, Bangkok time. This is the to-do list. Work from the top down: the first step that is not ticked is the next job. `HANDOVER.md` explains how the app is built; this file says what to do next.

## How to pick this up in a new chat

1. Open a new Claude Code session (or Claude Duet task) with the repository `popo54321/Destiny-Atlas` attached.
2. Say: "Read ROADMAP.md and HANDOVER.md, then do job J<number>" (see the job board below), or "carry on from the first open job".
3. After each step, tick it here (`[x]`), add one line on what was done and the pull request number, and merge that change with the work, so this file is always up to date.

Po has given full authority to decide details and keep going until everything is done, and wants a short progress report after each step. Ask Po first only for anything that costs money, reaches other people, or needs a Po-only action such as a GitHub setting or a signing key.

## Job board (17 December 2026, redesign jobs added 21 December 2026, J22–J45 added 22 December 2026)

This is the project's pipeline: the remaining work, split into separate jobs, each done in its own chat. The table says which jobs can start now and what each of the rest is waiting for. The details under it say what to build in each job.

| Job | What | Where | Needs first | Status |
|---|---|---|---|---|
| J16 | Redesign: choose what to see (an art, a culture, a family or all), for the whole app | `main` | Nothing | Done (#154) |
| J17 | Redesign: bottom bar and slim header | `main` | J16 (done) | Done (#156) |
| J18 | Redesign: Today and Year ahead, answer first | `main` | J16 (done) | Done (#157) |
| J19 | Redesign: Calendar month grid with traditional dates | `main` | J16 (done) | Done (#158) |
| J20 | Redesign: the other pages, your choice and answer first | `main` | J17 and J18 (done) | Done (#161) |
| J21 | Redesign: a computer layout of its own | `main` | J17 (done) | Done (#160) |
| J1 | Charms: stones and gems | `main` | Po's yes on the first list of stones (given 17 December 2026: all 34) | Done (#149) |
| J2 | Charms: make your own lucky bracelet | `main` | J1 (done); the redesign first (done) | Done (#165) |
| J3 | Places to pray: add Po's research | `main` | Po's Deep Research file | Done (#128) |
| J4 | Dream meanings (ทำนายฝัน) | `main` | Nothing | Done (#146) |
| J5 | Signs and everyday beliefs (ลางบอกเหตุ) | `main` | Nothing | Done (#150) |
| J6 | Lucky names and numbers (ชื่อมงคล เบอร์มงคล ทะเบียนรถ) | `main` | Nothing | Done (#145) |
| J7 | Home (บ้านมงคล) | `main` | Nothing (compass link added by J9) | Done (#148) |
| J8 | Festivals and offerings | `main` | Nothing | Done (#147) |
| J9 | Feng shui compass (羅盤) | `main` | The redesign first (done) | Done (#164) |
| J10 | Faster long exports | `main` | The redesign first (done) | Done (#166) |
| J11 | Tidy old notes | `main` | The redesign first (done) | Done (#163) |
| J12 | Make Holy Moo the live app | `next` → `main` | Po's word (given 17 December 2026) | Done (#129) |
| J13 | Buttons inside the art pages | either | Po's decision (given 17 December 2026: Holy Moo look) | Done (#132) |
| J14 | Check on a real phone | Po | Po's phone; best after J12 | Done (#152) |
| J15 | Your year in plain words: month grid, element guide, Print my year | `main` | Nothing | Done (#125) |
| J22 | One choice, one answer: Home, Today and every card agree, and only the chosen arts show | `main` | Nothing | Taken, 22 December 2026 |
| J23 | Japanese lucky days on Japan’s own calendar (before 6 February 2027) | `main` | Nothing | Done (#171) |
| J24 | Feng shui: read older homes by the period running now | `main` | Nothing | Taken, 22 December 2026 |
| J25 | Good days you can rely on | `main` | Nothing | Taken, 22 December 2026 |
| J26 | Smaller wrong answers in the arts | `main` | Po’s answers on rising signs abroad and the useful element | Taken, 22 December 2026 |
| J27 | Names, phone numbers and plates: one correct checker | `main` | Po’s answer on the 08/06/09 prefix | Done (#171) |
| J28 | ปีชง and your birth animal’s year (before 6 February 2027) | `main` | Nothing | Done (#171) |
| J29 | Your birthday: Buddha image, prayer and birth-year pagoda | `main` | Nothing | Done (#171) |
| J30 | Home: a “Your day” card, and what to do when the app says avoid | `main` | J22 | Open |
| J31 | Dreams: a search that understands people, and about 60 more dreams | `main` | Nothing | Done (#171) |
| J32 | Dreams: what happened in it, after a bad dream, and a private diary | `main` | J31 | Open |
| J33 | Rebuild the bracelet maker | `main` | Po’s answer on precious gems | Open |
| J34 | Charm finder: real เครื่องราง by wish and tradition | `main` | Po’s answer on กุมารทอง and ปลัดขิก | Open |
| J35 | Chants, and a private list of vows | `main` | Nothing | Open |
| J36 | Year ahead for every art | `main` | J22 | Open |
| J37 | Readings by subject: love, work, money, health, family | `main` | Nothing | Open |
| J38 | A wedding day for two, and fuller Compatibility | `main` | J25 | Open |
| J39 | Festivals and holy days: Korean, Chinese shrine days, more Hindu, Thai and Western | `main` | Nothing | Open |
| J40 | Reminders, share cards and a lucky wallpaper | `main` | Po’s answer on which reminders and pictures | Open |
| J41 | Name finder | `main` | J27; Po’s answer on suggesting names | Open |
| J42 | Your home: put your rooms on the plan, a condo path, and Indian Vastu | `main` | J24; Po’s answer on condos | Open |
| J43 | Places to pray: fuller entries, deity search, more countries | `main` | J22 | Open |
| J44 | Small arts to add: moles, เลข ๗ ตัว, unlucky ages (เบญจเพส, 厄年), Mayan day sign | `main` | Po’s yes on moles | Open |
| J45 | Korea’s New Year fortune book (토정비결), worked out from the birth date | `main` | Nothing | Open |
| J46 | A communication expert checks that everyone can understand every page | `main` | J22 to J45 | Waiting for J22 to J45 |
| J47 | A user experience (UX) expert and a separate visual design (UI) expert work with the communication expert | `main` | J46, if its expert finds the design in the way | Waiting for J46 |
| J48 | A Thai cultural expert, a modern Thai language expert, and Gen Z and late Gen Y readers go through all the Thai together, and it is all fixed | `main` | Review now; fixes after J22 to J45 | Taken, 22 December 2026 |

Po, 21 December 2026: the redesign comes first, so its jobs (J16–J21) sit at the top of the table and the other open jobs wait until it is done. The numbers stay as they were, because older pull requests and notes refer to them.

Status is one of: **Open** (anyone can take it), **Taken, <date>** (a chat is working on it), **Waiting for …**, or **Done (#<pull request>)**. The number of jobs marked Taken is the number of chats working on the project right now.

**How to take a job**

1. In a new chat, say: "Read ROADMAP.md and HANDOVER.md, then do job J<number>." If Po names no job, take the first one marked Open.
2. Claim it before anything else: set its status to "Taken, <date>" and push that one-line change on its own in a small pull request into `main`. Another chat then won't take the same job. Don't take a job that is Taken, Done or Waiting.
3. Work on a branch of your own, `claude/<job-name>`, made from `main`. Open a draft pull request into `main`, wait for the "build" check, then squash-merge. The push to `main` deploys the app. (Until 17 December 2026 some jobs went to the test branch `next`; it is retired, so every job is on `main`.)
4. Before merging, run these checks: `npm test`, `npm run lint` (0 warnings) and `npm run build`. Run every text a person reads through the writing skills (CLAUDE.md).
5. When the job is done, set its status to "Done (#<pull request>)" in the same pull request as the work. Change any job that was waiting only for this one to Open.
6. Finish with this reply to Po, filled in from the table as it now stands:

   > **Done:** J<n>, <what it did in one line> (#<pull request>).
   > **Can start now:** the Open jobs, by number and name.
   > **Still waiting:** each Waiting job and what it waits for.
   > **Left:** <how many> of 48 jobs not done.

Several chats can work at once. Two section jobs can both touch `src/sections/registry.ts`, `src/sections/planned/index.tsx` and the home page, so merge `main` into your branch just before you merge.

**New sections (J1–J8)**

- **J1 Charms: stones and gems.** Po hasn't yet chosen which stones come first, so start by proposing a first list to Po and wait for a yes. Suggested list: about 30 of the stones best known in Thai, Chinese and Western crystal beliefs, such as rose quartz, amethyst, citrine, tiger's eye, jade, black obsidian, the nine gems of นพรัตน์, and the colour and stone for each birth weekday. Then fill `src/sections/charms/data.ts`. For each stone give what each tradition says it brings, which zodiac sign, weekday or element it goes with, how to care for it and how to cleanse it, and its sources, keeping belief apart from fact as the places did. The section's types, page, filters and empty state are already built (HANDOVER "Sections on next").
- **J2 Charms: make your own lucky bracelet.** Do this after J1. Write a step-by-step guide that picks stones and colours from the person's chart (the app already works out lucky colours and elements, step 8c), with metric bead sizes and lengths, and what each tradition says about which wrist and when to wear it.
  - Done (#165), 21 December 2026. "Make a bracelet" on Charms opens on one card: a bracelet for the person chosen in the header, with up to three stones from the J1 list (each in a different colour, tap one to open it), a picture of the bead ring, how many beads of what size and how long it comes to, and which wrist. The stones come from the lucky colours each chosen tradition gives the chart (J16: only the traditions in "What to see"); a colour any of them says to avoid is left out, and a colour an art gives for the bracelet's purpose counts double. Under Adjust: what it is for, the wrist in centimetres, the bead size (4, 6, 8 or 10 mm) and a close (+1 cm) or loose (+2 cm) fit. Folded: eight steps to make it with this person's numbers, which wrist and when in each tradition, and why these stones (each tradition's colours, what was left out). 13 sources, all opened: Perles & Co and Fire Mountain Gems for the sizes and steps; Crystals.com (Western); Sanook, Cheewajit, PPTV and a Thai seller's Lemon8 post (Thai); UpToGo (Chinese pixiu, left wrist); The Daily Jagran, Wikipedia's Kautuka and Drik Panchang (Hindu); All About (Japanese). Left out because no source we could open says it: a Korean custom, a Japanese day to start wearing, and a cord thickness (HANDOVER "Make your own lucky bracelet").
- **J3 Places to pray: add Po's research.** Done (#128), 17 December 2026, from Po's Deep Research file "Sacred Prayer Sites Across Asia" (251 places). Every source page the file cites was opened again; a place went in only if its own source names it and says what people ask for there.
  - 68 new places, so 133 in all: 23 in Bangkok and the centre (`thailandCentral.ts`), 17 in the east (`thailandEast.ts`), 15 in the north, Isan and the south (`thailandRegions.ts`), 13 in Vietnam, Singapore, Indonesia, China, Hong Kong, Macau, Taiwan, Japan and Korea (`asiaMore.ts`). Macau is a new country. One of the 68, Wat Khao Mai Daeng in Sriracha (blessing land deeds for sale), comes from a 2023 Pattaya Mail report rather than the file.
  - Three new topics: house and land, visas and going abroad, and charm and being liked (เมตตามหานิยม). Ten Bangkok temples and shrines now list visas, from two New Step pages for work-and-travel students.
  - 40 of the old places gained the file's sources and a street address, and the map link now searches for the address when there is no checked position. The CentralWorld shrine now says that some guides call its figure Sadashiva and point to Empire Tower for the Trimurti.
  - Left out, for a later pass if Po wants: 139 places in the file whose pages don't name them or don't say what people ask for (mostly sights such as Borobudur or the White Temple, listed only for "merit"); the house-and-land places that only a Pantip thread names (Wat Saket's city navel, Guan Yu at Khlong San, Chao Pho Khao Yai on Ko Si Chang, the Erawan Museum), because Pantip couldn't be opened from here; and exact map positions, which the file doesn't give (only Angkor Wat, which was left out).
- **J4 Dream meanings (ทำนายฝัน).** Done (#146), 17 December 2026. 53 common dreams (`src/sections/dreams/`, page `src/pages/dreams/`), each with what the Thai dream pages, the Chinese Duke of Zhou's dream book (周公解夢, Wikisource) and Miller's Ten Thousand Dreams Interpreted (1901, Project Gutenberg) say, a plain-words summary, and the Thai lucky numbers, every set labelled with the page it comes from (Thairath, PPTV, Amarin TV). The Chinese lines are quoted word for word, and a test checks their shape. The Thai pages rarely name a book (none ties a dream to ตำราพรหมชาติ), so each reading names its page. A search box (English or Thai), a group filter and a folded note on the time of night a dream comes. Header tab after Places to pray; the cow has a new dream pose.
- **J5 Signs and everyday beliefs (ลางบอกเหตุ).** Done (#150). 51 everyday signs in four groups (the body, animals, the home, things not to do), each with what Thai, Chinese, Japanese, Korean, Indian and Western beliefs say and whether it is a good or bad sign, plus 22 ways to undo bad luck. Every sign has a source whose link was opened; signs with no source were left out. The eye twitch has the Thai clock-time table and the Chinese two-hour table. Signs has a header button after Places to pray.
- **J6 Lucky names and numbers (ชื่อมงคล เบอร์มงคล ทะเบียนรถ).** Done (#145), 17 December 2026: a page with a birth-day picker and three parts. Name: every Thai letter against the ทักษา of the birth day, bad-luck letters first, the first letter, the name's number and a table of letters to choose from. Phone: digit sum, the six pairs of the last seven digits, and the birth day's bad-luck digit (Thairath's list). Plate: digits only and letters plus digits (Wongnai's two ways), and the owner's bad-luck digit and letters. It reuses the numerology art's tables (HANDOVER "Lucky names and numbers"). The original brief:
  - Check a name's letters against the ทักษา for the birth weekday. The Thai art already knows the weekday.
  - Score a phone number and a car number plate by the common Thai methods (the digit sum and the pairs of digits). Name the method each score comes from.
  - Everything runs in the browser.
- **J7 Home (บ้านมงคล).** Done (#148), 17 December 2026. The section is called "Lucky home" in English, because the header already has a "Home" button; the tab is `#house`, with a header button after Places to pray. It has 31 tips, each with what people believe, what to do, what to avoid, the practical side where there is one, and its sources (63 pages, each opened while writing):
  - 15 Thai: where to put the spirit house, looking after it, the grandparent spirits' shrine, setting one up or taking one down, the Buddha shelf, which way the house faces, which way to sleep, not sleeping under a beam, the first pillar, moving in, an odd number of stairs, lucky trees for each side, trees people avoid, a house at a T-junction, ground not to build on.
  - 16 Chinese feng shui, led by the Qing book 《陽宅三要》 (door, bedroom, stove): a road aimed at the door, a straight line through the house, stairs at the door, not seeing the stove from the door, a solid wall behind the stove, the sink and fridge apart from the stove, the bed head against a solid wall, feet not to the door, no mirror facing the bed, the toilet in the middle of the house, lid down and door shut, a house that suits you (Eight Mansions), Flying Stars, square plots and missing corners, sharp corners.
  - At the top: "Your good directions" for the person chosen in the header, from the Flying Stars art's own Eight Mansions working, with what to use each direction for, and a button to the Flying Stars house chart; and "Moving day", which opens Good days on House-warming. Tips about the first pillar, moving in, the stove and the bed open Good days on their own purpose.
  - Left out because no source could be opened for them: which way stairs should not face, trees right next to a spirit house, a toilet on the floor above the stove or the Buddha shelf, and the claim that the Buddha lay with his head to the south.
- **J8 Festivals and offerings.** Done (#147), 17 December 2026. 37 festivals: 9 Thai (Songkran, the five Buddhist days, Sart Thai, Kathin, Loy Krathong), 9 Chinese (as Thai Chinese families keep them, from the shopping and offering days of New Year to the Vegetarian Festival), 8 Hindu and 10 Japanese. Each says when it falls in everyday words, what it is for, what to offer, what people do and what to be careful about, with sources (all links opened). The dates are worked out for any year from 1889 to 2238: the Thai lunar calendar, the Chinese lunar calendar and solar terms, the Hindu lunar calendar for New Delhi by the almanac rules (checked against timeanddate.com's tables for 2021–2031, all eight festivals match), and Japan's fixed dates. 13 festivals have "Open Good days" buttons that start a search for the right purpose in the days around the festival (cleaning before New Year, ordination before the rains retreat, gold before Diwali, the grave visit at Qingming and Higan).

**Other jobs on `main`**

- **J9 Feng shui compass (羅盤).** This is step 13's compass item: read the direction from the phone's compass, give a house reading with the Flying Stars, and let the user type the direction in by hand. See step 13 below for the full description. When it is built, link it from Lucky home: the line "A compass inside this app is coming later" (`dirHowToFace` in `src/pages/house/words.ts` and `words.th.ts`) and the "Your good directions" card in `src/pages/house/Directions.tsx`.
  - Done (#164), 21 December 2026. A Feng shui compass page under More, after Lucky home (`#compass`; `src/sections/compass/`, `src/pages/compass/`). "Start the compass" reads the phone's own compass through the browser (iPhone asks permission first, from the tap; Android needs none), and the luopan ring turns with the phone. Where there is no compass (a computer), permission is refused, or the phone gives no north, the page says so in plain words and opens "Type the direction in": compass degrees, or one of the 24 directions. Under Adjust: whether the reading is taken in the front doorway looking out (the facing direction) or with the back to the door looking in (the sitting direction), and the year the home was built or moved into. The answer card says which way the front and back face, the best part of the house for the front door and a desk, the best for bedrooms, the part to keep quiet, the layout's name, and whether the house suits the person chosen in the header; "Save to my homes" puts it in the Flying Stars house chart on Readings. "Why?" holds the art's star chart (tap a square) and the full house reading. Folds explain how to hold the phone, front and back, the 24 directions and when the compass reads wrong (metal, magnets, steel frames, a figure of eight). Every reading comes from the Flying Stars art's own code. Lucky home's line now points to the compass, with a "Use the compass" button (HANDOVER "Feng shui compass").
- **J10 Faster long exports.** A 10-year export with every art and Good days takes about 3½ minutes on a fast computer, and some steps stop the page for up to 7 seconds. Move the export into a Web Worker, so the page never stops, and add a Cancel button. Measure 1 year and 10 years before and after, using the timing method in the #121 description.
  - Done (#166), 21 December 2026. The export runs in Web Workers (`src/export/worker/`): up to four at once, each art as one job and the Good days months shared out in blocks, so the page never stops, and the parts are joined in the old order, so the document is the same to the byte (the golden export files are unchanged and are now also made through workers in the tests). Cancel replaces Stop, a line under the progress bar says the export runs in the background, and leaving the page cancels it. If no worker can start, the export runs in the page as before. The preview shows the first 300,000 characters; Copy and Download keep the whole text. Timings for Po with all nine arts and Good days, on the 4-core cloud computer it was built on (slower than the one in #121): 1 year went from 35 s (with the page stopped for up to 9.8 s at a time) to 13 s with 3 workers and 11 s with 4; 10 years from 354 s (stops up to 13.2 s) to 121 s and 93 s, with the page never stopping more than 0.08 s in the measurement. Measured in Node: before, the steps one by one; after, the built worker file in Node worker threads (HANDOVER "Faster long exports"). About 82% of the time is Good days, and each January takes six times as long as other months because of `lunar-typescript` recomputing lunar years; a fix there is left for later.
- **J15 Your year in plain words** (Po asked, 17 December 2026, after seeing an advert for a printed personal year planner). Three parts: on the Calendar, a "For you, in plain words" month grid with a theme word, a one-line tip and a clash mark on every day; on Readings, a "Using your elements" card (colours, directions, places, objects and work for each helpful element, and what to use less); on Year ahead, a "Print my year" button that puts the year outlook, the element guide and the 12 month grids into one page to print or save as a PDF.
- **J11 Tidy old notes.** `docs/architecture.md` still lists fortune telling and herbs as planned. Mark it as history, or update it, and check HANDOVER for anything else that is out of date.
  - Done (#163), 21 December 2026. `docs/architecture.md` now opens with a note that it is a record of the step 12 review, with what was dropped later (fortune telling, the step 13 sections such as herbs, the header row of tabs). HANDOVER has a new "History" part (before "Picking this up") holding the retired test version (`next`), how Holy Moo was first planned, and what came out of `next` (fortune telling and herbs). "Future plan" points to this job board, "Ideas for more arts" lists only what isn't built, "Sections on next" and "Holy Moo look and mascot" no longer say "on `next`", the notes about header buttons now name the More page, the "Left for later" notes from J16 to J20 say what was done since, the test count is 1,293, the storage keys are 37, and moved file paths (Year ahead, Compatibility, their tests) are fixed. README describes the bottom bar, the seven sections and the current folders; `docs/claude-export.md` matches the code (Start of Spring, luck pillar by date). No app code changed.

**From the masters' audit (J22–J45, 22 December 2026)**

Po asked for a master of each art to go through the whole app and say what is missing. The 13 reports, and the list of faults that were checked a second time, are in `docs/audit-2026-12/`. Open the reports named after each job before starting it: they give the file and line, the rule and the sources. J22 to J27 fix wrong answers, so they come first. J23 and J28 have a date: the Goat year starts on 6 February 2027.

Po, 22 December 2026: "Walk by yourself and complete the whole process for me." One chat is doing all of J22 to J45, several at a time, so other chats should leave them alone. Decisions taken for Po, any of which can be changed later:

- Bracelets use affordable stones in place of ruby, emerald, diamond and sapphire. กุมารทอง and ปลัดขิก are explained with safety notes, with no human remains and no love-binding spells.
- Moles are added as a lookup. Face and palm reading, tarot, temple fortune sticks, lottery numbers and caesarean timing stay out. 토정비결 is allowed, because it is worked out from the birth date and nothing is cast.
- The bad-luck digit isn't counted in a phone number's 06, 08 or 09. The app may suggest names, for babies and adults.
- Older homes are read by the year built, and a condo's front is its balcony or largest window.
- ปีชง shows the Thai and Chinese lists side by side where they differ.
- Wallpapers use the app's own drawings, with no deities. Every reminder is off until the person turns it on.
- Saju's useful element goes by strength first; climate leads only when the chart lacks that balance. Thai rising signs for births in Thailand don't change.

- **J22 One choice, one answer.** The Home line ignores "What to see" (`TodayLine.tsx`). Other arts show when one is chosen: "Who does what", lucky colours, life periods, the stones list. With one art, the headline can say Good above a card that says Mixed. Year ahead comes up empty for feng shui, for many Korean charts and for Thai with no birth time. Places to pray filters by country, so "Indian" shows none and "Chinese" two. (All reports.)
- **J23 Japanese lucky days.** Use Japan's lunar months for 六曜 and 不成就日, and the day a solar term falls on for 一粒万倍日 and 天赦日. Fix the tilt palace when the year and month stars match. (`japanese.md`)
- **J24 Feng shui by the current period.** The chart stays with the building; how strong each star is follows the period since 2024. Add the Grand Duke's side to the building warnings, and stop one card giving two answers for a room or a direction. (`fengshui.md`)
- **J25 Good days you can rely on.** Bazi: rule out 破日, respect 餘事勿取, and make "best time" agree with the hour ratings. Zi Wei and numerology: some people never get a good hour or day. Vedic: good hours must stop when a bad star or lunar day begins. Thai: one answer for a day that is both วันธงชัย and วันโลกาวินาศ. Balance the ratings: Zi Wei calls 88% of months good, Saju 47% of years demanding. (`bazi.md`, `ziwei.md`, `numbers.md`, `vedic.md`, `thai.md`, `korean.md`)
- **J26 Smaller wrong answers.** Thai rising sign for births far from Thailand, the yearly ทักษา centre and the lunar mansion number; the Saju useful element; Lilith, return dates and ties in the Western reading; Hindu colours that are both lucky and to avoid; Bazi's Sword pattern and stars. (each art's report)
- **J27 Names, phones and plates.** Read +66 as 0, weigh the pairs above the total, count plate digits as the source does, correct total 32, and use one checker in both places. Add อายตนะ 6, house numbers and bank accounts. (`numbers.md`)
- **J28 ปีชง.** Your birth animal against the year, who clashes and how much in the Thai and Chinese lists, what people do about it, and which temples to visit. (`whole-app.md`, `bazi.md`, `pray-festivals.md`)
- **J29 Your birthday.** พระประจำวันเกิด with its prayer, กำลังวัน, and the birth-year pagoda; the app has 5 of the 12. (`thai.md`, `pray-festivals.md`)
- **J30 Home.** Verdict, colour to wear, colour to skip, next good hour and any holy day. Wherever the app says avoid: the next good time, a way to undo bad luck, a place to pray. (`whole-app.md`)
- **J31 Dream search.** Match whole words, drop filler such as ฝันว่า, best match first. Of 180 dreams typed the way people type, 37% found a right answer. Start with ex, cheating, being chased, exam and crash. (`dreams-signs.md`)
- **J32 Dreams in depth.** Choices within a dream, the night and hour it came, แก้ฝัน, a diary kept on the phone, and Korean, Japanese and Indian meanings. (`dreams-signs.md`, `korean.md`)
- **J33 Bracelet.** The birth-weekday stone first, affordable stones in place of diamond and ruby, no pairs a tradition forbids, swap a stone, keep the choices when a stone is opened. (`charms.md`)
- **J34 Charm finder.** 35 to 40 charms: ตะกรุด, นางกวัก, ท้าวเวสสุวรรณ, pixiu, omamori, daruma, 부적, rudraksha and others, each with meaning, first use, care and taboos, and a guide to buying safely. (`charms.md`)
- **J35 Chants and vows.** Thai text, how to say it, meaning and rounds; and a private list of vows with due dates. (`pray-festivals.md`)
- **J36 Year ahead for every art.** Ratings from arts that give none, month-by-month Saju, Sade Sati, dated Western transits, a feng shui year, layered Zi Wei timing. (each art's report)
- **J37 Readings by subject.** Each art answers love, work, money, health and family, and ends with one thing to do. Go art by art; Thai first. (each art's report)
- **J38 Wedding day for two.** Good days for both people at once, opened from Compatibility; fuller matching in each art. (`whole-app.md`, `bazi.md`, `vedic.md`)
- **J39 Festivals and holy days.** Korean has none. Chinese deity birthdays, 初一 and 十五, Ekadashi, ไหว้ครู, solstices. Holy days on Today, and calendar files. (`pray-festivals.md`, `korean.md`, `vedic.md`, `western.md`)
- **J40 Reminders and pictures.** Android notifications and calendar files with alarms; a picture to share and a phone wallpaper, drawn on the phone. Needs a new Android version. (`whole-app.md`, `charms.md`)
- **J41 Name finder.** Thai names with their meanings that suit the birth day; later, naming by birth star and Chinese strokes. (`numbers.md`, `vedic.md`)
- **J42 Your home.** Mark the door, bed, desk and stove; compare a condo's balcony with its entrance; Vastu, and Japan's 鬼門. (`fengshui.md`, `vedic.md`, `japanese.md`)
- **J43 Places to pray.** Replace the general text, say how to give thanks, search by deity, and add India, Nepal, Sri Lanka and Korea. (`pray-festivals.md`)
- **J44 Small arts.** Moles as a lookup inside Signs, เลข ๗ ตัว (needs no birth time), unlucky ages, the Mayan day sign. (`whole-app.md`, `dreams-signs.md`, `thai.md`, `japanese.md`)

**The clarity check (J46–J47, Po asked 22 December 2026)**

- **J46 Communication expert.** Once the content jobs are done, one agent reads every page in English and Thai as someone who knows nothing about any of the arts, and rewrites whatever they couldn't follow. The detailed readings and the arts' own words stay for people who know the art or want the depth, one tap away from the plain version.
- **J47 UX and UI experts.** If the communication expert finds the design in the way, two more agents join, one for how the app works (UX) and a different one for how it looks (UI). The three of them talk to each other and decide together. Po has already said yes to design changes that come out of this.

- **J48 The Thai version.** Po asked on 22 December 2026 for two experts, one in Thai culture and one in modern Thai, to work together on weird or inappropriate Thai, and for all of it to be fixed. Po then added a Gen Z reader and a late Gen Y reader to check the choice of words. The four of them read what is there now and write a style guide the other jobs follow; once the new content is in, they fix the old and new text together. Thai can mix in everyday English words (CLAUDE.md "Writing").

**Redesign for phones and computers (J16–J21)**

Po asked on 21 December 2026 for a simpler phone design: the app felt big, crowded and hard to find your way around. Measured on an iPhone 13 screen (844 pixels tall) on that day: the header takes about a quarter of the screen, only 3 or 4 of the 15 tabs fit in its sideways strip, and the pages run long: Today about 25 screens, Year ahead 28, Charms 12, Readings 11, Compatibility 9. Today has a purpose list, a place list, an awake-hours box and 10 tradition buttons above the reading.

What stays: the Holy Moo colours, the cow, each art's own look inside its sections, and every reading and calculation. What changes is the layout and the way round the app. Po's decisions, 21 December 2026:

- One choice decides what every page shows, and it works at every level: one art (only that art), one culture (only that culture's arts), one family (that family's cultures) or All (everything). The six cultures are Thai, Chinese, Japanese, Korean, Indian and Western; the three families are East Asian, Indian and Thai, and Western.
- The combined verdict ("4 of 6 traditions agree") shows only when the person turns on "Combine the arts" and more than one art is in the choice. Otherwise each art speaks for itself, with no combined line.
- The computer gets a layout of its own (J21), so the app is easy to use on every screen.
- Calendar days show the short traditional date (๕ค่ำ, 初五); the plain-words version goes in the panel that opens when you tap the day.

Measure each page's height on an iPhone 13 screen before and after, and put the numbers in the pull request.

- **J16 Choose what to see, for the whole app.** One saved choice, asked once on first launch (Thai language starts on Thai; English asks) and changed from a small pill in the header. The picker has four levels: All; a family; a culture; a single art (Bazi, Zi Wei, Flying Stars, Nine Star Ki, Saju, Thai, Vedic, Western astrology, numerology). Every page shows only what is chosen: Today, Readings, Year ahead, Compatibility, Good days, Calendar, Export, and the sections (Charms, Places to pray, Dreams, Signs, Lucky home, Festivals, Names), which filter to it with a "Show all" button. When a choice holds several arts, each culture's main art comes first and the rest sit under "More from this tradition" (for Chinese: Bazi, then Zi Wei, Flying Stars and Nine Star Ki). Numerology counts under Western (Pythagorean, Chaldean); the Readings page also shows it under Thai (เลขศาสตร์), but nowhere else, so a Thai choice gives one answer. A "Combine the arts" switch, off by default and shown only when more than one art is chosen, turns on the combined verdict on Today, Good days, the Calendar's day panel, Year ahead and Compatibility; it uses the step 8f rules on the chosen arts only. The setting "Which tradition do you follow most?" (`bazi.tradition.v1`) stays for settling splits. Keep the old storage keys (`bazi.group.v1`, `bazi.goodDaysArt`, `bazi.tradition.v1`) working, so nobody's saved choice is lost.
- **J17 Bottom bar and slim header.** A bar fixed to the bottom of the screen with five buttons: Today; Me (Readings and Year ahead, as two tabs at the top); Calendar (with Good days folded in as "Find a good day for…"); Together (Compatibility); More (Charms, Places to pray, Dreams, Signs, Lucky home, Festivals, Names, About the arts, Birth details, Export, Settings). The header becomes one slim line: Holy Moo, the person's avatar (tap it to switch person) and the tradition pill. Language moves into a new Settings page. Old addresses such as `#chart` and `#gooddays` still open the right place. Leave room for the iPhone home bar and the Android gesture bar, and make Android's back button step back through screens rather than close the app. J21 does the computer layout.
- **J18 Today and Year ahead, answer first.** Today opens with one card: the verdict for the day, the best hours, and one thing to do. "Why?" opens the detail. The purpose, place and awake-hours choices move behind one "Adjust" button that opens a panel from the bottom, with sensible defaults so the answer shows at once. Aim for under 3 screens with everything closed. Year ahead opens with the year in one card, then 12 month cards to swipe or tap open. One main button per screen, fewer coloured pills, buttons at least 44 points (about 1 cm) tall.
  - Done (#157), 21 December 2026. Today: the day's choices sit behind "Adjust", which opens a panel from the bottom (`src/shared/sheet/`, for other pages to reuse); then one card with the verdict, what to do, right now and the next good stretch (or, with several arts and "Combine the arts" off, each art's own verdict and best time); "Why?" holds the topics, the hours of all the arts together and each art through the day; the lucky colours fold up. Year ahead: the start month and the arts behind "Adjust"; the year in one card (best and hardest months and the month strip, or each art's good and hard months when not combined; the next date to note; Print my year); then 12 months closed to one line each, to tap open; the dates to note and how to read the marks fold up. Tap to open was chosen over swiping, so nothing scrolls sideways (HANDOVER "Answer first").
- **J19 Calendar month grid with traditional dates.** A real seven-column month grid on phones, weeks starting on Sunday as now. Each day shows the normal date large, the chosen tradition's date small under it, and a dot for a good or bad day; festivals from the Festivals section show as a small label. Tapping a day opens a panel with the day's reading and the traditional date in plain words. When the choice holds more than one culture, a small "Dates from" choice above the grid picks whose date to show, listing only the cultures in the choice; for a single art it is that art's culture. Most of the dates are already worked out in the app: Thai `thaiMonth` (`src/arts/thai/thaiDays.ts`), Chinese and Korean `lunarDate` and `koreanMonth` (`src/arts/saju/almanac.ts`), Indian `panchangMonth` (`src/arts/vedic/panchang.ts`).
  - Thai: waxing or waning day (๕ค่ำ), the month name on its first day, and วันพระ marked.
  - Chinese: the lunar day (初五), the month on 初一, and 初一, 十五 and the solar terms marked.
  - Korean: the 음력 lunar day, with Korean names.
  - Japanese: the 六曜 day (大安, 仏滅 and the rest), which Japanese wall calendars print, with the old-calendar date in the panel. 六曜 is new code, worked out from the Chinese lunar date.
  - Indian: the tithi (Shukla 5 and so on), with Ekadashi, full moon and new moon marked.
  - Western: a moon phase icon, with full and new moon marked.
- **J20 The other pages, your choice and answer first.** Bring Readings, Compatibility, Good days and the sections into the J17 layout and J18's answer-first pattern: one card that answers the question, the rest behind a tap. Check every page fits a phone with no sideways scrolling, in English and Thai, in the browser, the iPhone home-screen app and the Android app.
  - Done (#161), 21 December 2026. Every page's choices sit behind "Adjust", which opens the bottom panel from J18 (`src/shared/answer/`). Readings: one card of main results per culture, each art's full reading behind "Full reading", lucky colours, elements and life periods folded at the foot, and Everything opens on all the readings at a glance with the catalogue folded. Compatibility: one card with the verdict, each art's score and the first thing to do; "Why?" holds the rest. Good days: one card with the best three days; every day and its reasons fold up. The sections: filters behind Adjust, with a line saying how many show (HANDOVER "The other pages, answer first").

- **J21 A computer layout of its own.** From about 1024 pixels wide, a design made for a big screen instead of the phone layout stretched. A sidebar on the left with the same five places as the phone's bottom bar and the More items listed under them, the person and the choice of what to see at its top. Pages use the width: the Calendar's month grid with the day panel open beside it rather than over it; Today's answer card beside the hours and the detail; Readings and Compatibility in two columns. Text lines stay at a readable width (about 70 characters). Keyboard use: Tab reaches everything, Esc closes panels, the arrow keys move between days on the Calendar. Tablets between about 700 and 1024 pixels get the phone layout with wider cards. Check it in the browser on a computer, and that the phone and Android layouts are unchanged.
  - Done (#160), 21 December 2026. `src/app/layout.ts` picks the layout from the width (phone, tablet from 700 px, computer from 1024 px; a phone asking for the desktop site stays a phone), and the wide styles hang on a class on `.app`, so nothing changes below 1024 px. The sidebar (`src/app/SideBar.tsx`) has Holy Moo, the person, "What to see", the five places and the More items. Today puts its answer beside the hours with "Why?" open; the Calendar keeps the day panel beside the month (today open at the start). Readings and Compatibility get two columns from `src/app/wide.css` alone, keyed on `main.page-read`, `main.page-match`, `.page-body`, `.card` and `.art-section`, so J20 can rebuild their insides. Not looked at on a real screen before merging, because no browser ran where it was built (HANDOVER "A computer layout of its own").

**Waiting on Po (don't start these without Po's word)**

- **J12 Make Holy Moo the live app.** When Po says so, `next` replaces `main` (HANDOVER "Test version (next)"). Rename the Android app's label to Holy Moo without changing its package id `io.github.popo54321.destinyatlas`, and make a new signed release.
- **J13 Buttons inside the art pages.** Done (#132), 17 December 2026. Po chose the Holy Moo look, so every button and choice chip inside an art's section is now a berry pink pill like the rest of the app. The art's frame, headings and cards keep its own style.
- **J14 Check on a real phone.** Po installs the web app and the Android app and checks them on their own phone. Done (#152), 21 December 2026: Po checked both on a real phone and said they work.

## Where things stand

- **Now (17 December 2026, evening): Holy Moo is the live app** at https://popo54321.github.io/Destiny-Atlas/ (deploys on every push to `main`). The Android app is called Holy Moo too (release `android-v2`, same package id).
- 17 December 2026, at Po's request ("I want it to be proper app"): the Android app is rebuilt as a real Capacitor app, like Money Tracking, with no browser bar, offline from the first launch, and its own updates without reinstalling. Version 2.0.0, release `android-v2.0.0` (#138). Po's rule since then: every change works and updates on both the web app and the Android app.
- 17 December 2026, Po: Holy Moo is settled, so all work is on `main` from now on. The test branch `next`, its workflow (`next.yml`) and the /next/ address are retired, and every job on the board is a `main` job (#137).
- Done on 17 December 2026: J15 your year in plain words (#125), J3 places to pray from Po's research (#128), J12 Holy Moo goes live (#129), J13 Holy Moo look for the buttons inside the arts (#132). Also at Po's request: every calendar week starts on Sunday, and each art's calendar has Previous / Next month buttons (#131).
- 17 December 2026, at Po's request: an "App and updates" card at the bottom of the home page, like Money Tracking's and Tally's, with the Android download, the Android download page, the iPhone web app, the version, Check for a new version and Update history (#136). The Android download used to show only in an Android browser.
- 17 December 2026: J4 dream meanings is live, a real section in place of its placeholder (#146).
- Po's rule from 17 December 2026: every pull request updates this file too (CLAUDE.md, "Keep the roadmap up to date").
- 17 December 2026: J8 festivals and offerings is a real section with 37 festivals and their dates for any year, and links to Good days (#147). It has a home tile but no header button, like the planned sections.
- 17 December 2026: J6 lucky names and numbers is a real section (#145): check a Thai name against the birth day's ทักษา, and score a phone number or a car plate, each check naming its method. It opens from its home tile and `#names`, with no header button. The same pull request fixes the reading snapshot test, which built the Thai chart with the real date instead of its fixed one and so began failing on 21 December 2026.
- 17 December 2026: J7 Lucky home (บ้านมงคล) is built: 31 Thai and Chinese tips for the home, the person's good directions, and links to the Flying Stars house chart and Good days (#148).
- 21 December 2026: J5 signs and everyday beliefs is a real section with 51 sourced signs and 22 ways to undo bad luck, and a header button after Dream meanings (#150). Places to pray and Signs now share the topic buttons. The same pull request fixes the reading snapshot test, which used the real date for the Thai chart and so broke `main`'s build on 21 December.
- 21 December 2026: J1 charms is filled in with 34 stones (#149): the nine gems of นพรัตน์, six stones of Thai and Chinese belief (jade, ไหมทอง, black obsidian, tiger's eye, black onyx, red coral) and 19 Western crystals. Each says what each tradition believes it brings (and that nothing is proven), what the stone is, which birth weekday, planet or birth month it goes with, how to wear it, look after it and cleanse it, what to watch out for, and its sources. Two things the sources changed from the list Po approved: in the Thai sources โกเมน is the gem of Rahu and เพทาย stands where Mars is (not Tuesday and Rahu), and no source says Thais wear ไหมทอง for money, so the entry doesn't say so.
- 21 December 2026, at Po's request: a round "Back to the top" button on phones once the page is scrolled down, and the home-screen web app now keeps the phone layout when the phone's "desktop site" setting would show the computer layout (#149, HANDOVER "Back to the top").
- 21 December 2026: J6 and J7 merged into `main` after J5 and J1, so both are live (#145, #148). With Lucky home built, no placeholder sections are left, so the planned-section code (`src/sections/planned/`, `src/pages/planned/`) is gone; the home page still draws a placeholder tile if a section is marked `placeholder: true`.
- 21 December 2026: J14 done. Po checked the web app and the Android app on a real phone, and both work (#152).
- 21 December 2026, at Po's request: five redesign jobs added to the board, J16 to J20, for a simpler phone layout: one tradition for the whole app, a bottom bar, answer-first pages and a calendar grid with traditional dates (#153).
- 21 December 2026, Po's follow-up: J16 is now a choice at any level (one art, a culture, a family or all), the combined verdict shows only when "Combine the arts" is on, and J21 adds a computer layout of its own (#153).
- 21 December 2026, Po: the redesign goes first. J16–J21 are at the top of the board, and J2, J9, J10 and J11 wait until the redesign is done (#153).
- 21 December 2026: J16 done (#154). A "What to see" button in the header picks everything, a family, a culture or one art, and every page shows only that. The combined verdict shows only when "Combine the arts" is on. Thai readers start on Thai; English readers are asked once. On a phone, Today for a Thai reader went from about 25 screens to 7, Year ahead from 28 to 5, Compatibility from 9 to 2 (HANDOVER "What to see").
- 21 December 2026, Po: the rest of the jobs run in one Claude Duet task, several at a time where they don't overlap. J17, J18 and J19 are taken together; the J2 claim in #151 is left open until J2 starts.
- 21 December 2026: J17 done (#156). A bar at the bottom of the screen with five buttons: Today, Me (Readings and Year ahead as two tabs at the top), Calendar (with "Find a good day for…"), Together and More (every other section, and a new Settings page with the language). The header is one slim line: Holy Moo, the person's avatar (tap to switch person) and "What to see". Old addresses such as `#chart` and `#gooddays` still open the right page, and Android's back button goes back one screen at a time (HANDOVER "Bottom bar and slim header").
- 21 December 2026: J18 done (#157). Today and Year ahead open on one card that answers; the choices sit behind an "Adjust" button that opens a panel from the bottom, and the detail is one tap away ("Why?" on Today, each month on Year ahead). The bottom panel closes with Android's back button too. On a phone, with everything closed, Today for "Everything, combined" is about 1 to 1.5 screens and Year ahead about 2 (estimated from the layout, HANDOVER "Answer first").
- 21 December 2026: J19 done (#158). The Calendar opens on a seven-column month grid, weeks from Sunday. Each day shows its date, the chosen tradition's date in small type under it (ขึ้น๕ค่ำ, 初五, 11.5, 大安, Shukla 5 or the Moon's shape), a dot for a good or hard day, and a festival's name from the Festivals section. When the choice of what to see holds more than one culture, a "Dates from" choice above the grid picks whose dates to show, and the dots come from that culture's main art unless "Combine the arts" is on. Tapping a day opens a panel from the bottom with the date in plain words in each calendar, the day's festivals and the day's reading. The Chinese almanac's day words, clash marks and best days now show only when Chinese is in the choice (HANDOVER "Calendar month grid with traditional dates").
- 21 December 2026: J20 done (#161). Readings, Compatibility, Good days and the sections open on one card that answers, with their choices behind an "Adjust" button that opens a panel from the bottom and the rest one tap away. Readings no longer opens every art in full: for a Thai reader it went from roughly 10 phone screens to about 1.5, Compatibility from 9 to about 1, Good days from about 4 to 1 (estimated from the layout, HANDOVER "The other pages, answer first").
- 21 December 2026: J21 done (#160). From 1024 pixels wide the app has a computer layout of its own: a sidebar on the left with the person, "What to see", the five places and every More item; Today's answer card beside the hours and "Why?"; the Calendar's day panel beside the month, with the arrow keys moving from day to day and Esc closing it; Readings and Compatibility in two columns; lines of text at about 70 characters. "Skip to the page" is the first Tab. Phones, phones asking for the desktop site and the Android phone app keep the phone layout, and tablets (700 to 1024 pixels) get the phone layout too (HANDOVER "A computer layout of its own").
- 21 December 2026: the redesign (J16–J21) is finished, so J2, J9, J10 and J11 can start.
- 21 December 2026: J9 done (#164). A feng shui compass under More: the phone's compass (or a direction typed in) gives which way the house faces, and the Flying Stars art reads the house from it: the best parts for the front door and for bedrooms, the part to keep quiet, and whether it suits you. Lucky home links to it (HANDOVER "Feng shui compass").
- 21 December 2026: J10 done (#166). Long exports run in the background in Web Workers, several at once, with a Cancel button: a 10-year export with every art and Good days went from about 6 minutes to about 1½ to 2 on the cloud computer it was measured on, and the page no longer stops for seconds at a time. The document is unchanged to the byte (HANDOVER "Faster long exports").
- 21 December 2026: J2 done (#165). Charms' "Make a bracelet" now builds a lucky bracelet for the person: stones picked from the lucky colours their chart gives in the chosen traditions, with colours to avoid left out, a picture of the bead ring, the bead count and length for their wrist and bead size, the steps to make it, and which wrist and when in each tradition, with sources (HANDOVER "Make your own lucky bracelet").
- 21 December 2026: J11 done (#163). The project notes are up to date with the redesign: HANDOVER has a "History" part for the retired test version and the first Holy Moo plan, `docs/architecture.md` is marked as a record, and README describes the app as it is now.
- 22 December 2026, Po: a master of each art went through the whole app and reported what is wrong and what to add (#167). The reports are in `docs/audit-2026-12/`, and 23 jobs came out of them, J22 to J44, No app code changed.
- 22 December 2026, Po gave the word to do them all, and J45 was added.
- 22 December 2026, Po asked for a communication expert, with UX and UI experts if needed, once the content is in: J46 and J47.
- 22 December 2026, Po asked: the Thai app now says เช็กอัปเดต and เวอร์ชัน where it said เช็กรุ่นใหม่ and รุ่น, which sounded like a new phone model (#169).
- 22 December 2026, J48 begun (#170): Po's rules on Thai wording are in CLAUDE.md (English words in Thai letters, no slang at all). The Thai cultural expert's review is in, with 146 lines to change besides the repeated patterns. The 26 most disrespectful ones in Places to pray (kings, Buddha images, monks, gods, แม่นาค) are fixed now; the rest waits for the new content. Decided: one belief notice per page is enough, and the charms page keeps its name because real charms come with J34.
- 22 December 2026, first batch from the audit (#171): J23, J27, J28, J29 and J31 are done.
  - J23, Japanese lucky days: they now follow Japan's own calendar, so 六曜 and the lucky days match what Japanese calendars print (checked for every day of 2025, 2026 and 2027). Added more almanac days, a warning when a trip's direction is bad for the month or year, the missing tilt reading for people whose birth year and month stars match, the main reason first in Good days, and plain words under the kanji on the month page.
  - J27: Lucky names and numbers now gives the right answer for +66 numbers, plates and names with นาย or นางสาว in front, checks house numbers and bank accounts too, says what to change, and puts several names, numbers or plates in order. The numerology reading uses the same checker.
  - J28 and J29: two new pages under More and on the home page. "Clash year (ปีชง)" says whether your birth animal clashes with any year, on the Thai list and the Chinese list side by side, what people do about it, which temples they go to and what to be careful with; it opens on the Year of the Goat, 2570 (2027), from 6 February. "Your birthday" gives the Buddha image of your weekday of birth, its story, the prayer with the sounds in English letters, how many times to say it, your colour and your birth-year chedi. Places to pray gained the seven missing birth-year chedis (all twelve are there now) and three more temples for a clash year.
  - J31: **Dreams: a search that understands people, and 72 more dreams.** You can type a whole sentence, in English or Thai, with a spelling slip, and the right dream comes up. On the 180 searches from the audit it finds 98% (before: 37%). Forty new searches it had never seen: 93%. There are now 125 dreams: ex, being chased, car crash, exam, lost phone and so on. When we have nothing, the page says so and offers close dreams. Dreams of being hurt or wanting to die get a kind word and helpline numbers, with no reading. The Signs page has the same search box. Diary, remedies and other countries are J32.
- Left: 22 of 48 jobs.
- Repository renamed from `Bazi-and-I-Ching-Reading` to `Destiny-Atlas` by Po on 15 December 2026. The build uses relative paths (`base: './'`), so the new address works with no change. Saved people stay in the browser under keys that start with `bazi.`; never rename those keys.
- 16 December 2026: every step up to 12 is done (last: #115). Step 7 and 11's Android app is out (`android-v1`), and step 12's rebuild is finished (#94–#113). Only step 13 is open, and it waits for Po to say go. On `next` (16 December 2026): fortune telling removed, three sections prepared and waiting for content (herbs and remedies, charms, places to pray), five more as placeholders. Herbs and remedies filled in on `next` the same day (44 herbs, 12 remedies; then 68 herbs and 22 remedies after the European folk herbs), then places to pray (65 places, by topic); charms still wait for content. `main`'s combined arts (step 8f) and its fortune-telling removal were merged into `next` the same day. Next: ask Po which stones come first.
- 17 December 2026: herbs and remedies scrapped on `next` at Po's request ("I want it to be 100% สายมู"), so the test version is only about fortune and faith: Destiny, Charms, Places to pray and the five planned sections.
- Merged and live (as of #33): nine arts (Bazi, Zi Wei Dou Shu, Flying Stars, Nine Star Ki, Korean Saju, Thai, Vedic, Western astrology, numerology) grouped by culture with "Read together"; a calendar per art; Good days for every art with rated time slots per art, grouped by culture, and a waking-hours switch; Plum Blossom I Ching; Export tab for Claude; a plain-English mode on every reading; a theme per art across the whole page; a lock on each saved person; every page fits a phone screen.

## Steps

### 1. Finish the work already built on branch `claude/atlas-home` (commit `b2e2cca`): merged

Done in #35 (15 December 2026). It held:

- the rename to **Destiny Atlas** (title, header, favicon, README, HANDOVER), tagline "Your chart and your good days, from six traditions";
- the first tab as an old pulp-adventure map with a compass, each culture a place to tap (`src/pages/home/AtlasHome.tsx`, `atlas.css`); "Oracle Isle" opens the Fortune telling tab;
- Good days: the "Days to search" box can now be emptied and retyped (it used to stick at 0, which Po reported with a screenshot);
- Good days: sorted by best score first, then by date, with a "Sort by" choice;
- Thai and Chinese translation added to the future plan in HANDOVER section 6;
- empty placeholder pages for Today, Year ahead and Compatibility (their tabs are hidden with `ready: false` in `src/App.tsx` until built), and a Fortune telling tab that holds Plum Blossom for now.

To do:
- [x] Merge `main` into the branch, run `npm test`, `npm run lint` (0 warnings) and `npm run build`: 611 tests pass.
- [x] Open a draft pull request (Before / After / How), wait for the "build" check, squash-merge: #35.
- [x] Check the map page and Good days at phone width on the live site (done in step 9).

### 2. Today page: merged

- [x] Opens on today for the "me" person: good and poor times across every art, with a marker for right now, built from the Good days time slots that already exist. Show its tab (`ready: true`) and make it reachable from the map. Done in #36: see HANDOVER "Today 今日".

### 3. Install as a phone app that works offline: merged

- [x] Web app manifest, icons, and a service worker that caches the built files, so it can be added to a phone home screen, opens full screen and works with no connection. Add an "Install" button that uses the browser's install prompt where the browser offers one, and short steps for iPhone (Share, then Add to Home Screen). Done in #37: see HANDOVER "Install as an app, offline". Check on a real phone in step 9.

### 3b. More purposes in Good days "What for" (Po asked, 15 December 2026)

- [x] (#38) Add as many purposes as the arts' own day-choosing books cover, as detailed as possible (for example: proposal, wedding banquet, bridal bed, house-warming, ground-breaking, roof beam, opening a door or gate, kitchen and stove, signing a lease, buying a car, collecting debts, applying for a loan, hiring staff, resigning, surgery, dental work, starting medicine, cosmetic work, cutting a baby's hair, naming a baby, travel by air or sea, emigrating, exams, enrolment, ordination and merit-making, buying gold or jewellery, starting a diet or training, first day of a project, product launch online, posting a big announcement, court hearing, burial and cremation). Map each to the Chinese almanac terms (宜 and 忌), the Thai, Japanese, Korean, Hindu and Western rules and the Zi Wei palace, so every art judges it its own way. Group the list into sections in the menu.

### 4. Year ahead: merged (#40)

- [x] A plain-English outlook for the next 12 months, month by month, combining Bazi luck and yearly pillars, the Vedic dasha periods and Western planet cycles (returns and big transits), and other arts where they give a year view.

### 5. Compatibility: built

- [x] Compare two saved people in each art (Bazi, Saju, Nine Star Ki, Zi Wei, Thai, Vedic matching, Western synastry, numerology), for a partner or a business match, with a plain-English summary. Done in #43: all nine arts (feng shui's Gua match added), see HANDOVER "Compatibility 合婚".

### 5b. Each art's own way of counting the birth time (Po asked, 15 December 2026): built

- [x] Sun time and the 23:00 rule used to be set once for Bazi, and Korean Saju and Zi Wei silently followed them. Now Korean Saju and Zi Wei each have their own choice of both, set to "same as Bazi" by default. Thai has its own choice of when the birth day starts: 06:00 (the textbook rule, the default), sunrise at the birth place, or midnight. Western, Hindu, Nine Star Ki, feng shui and numerology have nothing to choose, and the form says why. Done in #43: see HANDOVER "How each art counts the birth time".

### 5c. About the arts page (Po asked, 15 December 2026): built

- [x] A tab with one long article per art (the nine chart arts and the I Ching), switched with buttons: history, what people use it for, how it works, schools, limits, what the app does for it, words to know and further reading. Also in this round: the Year ahead "Theme" mark became "Not rated", with a key to all the marks (#44). See HANDOVER "About the arts".

### 6. Add good days to a phone calendar: built

- [x] From Good days and Today, download chosen days and times as an `.ics` file that a phone calendar can open. Good days has a tick on each day, "Download ticked days" and "Download the best 10", each event covering the day's best time or the whole day; Today adds the good stretches still ahead. See HANDOVER "Calendar files".

### 7. Android install button and a downloadable APK (Po asked): done (#114, #115)

Po decided on 15 December 2026: the APK waits until after step 12, together with step 11. Do the APK bullet below and step 11 as the very last work.

- [x] Step 3's install button covers Android in Chrome (Chrome's own install prompt), with written steps for other Android browsers; Samsung Internet's steps added 15 December 2026.
- [x] (After step 12.) The web app wrapped as a Trusted Web Activity with Bubblewrap, built in GitHub Actions (`.github/workflows/android.yml`) and put on a GitHub release, with a "Download for Android" link in the app and the "install unknown apps" note next to it. Until Po adds the signing key, each build is a test build on the prerelease "Android test build". See HANDOVER "Android app".
- [x] Po added the two secrets on 16 December 2026. The first real release, `android-v1`, was built and signed with Po's key (#114), and the button now gives the real app (`REAL_APK_RELEASED` is `true`).

### 8. Fortune telling tab: more Plum Blossom methods and other arts (Po asked)

Po's words: there are many ways to form the trigrams in Plum Blossom, even from things around you, and wants "the deep root of this art"; also other fortune-telling arts in the same tab, now called Fortune telling.

- [x] More Plum Blossom casting methods, each with its source (done: a sign you notice with its direction, a count of things or sounds, a word or name; see HANDOVER "Plum Blossom casting methods"): from what you see or hear around you (外應: an object, colour, direction, animal or person mapped to a trigram by the 八卦類象 lists), by counting sounds, by the strokes or characters of a word or name, by a person's position or direction, by the time a question arrives (already built) and by numbers (already built).
- [x] Other arts in the same tab (built: 六爻, 小六壬 and 大六壬 on the Fortune telling page). Po chose (15 December 2026): 六爻 three-coin casting with 納甲, 小六壬 finger reckoning, and 大六壬 (the big one, build it last). Po did not pick fortune sticks, Tarot or 測字.
  - [x] 六爻 three coins (see HANDOVER "六爻 three coins")
  - [x] 小六壬 finger reckoning (see HANDOVER "小六壬 finger reckoning")
  - [x] 大六壬 (see HANDOVER "大六壬 Great Six Ren")
- [x] Removed (16 December 2026). Po asked: "Just remove fortune telling even in production page." The Fortune telling tab, its four arts and the I Ching article are gone from the live app; `#fortune` and `#iching` open the atlas (the home page on `next`). See HANDOVER "Fortune telling removed".

### 8b. Refine the wording of the whole app (Po asked, 15 December 2026)

- [x] Go over every English text in the app (readings, plain-English mode, notes under each art, Good days reasons, help) with the write-like-a-human-english skill: cut filler and inflated words, keep the facts and the arts' own terms.
- [x] Go over every Thai text the same way with the write-like-a-human-thai skill (Thai labels, purposes, Thai art notes). Do this again for the Thai translation in step 10.
- Done in seven parts, one per area of the app: about 120 strings changed in 38 files. The existing Thai labels already read naturally, so none changed. One fact was also fixed: 天赦日 comes round several times a year, so it is no longer called "the best day of the year".

### 8c. Lucky colours and numbers, and a clearer Today page (Po asked, 16 December 2026)

- [x] Today: lucky colours and numbers for each occasion today (the Thai day chart from ทักษา, the Chinese day against your chart, the Hindu weekday colour).
- [x] Readings: a "Lucky colours and numbers" page for the person, art by art (Thai ทักษา, Chinese five elements, Hindu house lords, Western ruling planets, Nine Star Ki, numerology). Arts with no such tradition are left out. Po dropped lucky clothing materials: colours and numbers only.
- [x] Today: under each art, what its hours are good for; and a filter to show only the arts chosen.
- [x] Today's colours and numbers worked out for the person in every art (Thai ทักษา against today's planet, Chinese element, Hindu house lords, numerology personal day), with the general chart only when no one is chosen (Po asked, 16 December 2026, #71).
- [x] Calendar: tap any day in any art's calendar to read it the way the Today tab reads today (how good the day is, every art's hours with the filter, lucky colours and numbers), under the calendar's own day detail, with a Close button (Po asked, 16 December 2026). See HANDOVER "Today 今日".

### 8d. Long life periods for every art that has them (Po asked, 16 December 2026)

Bazi 大運, Saju 대운, Zi Wei 大限, the Hindu dashas, numerology's pinnacles and challenges, and Western progressions are already in the readings.

- [x] Thai: ดาวเสวยอายุ (มหาทักษา), the planet ruling each stretch of life from birth (Sun 6 years, Moon 15, Mars 8, Mercury 17, Saturn 10, Jupiter 19, Rahu 12, Venus 21, 108 years in all). The Thai chart card now shows the planet now, the years it covers and the next one, with all eight on a bar (#93). The old start on branch `claude/life-periods-thai-ninestar` is folded in, so that branch can go.
- [x] Nine Star Ki: where the person stands in the 9-year cycle (which square their star sits in each year, with the good years and the resting years), as a 9-year strip on the Nine Star chart card (#93).
- [x] A "Life periods" view that lines up every art's long periods side by side for the person: a "Life periods" button on the Readings page, beside "Lucky colours and numbers", with a timeline that slides sideways and a list of where the person is now in each art (#93).
- [x] Also on the readings page (16 December 2026): culture and art buttons now filter instead of jumping down a long page, the Saju and Zi Wei birth-time choices name their rules and mark each art's usual one, and Thai is the default language (#70).

### 8e. Po's asks on 16 December 2026 (do these next, in this order)

- [x] Readings crash "Cannot read properties of undefined (reading 'name')": a name with only vowels or only consonants gave a name number of 0 (#73).
- [x] Compatibility: more kinds of bond (coworker or boss, friends, parent and child, brothers and sisters, next to partner and business) and fuller advice: what works, what to watch with a tip for each, and who does what in the relationship (#74).
- [x] Year ahead: a filter to choose which arts show (#75).
- [x] Plain words, part 1: the chart page (four pillars grid, ten-year periods, year table) leads with everyday words, and the terms sit in small type or under "Details" (#76). Po's rule, also in CLAUDE.md: "Nothing will just be jargon, everything need to be able to understand for everyone who use it."
- [x] Plain words, part 2 (#78, #79, #80, #82, #83, #84, #85, #86, #87, #88, #89): go through every other page the same way, one PR per page: Readings (each art's detail mode), Calendar (day cells and day detail: officer, Na Yin, spirits, 黃道/黑道 hours), Good days, Today, Year ahead, Compatibility (art cards), Fortune telling, About the arts, Birth details. Every label, table cell and note must make sense to someone who knows nothing about the art. Keep the art's own terms only as small notes, tooltips or under a "Details" toggle. Thai is the default language, so check the Thai first.
- [x] Calendar: a "Reset to defaults" button that puts the year and month back to today, the time zone back to the device's, the 23:00 rule back to "the next day" and the chart box back to empty (your saved chart). The settings live in `bazi-calendar-settings` (keep the key) and the 23:00 rule in `bazi.shared.v1`. (#90)
- [x] Good days: let the "Times for" box search any town, with the same place search as Birth details, so the hours come out in that town's time zone (today it offers only Bangkok and the birth place). (#90)
- [x] (#92) Good days: modern purposes with the best hours, as their own group in "What for": gaming, ranked matches and tournaments, a competition, taking on a challenge, opening a gacha or loot box, buying lottery or lucky draw tickets, posting content, starting a stream or a channel, a first date from an app, buying collectibles or trading cards, launching a side hustle. Map each to the nearest almanac terms so every art judges it its own way.

### 8f. How the arts are combined (Po asked, 16 December 2026)

- [x] Each art scores each topic (work, money, love, health, travel, study, home and family; for a match: talking, money, family, passion and overall). The arts are grouped into four traditions (Chinese, Korean, Thai and Indian, Western), and the traditions are combined with double weight for those known for the purpose and for the user's own tradition. Results are Very good, Good, Mixed, Split or Avoid with "N of M traditions agree"; a firm rule always shows, and caps a topic at Mixed when two traditions (or the user's own) give one. A split is settled by the user's own tradition, or shown side by side with the nearest agreed day and "Follow …" buttons. On Today, Good days, the Calendar's day panel, Year ahead and Compatibility, plus the setting "Which tradition do you follow most?" (`bazi.tradition.v1`) and the article "How we combine the arts". The old net rules are gone (`core/agree`, HANDOVER "How the arts are combined"). Calibrated on every day of 2027 so that good days still turn up: a tradition with no view is left out of the average, firm rules cap only when two traditions (or the user's own) give one, and the nearest agreed day looks 60 days ahead.

### 9. Check everything at phone width on the live site

- [x] Every tab, every art, both on a narrow phone width and a tablet width.
- Done on 15 December 2026 with a script that opened every tab, every art pill and every calendar art on the live site at 390 px and 820 px (and 320 px for small phones), looking for anything wider than the screen and for page errors. There were no page errors. Six things ran off the right edge on a phone: the Bazi four-pillars table, the Thai, Indian and Western month grids, a long select on Export, a select on the finger-reckoning page, and the two-column cards on Readings at 320 px. All are fixed: grid columns can now shrink below their content, long words hyphenate, and selects never grow wider than their box. Installing on a real phone still needs Po's own phone.

### 10. Thai translation (Po asked): merged

- [x] Move every reading text into per-language text files, so rules and words are kept apart. This is the biggest job. Done in #56 to #65: each art and shared page has `words.ts` (English) and `words.th.ts` (Thai).
- [x] Thai ภาษาไทย for the whole app, plain-English mode included, with a language switch. Thai terms the Thai art already uses stay as they are. Done in #56 to #65. Export documents, calendar files and "Copy for Claude" text stay English, because an AI or another app reads them.
- [x] ~~Chinese 中文 beside it.~~ Po scrapped the Chinese translation on 15 December 2026.

### 11. Self-updating Android app (Po asked, 15 December 2026; after step 12, with step 7's APK): done (#114)

Po's words: it "just need to be able to auto update the way tally and money tracking is. But on install for the first time the button basically let you download the whole APK." Po also said it is not about getting around any Google check. Look at Po's Tally and money tracking apps for how they do it.

- [x] A "Download for Android" button that gives the full APK on first install (builds on step 7's APK and GitHub release). For now it gives the test build; it switches to the real app with step 7's last item.
- [x] After that, the app updates itself with no reinstall: the APK is a thin shell that opens the live site, and the service worker keeps the pages on the phone so it opens fast and works offline, fetching each new version when online.
- [x] Ask Po before the signing-key part, as in step 7. Po decided on 16 December 2026: two secrets (a PKCS12 keystore and its password), no second repository, and a thin address bar accepted. Adding the secrets is step 7's last item.

### 12. Rebuild the inside of the app to a clean structure (Po asked, 15 December 2026; the very last step): done (#94–#113)

Po's words: the app should "look the same, work the same", but the inside should be neat, with no technical debt, so that any software engineer would call it a masterpiece of coding, design and structure. Nothing a user sees or saves may change.

- [x] Review first and write the findings into HANDOVER before moving code (done: full review and the 22-PR plan in `docs/architecture.md`, summary in HANDOVER "Rebuild plan (step 12)"): how the folders are split, repeated code (each page has its own person picker, `safe` helper, date maths, Bangkok-time sums, tone words and `list` helper), the two `interactions` and `ganzhi` modules, mixed `.ts` import styles, files over about 500 lines, and the three ways arts are listed (`systems.ts`, `groups.ts`, `ART_NAMES`).
- [x] One registry per art: each art in one folder that exports its chart, reading, calendar, good-days scorer, year-ahead reader, compatibility reader and export, so adding an art means adding one folder (#96–#107; a test now checks that pages reach the arts only through the registry, PR 21).
- [x] Shared building blocks in one place: dates and time zones, the person hook (used by Good days, Today, Year ahead, Compatibility and Export), stores in `localStorage` (keys unchanged: 32 start with `bazi.` and one is `bazi-calendar-settings`), tones and grades, small text helpers. Now all in `src/core/` (#68–#95); 34 keys in the end, as `bazi.yearahead.v1` came later.
- [x] Words apart from rules, so it lines up with the translation work in step 10 (#112; PR 21 gave the words keys short, meaningful names).
- [x] (Golden files added in PR 0, #67: `src/golden/`.) Keep the behaviour fixed while moving code: before starting, save the output of every reading, calendar, Good days list, Year ahead, Compatibility and Export for Po and two other test people, and check after each move that nothing changed. Every existing test must still pass.
- [x] Do it in small pull requests, one area at a time, never one huge change (23 pull requests, #67–#112 and PR 21).
- [x] Leave room for step 13 (Po asked, 16 December 2026, done in #111). Arts sit under a top level of sections, so a new section such as spellcraft can be added later as one more folder plus one registry entry, with nothing else rewritten. The home page, the header tabs, the language words and the looks read their lists from that registry. Build only the structure here, not the new sections.

### 13. A wider app: Holy Moo (Po asked, 16 December 2026; later, after every step above)

Po wants the app to grow past birth charts and day charts into practice and belief. Finish the steps above first: this is not the priority.

- [x] Give the app a new name. Po chose **Holy Moo**, with a cow as its mascot (มู as in มูเตลู), on 16 December 2026; we found no app of that name. It replaces the working name "Magic is Real". The storage keys keep their `bazi.` start.
- [x] A test version to build it in: all of step 13 happens on the branch `next`, shown at https://popo54321.github.io/Destiny-Atlas/next/ with its own saved data, its own offline copy and a "Test version" badge, while `main` stays the live app. When Po says so, `next` replaces `main` (HANDOVER "Test version (next)").
- [x] The rename itself and the new look, on `next`: the name, the cow mascot, the page design, the web manifest and every text that says Destiny Atlas. Done 16 December 2026: Holy Moo everywhere the app names itself, a cartoon cow with a gold halo drawn in four poses, new icons drawn from it, a cream, pink and gold look with the Mitr font, and a home page where the cow gives today's luck and each section has its own tile. The chart section is now called Destiny (ดวงชะตา). Storage keys, file names and the Android app are unchanged (HANDOVER "Holy Moo look and mascot").
- [x] Ask Po which sections come first. Po's order (16 December 2026), which replaces the earlier list of spellcraft, witchcraft and pagan traditions:
  1. **The charts section that exists now** (birth charts, day charts, calendars, good days). Its name is still to choose.
  2. ~~**Potions and remedies**: herbs and plants from East to West and what each is good for, then traditional remedies made from them.~~ Scrapped on 17 December 2026 (see below).
  3. **Charms**: stones and gems, and how to make your own lucky bracelet or charm.
  4. **Places to pray**: which temple or shrine to visit to ask for what (love, work, money, health and so on), and how to pray there. Start with Thailand, then the rest of Asia.
- [x] Fortune telling (Plum Blossom, 六爻, 小六壬, 大六壬): Po found the readings too general without an online AI, and on 16 December 2026 said to scrap it. Removed on `next`: the tab, the page, the four arts, their article and golden files. `#fortune` and `#iching` open the home page; the storage keys and the people file did not change (HANDOVER "Sections on next"). `main` took it out the same day (step 8), and that removal was merged into `next`.
- [x] Each new section is one folder in `src/sections/` plus one line in `SECTIONS` (see HANDOVER "How to add a section"). It uses the same plain words as the rest of the app, names each tradition's own sources, and points out where a herb or remedy can be unsafe (pregnancy, medicines, allergies). Done for the three sections on 16 December 2026 (Po: "Just prepare section for everything we planned"): Herbs and remedies, Charms and Places to pray each have their tab, home tile, cow, data types, an empty-state page with filters, cards and an entry view, and their notice. They hold at most two checked sample entries each (turmeric and ginger, rose quartz, the Erawan Shrine) and wait for content (HANDOVER "Sections on next").
- [x] Five more sections as placeholders (Po asked, 16 December 2026: "Also the one you proposed to me. But mark it as place holder"): Dream meanings (ทำนายฝัน), Signs and everyday beliefs (ลางบอกเหตุ), Lucky names and numbers (ชื่อมงคล เบอร์มงคล ทะเบียนรถ), Home (บ้านมงคล) and Festivals and offerings. Each has a home tile under "Coming later" and a page saying "Planned, not started yet" and what it will hold, but no header tab and no content.
- [x] **Herbs and remedies filled in** (16 December 2026, Po: "just complete the herb section first then stop"): 44 herbs from Thailand to the Americas and 12 home remedies with metric amounts and steps. Each herb keeps what tradition uses it for apart from what studies show (`known`), with safety notes for pregnancy, medicines and allergies, and named sources only (NCCIH, MedlinePlus, EMA, Thailand's National List of Essential Medicines, the WHO monographs, the Chinese and Ayurvedic pharmacopoeias, Wikipedia for names and everyday use). The filters are now a search box and two drop-downs, and the places' country filter lists only countries that have places (HANDOVER "Sections on next").
- [x] **European folk herbs** (16 December 2026, Po: "Too many Asia but lack European green witch remedies and herb knowledge"): 24 hedgerow and cottage-garden herbs (yarrow, nettle, calendula, mugwort, dandelion, plantain, comfrey, hawthorn, dog rose, mullein, meadowsweet, burdock, marshmallow, vervain, rowan, bay, hops, lady's mantle, feverfew, juniper, linden, horsetail, wild garlic, angelica), elder now with elderflower, ten European folk remedies, and a "Folk beliefs" box (`lore`), now on 62 of the 68 herbs (Po: "Add folk beliefs for all the herbs too"). Europe now has 43 herbs and 13 remedies (HANDOVER "Sections on next").
- [x] **Places to pray filled in** (16 December 2026, Po: "Add ที่ขอพร. Focus on Thai + SEA + East Asia. Split by topic"): 65 temples and shrines, 38 in Thailand and 27 across South-East and East Asia, browsed by what you want to ask for (ten topics, from love to court cases) with the country as a second filter. Each has how to pray, offerings, dress and manners, a check-before-you-go note, a map link and the sources it was written from (HANDOVER "Sections on next").
- [x] **Herbs and remedies scrapped** (17 December 2026, Po: "I want it to be 100% สายมู and remove something like herb and remedies. Scrap it. Everything else keep."): the section, its tab, page, data, home tile and the cow's herbs pose are gone from `next`, so the test version is 100% สายมู, about fortune and faith only. An old `#herbs` link opens the home page; no storage key changed; everything else stays as it was (HANDOVER "Sections on next"). The two herbs steps above are kept as history.
- [x] Ask Po which stones come first, then add them to the charms' `data.ts` with their sources. Done 21 December 2026 (J1, #149): 34 stones.
- [x] A feng shui compass, like the 羅盤 (luopan) a ซินแส uses (Po asked, 16 December 2026). The phone's own compass reads which way the door or the house faces, and the app turns that into a house reading with the Flying Stars it already works out: the facing and sitting directions, the 24 mountains, and the house's star chart for its period. Point out that metal and magnets near the phone throw the reading off, and let the user type a direction in by hand when the phone has no compass. iPhone browsers ask permission before giving the direction. Done 21 December 2026 (J9, #164).
- [ ] Aim: the most complete app for spiritual beliefs and superstitions, built one section at a time.
- [x] A notice that the app is for entertainment only and cannot predict the future: in the footer of every page and on the map home (Po asked, 16 December 2026, #65). Keep it on every new section.

## Working rules (from HANDOVER section 4)

- One branch per change (`claude/<name>`), a draft pull request, wait for the "build" check, then squash-merge. Several branches at once can conflict in `src/App.tsx`; merge them one by one, merging `main` back in each time.
- `npm test`, `npm run lint` (must be 0 warnings) and `npm run build` must pass before merging.
- Plain British English; explain each term the first time it appears.
- Po's rule (15 December 2026): refine English text with the write-like-a-human-english skill and Thai text with the write-like-a-human-thai skill before merging. See CLAUDE.md.
- Everything runs in the browser: no server, no paid AI, no MCP connector.

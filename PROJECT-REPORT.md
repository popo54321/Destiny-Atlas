# Project report: Holy Moo (once Destiny-Atlas)

What was asked, decided, added, changed, removed and kept in this project, from the first day. **Update it in every pull request or push** (the rule is in `CLAUDE.md`). To catch up, read as far as "Complete log"; the log is for looking things up.

## What this project is

Holy Moo is a free web app and Android app about fortune and belief, in Thai and English. The repository was called Destiny-Atlas, an earlier name, until Po renamed it holy-moo in December 2026. "Moo" plays on มู, as in มูเตลู (belief in luck, charms and the unseen), and the mascot is a cow with a gold halo.

You give a birth date. The app then reads it through up to thirteen traditional arts, such as Chinese Bazi, Thai astrology, Korean Saju and Western astrology. It says how today looks, finds good days for a plan, looks at the year ahead and compares two people. It also holds charms, places to pray, dream meanings, festivals and other customs from around the world.

Some facts that shape everything else:

- **It runs on the person's own device.** There is no server and no paid AI. Birth details stay on the phone or computer (`HANDOVER.md`).
- **It works without internet after the first visit** (#224). Only updates, outside links and the full birth-town search need a connection.
- **It is entertainment.** Every page says it cannot predict the future (#65).
- **One person owns and directs it.** AI coding agents wrote almost all of the code and the pull requests, following the owner's requests.

It is built with Vite, React and TypeScript. The live site is https://popo54321.github.io/holy-moo/.

## Where it stands now

As of 24 December 2026:

- **Live:** the web app was last changed by #235 on 24 December.
- **Android:** version 2.2.0 came out on 23 December (release `android-v2.2.0`). It must be installed by hand once, over the old app. After that most updates arrive by themselves (#229, #138).
- **Contents:** thirteen arts, 25 short readings, and sections for charms, places, chants, dreams, signs, the home, festivals, numbers, a compass, reminders and wallpaper (`README.md`).
- **Work waiting:** none. The graphs and flags (#234) and the new front page (#235) went live on 24 December. Jobs J1 to J125 are done and the job board is empty (#230). Of 230, 224 were merged and 6 were closed without merging.
- **Old branches:** about 100 remain on GitHub. Most work was merged as single combined commits, so an old branch can look unmerged when its content is in. The half-built year setting and newcomer rewrite went in through #186 and #190.
- **Tests:** 3,723 automatic tests passed at #229.

**Known problems and limits** (from `ROADMAP.md` unless marked)

- Nobody has opened the app on a real phone since 21 December. Reminders, picture sharing, the compass, very large text, screen readers and the newest Android update are untested there (`docs/last-check.md`).
- No practitioner has checked the app's own scoring. No reader from the Burmese, Tibetan, Javanese, Balinese, Maya or smaller peoples has checked their texts.
- Thai lunar dates from 30 June 2030 to 7 July 2032 may be one day late. Two other sites disagree with the app, and neither side is proved right.
- Small known faults include Capricorn having two spellings in Thai, some terms without a language mark for screen readers, and Indian day times near the poles.

## Latest changes

Newest first. Every pull request or push adds an entry here, with what was asked, added, changed, removed and kept, the decisions and their reasons, and what was and wasn't checked.

### 2026-12-25: Only the chosen traditions in the drop-down, a question for new people, and the new address (#236)

- **Asked for:** "First of all I change repo name to holy-moo", and, with a picture of "Which tradition do you follow most?", "this part should only have drop down for the art you select instead of everything" (Po). Then: "for new user, shouldn't you also have next page ask them what arts to choose too after input their personal data?" and "just merge once everything is finish".
- **Added:** a second step on the welcome screen: which traditions to see. Any number can be ticked, or Everything. Before, only English readers were asked, on a card above the pages, and Thai readers started on Thai without a question.
- **Changed:** the drop-down lists only the traditions chosen in "What to see", and names only the chosen arts of each. This holds on Today, Good days, Year ahead and Birth details.
- **Changed:** every address in the app, the Android updater, the tests and the guides is now popo54321.github.io/holy-moo. Android's version is 2.2.1.
- **Removed:** the drop-down where one tradition is chosen, and its empty card on Birth details.
- **Kept:** the saved choice, the storage names, the APK's file name and key, and the old addresses in the log below (GitHub passes them on).
- **Decisions:**
  - A followed tradition that isn't among those chosen no longer counts, in reminders too. Otherwise a choice nobody can see would still change answers. It counts again when the tradition is chosen again.
  - With one tradition there is nothing to weigh it against, so the question is hidden. For someone who follows the only tradition they see, one strict rule now warns without holding the result at Mixed.
  - The new step lists whole traditions only. Single arts, customs and combining stay in "What to see", so the first minute stays short. Thai is ticked beforehand for Thai readers, as they started there until now.
  - People already using the app aren't asked again.
  - Android 2.2.1 raises `version` but not `minNativeVersion`, because the same files still run in 2.2.0.
- **Found:** the rename took the old web address away: it gives "not found". GitHub passes on old links to the repository and the APK, but not the site. Android 2.2.0 looks for updates at the old address, so it gets none until 2.2.1 is installed by hand.
- **Checked:** all the tests, with new ones for the drop-down, and the drop-down and the new step in a browser at phone and computer width, in both languages.
- **Not checked:** installing 2.2.1 over 2.2.0 on a real phone, and an iPhone home-screen app from the old address.

### 2026-12-24: A new front page (#235)

- **Asked for:** "how about new version of front page you suggested for me? Try make it and compare first" (Po).
- **Where it comes from:** the review of 22 December 2026 (`docs/audit-2026-12/whole-app.md`, part 4) called Home "a five-screen menu repeating the bottom bar and More". It suggested leading with a "Your day" card, then four or five tiles by need, and moving the install and update notes to Settings. The card was built in December (J30); the rest had not been.
- **Added:** five tiles by need (a big day, a worry, a dream, us two, my year ahead); the day's hours as a small graph on the "Your day" card.
- **Changed:** the list of every page is now small tiles with a picture and a name. The season card and the new-art card stand under the tiles by need.
- **Moved:** the "App and updates" card is on Settings only, where it also was before. A button at the foot of Home opens it there, and the install button is beside it.
- **Removed from Home:** the one-line descriptions under each page's name. Pages under More still have a description on the More page. Those of the seven main pages, such as Readings and Calendar, are no longer shown anywhere.
- **Kept:** everything on the "Your day" card, and a link to every page Home linked to before.
- **Decisions:**
  - The graph was not in the suggestion. It was added because Po thinks graphs help people with no background more than text.
  - In the graph the height says how good an hour is, so it can be read without telling the colours apart.
  - On 17 December Po asked for the "App and updates" card on Home. Moving it changes that, and Po was told so beside the comparison.
  - Po saw whole-page pictures and a preview, then chose "Put both live": this and the graphs and flags (#234) go live together.
- **Checked:** the automatic tests, the code check and the colour contrast check; the page in a browser at 320, 390 and 1,280 pixels wide in both languages; every link and line of the old page against the new one, for one sample person.
- **Not checked:** a real phone, and the Android app.

### 2026-12-24: Graphs, and green and red flags (#234)

- **Asked for:** ideas from two other astrology sites, astroanalysts.com and starsgetme.com, that a commenter had pointed to. Po: "Suggest first don't build right away since our app already mature". After the suggestions and a sketch: "Leave out your life so far. everything else sound good".
- **Added:** Life at a glance at the top of Readings (love, money, work, health and family as bars); green flags and red flags under it, with a picture to share; the twelve months as a graph on Year ahead. All three are in English and Thai.
- **Changed:** when the arts are not combined, Year ahead shows one art's graph at a time, with buttons to change art, above the list of every art's good and hard months. The first version replaced that list; it was put back when Po asked whether the new pages would "make us lost our detailed work".
- **Removed:** the strip of twelve coloured months on Year ahead. The graph says the same.
- **Kept:** every reading in full, below the new parts, and the marks themselves. The app works out nothing new: the bars and the graph draw the marks it already gave.
- **Decisions:**
  - Graphs first, because Po thinks people with no background understand a graph better than text.
  - Three levels and no percentages, because the arts say good, mixed or needs care and nothing finer.
  - An art with too few marks keeps its text and gets no bars, so nothing is made up.
  - The Thai names are ข้อดี and เรื่องที่ต้องระวัง, because ธงเขียว and ธงแดง are dating slang and the app uses none.
  - Left out by Po: "Your life so far", two people side by side, and "when it gets easier".
- **Checked:** the automatic tests, the code check and the colour contrast check; the pages in a browser at 320, 390 and 1,280 pixels wide in both languages; the shared picture in both languages; a tap on the graph opening its month; every line of text on the old Readings and Year ahead pages against the new ones, for one sample person in four set-ups, with none missing.
- **Not checked:** a real phone, and sharing the picture from the Android app. The two sites were read as text only, so no reading was tried on them.

### 2026-12-24: The test person no longer carries Po's name

- **Asked for:** take Po's birth details out of the public notes; for the tests, "Just change the test name to "Test" will be fine" (Po).
- **Changed:** the app's test person is now called "Test" in the test code, the scripts and the saved test outputs. Notes that said "Po's chart" beside birth details now say "the test chart" or "the test person". Three saved output files were renamed to match.
- **Kept:** the test date, time and place, as a plain example with nobody's name on it, because the checked answers in the tests depend on them. The app itself is unchanged.
- **Checked:** apart from the name and line wrapping, the saved outputs are the same as before.
- **Not done:** the git history still holds the old text. Removing it means rewriting the history.

### 2026-12-24: Po is he/him

- **Asked for:** "Fix all my pronounce to he/him" (Po).
- **Changed:** the documents that called Po "they" now say "he". Two of these lines are in `docs/history/`, which is otherwise left as it stood on 23 December. One line in `CLAUDE.md` tells every AI to do the same.
- **Kept:** "they" for other people and for things, and every quotation. Nothing in the app changed.
- **Checked:** a search of the repository's text files for "they", "them" and "their" near Po, "the owner" and "the user". **Not checked:** old commit messages, which can't be changed without rewriting the history.

### 2026-12-24: This report

- **Asked for:** a report of all the movement of the project, kept from now on by every AI, and written backwards for everything done so far.
- **Added:** `PROJECT-REPORT.md`; Po's rules for every AI in `CLAUDE.md`; `AGENTS.md`, which points other AI tools to it.
- **Changed:** nothing in the app.
- **Removed:** nothing.
- **Decisions:** the past is written only from what the repository holds. Where no reason was written down, it says "reason not recorded".
- **Checked:** every pull request, release and commit is in the log at the end. **Not checked:** the chats where most instructions were given, because GitHub doesn't hold them.

## The story so far

### 1. A birth chart in the browser (15 December 2026)

The project began as a Bazi (Chinese four pillars) chart, with a calendar and a button to copy the chart into an AI chat. These were built side by side (#1, #2, #3). The app went online the same day (#4) in a light paper, ink and red look; the owner asked for no dark mode (#6).

It grew quickly. Written readings (#9), saved people (#10) and a series of other arts followed: Western, Thai, Nine Star Ki, Zi Wei, Korean Saju, feng shui, Indian astrology and numerology (#11 to #22). The arts were grouped by culture (#24), and a good-day finder covered them all (#25).

### 2. From tool to app (15 to 16 December)

It was renamed Destiny Atlas and given an adventure map as its first page (#35). It gained a Today page (#36), installation and offline use (#37), 104 purposes for good days (#38), a year outlook (#40), Compatibility (#43), an article on each art (#45) and calendar files (#46). Four fortune-telling arts were added too (#47 to #50).

### 3. Thai, and words anyone can follow (16 December)

A language switch arrived (#53), and by #65 the whole app was in Thai. Thai became the default (#70).

The owner then set a lasting rule: nothing may be jargon on its own. The chart page came first (#76), then every other page (#78 to #80 and #82 to #89). Everyday words lead, and the art's own terms follow in small type. Pale text was fixed across the app, with a check to stop it coming back (#109).

### 4. Rebuilding the inside (16 December)

The code had grown fast and repeated itself. The owner wanted it neat inside while it looked and worked the same outside (`docs/history/ROADMAP-2026-12.md`, step 12). It was reviewed first (#66). Saved copies of the output were made next, so any change would show (#67). The work then went in small steps up to #113. The first screen downloaded about a quarter as much code afterwards (#110).

### 5. A change of direction: Holy Moo (16 to 17 December)

The owner found the fortune-telling answers too general without an online AI, so that section was removed from the live app (#119). A new idea took shape: a wider, warmer app about belief, named Holy Moo. It was built on a separate test version (#118), so users saw nothing half-finished. A herbs and remedies section was built there and then scrapped before release, because the owner wanted the app to be only about fortune and faith (`docs/history/ROADMAP-2026-12.md`, step 13).

How the arts are combined changed as well: each tradition now speaks first, and disagreements are shown instead of averaged away (#120).

Work was split into a job board, so several chats could work at once (#122, #123). Holy Moo went live on 17 December (#129). The test version was then retired (#137), and the Android app was rebuilt as a real app with its files inside (#138).

### 6. New sections and a simpler layout (17 to 21 December)

The planned sections became real: festivals (#147), names and numbers (#145), dreams (#146), the lucky home (#148), charms (#149) and signs (#150). The owner checked both apps on a real phone (#152).

The owner also said the app felt big, crowded and hard to find your way around. A redesign was planned (#153). It brought one "What to see" choice for the whole app (#154), a bottom bar (#156), pages that answer first (#157, #161), a month grid with traditional dates (#158) and a separate computer layout (#160). Today went from about 25 phone screens to 7 after the first step (#154), with later steps estimated to bring it to 1 to 1.5 (#157).

A compass (#164), a bracelet maker (#165) and faster exports (#166) finished the board.

### 7. Expert audit, and Thai done properly (22 December)

At the owner's request, thirteen AI reviewers each went through one art or section as its "master" (#167). Their reports led to batches of fixes and additions (#171 to #173 and #175 to #177). Among them were one answer everywhere (#172), chants and private promises (#173), 172 places to pray (#176) and reminders (#177).

A Thai culture review found translated-sounding and disrespectful wording. The worst lines were fixed first (#170), then all the Thai (#183). Every page was rewritten for newcomers (#190), and the design faults found on the way were fixed (#192). An "Ask AI" button now copies just the part of a reading beside it (#194).

### 8. Out to the rest of the world (22 to 23 December)

Until now most content was Asian. The owner asked for the whole globe, with research before building and no thin additions (#180, `docs/world-expansion.md`). Research covered seven regions (#189, #197) and became jobs J57 to J109. Wrong answers were put right first (#199). Then came four new arts: Sukuyō (#208), Burmese and Tibetan (#212), and Java and Bali (#213). Customs, festivals and short readings from many peoples were added (#206 to #210).

### 9. The big clean-up (23 December)

The owner asked for a last check, attempts to break the app, and a clean-up that messed nothing up. The reports are in `docs/audit-2026-12-23/`. Sixteen jobs followed (#217 to #230): safer saved data (#220), towns found in Thai (#218), full offline use (#224), one shared calendar design (#223), better access for people with weak sight or a screen reader (#228), and a welcome screen that asks for a birth date first (#229). Last, the long project notes were cut to short guides (#230).

## Decisions

"Owner" means the project's documents record it as the owner's decision. "AI" means an agent chose it, usually under the owner's permission to decide details.

| Date | Decision | Who | Why | Source | Still in force? |
|---|---|---|---|---|---|
| 15 Dec | Light look only | Owner | Reason not recorded | #6 | Yes |
| 15 Dec | Everything runs in the browser, with no AI connector | Owner | Reason not recorded | `docs/history/HANDOVER-2026-12.md` line 15 | Yes |
| 15 Dec | Male or female only in birth details | Owner | Several arts need one to work out life periods (#23) | `docs/handover/people.md` | Yes |
| 15 Dec | No Chinese translation, after first asking for one | Owner | Reason not recorded | `ROADMAP.md` | Yes |
| 15 Dec | Edit all text so it sounds human | Owner | Reason not recorded | `CLAUDE.md`, #51 | Yes |
| 16 Dec | Entertainment notice on every page | Owner | Say plainly that it cannot predict the future | #65 | Yes |
| 16 Dec | Thai as the default language | Owner | Reason not recorded | #70 | Yes |
| 16 Dec | No jargon on its own | Owner | Everyone should understand | `CLAUDE.md`, #76 | Yes |
| 16 Dec | Remove fortune telling | Owner | Answers too general | #119 | Yes |
| 16 Dec | Name and cow: Holy Moo | Owner | A wider app about belief | #118 | Yes |
| 16 Dec | Compare traditions instead of adding votes | AI design, owner approved | The old way hid disagreement | #120 | Yes, but see 21 Dec |
| 17 Dec | Scrap herbs and remedies | Owner | Keep to fortune and faith | `ROADMAP.md` | Yes |
| 17 Dec | Every change reaches web and Android | Owner | Reason not recorded | `CLAUDE.md`, #138 | Yes |
| 17 Dec | Work only on `main` | Owner | Holy Moo was settled | #137 | Yes |
| 17 Dec | Update the roadmap in every pull request | Owner | Keep it current at all times | #135 | Yes |
| 21 Dec | Combined verdict only when switched on | Owner | Part of a simpler design | #153, #154 | Yes |
| 22 Dec | Mix any traditions | Owner | Only Thai with Chinese was possible | #174 | Yes |
| 22 Dec | No slang; English words in Thai letters | Owner | The app is for everyone | #170 | Yes |
| 22 Dec | Numbers only, no judging of names | Owner | Names are too subjective and personal | #177 | Yes |
| 22 Dec | Year count is a setting; AD, never CE | Owner | People differ, and CE feels too academic | #186 | Yes |
| 22 Dec | Birth time adjusts itself to each art | Owner asked, AI chose the rules | Nobody should have to choose | #195 | Yes, corrected in #199 |
| 22 Dec | No app store and no developer registration | Owner | Reason not recorded | #202 | Yes |
| 22 Dec | No arts where something is drawn or cast | Owner | Reason not recorded; fortune telling had gone for general answers | #182 | Yes |
| 22 Dec | No content from the Abrahamic religions; use older folk roots | Owner | Those faiths are not combined with others | #197, `docs/world-expansion.md` | Yes |
| 23 Dec | A birth date before anything opens | Owner | Reason not recorded | #229 | Yes |
| 23 Dec | Choosing an art brings its people's customs, locked on | Owner | Reason not recorded | #221 | Yes |
| 23 Dec | Work fully offline | Owner | Only updates should need internet | #224 | Yes |
| 23 Dec | Turn off Android's cloud backup | Owner | It made "only on your phone" untrue | #229 | Yes |
| 23 Dec | "My promises and thanks" replaces "My vows" | AI, at the owner's invitation | "Vows" sounds like a wedding | #214 | Yes |

## Added

- **Arts:** nine on 15 December (#3 to #22), and four later (#208, #212, #213).
- **Everyday pages:** Today (#36), Good days (#8, #25), Year ahead (#40), Compatibility (#43), life periods (#93), a printable year (#125), good days for two (#175).
- **Sections:** places to pray (#128, #176), charms (#149, #173), dreams (#146, #171), signs (#150), home (#148), festivals (#147, #176), clash year and birthday (#171), chants and promises (#173), compass (#164).
- **Short readings:** from old Europe, the Maya, Egypt, Babylon, the Aztecs and others (#206, #208, #210).
- **Taking it with you:** calendar files (#46), long exports (#121), reminders, share pictures and wallpaper (#177), Ask AI on each part (#194).
- **Platforms:** installable web app (#37), Android app (#114, #138), computer layout (#160).

## Changed

- **Name:** Bazi & I Ching Reading, then Destiny Atlas (#35), then Holy Moo (#129).
- **Look:** red and paper (#6); each art colouring the whole page (#28); one shared atlas look (#58); cream, pink and gold with a cow (#129).
- **Getting around:** a row of 15 tabs became five buttons at the bottom (#156).
- **Amount shown:** open pages of detail became one answer with the rest behind a tap (#157, #161).
- **Bazi's helping element:** a sounder method changed the first helping element for about 38 in 100 sample births (#206).
- **Birth time:** from choices for each art (#43), to nothing to choose (#195), to a Korean rule of its own (#199).
- **Android:** from a window onto the website (#114) to an app with its own files (#138).
- **Notes:** a 512 KB handover became a short index and topic files (#230).

## Removed or reverted

| What | When | Why | Source |
|---|---|---|---|
| "Not given" as a sex choice | 15 Dec | The owner's choice; several calculations need one | #23 |
| The art's colours over the whole page | 16 Dec | The shared pages looked as if they belonged to one art | #58 |
| Fortune telling, four arts | 16 Dec | Too general | #119 |
| Herbs and remedies, never released | 17 Dec | Outside fortune and faith | `docs/history/ROADMAP-2026-12.md`, step 13 |
| Test version | 17 Dec; code 23 Dec | Holy Moo was settled | #137, #217 |
| Row of tabs at the top | 21 Dec | Crowded and hard to use | #156 |
| Name checker and name finder | 22 Dec | Too subjective and personal | #177 |
| Birth-time choices | 22 Dec | The app should work it out | #195 |
| Content resting on Abrahamic religions | 22 Dec | The owner's rule | #199 |
| "The first nine arts" label | 23 Dec | Meant nothing to users | #211 |
| Quick reading without a saved person | 23 Dec | Replaced by the welcome screen | #229 |
| Android cloud backup | 23 Dec | Conflicted with the privacy promise | #229 |

**Pull requests closed without merging:** #41 repeated a step already merged in #42. #117 listed five future sections; why it was closed is not recorded, but those sections were later built. #140, #151, #159 and #162 only reserved jobs. #162 replaced #151, and the jobs themselves were finished and merged (#146, #160, #161 and #163 to #166).

## What stayed the same

- No server, no accounts and no paid AI, from the first day.
- Saved people. Storage names never change, so nobody loses data when the app does (`HANDOVER.md`, rule 2). The Android package name is fixed for the same reason.
- A light look, and a style of its own inside each art's section (#58, #132).
- The arts' own terms, kept one tap or one small line away for people who know them (#76).
- Sources named, and disagreements between them shown (`HANDOVER.md`, rule 11).
- Small pull requests that say what was before, what is after and how it was done.

## Problems found and how they were fixed

| Problem | Fix | Source |
|---|---|---|
| Pages wider than a phone screen | Flexible columns, then checks at several widths | #27, #52 |
| Clearing a number box left a 0 | One shared number box, with a test | #39 |
| A crash blanked the whole app; one cause was a name with only vowels | A guard on every page that shows the error, and safer name sums | #72, #73 |
| Slow tests stopped the site updating | More time for tests, later faster code | #71, #196 |
| Text too pale to read (215 places) | Darker colours and an automatic check | #109 |
| Android download hidden except on Android | One card on every device | #136 |
| Home and Today could disagree | One shared answer | #172 |
| Ten-year cards could not be reached on a phone | A grid showing every period | #178 |
| Panels hidden behind page content on computers | The open panel goes on top | #191 |
| Some Korean, Thai, Japanese and Indian results were wrong | Corrected against research, with a note to users | #199 |
| Two identical Ask AI buttons | The wider one says what it takes | #203 |
| Good-day dots empty after changing month | The calendar starts the work itself | #215 |
| Towns typed in Thai were never found, and Bangkok was used quietly | Thai search, every province built in, and a clear message | #218 |
| A damaged file could blank the app for good | Everything is checked as it comes in | #220 |
| Thai would have lost its twelve months from 1 March 2027 | Fixed, and hidden errors now fail a test | #220 |
| A cut-off update could leave a white page | The new version is used only when complete | #224 |
| Good and bad differed only by green and red | Shapes as well as colours | #228 |

## Open questions and next steps

**For the owner**

1. Try the app on a real phone, using the list in `docs/last-check.md`: the Android 2.2.1 update, reminders, sharing, the compass, large text and a screen reader.
2. Should "Naming a baby" and "Changing your name" stay in Good days, now that names are no longer judged?
3. Are the Balinese days for each task wanted? They are left out for now (#213).
4. Are any of the six optional additions to the Western year reading wanted?

**For whoever works on it next**

1. Look up announced holiday dates each November and December. `ROADMAP.md` says which.
2. Compare the Thai lunar calendar with the government's in 2029, and before 30 June 2030 at the latest.
3. Watch Google's plan to check apps installed outside its store in 2027. It could block the Android download. The web app would still work (`docs/phone-widget.md`).
4. Start new jobs at J126. Read `ROADMAP.md` first, then `HANDOVER.md`.

## Complete log

Newest first, up to 24 December 2026, made by script from GitHub and the git history. Later work goes under "Latest changes" above.

### Every pull request

| # | Opened | Outcome | Title | Branch |
|---|---|---|---|---|
| [230](https://github.com/popo54321/Destiny-Atlas/pull/230) | 2026-12-23 | merged 2026-12-23 | Guides by topic, and an empty job board | `claude/eager-bell-jk02zi` |
| [229](https://github.com/popo54321/Destiny-Atlas/pull/229) | 2026-12-23 | merged 2026-12-23 | A welcome screen until one birth date is in, and Android 2.2.0 without the cloud backup | `claude/eager-bell-jk02zi` |
| [228](https://github.com/popo54321/Destiny-Atlas/pull/228) | 2026-12-23 | merged 2026-12-23 | Easier to see and to find your way | `claude/eager-bell-jk02zi` |
| [227](https://github.com/popo54321/Destiny-Atlas/pull/227) | 2026-12-23 | merged 2026-12-23 | The big pages in clear parts, and saved good days that match the screen | `claude/eager-bell-jk02zi` |
| [226](https://github.com/popo54321/Destiny-Atlas/pull/226) | 2026-12-23 | merged 2026-12-23 | Tests that pass on any day, one shared test set-up, and fewer needless builds | `claude/eager-bell-jk02zi` |
| [225](https://github.com/popo54321/Destiny-Atlas/pull/225) | 2026-12-23 | merged 2026-12-23 | Pages: each shared part built once | `claude/eager-bell-jk02zi` |
| [224](https://github.com/popo54321/Destiny-Atlas/pull/224) | 2026-12-23 | merged 2026-12-23 | The whole app works offline after one visit | `claude/eager-bell-jk02zi` |
| [223](https://github.com/popo54321/Destiny-Atlas/pull/223) | 2026-12-23 | merged 2026-12-23 | One shared calendar for the thirteen arts, with today marked | `claude/eager-bell-jk02zi` |
| [222](https://github.com/popo54321/Destiny-Atlas/pull/222) | 2026-12-23 | merged 2026-12-23 | Dates of 2027 put right, and content and styles written once | `claude/eager-bell-jk02zi` |
| [221](https://github.com/popo54321/Destiny-Atlas/pull/221) | 2026-12-23 | merged 2026-12-23 | A main art brings its people's customs with it | `claude/eager-bell-jk02zi` |
| [220](https://github.com/popo54321/Destiny-Atlas/pull/220) | 2026-12-23 | merged 2026-12-23 | Saved people are safe, and Thai keeps its months in 2027 | `claude/eager-bell-jk02zi` |
| [219](https://github.com/popo54321/Destiny-Atlas/pull/219) | 2026-12-23 | merged 2026-12-23 | Pages say what they show, and the eastern arts tidied | `claude/eager-bell-jk02zi` |
| [218](https://github.com/popo54321/Destiny-Atlas/pull/218) | 2026-12-23 | merged 2026-12-23 | Birth details catch mistakes, and towns are found in Thai | `claude/eager-bell-jk02zi` |
| [217](https://github.com/popo54321/Destiny-Atlas/pull/217) | 2026-12-23 | merged 2026-12-23 | Core clean-up, and the retired test version gone | `claude/eager-bell-jk02zi` |
| [216](https://github.com/popo54321/Destiny-Atlas/pull/216) | 2026-12-23 | merged 2026-12-23 | The audit's first reports, and the clean-up jobs J110 to J121 | `claude/eager-bell-jk02zi` |
| [215](https://github.com/popo54321/Destiny-Atlas/pull/215) | 2026-12-23 | merged 2026-12-23 | Fix the New Year card's button and the calendar's dots | `claude/eager-bell-jk02zi` |
| [214](https://github.com/popo54321/Destiny-Atlas/pull/214) | 2026-12-23 | merged 2026-12-23 | My promises and thanks, and four open questions settled | `claude/eager-bell-jk02zi` |
| [213](https://github.com/popo54321/Destiny-Atlas/pull/213) | 2026-12-23 | merged 2026-12-23 | Java and Bali, the thirteenth art, and an empty job board | `claude/eager-bell-jk02zi` |
| [212](https://github.com/popo54321/Destiny-Atlas/pull/212) | 2026-12-23 | merged 2026-12-23 | Two new arts, Burmese and Tibetan, and untick all in What to see | `claude/eager-bell-jk02zi` |
| [211](https://github.com/popo54321/Destiny-Atlas/pull/211) | 2026-12-23 | merged 2026-12-23 | One Everything in What to see, and every lucky colour on Home | `claude/eager-bell-jk02zi` |
| [210](https://github.com/popo54321/Destiny-Atlas/pull/210) | 2026-12-22 | merged 2026-12-23 | Two jobs: when in Bazi, and four old day counts from Egypt to the Aztecs | `claude/eager-bell-jk02zi` |
| [209](https://github.com/popo54321/Destiny-Atlas/pull/209) | 2026-12-22 | merged 2026-12-22 | Three jobs: Thai cards to share, Chinese dates by birth animal, and when in Korean Saju | `claude/eager-bell-jk02zi` |
| [208](https://github.com/popo54321/Destiny-Atlas/pull/208) | 2026-12-22 | merged 2026-12-22 | Seven jobs: Sukuyō, Thai days for each month, deeper Thai and Indian readings, and more of the world | `claude/eager-bell-jk02zi` |
| [207](https://github.com/popo54321/Destiny-Atlas/pull/207) | 2026-12-22 | merged 2026-12-22 | Five jobs: more Korean, and festivals, places, charms and birthdays from around the world | `claude/eager-bell-jk02zi` |
| [206](https://github.com/popo54321/Destiny-Atlas/pull/206) | 2026-12-22 | merged 2026-12-22 | Nine jobs: a sounder Bazi, Indian readings of your own, planet moves, and the rest of the world | `claude/eager-bell-jk02zi` |
| [205](https://github.com/popo54321/Destiny-Atlas/pull/205) | 2026-12-22 | merged 2026-12-22 | Five jobs: a daily reading of your own, and more in Zi Wei, feng shui, Korean and Japanese | `claude/eager-bell-jk02zi` |
| [204](https://github.com/popo54321/Destiny-Atlas/pull/204) | 2026-12-22 | merged 2026-12-22 | Seven jobs: answers put right in five arts, a trip planner, Short readings, and What to see by region | `claude/eager-bell-jk02zi` |
| [203](https://github.com/popo54321/Destiny-Atlas/pull/203) | 2026-12-22 | merged 2026-12-22 | Tidier buttons: Ask AI says what it takes, and buttons line up on a phone | `claude/eager-bell-jk02zi` |
| [202](https://github.com/popo54321/Destiny-Atlas/pull/202) | 2026-12-22 | merged 2026-12-22 | Claim the second batch of jobs | `claude/eager-bell-jk02zi` |
| [201](https://github.com/popo54321/Destiny-Atlas/pull/201) | 2026-12-22 | merged 2026-12-22 | Groundwork for new arts, and the first batch marked done (J97) | `claude/eager-bell-jk02zi` |
| [200](https://github.com/popo54321/Destiny-Atlas/pull/200) | 2026-12-22 | merged 2026-12-22 | The year lord in Western astrology, and more Thai rules (J58, J66) | `claude/eager-bell-jk02zi` |
| [199](https://github.com/popo54321/Destiny-Atlas/pull/199) | 2026-12-22 | merged 2026-12-22 | Seven jobs: wrong answers put right, and a quicker first minute (J67, J68, J71, J72, J74, J76, J96) | `claude/eager-bell-jk02zi` |
| [198](https://github.com/popo54321/Destiny-Atlas/pull/198) | 2026-12-22 | merged 2026-12-22 | Claim the first batch of ten jobs | `claude/eager-bell-jk02zi` |
| [197](https://github.com/popo54321/Destiny-Atlas/pull/197) | 2026-12-22 | merged 2026-12-22 | World expansion research, part 2, and the jobs that come out of it | `claude/happy-goldberg-437z5u` |
| [196](https://github.com/popo54321/Destiny-Atlas/pull/196) | 2026-12-22 | merged 2026-12-22 | Indian days worked out in under half the time | `claude/eager-ritchie-iimq2d` |
| [195](https://github.com/popo54321/Destiny-Atlas/pull/195) | 2026-12-22 | merged 2026-12-22 | The birth time adjusts itself to each art (J56) | `claude/eager-ritchie-iimq2d` |
| [194](https://github.com/popo54321/Destiny-Atlas/pull/194) | 2026-12-22 | merged 2026-12-22 | Ask AI on every part of a reading (J55) | `claude/eager-ritchie-iimq2d` |
| [193](https://github.com/popo54321/Destiny-Atlas/pull/193) | 2026-12-22 | merged 2026-12-22 | The last check of every page (J54) | `claude/eager-ritchie-iimq2d` |
| [192](https://github.com/popo54321/Destiny-Atlas/pull/192) | 2026-12-22 | merged 2026-12-22 | The design fixes from the newcomer read (J47) | `claude/eager-ritchie-iimq2d` |
| [191](https://github.com/popo54321/Destiny-Atlas/pull/191) | 2026-12-22 | merged 2026-12-22 | Panels opened from the computer menu go on top of the page | `claude/eager-ritchie-iimq2d` |
| [190](https://github.com/popo54321/Destiny-Atlas/pull/190) | 2026-12-22 | merged 2026-12-22 | Every page rewritten for newcomers (J46) | `claude/eager-ritchie-iimq2d` |
| [189](https://github.com/popo54321/Destiny-Atlas/pull/189) | 2026-12-22 | merged 2026-12-22 | World expansion research (J50 to J52), and the five main arts | `claude/happy-goldberg-437z5u` |
| [188](https://github.com/popo54321/Destiny-Atlas/pull/188) | 2026-12-22 | merged 2026-12-22 | A cow for every topic, no icon used twice | `claude/eager-ritchie-iimq2d` |
| [187](https://github.com/popo54321/Destiny-Atlas/pull/187) | 2026-12-22 | merged 2026-12-22 | Claim J50: the world expansion research starts | `claude/happy-goldberg-437z5u` |
| [186](https://github.com/popo54321/Destiny-Atlas/pull/186) | 2026-12-22 | merged 2026-12-22 | The year setting: พ.ศ. or ค.ศ., apart from the language (J53) | `claude/eager-ritchie-iimq2d` |
| [185](https://github.com/popo54321/Destiny-Atlas/pull/185) | 2026-12-22 | merged 2026-12-22 | Handover to Claude Code: one place to start | `claude/handover-22-dec` |
| [184](https://github.com/popo54321/Destiny-Atlas/pull/184) | 2026-12-22 | merged 2026-12-22 | Handover for the year setting and the last live check (J53, J54) | `claude/year-setting-handover` |
| [183](https://github.com/popo54321/Destiny-Atlas/pull/183) | 2026-12-22 | merged 2026-12-22 | All the Thai rewritten (J48) | `claude/thai-wording` |
| [182](https://github.com/popo54321/Destiny-Atlas/pull/182) | 2026-12-22 | merged 2026-12-22 | World expansion plan: Po's decisions on drawn or cast arts and on AD years | `claude/world-plan-decisions` |
| [181](https://github.com/popo54321/Destiny-Atlas/pull/181) | 2026-12-22 | merged 2026-12-22 | Fix what the page-by-page check found on phones and computers | `claude/phone-and-computer-fixes` |
| [180](https://github.com/popo54321/Destiny-Atlas/pull/180) | 2026-12-22 | merged 2026-12-22 | Plan for the world expansion, so any chat can carry it on (J50 to J52) | `claude/world-expansion-plan` |
| [179](https://github.com/popo54321/Destiny-Atlas/pull/179) | 2026-12-22 | merged 2026-12-22 | Home page: no gaps on a computer, nothing sticking out on a phone | `claude/home-layout` |
| [178](https://github.com/popo54321/Destiny-Atlas/pull/178) | 2026-12-22 | merged 2026-12-22 | Show every ten-year period, and let the Korean ones be tapped | `claude/ten-year-cards` |
| [177](https://github.com/popo54321/Destiny-Atlas/pull/177) | 2026-12-22 | merged 2026-12-22 | Reminders, pictures to share and a lucky wallpaper (J40), and lucky numbers without names | `claude/reminders` |
| [176](https://github.com/popo54321/Destiny-Atlas/pull/176) | 2026-12-22 | merged 2026-12-22 | Fifth batch from the audit: festivals and holy days, places to pray | `claude/fifth-batch` |
| [175](https://github.com/popo54321/Destiny-Atlas/pull/175) | 2026-12-22 | merged 2026-12-22 | Fourth batch from the audit: your day, year ahead, readings by subject, a day for two, names, small arts | `claude/fourth-batch` |
| [174](https://github.com/popo54321/Destiny-Atlas/pull/174) | 2026-12-22 | merged 2026-12-22 | What to see: mix any traditions and single arts (J49) | `claude/pick-any-arts` |
| [173](https://github.com/popo54321/Destiny-Atlas/pull/173) | 2026-12-22 | merged 2026-12-22 | Third batch from the audit: dreams, charms, bracelets, chants, vows, rooms | `claude/nice-thompson-03td03` |
| [172](https://github.com/popo54321/Destiny-Atlas/pull/172) | 2026-12-22 | merged 2026-12-22 | Second batch from the audit: one answer everywhere, good days, feng shui, fixes | `claude/nice-thompson-03td03` |
| [171](https://github.com/popo54321/Destiny-Atlas/pull/171) | 2026-12-22 | merged 2026-12-22 | First batch from the audit: clash year, birthday, dreams, numbers, Japanese days | `claude/nice-thompson-03td03` |
| [170](https://github.com/popo54321/Destiny-Atlas/pull/170) | 2026-12-22 | merged 2026-12-22 | Thai: respectful words in Places to pray, and Po's Thai wording rules | `claude/nice-thompson-03td03` |
| [169](https://github.com/popo54321/Destiny-Atlas/pull/169) | 2026-12-22 | merged 2026-12-22 | Thai: เช็กอัปเดต instead of เช็กรุ่นใหม่ | `claude/nice-thompson-03td03` |
| [168](https://github.com/popo54321/Destiny-Atlas/pull/168) | 2026-12-22 | merged 2026-12-22 | Claim J22 to J45 and record the decisions | `claude/nice-thompson-03td03` |
| [167](https://github.com/popo54321/Destiny-Atlas/pull/167) | 2026-12-22 | merged 2026-12-22 | Masters' audit: 13 reports and proposed jobs J22 to J44 | `claude/nice-thompson-03td03` |
| [166](https://github.com/popo54321/Destiny-Atlas/pull/166) | 2026-12-21 | merged 2026-12-21 | Faster long exports (J10) | `claude/j10-export-worker` |
| [165](https://github.com/popo54321/Destiny-Atlas/pull/165) | 2026-12-21 | merged 2026-12-21 | Make your own lucky bracelet (J2) | `claude/j2-bracelet` |
| [164](https://github.com/popo54321/Destiny-Atlas/pull/164) | 2026-12-21 | merged 2026-12-21 | Feng shui compass (J9) | `claude/j9-compass` |
| [163](https://github.com/popo54321/Destiny-Atlas/pull/163) | 2026-12-21 | merged 2026-12-21 | Tidy old notes (J11) | `claude/j11-tidy-notes` |
| [162](https://github.com/popo54321/Destiny-Atlas/pull/162) | 2026-12-21 | closed without merging 2026-12-21 | Claim J2, J9, J10 and J11 | `claude/claim-j2-j9-j10-j11` |
| [161](https://github.com/popo54321/Destiny-Atlas/pull/161) | 2026-12-21 | merged 2026-12-21 | The other pages, answer first (J20) | `claude/j20-other-pages` |
| [160](https://github.com/popo54321/Destiny-Atlas/pull/160) | 2026-12-21 | merged 2026-12-21 | A computer layout of its own (J21) | `claude/j21-computer-layout` |
| [159](https://github.com/popo54321/Destiny-Atlas/pull/159) | 2026-12-21 | closed without merging 2026-12-21 | Claim J20 and J21 | `claude/claim-j20-j21` |
| [158](https://github.com/popo54321/Destiny-Atlas/pull/158) | 2026-12-21 | merged 2026-12-21 | Calendar month grid with traditional dates (J19) | `claude/j19-calendar-grid` |
| [157](https://github.com/popo54321/Destiny-Atlas/pull/157) | 2026-12-21 | merged 2026-12-21 | Today and Year ahead, answer first (J18) | `claude/j18-answer-first` |
| [156](https://github.com/popo54321/Destiny-Atlas/pull/156) | 2026-12-21 | merged 2026-12-21 | Bottom bar and slim header (J17) | `claude/j17-bottom-bar` |
| [155](https://github.com/popo54321/Destiny-Atlas/pull/155) | 2026-12-21 | merged 2026-12-21 | Claim J17, J18 and J19 | `claude/claim-j17-j19` |
| [154](https://github.com/popo54321/Destiny-Atlas/pull/154) | 2026-12-21 | merged 2026-12-21 | What to see (J16): one choice in the header for the whole app | `claude/vigilant-goodall-c6lxlz` |
| [153](https://github.com/popo54321/Destiny-Atlas/pull/153) | 2026-12-21 | merged 2026-12-21 | Roadmap: add redesign jobs J16–J20 for a simpler phone layout | `claude/vigilant-goodall-c6lxlz` |
| [152](https://github.com/popo54321/Destiny-Atlas/pull/152) | 2026-12-21 | merged 2026-12-21 | Roadmap: J14 done, both apps checked on a real phone | `claude/j14-done-1797865190` |
| [151](https://github.com/popo54321/Destiny-Atlas/pull/151) | 2026-12-21 | closed without merging 2026-12-21 | Claim J2: make your own lucky bracelet | `claude/vibrant-bell-7fb9ad` |
| [150](https://github.com/popo54321/Destiny-Atlas/pull/150) | 2026-12-21 | merged 2026-12-21 | Signs and everyday beliefs: 51 sourced signs and ways to undo bad luck (J5) | `claude/vigilant-newton-gi02z1` |
| [149](https://github.com/popo54321/Destiny-Atlas/pull/149) | 2026-12-21 | merged 2026-12-21 | Charms: 34 stones (J1); back-to-top button and phone layout in the home-screen app | `claude/funny-gates-me58w3` |
| [148](https://github.com/popo54321/Destiny-Atlas/pull/148) | 2026-12-17 | merged 2026-12-21 | Lucky home (J7): Thai house beliefs and Chinese feng shui for the home | `claude/festive-cray-yrgaf4` |
| [147](https://github.com/popo54321/Destiny-Atlas/pull/147) | 2026-12-17 | merged 2026-12-17 | Festivals and offerings: dates for any year, offerings and customs (J8) | `claude/compassionate-davinci-bga00v` |
| [146](https://github.com/popo54321/Destiny-Atlas/pull/146) | 2026-12-17 | merged 2026-12-21 | Dream meanings (J4): look up a dream in Thai, Chinese and Western dream books | `claude/stoic-cerf-6pl3p3` |
| [145](https://github.com/popo54321/Destiny-Atlas/pull/145) | 2026-12-17 | merged 2026-12-21 | J6: Lucky names and numbers, a real section | `claude/admiring-einstein-768yop` |
| [144](https://github.com/popo54321/Destiny-Atlas/pull/144) | 2026-12-17 | merged 2026-12-17 | Roadmap: claim J6 lucky names and numbers | `claude/claim-j6` |
| [143](https://github.com/popo54321/Destiny-Atlas/pull/143) | 2026-12-17 | merged 2026-12-17 | Roadmap: claim J8 festivals and offerings | `claude/compassionate-davinci-bga00v` |
| [142](https://github.com/popo54321/Destiny-Atlas/pull/142) | 2026-12-17 | merged 2026-12-17 | Roadmap: take J7 (Home) | `claude/festive-cray-yrgaf4` |
| [141](https://github.com/popo54321/Destiny-Atlas/pull/141) | 2026-12-17 | merged 2026-12-17 | Roadmap: claim J5 (signs and everyday beliefs) | `claude/vigilant-newton-gi02z1` |
| [140](https://github.com/popo54321/Destiny-Atlas/pull/140) | 2026-12-17 | closed without merging 2026-12-17 | Roadmap: claim J4 dream meanings | `claude/claim-j4` |
| [139](https://github.com/popo54321/Destiny-Atlas/pull/139) | 2026-12-17 | merged 2026-12-17 | Roadmap: take J1 (charms: stones and gems) | `claude/funny-gates-me58w3` |
| [138](https://github.com/popo54321/Destiny-Atlas/pull/138) | 2026-12-17 | merged 2026-12-17 | A real Android app: no browser bar, offline, updates itself (2.0.0) | `claude/nifty-gates-zcbh0u` |
| [137](https://github.com/popo54321/Destiny-Atlas/pull/137) | 2026-12-17 | merged 2026-12-17 | Work only on main: retire the test branch next | `claude/nifty-gates-zcbh0u` |
| [136](https://github.com/popo54321/Destiny-Atlas/pull/136) | 2026-12-17 | merged 2026-12-17 | App and updates card: Android and iPhone downloads on every device | `claude/nifty-gates-zcbh0u` |
| [135](https://github.com/popo54321/Destiny-Atlas/pull/135) | 2026-12-17 | merged 2026-12-17 | CLAUDE.md: keep the roadmap up to date in every pull request | `claude/wizardly-keller-suww2d` |
| [134](https://github.com/popo54321/Destiny-Atlas/pull/134) | 2026-12-17 | merged 2026-12-17 | Roadmap: where things stand after Holy Moo went live | `claude/wizardly-keller-suww2d` |
| [133](https://github.com/popo54321/Destiny-Atlas/pull/133) | 2026-12-17 | merged 2026-12-17 | Job board: drop "Chats working now" from the done reply | `claude/wizardly-keller-suww2d` |
| [132](https://github.com/popo54321/Destiny-Atlas/pull/132) | 2026-12-17 | merged 2026-12-17 | J13: buttons inside the arts take the Holy Moo look | `claude/determined-carson-x4l9v1` |
| [131](https://github.com/popo54321/Destiny-Atlas/pull/131) | 2026-12-17 | merged 2026-12-17 | Calendar: weeks start on Sunday, and Previous / Next month buttons | `claude/wizardly-keller-suww2d` |
| [130](https://github.com/popo54321/Destiny-Atlas/pull/130) | 2026-12-17 | merged 2026-12-17 | Job board: J3 done (#128) | `claude/confident-meitner-kdm9po` |
| [129](https://github.com/popo54321/Destiny-Atlas/pull/129) | 2026-12-17 | merged 2026-12-17 | J12: make Holy Moo the live app | `next` |
| [128](https://github.com/popo54321/Destiny-Atlas/pull/128) | 2026-12-17 | merged 2026-12-17 | Places to pray: add Po's research (J3) | `claude/confident-meitner-kdm9po` |
| [127](https://github.com/popo54321/Destiny-Atlas/pull/127) | 2026-12-17 | merged 2026-12-17 | Merge main into next: J15, your year in plain words | `claude/zealous-maxwell-o6fnus` |
| [126](https://github.com/popo54321/Destiny-Atlas/pull/126) | 2026-12-17 | merged 2026-12-17 | Job board: take J12 | `claude/wizardly-keller-suww2d` |
| [125](https://github.com/popo54321/Destiny-Atlas/pull/125) | 2026-12-17 | merged 2026-12-17 | J15: your year in plain words (plain month grid, element guide, Print my year) | `claude/zealous-maxwell-o6fnus` |
| [124](https://github.com/popo54321/Destiny-Atlas/pull/124) | 2026-12-17 | merged 2026-12-17 | Job board: add J15 and take it | `claude/zealous-maxwell-o6fnus` |
| [123](https://github.com/popo54321/Destiny-Atlas/pull/123) | 2026-12-17 | merged 2026-12-17 | Job board: what each job needs, and a set reply when a job is done | `claude/sweet-goodall-dw5hp7` |
| [122](https://github.com/popo54321/Destiny-Atlas/pull/122) | 2026-12-17 | merged 2026-12-17 | Split the remaining work into a job board | `claude/sweet-goodall-dw5hp7` |
| [121](https://github.com/popo54321/Destiny-Atlas/pull/121) | 2026-12-17 | merged 2026-12-17 | Export up to 10 years, whole day by default, Japanese as its own tradition | `claude/sweet-goodall-dw5hp7` |
| [120](https://github.com/popo54321/Destiny-Atlas/pull/120) | 2026-12-16 | merged 2026-12-16 | Combine the arts by tradition, and show where they split | `claude/sweet-goodall-dw5hp7` |
| [119](https://github.com/popo54321/Destiny-Atlas/pull/119) | 2026-12-16 | merged 2026-12-16 | Remove fortune telling from the live app | `claude/sweet-goodall-dw5hp7` |
| [118](https://github.com/popo54321/Destiny-Atlas/pull/118) | 2026-12-16 | merged 2026-12-16 | Test version on branch next, at /next/ (Holy Moo) | `claude/sweet-goodall-dw5hp7` |
| [117](https://github.com/popo54321/Destiny-Atlas/pull/117) | 2026-12-16 | closed without merging 2026-12-16 | Roadmap: five more future sections (step 13, not to build yet) | `claude/sweet-goodall-dw5hp7` |
| [116](https://github.com/popo54321/Destiny-Atlas/pull/116) | 2026-12-16 | merged 2026-12-16 | Roadmap: Po's order for the new sections (step 13) | `claude/sweet-goodall-dw5hp7` |
| [115](https://github.com/popo54321/Destiny-Atlas/pull/115) | 2026-12-16 | merged 2026-12-16 | Download button gives the real Android app; steps 7, 11 and 12 done | `claude/sweet-goodall-dw5hp7` |
| [114](https://github.com/popo54321/Destiny-Atlas/pull/114) | 2026-12-16 | merged 2026-12-16 | Android app: build, release and download button (steps 7 and 11) | `claude/sweet-goodall-dw5hp7` |
| [113](https://github.com/popo54321/Destiny-Atlas/pull/113) | 2026-12-16 | merged 2026-12-16 | Tidy and guard: one style, no unused code, structure checks (step 12, PR 21) | `claude/sweet-goodall-dw5hp7` |
| [112](https://github.com/popo54321/Destiny-Atlas/pull/112) | 2026-12-16 | merged 2026-12-16 | Words apart from rules (step 12, PR 20) | `claude/sweet-goodall-dw5hp7` |
| [111](https://github.com/popo54321/Destiny-Atlas/pull/111) | 2026-12-16 | merged 2026-12-16 | Sections above the arts; tabs built from the registry (step 12, PR 19) | `claude/sweet-goodall-dw5hp7` |
| [110](https://github.com/popo54321/Destiny-Atlas/pull/110) | 2026-12-16 | merged 2026-12-16 | Pages in their own folders, split and lazy-loaded (step 12, PR 18) | `claude/sweet-goodall-dw5hp7` |
| [109](https://github.com/popo54321/Destiny-Atlas/pull/109) | 2026-12-16 | merged 2026-12-16 | Readable text colours everywhere, with a contrast check | `claude/sweet-goodall-dw5hp7` |
| [108](https://github.com/popo54321/Destiny-Atlas/pull/108) | 2026-12-16 | merged 2026-12-16 | Calendar: tap a day to read it like Today | `claude/sweet-goodall-dw5hp7` |
| [107](https://github.com/popo54321/Destiny-Atlas/pull/107) | 2026-12-16 | merged 2026-12-16 | Bazi in its own folder (step 12, PR 16), part B | `claude/sweet-goodall-dw5hp7` |
| [106](https://github.com/popo54321/Destiny-Atlas/pull/106) | 2026-12-16 | merged 2026-12-16 | Bazi in its own folder (step 12, PR 16), part A | `claude/sweet-goodall-dw5hp7` |
| [105](https://github.com/popo54321/Destiny-Atlas/pull/105) | 2026-12-16 | merged 2026-12-16 | Saju in its own folder, split into chart, relations, 신살 and 대운 (step 12, PR 15) | `claude/sweet-goodall-dw5hp7` |
| [104](https://github.com/popo54321/Destiny-Atlas/pull/104) | 2026-12-16 | merged 2026-12-16 | Fortune arts in their own folders, no import cycles (step 12, PR 17) | `claude/sweet-goodall-dw5hp7` |
| [103](https://github.com/popo54321/Destiny-Atlas/pull/103) | 2026-12-16 | merged 2026-12-16 | Flying Stars in its own folder (step 12, PR 13) | `claude/sweet-goodall-dw5hp7` |
| [102](https://github.com/popo54321/Destiny-Atlas/pull/102) | 2026-12-16 | merged 2026-12-16 | Zi Wei in its own folder, split into chart, stars and flow (step 12, PR 14) | `claude/sweet-goodall-dw5hp7` |
| [101](https://github.com/popo54321/Destiny-Atlas/pull/101) | 2026-12-16 | merged 2026-12-16 | Nine Star Ki in its own folder, Lo Shu maths in core (step 12, PR 12) | `claude/sweet-goodall-dw5hp7` |
| [100](https://github.com/popo54321/Destiny-Atlas/pull/100) | 2026-12-16 | merged 2026-12-16 | Vedic astrology in its own folder (step 12, PR 11) | `claude/sweet-goodall-dw5hp7` |
| [99](https://github.com/popo54321/Destiny-Atlas/pull/99) | 2026-12-16 | merged 2026-12-16 | Thai astrology in its own folder (step 12, PR 10) | `claude/sweet-goodall-dw5hp7` |
| [98](https://github.com/popo54321/Destiny-Atlas/pull/98) | 2026-12-16 | merged 2026-12-16 | Western astrology in its own folder (step 12, PR 9) | `claude/sweet-goodall-dw5hp7` |
| [97](https://github.com/popo54321/Destiny-Atlas/pull/97) | 2026-12-16 | merged 2026-12-16 | Numerology in its own folder (step 12, PR 8) | `claude/sweet-goodall-dw5hp7` |
| [96](https://github.com/popo54321/Destiny-Atlas/pull/96) | 2026-12-16 | merged 2026-12-16 | One registry of arts (step 12, PR 7) | `claude/sweet-goodall-dw5hp7` |
| [95](https://github.com/popo54321/Destiny-Atlas/pull/95) | 2026-12-16 | merged 2026-12-16 | One place for tones and grades (step 12, PR 6) | `claude/sweet-goodall-dw5hp7` |
| [94](https://github.com/popo54321/Destiny-Atlas/pull/94) | 2026-12-16 | merged 2026-12-16 | One person hook and one person picker (step 12, PR 5) | `claude/sweet-goodall-dw5hp7` |
| [93](https://github.com/popo54321/Destiny-Atlas/pull/93) | 2026-12-16 | merged 2026-12-16 | Life periods: Thai life chapters, the Nine Star round, and every art side by side | `claude/sweet-goodall-dw5hp7` |
| [92](https://github.com/popo54321/Destiny-Atlas/pull/92) | 2026-12-16 | merged 2026-12-16 | Good days: games, luck and online purposes in "What for" | `claude/sweet-goodall-dw5hp7` |
| [91](https://github.com/popo54321/Destiny-Atlas/pull/91) | 2026-12-16 | merged 2026-12-16 | Tabs in an order that follows what people come to do | `claude/sweet-goodall-dw5hp7` |
| [90](https://github.com/popo54321/Destiny-Atlas/pull/90) | 2026-12-16 | merged 2026-12-16 | Calendar "Reset to defaults" and Good days times for any town | `claude/sweet-goodall-dw5hp7` |
| [89](https://github.com/popo54321/Destiny-Atlas/pull/89) | 2026-12-16 | merged 2026-12-16 | About the arts in plain words | `claude/sweet-goodall-dw5hp7` |
| [88](https://github.com/popo54321/Destiny-Atlas/pull/88) | 2026-12-16 | merged 2026-12-16 | Birth details in plain words | `claude/sweet-goodall-dw5hp7` |
| [87](https://github.com/popo54321/Destiny-Atlas/pull/87) | 2026-12-16 | merged 2026-12-16 | Fortune telling in plain words | `claude/sweet-goodall-dw5hp7` |
| [86](https://github.com/popo54321/Destiny-Atlas/pull/86) | 2026-12-16 | merged 2026-12-16 | Compatibility: plain words on the art cards | `claude/sweet-goodall-dw5hp7` |
| [85](https://github.com/popo54321/Destiny-Atlas/pull/85) | 2026-12-16 | merged 2026-12-16 | Year ahead in plain words | `claude/sweet-goodall-dw5hp7` |
| [84](https://github.com/popo54321/Destiny-Atlas/pull/84) | 2026-12-16 | merged 2026-12-16 | Good days in plain words: everyday reasons first, art terms in grey | `claude/sweet-goodall-dw5hp7` |
| [83](https://github.com/popo54321/Destiny-Atlas/pull/83) | 2026-12-16 | merged 2026-12-16 | Calendar in plain words: day cells and day detail for every art | `claude/sweet-goodall-dw5hp7` |
| [82](https://github.com/popo54321/Destiny-Atlas/pull/82) | 2026-12-16 | merged 2026-12-16 | Today in plain words: day summary, hours, lucky colours | `claude/sweet-goodall-dw5hp7` |
| [81](https://github.com/popo54321/Destiny-Atlas/pull/81) | 2026-12-16 | merged 2026-12-16 | Put storage keys and stores in one place (step 12, PR 4) | `claude/sweet-goodall-dw5hp7` |
| [80](https://github.com/popo54321/Destiny-Atlas/pull/80) | 2026-12-16 | merged 2026-12-16 | Readings in plain words: Thai, Hindu and Western | `claude/sweet-goodall-dw5hp7` |
| [79](https://github.com/popo54321/Destiny-Atlas/pull/79) | 2026-12-16 | merged 2026-12-16 | Readings in plain words: Bazi, Saju and Zi Wei | `claude/sweet-goodall-dw5hp7` |
| [78](https://github.com/popo54321/Destiny-Atlas/pull/78) | 2026-12-16 | merged 2026-12-16 | Readings in plain words: Nine Star Ki, Flying Stars and Numerology | `claude/sweet-goodall-dw5hp7` |
| [77](https://github.com/popo54321/Destiny-Atlas/pull/77) | 2026-12-16 | merged 2026-12-16 | Move stems, branches and relations into one place (step 12, PR 3) | `claude/sweet-goodall-dw5hp7` |
| [76](https://github.com/popo54321/Destiny-Atlas/pull/76) | 2026-12-16 | merged 2026-12-16 | Chart page in plain words: four pillars, ten-year periods and years | `claude/plain-luck-years` |
| [75](https://github.com/popo54321/Destiny-Atlas/pull/75) | 2026-12-16 | merged 2026-12-16 | Year ahead: art filter | `claude/yearahead-filter` |
| [74](https://github.com/popo54321/Destiny-Atlas/pull/74) | 2026-12-16 | merged 2026-12-16 | Compatibility: six kinds of bond, and advice on what to do and who does what | `claude/more-relationship-types` |
| [73](https://github.com/popo54321/Destiny-Atlas/pull/73) | 2026-12-16 | merged 2026-12-16 | Numerology: no crash on vowel-only or consonant-only names | `claude/fix-name-numbers-crash` |
| [72](https://github.com/popo54321/Destiny-Atlas/pull/72) | 2026-12-16 | merged 2026-12-16 | Show the error instead of a blank page when a tab crashes | `claude/page-guard` |
| [71](https://github.com/popo54321/Destiny-Atlas/pull/71) | 2026-12-16 | merged 2026-12-16 | Today's colours personal in every art; tests get 30 s so main deploys | `claude/sweet-goodall-dw5hp7` |
| [70](https://github.com/popo54321/Destiny-Atlas/pull/70) | 2026-12-16 | merged 2026-12-16 | Readings filter, clear birth-time choices, Thai by default | `claude/sweet-goodall-dw5hp7` |
| [69](https://github.com/popo54321/Destiny-Atlas/pull/69) | 2026-12-16 | merged 2026-12-16 | Step 12 PR 2: one copy of the date, zone and place helpers | `claude/sweet-goodall-dw5hp7` |
| [68](https://github.com/popo54321/Destiny-Atlas/pull/68) | 2026-12-16 | merged 2026-12-16 | Step 12 PR 1: one copy of each text helper | `claude/sweet-goodall-dw5hp7` |
| [67](https://github.com/popo54321/Destiny-Atlas/pull/67) | 2026-12-16 | merged 2026-12-16 | Step 12 PR 0: golden output files for every page | `claude/sweet-goodall-dw5hp7` |
| [66](https://github.com/popo54321/Destiny-Atlas/pull/66) | 2026-12-16 | merged 2026-12-16 | Step 12 review: findings and the rebuild plan | `claude/sweet-goodall-dw5hp7` |
| [65](https://github.com/popo54321/Destiny-Atlas/pull/65) | 2026-12-16 | merged 2026-12-16 | Thai for About, the map home and culture pages; entertainment notice | `claude/sweet-goodall-dw5hp7` |
| [64](https://github.com/popo54321/Destiny-Atlas/pull/64) | 2026-12-16 | merged 2026-12-16 | Thai for the Good days and Today reasons; plan for Magic is Real | `claude/sweet-goodall-dw5hp7` |
| [63](https://github.com/popo54321/Destiny-Atlas/pull/63) | 2026-12-16 | merged 2026-12-16 | Thai for Compatibility, Birth details and Export | `claude/sweet-goodall-dw5hp7` |
| [62](https://github.com/popo54321/Destiny-Atlas/pull/62) | 2026-12-16 | merged 2026-12-16 | Thai for Today, Year ahead, Calendar, Good days and Hindu astrology | `claude/sweet-goodall-dw5hp7` |
| [61](https://github.com/popo54321/Destiny-Atlas/pull/61) | 2026-12-16 | merged 2026-12-16 | Thai for Numerology | `claude/sweet-goodall-dw5hp7` |
| [60](https://github.com/popo54321/Destiny-Atlas/pull/60) | 2026-12-16 | merged 2026-12-16 | Thai for Western astrology | `claude/sweet-goodall-dw5hp7` |
| [59](https://github.com/popo54321/Destiny-Atlas/pull/59) | 2026-12-16 | merged 2026-12-16 | Thai for Plum Blossom I Ching and the fortune-telling arts | `claude/sweet-goodall-dw5hp7` |
| [58](https://github.com/popo54321/Destiny-Atlas/pull/58) | 2026-12-16 | merged 2026-12-16 | One look for shared pages, a style of its own for each art | `claude/sweet-goodall-dw5hp7` |
| [57](https://github.com/popo54321/Destiny-Atlas/pull/57) | 2026-12-16 | merged 2026-12-16 | Group the six cultures into three families | `claude/sweet-goodall-dw5hp7` |
| [56](https://github.com/popo54321/Destiny-Atlas/pull/56) | 2026-12-16 | merged 2026-12-16 | Thai for Bazi, Saju, Zi Wei, Feng shui, Thai astrology and the Nine Star Ki calendar | `claude/sweet-goodall-dw5hp7` |
| [55](https://github.com/popo54321/Destiny-Atlas/pull/55) | 2026-12-16 | merged 2026-12-16 | Header person switch for every page; plain meaning on every hour | `claude/sweet-goodall-dw5hp7` |
| [54](https://github.com/popo54321/Destiny-Atlas/pull/54) | 2026-12-16 | merged 2026-12-16 | Lucky colours and numbers; Today hour key and art filter | `claude/sweet-goodall-dw5hp7` |
| [53](https://github.com/popo54321/Destiny-Atlas/pull/53) | 2026-12-15 | merged 2026-12-15 | Language switch, and Thai for Nine Star Ki | `claude/sweet-goodall-dw5hp7` |
| [52](https://github.com/popo54321/Destiny-Atlas/pull/52) | 2026-12-15 | merged 2026-12-15 | Fix phone-width overflow (step 9) | `claude/sweet-goodall-dw5hp7` |
| [51](https://github.com/popo54321/Destiny-Atlas/pull/51) | 2026-12-15 | merged 2026-12-15 | Wording pass over the whole app | `claude/sweet-goodall-dw5hp7` |
| [50](https://github.com/popo54321/Destiny-Atlas/pull/50) | 2026-12-15 | merged 2026-12-15 | Fortune telling: 大六壬 Great Six Ren board | `claude/sweet-goodall-dw5hp7` |
| [49](https://github.com/popo54321/Destiny-Atlas/pull/49) | 2026-12-15 | merged 2026-12-15 | Fortune telling: 小六壬 finger reckoning | `claude/sweet-goodall-dw5hp7` |
| [48](https://github.com/popo54321/Destiny-Atlas/pull/48) | 2026-12-15 | merged 2026-12-15 | Fortune telling: 六爻 three-coin casting read by 納甲 | `claude/sweet-goodall-dw5hp7` |
| [47](https://github.com/popo54321/Destiny-Atlas/pull/47) | 2026-12-15 | merged 2026-12-15 | Plum Blossom: cast from a sign you notice, a count, or a word | `claude/sweet-goodall-dw5hp7` |
| [46](https://github.com/popo54321/Destiny-Atlas/pull/46) | 2026-12-15 | merged 2026-12-15 | Good days and Today: download chosen days and times as a calendar file | `claude/sweet-goodall-dw5hp7` |
| [45](https://github.com/popo54321/Destiny-Atlas/pull/45) | 2026-12-15 | merged 2026-12-15 | About the arts: a tab with a long article on each art | `claude/sweet-goodall-dw5hp7` |
| [44](https://github.com/popo54321/Destiny-Atlas/pull/44) | 2026-12-15 | merged 2026-12-15 | Explain the Good, Mixed, Hard and Not rated marks | `claude/sweet-goodall-dw5hp7` |
| [43](https://github.com/popo54321/Destiny-Atlas/pull/43) | 2026-12-15 | merged 2026-12-15 | Compatibility page, and each art's own way of counting the birth time | `claude/sweet-goodall-dw5hp7` |
| [42](https://github.com/popo54321/Destiny-Atlas/pull/42) | 2026-12-15 | merged 2026-12-15 | Roadmap: add self-updating Android app as the last step | `claude/roadmap-apk-update` |
| [41](https://github.com/popo54321/Destiny-Atlas/pull/41) | 2026-12-15 | closed without merging 2026-12-15 | Roadmap: Android APK auto-update kept for last | `claude/roadmap-apk` |
| [40](https://github.com/popo54321/Destiny-Atlas/pull/40) | 2026-12-15 | merged 2026-12-15 | Year ahead page: twelve months read by every art | `claude/year-ahead` |
| [39](https://github.com/popo54321/Destiny-Atlas/pull/39) | 2026-12-15 | merged 2026-12-15 | Every number box can be emptied and retyped | `claude/number-boxes` |
| [38](https://github.com/popo54321/Destiny-Atlas/pull/38) | 2026-12-15 | merged 2026-12-15 | Good days: many more purposes, grouped, judged by every art | `claude/more-purposes` |
| [37](https://github.com/popo54321/Destiny-Atlas/pull/37) | 2026-12-15 | merged 2026-12-15 | Make Destiny Atlas installable as an app that works offline | `claude/pwa` |
| [36](https://github.com/popo54321/Destiny-Atlas/pull/36) | 2026-12-15 | merged 2026-12-15 | Add a Today page: good and poor times now, across every art | `claude/today` |
| [35](https://github.com/popo54321/Destiny-Atlas/pull/35) | 2026-12-15 | merged 2026-12-15 | Rename the app Destiny Atlas, with an adventure map first page | `claude/atlas-home` |
| [34](https://github.com/popo54321/Destiny-Atlas/pull/34) | 2026-12-15 | merged 2026-12-15 | Add a roadmap so work can resume in any chat | `claude/roadmap` |
| [33](https://github.com/popo54321/Destiny-Atlas/pull/33) | 2026-12-15 | merged 2026-12-15 | Good days: clearer art and culture headings | `claude/gd-names` |
| [32](https://github.com/popo54321/Destiny-Atlas/pull/32) | 2026-12-15 | merged 2026-12-15 | Good days: fit the controls on phones and tighten the culture picker | `claude/gooddays-polish` |
| [31](https://github.com/popo54321/Destiny-Atlas/pull/31) | 2026-12-15 | merged 2026-12-15 | Good days: rated time slots for every art, grouped by culture | `claude/good-times` |
| [30](https://github.com/popo54321/Destiny-Atlas/pull/30) | 2026-12-15 | merged 2026-12-15 | Add a plain-English mode to every reading | `claude/plain-english` |
| [29](https://github.com/popo54321/Destiny-Atlas/pull/29) | 2026-12-15 | merged 2026-12-15 | Add a lock to each saved person | `claude/lock-profile` |
| [28](https://github.com/popo54321/Destiny-Atlas/pull/28) | 2026-12-15 | merged 2026-12-15 | Theme the whole page for the art being read | `claude/full-theme` |
| [27](https://github.com/popo54321/Destiny-Atlas/pull/27) | 2026-12-15 | merged 2026-12-15 | Keep every page inside the screen on phones | `claude/mobile-width` |
| [26](https://github.com/popo54321/Destiny-Atlas/pull/26) | 2026-12-15 | merged 2026-12-15 | Add an Export tab: profiles and calendar for any arts over a period, as one document for Claude | `claude/export` |
| [25](https://github.com/popo54321/Destiny-Atlas/pull/25) | 2026-12-15 | merged 2026-12-15 | Good days finder for every art, with All arts together | `claude/gooddays` |
| [24](https://github.com/popo54321/Destiny-Atlas/pull/24) | 2026-12-15 | merged 2026-12-15 | Group readings and calendars by tradition, with Read together summaries and per-art themes | `claude/groups` |
| [23](https://github.com/popo54321/Destiny-Atlas/pull/23) | 2026-12-15 | merged 2026-12-15 | Gender: male or female only; old data migrates to male | `claude/gender` |
| [22](https://github.com/popo54321/Destiny-Atlas/pull/22) | 2026-12-15 | merged 2026-12-15 | Add numerology: Pythagorean, Chaldean and Thai เลขศาสตร์, with calendar | `claude/numerology` |
| [21](https://github.com/popo54321/Destiny-Atlas/pull/21) | 2026-12-15 | merged 2026-12-15 | Add Vedic astrology (Jyotish) reading and Hindu panchang calendar | `claude/vedic` |
| [20](https://github.com/popo54321/Destiny-Atlas/pull/20) | 2026-12-15 | merged 2026-12-15 | Add Feng shui Flying Stars (玄空飛星) with Ming Gua, home charts and calendar | `claude/flyingstars` |
| [19](https://github.com/popo54321/Destiny-Atlas/pull/19) | 2026-12-15 | merged 2026-12-15 | Add Korean Saju reading and Korean almanac calendar | `claude/saju` |
| [18](https://github.com/popo54321/Destiny-Atlas/pull/18) | 2026-12-15 | merged 2026-12-15 | Add Zi Wei Dou Shu chart, reading and calendar | `claude/ziwei` |
| [17](https://github.com/popo54321/Destiny-Atlas/pull/17) | 2026-12-15 | merged 2026-12-15 | Bring the handover notes and README up to date | `claude/handover` |
| [16](https://github.com/popo54321/Destiny-Atlas/pull/16) | 2026-12-15 | merged 2026-12-15 | Add Plum Blossom I Ching casting and reading | `claude/plum` |
| [15](https://github.com/popo54321/Destiny-Atlas/pull/15) | 2026-12-15 | merged 2026-12-15 | Add Nine Star Ki reading and Japanese calendar | `claude/ninestar` |
| [14](https://github.com/popo54321/Destiny-Atlas/pull/14) | 2026-12-15 | merged 2026-12-15 | Add Western astrology calendar | `claude/western-calendar` |
| [13](https://github.com/popo54321/Destiny-Atlas/pull/13) | 2026-12-15 | merged 2026-12-15 | Add Thai calendar | `claude/thai-calendar` |
| [12](https://github.com/popo54321/Destiny-Atlas/pull/12) | 2026-12-15 | merged 2026-12-15 | Add Thai astrology reading | `claude/thai` |
| [11](https://github.com/popo54321/Destiny-Atlas/pull/11) | 2026-12-15 | merged 2026-12-15 | Add Western astrology reading | `claude/western` |
| [10](https://github.com/popo54321/Destiny-Atlas/pull/10) | 2026-12-15 | merged 2026-12-15 | Saved people, system picking page and plain-English time options | `claude/profiles` |
| [9](https://github.com/popo54321/Destiny-Atlas/pull/9) | 2026-12-15 | merged 2026-12-15 | In-app Bazi profile reading and reading-system picker | `claude/reading` |
| [8](https://github.com/popo54321/Destiny-Atlas/pull/8) | 2026-12-15 | merged 2026-12-15 | My chart in the calendar, almanac and good-day finder | `claude/good-days` |
| [7](https://github.com/popo54321/Destiny-Atlas/pull/7) | 2026-12-15 | merged 2026-12-15 | Deeper chart analysis | `claude/chart-analysis` |
| [6](https://github.com/popo54321/Destiny-Atlas/pull/6) | 2026-12-15 | merged 2026-12-15 | Bazi look: paper, ink and seal red, light only | `claude/bazi-theme` |
| [5](https://github.com/popo54321/Destiny-Atlas/pull/5) | 2026-12-15 | merged 2026-12-15 | One day rule for chart and calendar, exact year and luck dates | `claude/shared-rules` |
| [4](https://github.com/popo54321/Destiny-Atlas/pull/4) | 2026-12-15 | merged 2026-12-15 | Publish the app on GitHub Pages | `claude/github-pages` |
| [3](https://github.com/popo54321/Destiny-Atlas/pull/3) | 2026-12-15 | merged 2026-12-15 | Scaffold the app and build the Bazi chart page | `claude/project-thread-htxhsu` |
| [2](https://github.com/popo54321/Destiny-Atlas/pull/2) | 2026-12-15 | merged 2026-12-15 | Add Bazi calendar generator for any year | `claude/project-thread-4gwa18` |
| [1](https://github.com/popo54321/Destiny-Atlas/pull/1) | 2026-12-15 | merged 2026-12-15 | Add Copy for Claude export | `claude/project-thread-d1qio0` |

### Every release

| Date | Version | Title |
|---|---|---|
| 2026-12-23 | android-v2.2.0 | Holy Moo for Android 2.2.0 |
| 2026-12-22 | android-v2.1.0 | Holy Moo for Android 2.1.0 |
| 2026-12-17 | android-v2.0.0 | Holy Moo for Android 2.0.0 |
| 2026-12-17 | android-v2 | Destiny Atlas for Android (2) |
| 2026-12-16 | android-v1 | Destiny Atlas for Android (1) |

### Every commit on the main branch (252)

| Date | Commit | What | Files | Lines added | Lines removed |
|---|---|---|---|---|---|
| 2026-12-23 | `8ffa7a6` | Guides by topic, and an empty job board (J120) (#230) | 50 | 5283 | 3137 |
| 2026-12-23 | `f45dbdb` | A welcome screen until one birth date is in, and Android 2.2.0 without the cloud backup (J123, J122) (#229) | 72 | 874 | 514 |
| 2026-12-23 | `abdde2e` | Easier to see and to find your way: shapes beside colours, titles, focus and large text (J118) (#228) | 90 | 942 | 577 |
| 2026-12-23 | `8c36ee9` | The big pages in clear parts, and saved good days that match the screen (J121) (#227) | 156 | 1186 | 1304 |
| 2026-12-23 | `0f090b9` | Tests that pass on any day, one test set-up, and an APK only when there is one to publish (J120, part 1) (#226) | 162 | 62737 | 63714 |
| 2026-12-23 | `8e9a009` | Pages: each shared part built once, one stack of open panels (J114) (#225) | 287 | 1434 | 2059 |
| 2026-12-23 | `961eec8` | The whole app works offline after one visit, and a cut-off update can't break it (J122) (#224) | 117 | 1795 | 357 |
| 2026-12-23 | `e302567` | One shared calendar for the thirteen arts, with today marked in each (J115) (#223) | 76 | 1211 | 1442 |
| 2026-12-23 | `b84991c` | Dates of 2027 put right, and content and styles written once (J116, J119) (#222) | 133 | 844 | 952 |
| 2026-12-23 | `8ccca89` | A main art brings its people's customs with it, locked on (J124) (#221) | 41 | 559 | 227 |
| 2026-12-23 | `de053c1` | Saved people are safe, and Thai keeps its months in 2027 (J112, J125) (#220) | 276 | 3892 | 2716 |
| 2026-12-23 | `2db3c02` | Pages say what they show, and the eastern arts tidied (J110, J111) (#219) | 362 | 2221 | 1775 |
| 2026-12-23 | `df55785` | Birth details catch mistakes, and towns are found in Thai (J117) (#218) | 67 | 1584 | 469 |
| 2026-12-23 | `52f1dcd` | Core clean-up: wrong dates in exports, one place for month names, and the retired test version gone (J113) (#217) | 172 | 1669 | 1145 |
| 2026-12-23 | `0f94173` | The audit's first reports, and the clean-up jobs J110 to J121 (#216) | 8 | 631 | 1 |
| 2026-12-23 | `e7a3a38` | Fix the New Year card's button and the calendar's dots after changing month (#215) | 6 | 78 | 31 |
| 2026-12-23 | `5aba3c3` | My vows becomes My promises and thanks; four open questions settled (#214) | 11 | 64 | 49 |
| 2026-12-23 | `8404490` | Java and Bali, the thirteenth art, and an empty job board (J61) (#213) | 80 | 2524 | 87 |
| 2026-12-23 | `4a2133b` | Burmese Mahabote and Tibetan elements, and untick all in What to see (J59, J60) (#212) | 147 | 5690 | 196 |
| 2026-12-23 | `766661c` | One Everything in What to see, and every lucky colour on Home (#211) | 19 | 118 | 32 |
| 2026-12-23 | `9d9fb4b` | Bazi: when, the people in your chart and couples; and four old day counts (J83, J109) (#210) | 57 | 4035 | 85 |
| 2026-12-23 | `d7dccd6` | Three jobs: Thai cards to share, Chinese dates by birth animal, and when in Korean Saju (#209) | 129 | 8863 | 1960 |
| 2026-12-23 | `e5bc503` | Seven jobs: Sukuyō, Thai days for each month, deeper Thai and Indian readings, and more of the world (J78, J80, J92, J95, J106, J107, J108) (#208) | 271 | 10458 | 2794 |
| 2026-12-23 | `2b673a7` | Five jobs: more Korean, and festivals, places, charms and birthdays from around the world (#207) | 162 | 9519 | 1814 |
| 2026-12-23 | `014e5c8` | Nine jobs: a sounder Bazi, Indian readings of your own, planet moves, northern days, and the rest of the world (J57, J62, J63, J77, J81, J85, J94, J100, J104) (#206) | 287 | 13201 | 4095 |
| 2026-12-22 | `2a7df12` | Five jobs: a daily reading of your own, Zi Wei in three layers, a fuller home, Korean birth days and Japanese extras (J75, J84, J86, J87, J91) (#205) | 164 | 8684 | 2020 |
| 2026-12-22 | `4655778` | Seven jobs: Thai, Chinese, Korean, Japanese and Indian answers put right, Short readings, and What to see by region (J69, J70, J73, J90, J93, J98, J99) (#204) | 272 | 11245 | 5810 |
| 2026-12-22 | `6ce3306` | Tidier buttons: Ask AI says what it takes, and buttons line up on a phone (#203) | 26 | 111 | 56 |
| 2026-12-22 | `13d6b59` | Claim the second batch, and record Po's two decisions (#202) | 2 | 12 | 13 |
| 2026-12-22 | `07e038a` | Groundwork for new arts, and the first batch marked done (J97) (#201) | 162 | 2851 | 1153 |
| 2026-12-22 | `252e11c` | Year lord in Western astrology, and more Thai rules (J58, J66) (#200) | 139 | 5350 | 155 |
| 2026-12-22 | `1c922a1` | Seven jobs: wrong answers put right, and a quicker first minute (J67, J68, J71, J72, J74, J76, J96) (#199) | 204 | 4043 | 1006 |
| 2026-12-22 | `0209d41` | Claim the first batch of ten jobs (J58, J66, J67, J68, J71, J72, J74, J76, J96, J97) (#198) | 1 | 10 | 10 |
| 2026-12-22 | `21ae73e` | World expansion research, part 2, and the jobs that come out of it (#197) | 29 | 7575 | 18 |
| 2026-12-22 | `2068cc3` | Indian days worked out in under half the time (#196) | 4 | 48 | 20 |
| 2026-12-22 | `5988a03` | World expansion research (J50 to J52), and the five main arts (#189) | 68 | 21849 | 15 |
| 2026-12-22 | `647cac7` | The birth time adjusts itself to each art, with nothing to choose (J56) (#195) | 70 | 402 | 1103 |
| 2026-12-22 | `1cdc465` | Ask AI: a button on every part of a reading that takes just that part (J55) (#194) | 100 | 3420 | 1454 |
| 2026-12-22 | `82f5107` | The last check: faults found on every page, and the leftovers (J54) (#193) | 30 | 130 | 65 |
| 2026-12-22 | `04697fc` | The design fixes from the newcomer read (J47) (#192) | 242 | 7224 | 5654 |
| 2026-12-22 | `066b46f` | Panels opened from the computer menu go on top of the page (#191) | 3 | 11 | 0 |
| 2026-12-22 | `31c0578` | Every page rewritten for newcomers (J46) (#190) | 229 | 4156 | 3878 |
| 2026-12-22 | `df24b40` | A cow for every topic, no icon used twice (#188) | 34 | 300 | 133 |
| 2026-12-22 | `75f00cf` | Claim J50: the world expansion research starts (#187) | 2 | 6 | 5 |
| 2026-12-22 | `d38a83f` | The year setting: พ.ศ. or ค.ศ., apart from the language (J53) (#186) | 101 | 900 | 308 |
| 2026-12-22 | `384c90d` | Handover to Claude Code: one place to start (#185) | 5 | 94 | 11 |
| 2026-12-22 | `9dfcff3` | Handover for the year setting and the last live check (J53, J54) (#184) | 2 | 85 | 0 |
| 2026-12-22 | `3057ce2` | All the Thai rewritten (J48) (#183) | 300 | 19433 | 19216 |
| 2026-12-22 | `ba4cff4` | Reminders, pictures to share and a lucky wallpaper (J40), and lucky numbers without names (#177) | 127 | 2773 | 2678 |
| 2026-12-22 | `09e4538` | World expansion plan: Po's decisions on drawn or cast arts and on AD years (#182) | 2 | 14 | 14 |
| 2026-12-22 | `ab1918f` | Fix what the page-by-page check found on phones and computers (#181) | 35 | 198 | 69 |
| 2026-12-22 | `8d9bfd4` | Plan for the world expansion, so any chat can carry it on (J50 to J52) (#180) | 2 | 197 | 1 |
| 2026-12-22 | `7afafd6` | Home page: no gaps on a computer, nothing sticking out on a phone (#179) | 11 | 132 | 46 |
| 2026-12-22 | `e5840cd` | Show every ten-year period, and open its years on a tap, in the Chinese and Korean readings (#178) | 11 | 208 | 64 |
| 2026-12-22 | `100207a` | Fifth batch from the audit: festivals and holy days, places to pray (#176) | 74 | 4310 | 501 |
| 2026-12-22 | `6cf0514` | Fourth batch from the audit: your day, year ahead, readings by subject, a day for two, names, small arts (#175) | 217 | 18220 | 4287 |
| 2026-12-22 | `a22e340` | What to see: mix any traditions and single arts (J49) (#174) | 15 | 286 | 93 |
| 2026-12-22 | `69f6a3f` | Third batch from the audit: dreams in depth, charms, bracelets, chants, vows and rooms (#173) | 151 | 7841 | 577 |
| 2026-12-22 | `58ef87c` | Second batch from the audit: one answer everywhere, good days, feng shui by period, calculation fixes (#172) | 327 | 22508 | 16745 |
| 2026-12-22 | `60e89aa` | First batch from the audit: clash year, birthday, dreams, numbers, Japanese days (#171) | 154 | 8411 | 1806 |
| 2026-12-22 | `777ad89` | Thai: respectful words in Places to pray, and Po's Thai wording rules (#170) | 9 | 50 | 29 |
| 2026-12-22 | `3154a82` | Thai: เช็กอัปเดต instead of เช็กรุ่นใหม่ (#169) | 5 | 15 | 12 |
| 2026-12-22 | `e2117f8` | Claim J22 to J45 and record the decisions (#168) | 2 | 50 | 30 |
| 2026-12-22 | `05ef722` | Masters' audit: 13 reports and proposed jobs J22 to J44 (#167) | 16 | 1642 | 6 |
| 2026-12-22 | `95399ca` | Tidy old notes (J11) (#163) | 5 | 152 | 141 |
| 2026-12-22 | `1e8666a` | Make your own lucky bracelet (J2) (#165) | 14 | 912 | 93 |
| 2026-12-22 | `27d55ef` | Faster long exports in Web Workers (J10) (#166) | 16 | 865 | 40 |
| 2026-12-22 | `638bea5` | Feng shui compass (J9) (#164) | 24 | 1606 | 16 |
| 2026-12-22 | `eefcc0f` | A computer layout of its own (J21) (#160) | 27 | 1028 | 109 |
| 2026-12-22 | `ddb5c9a` | The other pages, answer first (J20) (#161) | 60 | 1209 | 429 |
| 2026-12-22 | `2c3f525` | Calendar month grid with traditional dates (J19) (#158) | 24 | 1382 | 83 |
| 2026-12-22 | `8216b70` | Today and Year ahead, answer first (J18) (#157) | 29 | 2953 | 2704 |
| 2026-12-21 | `29d103d` | Bottom bar and slim header (J17) (#156) | 31 | 936 | 187 |
| 2026-12-21 | `03a143e` | Claim J17, J18 and J19 (#155) | 1 | 5 | 4 |
| 2026-12-21 | `6358a2f` | What to see (J16): one choice in the header for the whole app (#154) | 38 | 935 | 91 |
| 2026-12-21 | `b48e14e` | Roadmap: add redesign jobs J16–J20 for a simpler phone layout (#153) | 1 | 46 | 8 |
| 2026-12-21 | `8502146` | Roadmap: J14 done, both apps checked on a real phone (#152) | 1 | 4 | 3 |
| 2026-12-21 | `fea388d` | Lucky home (J7): Thai house beliefs and Chinese feng shui for the home (#148) | 28 | 1186 | 162 |
| 2026-12-21 | `bbf8955` | Lucky names and numbers (J6): check a Thai name, a phone number or a car plate (#145) | 20 | 934 | 34 |
| 2026-12-21 | `40142b3` | Charms: 34 stones (J1); back-to-top button and phone layout in the home-screen app (#149) | 27 | 1229 | 31 |
| 2026-12-21 | `40b7ce3` | Signs and everyday beliefs: 51 sourced signs and ways to undo bad luck (J5) (#150) | 35 | 1814 | 86 |
| 2026-12-21 | `81688b3` | Dream meanings (J4): look up a dream in Thai, Chinese and Western dream books (#146) | 25 | 1483 | 40 |
| 2026-12-17 | `f7ce0a8` | Festivals and offerings: dates for any year, offerings and customs (J8) (#147) | 30 | 1849 | 29 |
| 2026-12-17 | `958456d` | Roadmap: claim J8 festivals and offerings (#143) | 1 | 1 | 1 |
| 2026-12-17 | `43428c6` | Roadmap: claim J6 lucky names and numbers (#144) | 1 | 1 | 1 |
| 2026-12-17 | `f1cff64` | Roadmap: take J1 (charms: stones and gems) (#139) | 1 | 1 | 1 |
| 2026-12-17 | `8ed5a37` | Roadmap: claim J5 (signs and everyday beliefs) (#141) | 1 | 1 | 1 |
| 2026-12-17 | `56adf60` | Roadmap: take J7 (Home) (#142) | 1 | 1 | 1 |
| 2026-12-17 | `f78bb0f` | A real Android app: no browser bar, offline, updates itself (2.0.0) (#138) | 82 | 3026 | 3404 |
| 2026-12-17 | `f0a2396` | Work only on main: retire the test branch next (#137) | 6 | 33 | 99 |
| 2026-12-17 | `f775d11` | App and updates card: Android and iPhone downloads on every device (#136) | 18 | 501 | 58 |
| 2026-12-17 | `8ca0001` | CLAUDE.md: keep the roadmap up to date in every pull request (Po's rule) (#135) | 2 | 5 | 0 |
| 2026-12-17 | `c07688c` | Roadmap: where things stand after Holy Moo went live (#134) | 1 | 4 | 2 |
| 2026-12-17 | `5310f8c` | Job board: drop "Chats working now" from the reply when a job is done (#133) | 2 | 1 | 2 |
| 2026-12-17 | `0ab3ccb` | Calendar: weeks start on Sunday, and Previous / Next month buttons (#131) | 28 | 199 | 21 |
| 2026-12-17 | `44bd49f` | J13: buttons inside the arts take the Holy Moo look (#132) | 4 | 11 | 9 |
| 2026-12-17 | `6c4d92e` | Job board: J3 done (#128) (#130) | 0 | 0 | 0 |
| 2026-12-17 | `d959777` | J12: make Holy Moo the live app (#129) | 0 | 0 | 0 |
| 2026-12-17 | `3e2b62b` | Places to pray: add Po's research (J3) (#128) | 17 | 1616 | 96 |
| 2026-12-17 | `a73752b` | Job board: J12 done (#129) | 1 | 1 | 1 |
| 2026-12-17 | `bd8bf7d` | Merge remote-tracking branch 'origin/next' into next | 0 | 0 | 0 |
| 2026-12-17 | `b95f977` | J12: name the Android app Holy Moo, with Holy Moo's colours | 4 | 27 | 16 |
| 2026-12-17 | `431b9fe` | Merge pull request #127 from popo54321/claude/zealous-maxwell-o6fnus | 0 | 0 | 0 |
| 2026-12-17 | `25fcae6` | Merge remote-tracking branch 'origin/main' into next | 0 | 0 | 0 |
| 2026-12-17 | `0e65968` | Job board: take J12 (#126) | 1 | 1 | 1 |
| 2026-12-17 | `b9ba6df` | Merge main into next: J15, your year in plain words (#125) | 0 | 0 | 0 |
| 2026-12-17 | `7f33e38` | J15: your year in plain words (plain month grid, element guide, Print my year) (#125) | 39 | 1266 | 28 |
| 2026-12-17 | `4c5817b` | Job board: add J15 and take it (#124) | 1 | 3 | 1 |
| 2026-12-17 | `5f0981f` | Merge remote-tracking branch 'origin/main' into HEAD | 0 | 0 | 0 |
| 2026-12-17 | `865c7b1` | Job board: a table of what each job needs, and a set reply when a job is done (#123) | 2 | 45 | 19 |
| 2026-12-17 | `dee30bd` | Merge remote-tracking branch 'origin/main' into HEAD | 0 | 0 | 0 |
| 2026-12-17 | `300844c` | Split the remaining work into a job board (#122) | 2 | 51 | 3 |
| 2026-12-17 | `0a1f40a` | Scrap herbs and remedies on next | 34 | 65 | 2868 |
| 2026-12-17 | `fcc292a` | Merge main into next: 10-year export, whole day by default, Japanese tradition | 0 | 0 | 0 |
| 2026-12-17 | `406985b` | Export up to 10 years, whole day by default, Japanese as its own tradition (#121) | 42 | 6806 | 4715 |
| 2026-12-16 | `cdb01e1` | Merge main into next: combined arts and fortune removal | 0 | 0 | 0 |
| 2026-12-16 | `4e9e5c8` | Combine the arts by tradition, and show where they split (#120) | 134 | 16589 | 2464 |
| 2026-12-16 | `b85faa0` | Herbs: test that folk beliefs come in both languages; note the lore in HANDOVER | 3 | 17 | 3 |
| 2026-12-16 | `4e49287` | Herbs: folk beliefs for comfrey, burdock, marshmallow, feverfew, linden and horsetail | 1 | 25 | 6 |
| 2026-12-16 | `0220450` | Herbs: folk beliefs for the Thai, Asian, Middle Eastern, American and garden herbs | 1 | 144 | 29 |
| 2026-12-16 | `d1d678d` | Roadmap: correct the folk beliefs count | 1 | 1 | 1 |
| 2026-12-16 | `e1504fa` | Handover and roadmap: European folk herbs | 2 | 3 | 2 |
| 2026-12-16 | `e2876f4` | Herbs: ten European folk remedies | 2 | 246 | 2 |
| 2026-12-16 | `7725339` | Herbs: 24 European folk herbs and a folk beliefs box | 10 | 732 | 43 |
| 2026-12-16 | `e810543` | Places to pray: 65 temples and shrines, browsed by topic (step 13) | 17 | 1583 | 84 |
| 2026-12-16 | `68aa05a` | Fill in Herbs and remedies: 44 herbs and 12 remedies | 17 | 1322 | 101 |
| 2026-12-16 | `59f0952` | Holy Moo: scrap fortune telling, prepare the new sections (step 13) | 167 | 2009 | 11552 |
| 2026-12-16 | `0b19cfa` | Remove fortune telling from the live app (Po's request, 16 December 2026) (#119) | 129 | 123 | 11500 |
| 2026-12-16 | `1c5bba6` | Holy Moo: the new name, the cow mascot and the new look (step 13) | 80 | 2391 | 2109 |
| 2026-12-16 | `7898f96` | Test version on branch next, at /next/ (Holy Moo) (#118) | 24 | 534 | 33 |
| 2026-12-16 | `6a271b7` | Roadmap: Po's order for the new sections (step 13) (#116) | 1 | 8 | 3 |
| 2026-12-16 | `722c78a` | Download button gives the real Android app; steps 7, 11 and 12 done (#115) | 3 | 9 | 8 |
| 2026-12-16 | `e6e1682` | Android app: Bubblewrap TWA built in Actions, Download for Android button (steps 7 and 11) (#114) | 16 | 3539 | 5 |
| 2026-12-16 | `123ca3c` | Tidy and guard: one style, no unused code, structure checks (step 12, PR 21) (#113) | 763 | 5357 | 5481 |
| 2026-12-16 | `e5d3915` | Words apart from rules (step 12, PR 20) (#112) | 361 | 7751 | 4317 |
| 2026-12-16 | `737a57a` | Sections above the arts; tabs built from the registry (step 12, PR 19) (#111) | 10 | 393 | 95 |
| 2026-12-16 | `f537621` | Pages in their own folders, split and lazy-loaded (step 12, PR 18) (#110) | 101 | 2677 | 2128 |
| 2026-12-16 | `6c89dcd` | Readable text colours everywhere, with a contrast check (#109) | 28 | 620 | 48 |
| 2026-12-16 | `a6631e9` | Calendar: tap a day to read it like Today (#108) | 20 | 540 | 87 |
| 2026-12-16 | `b65694f` | Bazi in its own folder (step 12, PR 16), part B (#107) | 60 | 147 | 144 |
| 2026-12-16 | `382e706` | Bazi in its own folder (step 12, PR 16), part A (#106) | 117 | 1812 | 1628 |
| 2026-12-16 | `0e8626d` | Saju in its own folder, split into chart, relations, 신살 and 대운 (step 12, PR 15) (#105) | 71 | 1235 | 1035 |
| 2026-12-16 | `26b7e27` | Fortune arts in their own folders, no import cycles (step 12, PR 17) (#104) | 63 | 300 | 191 |
| 2026-12-16 | `f4a78c8` | Flying Stars in its own folder (step 12, PR 13) (#103) | 57 | 674 | 549 |
| 2026-12-16 | `2bb8b11` | Zi Wei in its own folder, split into chart, stars and flow (step 12, PR 14) (#102) | 71 | 1434 | 1189 |
| 2026-12-16 | `2e432ef` | Nine Star Ki in its own folder, Lo Shu maths in core (step 12, PR 12) (#101) | 86 | 915 | 749 |
| 2026-12-16 | `5c1264f` | Vedic astrology in its own folder (step 12, PR 11) (#100) | 79 | 1104 | 949 |
| 2026-12-16 | `18cc8ef` | Thai astrology in its own folder (step 12, PR 10) (#99) | 73 | 1023 | 896 |
| 2026-12-16 | `de5cd48` | Western astrology in its own folder (step 12, PR 9) (#98) | 67 | 557 | 480 |
| 2026-12-16 | `e6f991c` | Numerology in its own folder (step 12, PR 8) (#97) | 74 | 570 | 438 |
| 2026-12-16 | `d0bc663` | One registry of arts (step 12, PR 7) (#96) | 44 | 878 | 468 |
| 2026-12-16 | `6d24161` | One place for tones and grades (step 12, PR 6) (#95) | 34 | 270 | 80 |
| 2026-12-16 | `38b2c80` | One person hook and one person picker (step 12, PR 5) (#94) | 24 | 323 | 211 |
| 2026-12-16 | `e2b5961` | Life periods: Thai life chapters, the Nine Star round, and every art side by side (#93) | 20 | 971 | 16 |
| 2026-12-16 | `44d4e5e` | Good days: games, luck and online purposes in "What for" (#92) | 13 | 197 | 8 |
| 2026-12-16 | `22e379b` | Tabs in an order that follows what people come to do (#91) | 2 | 9 | 2 |
| 2026-12-16 | `82a60db` | Calendar "Reset to defaults" and Good days times for any town (#90) | 15 | 379 | 69 |
| 2026-12-16 | `77c297b` | About the arts in plain words (#89) | 28 | 880 | 760 |
| 2026-12-16 | `0edc99f` | Birth details in plain words (#88) | 7 | 371 | 103 |
| 2026-12-16 | `f4dd720` | Fortune telling in plain words (#87) | 26 | 993 | 488 |
| 2026-12-16 | `7b549bb` | Compatibility: plain words on the art cards (#86) | 17 | 1902 | 353 |
| 2026-12-16 | `1890c96` | Year ahead in plain words (#85) | 14 | 2646 | 1591 |
| 2026-12-16 | `6f33a0b` | Good days in plain words: everyday reasons first, art terms in grey (#84) | 26 | 5476 | 126 |
| 2026-12-16 | `9705ce3` | Calendar in plain words: day cells and day detail for every art (#83) | 34 | 2777 | 1737 |
| 2026-12-16 | `64b0a1d` | Today in plain words: day summary, hours, lucky colours (#82) | 15 | 2458 | 1741 |
| 2026-12-16 | `0b0ac1d` | Put storage keys and stores in src/core/store (step 12, PR 4) (#81) | 40 | 423 | 417 |
| 2026-12-16 | `114017d` | Readings in plain words: Thai, Hindu and Western (#80) | 17 | 938 | 195 |
| 2026-12-16 | `bcb8e20` | Readings in plain words: Bazi, Saju and Zi Wei (#79) | 13 | 888 | 171 |
| 2026-12-16 | `212b7bb` | Readings in plain words: Nine Star Ki, Flying Stars and Numerology (#78) | 14 | 944 | 217 |
| 2026-12-16 | `3201a33` | Move stems, branches and relations into src/core/ganzhi with one pair finder (step 12, PR 3) (#77) | 89 | 597 | 373 |
| 2026-12-16 | `47376f9` | Chart page in plain words: four pillars, ten-year periods and years (#76) | 8 | 431 | 49 |
| 2026-12-16 | `d73c608` | Year ahead: art filter (#75) | 5 | 108 | 3 |
| 2026-12-16 | `8094521` | Compatibility: six kinds of bond, and advice on what to do and who does what (#74) | 16 | 926 | 152 |
| 2026-12-16 | `e59089d` | Numerology: no crash when a name has only vowels or only consonants (#73) | 2 | 13 | 3 |
| 2026-12-16 | `ccd454d` | Show the error instead of a blank page when a tab crashes (#72) | 4 | 116 | 16 |
| 2026-12-16 | `e22b202` | Today's colours worked out for the person in every art; give slow tests 30 s so main deploys again (#71) | 10 | 1067 | 672 |
| 2026-12-16 | `c8e46f9` | Readings filter instead of long jumps; clear birth-time choices; Thai by default (#70) | 14 | 170 | 77 |
| 2026-12-16 | `450edc4` | Step 12 PR 2: one copy of the date, zone and place helpers in src/core/time (#69) | 56 | 272 | 165 |
| 2026-12-16 | `159ae22` | Step 12 PR 1: one copy of each text helper in src/core/text (#68) | 46 | 186 | 136 |
| 2026-12-16 | `d08f627` | Step 12 PR 0: golden output files for every page in English and Thai (#67) | 69 | 163253 | 1 |
| 2026-12-16 | `e6f248f` | Step 12 review: findings and the rebuild plan (#66) | 4 | 545 | 3 |
| 2026-12-16 | `2f572d5` | Thai for About the arts, the map home and the culture pages; entertainment notice; step 10 done (#65) | 31 | 2617 | 264 |
| 2026-12-16 | `79e55a0` | Thai for the Good days and Today reasons; plan the wider Magic is Real app (#64) | 17 | 1763 | 437 |
| 2026-12-16 | `6085552` | Thai for Compatibility, Birth details, the Export page and the Install button (#63) | 16 | 1259 | 437 |
| 2026-12-16 | `62a599d` | Thai for Today, Year ahead, lucky colours, the Calendar, Good days and Hindu astrology (#62) | 33 | 3864 | 870 |
| 2026-12-16 | `1fbcab3` | Thai for Numerology (#61) | 10 | 2583 | 502 |
| 2026-12-16 | `c68cd64` | Thai for Western astrology (#60) | 7 | 1018 | 238 |
| 2026-12-16 | `986a39e` | Thai for Plum Blossom I Ching and the fortune-telling arts (#59) | 20 | 1811 | 310 |
| 2026-12-16 | `a1a0fa8` | One look for shared pages, a style of its own for each art (#58) | 12 | 252 | 31 |
| 2026-12-16 | `f50dc84` | Group the six cultures into three families (#57) | 10 | 173 | 40 |
| 2026-12-16 | `3a22c15` | Thai for Bazi, Saju, Zi Wei, Feng shui, Thai astrology and the Nine Star Ki calendar (#56) | 43 | 8232 | 1590 |
| 2026-12-16 | `b0e1c25` | Header person switch for every page; plain meaning on every hour (#55) | 29 | 249 | 221 |
| 2026-12-16 | `a7487d8` | Lucky colours and numbers (Today and Readings); Today: hour key per art and art filter (#54) | 11 | 795 | 8 |
| 2026-12-16 | `5578369` | Language switch (English \| ไทย) and Thai for Nine Star Ki; reading snapshot (#53) | 27 | 4535 | 164 |
| 2026-12-16 | `ae2f158` | Fix phone-width overflow found in the step 9 check; tick step 9 (#52) | 6 | 15 | 10 |
| 2026-12-16 | `ca2f98b` | Wording pass over the whole app (#51) | 39 | 111 | 105 |
| 2026-12-16 | `5e815b7` | Fortune telling: 大六壬 Great Six Ren board (#50) | 9 | 567 | 2 |
| 2026-12-16 | `9394938` | Fortune telling: 小六壬 finger reckoning (#49) | 8 | 414 | 2 |
| 2026-12-16 | `fb51b50` | Fortune telling: 六爻 three-coin casting read by 納甲 (#48) | 10 | 768 | 4 |
| 2026-12-16 | `bd3d6e5` | Plum Blossom: cast from a sign you notice, a count, or a word (#47) | 8 | 343 | 16 |
| 2026-12-16 | `46b4ec2` | Good days and Today: download chosen days and times as a calendar file (#46) | 10 | 342 | 4 |
| 2026-12-15 | `8b88286` | About the arts: a tab with a long article on each art (#45) | 18 | 1608 | 0 |
| 2026-12-15 | `3f8f96b` | Explain the Good, Mixed, Hard and Not rated marks (#44) | 3 | 40 | 5 |
| 2026-12-15 | `7b6d623` | Compatibility page, and each art's own way of counting the birth time (#43) | 25 | 1597 | 28 |
| 2026-12-15 | `dd38607` | Roadmap: add self-updating Android app as the last step (#42) | 1 | 9 | 1 |
| 2026-12-15 | `e3a83f3` | Year ahead page: twelve months read by every art (#40) | 7 | 694 | 5 |
| 2026-12-15 | `83ecabc` | Every number box can be emptied and retyped (#39) | 13 | 118 | 17 |
| 2026-12-15 | `caf6a2f` | Good days: 104 purposes in 13 sections, each judged by every art (#38) | 17 | 433 | 94 |
| 2026-12-15 | `a57b301` | Make Destiny Atlas installable as an app that works offline (#37) | 17 | 336 | 2 |
| 2026-12-15 | `2c985e7` | Add a Today page: good and poor times now, across every art (#36) | 11 | 449 | 29 |
| 2026-12-15 | `91d326a` | Rename the app Destiny Atlas, with an adventure map first page (#35) | 20 | 480 | 41 |
| 2026-12-15 | `4537616` | Add ROADMAP.md so work can resume in any chat (#34) | 2 | 87 | 0 |
| 2026-12-15 | `1851959` | Good days: clearer art and culture headings (#33) | 1 | 2 | 2 |
| 2026-12-15 | `c69e242` | Good days: tighter culture picker and controls that fit a phone (#32) | 2 | 21 | 16 |
| 2026-12-15 | `4381e09` | Good days: rated time slots for every art, grouped by culture (#31) | 16 | 1399 | 91 |
| 2026-12-15 | `f01fd9f` | Add a plain-English mode to every reading (#30) | 35 | 3951 | 40 |
| 2026-12-15 | `b7762a5` | Add a lock to each saved person (#29) | 6 | 61 | 8 |
| 2026-12-15 | `f1d8864` | Theme the whole page for the art being read (#28) | 15 | 133 | 28 |
| 2026-12-15 | `34d74a6` | Keep every page inside the screen on phones (#27) | 1 | 17 | 0 |
| 2026-12-15 | `c649705` | Add an Export tab: one document for Claude with any arts' profiles and calendar over a period (#26) | 15 | 1839 | 3 |
| 2026-12-15 | `a54618a` | Group readings and calendars by tradition, with Read together summaries and per-art themes (#24) | 14 | 1368 | 76 |
| 2026-12-15 | `1aebde4` | Good days finder for every art, with All arts together (#25) | 17 | 1906 | 81 |
| 2026-12-15 | `9951ce7` | Drop the 'Not given' gender option; migrate old data to male (#23) | 23 | 268 | 276 |
| 2026-12-15 | `7bce073` | Add Vedic astrology (Jyotish) reading and Hindu panchang calendar (#21) | 14 | 2494 | 1 |
| 2026-12-15 | `2c0ea7b` | Add Zi Wei Dou Shu chart, reading and calendar (#18) | 13 | 1997 | 1 |
| 2026-12-15 | `793ea5c` | Add Feng shui Flying Stars: Ming Gua, home natal charts, yearly and monthly stars, and calendar (#20) | 14 | 2047 | 1 |
| 2026-12-15 | `fc9c76f` | Add numerology: Pythagorean, Chaldean and Thai เลขศาสตร์ with calendar (#22) | 15 | 2607 | 1 |
| 2026-12-15 | `9a81d36` | Add Korean Saju reading and Korean almanac calendar (#19) | 13 | 2033 | 2 |
| 2026-12-15 | `94d017b` | Bring the handover notes and README up to date (#17) | 2 | 60 | 179 |
| 2026-12-15 | `2836f7f` | Add Plum Blossom I Ching casting and reading (#16) | 9 | 1025 | 0 |
| 2026-12-15 | `de3785f` | Add Japanese Nine Star Ki reading and calendar (#15) | 11 | 888 | 1 |
| 2026-12-15 | `d2d9c41` | Add Western astrology calendar: moon phases, sign changes, retrogrades, eclipses and planetary hours (#14) | 5 | 411 | 0 |
| 2026-12-15 | `0d9bbe9` | Add Thai calendar and a calendar picker for each art (#13) | 6 | 373 | 2 |
| 2026-12-15 | `26701c2` | Add Thai astrology: rasi chart, taksa, life periods and profile reading (#12) | 10 | 830 | 3 |
| 2026-12-15 | `5642ff3` | Add Western astrology: chart wheel, houses, aspects and profile reading (#11) | 17 | 872 | 1 |
| 2026-12-15 | `d4af09d` | Saved people, a system picking page and plain-English time options (#10) | 16 | 715 | 157 |
| 2026-12-15 | `8984379` | Add an in-app Bazi profile reading and a reading-system picker (#9) | 9 | 472 | 6 |
| 2026-12-15 | `a9b856e` | Link my chart to the calendar, add the almanac and a good-day finder (#8) | 9 | 759 | 9 |
| 2026-12-15 | `2cae5eb` | Deeper chart analysis: Ten Gods profile, strength, useful elements, pattern, stars, palaces, yearly pillars (#7) | 12 | 1115 | 38 |
| 2026-12-15 | `a2bbba0` | Bazi look: paper, ink and seal red, light only (#6) | 7 | 107 | 82 |
| 2026-12-15 | `36faa16` | Share one day rule between chart and calendar; use exact year and luck dates (#5) | 16 | 186 | 41 |
| 2026-12-15 | `e37204b` | Deploy to GitHub Pages and run checks on every push (#4) | 2 | 48 | 0 |
| 2026-12-15 | `f3a9c6f` | Merge pull request #1 from popo54321/claude/project-thread-d1qio0 | 0 | 0 | 0 |
| 2026-12-15 | `d99e794` | Merge pull request #2 from popo54321/claude/project-thread-4gwa18 | 0 | 0 | 0 |
| 2026-12-15 | `980489b` | Merge pull request #3 from popo54321/claude/project-thread-htxhsu | 0 | 0 | 0 |
| 2026-12-15 | `efb1e70` | Add project handover document | 1 | 203 | 0 |
| 2026-12-15 | `969a54a` | Merge branch 'claude/project-thread-htxhsu' of https://github.com/popo54321/Bazi-and-I-Ching-Reading into claude/project-thread-4gwa18 | 0 | 0 | 0 |
| 2026-12-15 | `92c8e12` | Join history with main | 0 | 0 | 0 |
| 2026-12-15 | `d393bad` | Initial empty commit | 0 | 0 | 0 |
| 2026-12-15 | `348f629` | Add Bazi calendar generator for any year | 16 | 971 | 6 |
| 2026-12-15 | `2079c44` | Add Copy for Claude export and button on the chart page | 9 | 505 | 0 |
| 2026-12-15 | `fa728d1` | Scaffold Vite + React app and build the Bazi chart page | 25 | 3454 | 0 |

Commits below sit only on side branches. Many are the original steps of a pull request that was squashed into one commit on the main branch, so they aren't necessarily lost work.

### Commits only on side branches (296)

| Date | Commit | What | Files | Lines added | Lines removed |
|---|---|---|---|---|---|
| 2026-12-23 | `124d2c6` | Guides by topic, and an empty job board (J120) | 50 | 5283 | 3137 |
| 2026-12-22 | `5a67705` | More Thai rules checked a second time; J66 can start | 4 | 442 | 4 |
| 2026-12-22 | `83c8695` | The research split into jobs, J57 to J109 | 4 | 440 | 16 |
| 2026-12-22 | `6578f03` | Merge remote-tracking branch 'origin/main' into claude/happy-goldberg-437z5u | 0 | 0 | 0 |
| 2026-12-22 | `15dcaf2` | Po's answers on the extra Thai rules | 1 | 4 | 0 |
| 2026-12-22 | `fa20b36` | Festivals from around the world, by Po's rules | 1 | 707 | 0 |
| 2026-12-22 | `dd9457f` | Po's answers on places, numbers and colours | 1 | 7 | 0 |
| 2026-12-22 | `65ba964` | More Thai rules: where they go in the app | 1 | 420 | 0 |
| 2026-12-22 | `8d010ae` | Charms from around the world, and the list of what J67 takes out | 2 | 624 | 0 |
| 2026-12-22 | `f7bc95e` | Numbers, colours and reminders from around the world | 1 | 509 | 0 |
| 2026-12-22 | `932c298` | Places to pray around the world, by Po's two rules | 1 | 471 | 0 |
| 2026-12-22 | `e679103` | Lucky home and directions from around the world | 1 | 619 | 0 |
| 2026-12-22 | `ffe6c7f` | Po: use the older pagan day where there is one | 2 | 2 | 1 |
| 2026-12-22 | `a76316c` | Northern Thai days: where they go; mark what Po's rule takes out | 7 | 306 | 0 |
| 2026-12-22 | `a189340` | Year lord: where it goes in the app | 1 | 346 | 0 |
| 2026-12-22 | `f2727b6` | Gaps: the African arts | 1 | 300 | 0 |
| 2026-12-22 | `7916f64` | Java and Bali: where it goes in the app | 1 | 492 | 0 |
| 2026-12-22 | `ff102d3` | Po: build the four extra Thai rules (J66) | 3 | 6 | 2 |
| 2026-12-22 | `fbf9d1d` | Merge main (world research done) | 0 | 0 | 0 |
| 2026-12-22 | `4c1b0bf` | Po's rule: nothing from the Abrahamic religions | 5 | 15 | 2 |
| 2026-12-22 | `61750ef` | Prayers and vows from around the world | 1 | 393 | 0 |
| 2026-12-22 | `f168db4` | More Thai rules, birthdays and ages, and the plan for the menu topics | 5 | 1479 | 0 |
| 2026-12-22 | `c86fec1` | Indian days worked out in under half the time | 4 | 48 | 20 |
| 2026-12-22 | `5d037c0` | World expansion notes: what is really left before it, and lucky names is gone | 1 | 2 | 2 |
| 2026-12-22 | `30d09b6` | Handover to Claude Code: one place to start, and the newcomer read | 5 | 92 | 9 |
| 2026-12-22 | `86e6037` | Record #183, whose content this branch already holds | 0 | 0 | 0 |
| 2026-12-22 | `16d98db` | Parked: the newcomer read of every page (J46), English and Thai | 195 | 1382 | 1062 |
| 2026-12-22 | `7ea483d` | Handover for the year setting and the last live check (J53, J54) | 2 | 85 | 0 |
| 2026-12-22 | `dc459f7` | A script that finds years in the wrong count, and the handover for the year setting | 3 | 149 | 3 |
| 2026-12-22 | `f26090c` | Chart words sized to fit their column on a phone | 1 | 1 | 0 |
| 2026-12-22 | `e639d66` | English words no longer run together in the Chinese chart on a phone | 3 | 10 | 3 |
| 2026-12-22 | `6cc1464` | Years in พ.ศ. or ค.ศ. as a setting of its own; dates typed as day, month and year | 35 | 436 | 89 |
| 2026-12-22 | `892c4b5` | Parked: Thai years in readings (to become a setting) | 16 | 83 | 32 |
| 2026-12-22 | `064ece9` | Thai wording: tests, notes and history for the rewritten Thai | 64 | 14041 | 13936 |
| 2026-12-22 | `422f944` | Record #177, whose content this branch already holds | 0 | 0 | 0 |
| 2026-12-22 | `3d84fca` | Merge main: expansion plan | 0 | 0 | 0 |
| 2026-12-22 | `800a641` | Thai of places, festivals, dreams, signs and the rest | 80 | 764 | 749 |
| 2026-12-22 | `fa66ed0` | Thai of the main pages, menus and settings | 27 | 249 | 249 |
| 2026-12-22 | `6e12ebb` | Add the pull request number | 1 | 1 | 1 |
| 2026-12-22 | `16aa92b` | World expansion plan: Po's decisions on drawn or cast arts and on AD years | 2 | 14 | 14 |
| 2026-12-22 | `8a514b1` | Merge lucky numbers and main into the Thai wording | 0 | 0 | 0 |
| 2026-12-22 | `866f5a7` | Merge main: fixes on every page | 0 | 0 | 0 |
| 2026-12-22 | `dae5ca3` | Lucky numbers only: the name check and name finder are taken out (Po) | 49 | 168 | 2652 |
| 2026-12-22 | `81dbd29` | Merge main: ten-year cards and home page fixes | 0 | 0 | 0 |
| 2026-12-22 | `d76d047` | Fix what the page-by-page check found on phones and computers | 35 | 198 | 69 |
| 2026-12-22 | `042cfa4` | Add the pull request number | 1 | 1 | 1 |
| 2026-12-22 | `dd2be2f` | Plan for the world expansion, so any chat can carry it on (J50 to J52) | 2 | 197 | 1 |
| 2026-12-22 | `27b84f2` | Thai of the nine arts, rewritten from the reviews | 118 | 3948 | 3851 |
| 2026-12-22 | `3115cbb` | Home page: no gaps on a computer, nothing sticking out on a phone | 11 | 132 | 46 |
| 2026-12-22 | `d975cbc` | Show every ten-year period, and open its years on a tap, in the Chinese and Korean readings | 11 | 208 | 64 |
| 2026-12-22 | `0668766` | Fix one template | 1 | 1 | 1 |
| 2026-12-22 | `debd5c4` | Thai wording, first pass: exact rows from the reviews and app-wide spelling | 147 | 1101 | 1101 |
| 2026-12-22 | `a13dfd5` | Record #176, whose content this branch already holds | 0 | 0 | 0 |
| 2026-12-22 | `e203338` | Today golden files gain the picture button | 1 | 12 | 0 |
| 2026-12-22 | `6ead562` | Sixth batch from the audit: reminders, pictures to share and a lucky wallpaper | 0 | 0 | 0 |
| 2026-12-22 | `f458179` | Today: load the holy days only in a browser | 1 | 5 | 3 |
| 2026-12-22 | `213fc14` | Record #175, whose content this branch already holds | 0 | 0 | 0 |
| 2026-12-22 | `2c2e069` | Fifth batch from the audit: festivals and holy days, places to pray | 4 | 49 | 7 |
| 2026-12-22 | `9949d87` | Merge J39 (festivals and holy days) | 0 | 0 | 0 |
| 2026-12-22 | `8c018d3` | Merge J43 (places to pray) | 0 | 0 | 0 |
| 2026-12-22 | `22e0f3e` | Fourth batch from the audit: your day, year ahead, readings by subject, a day for two, names, small arts | 16 | 199 | 75 |
| 2026-12-22 | `686252f` | Merge the last commit of j41 | 0 | 0 | 0 |
| 2026-12-22 | `ab41f85` | Merge the last commit of j38 | 0 | 0 | 0 |
| 2026-12-22 | `96c4a9e` | Merge the last commit of j37 | 0 | 0 | 0 |
| 2026-12-22 | `007aa9c` | Merge main (#174) | 0 | 0 | 0 |
| 2026-12-22 | `d5207d5` | Record #173, whose content this branch already holds | 0 | 0 | 0 |
| 2026-12-22 | `5688cbe` | Notes: J43 has Sri Lanka | 1 | 2 | 2 |
| 2026-12-22 | `7a05477` | Notes for the unfinished jobs: state, Thai reviews and job notes | 19 | 1870 | 0 |
| 2026-12-22 | `19082e5` | WIP fourth batch: Year ahead page snapshot | 1 | 12 | 0 |
| 2026-12-22 | `a0a640e` | WIP J37: marks and sentences that agree, and the love link | 10 | 211 | 24 |
| 2026-12-22 | `ced9af5` | WIP J39: festivals and holy days | 44 | 2215 | 177 |
| 2026-12-22 | `ca689d8` | WIP J41: the cultural check on the name finder | 9 | 91 | 84 |
| 2026-12-22 | `ee89151` | WIP J43: places to pray | 6 | 24 | 12 |
| 2026-12-22 | `693a2f0` | What to see: mix any traditions and single arts (J49) | 15 | 286 | 93 |
| 2026-12-22 | `36d7fbc` | J38: Thai calendar file, reasons that name the person, and days for two read in slices | 16 | 492 | 55 |
| 2026-12-22 | `ad5281e` | Places to pray: search, gods to choose by, fuller entries and South Asia (J43) | 26 | 2025 | 314 |
| 2026-12-22 | `f483d78` | Merge J44 small arts and J45 토정비결 | 0 | 0 | 0 |
| 2026-12-22 | `e81666c` | Merge J41 name finder | 0 | 0 | 0 |
| 2026-12-22 | `d2f1271` | Fourth batch: snapshots, and the tests that two jobs changed together | 16 | 8351 | 3785 |
| 2026-12-22 | `dfa6406` | Add Korea's New Year fortune book to Year ahead (J45) | 11 | 578 | 2 |
| 2026-12-22 | `d38b2ca` | Say in the Signs note that moles are there too (J44) | 1 | 1 | 1 |
| 2026-12-22 | `01fe078` | Name finder: 646 Thai first names and 63 nicknames by birth day and wish (J41) | 14 | 1861 | 16 |
| 2026-12-22 | `ba01fef` | Android app 2.1.0: local notifications, icon, permissions, release notes (J40) | 9 | 67 | 6 |
| 2026-12-22 | `5990f98` | Add opt-in reminders and the lucky wallpaper (J40) | 36 | 1664 | 6 |
| 2026-12-22 | `c85c854` | Share today, good days, a match or a dream as a picture (J40) | 34 | 803 | 11 |
| 2026-12-22 | `179828f` | Merge J38 good days for two and fuller Compatibility | 0 | 0 | 0 |
| 2026-12-22 | `a71f675` | Merge J30 your day and J36 year ahead for every art | 0 | 0 | 0 |
| 2026-12-22 | `3143b11` | Record the published second batch (same content as integ2) | 0 | 0 | 0 |
| 2026-12-22 | `ee448c2` | J36: a Thai period of a day or two at the edge of a month is left out of its text | 1 | 1 | 1 |
| 2026-12-22 | `5021637` | Merge the third batch | 0 | 0 | 0 |
| 2026-12-22 | `fb6884f` | Third batch from the audit: dreams in depth, charms, bracelets, chants, vows and rooms | 151 | 7841 | 577 |
| 2026-12-22 | `b216d95` | Handover: prayer sources and corrections (J35) | 1 | 7 | 0 |
| 2026-12-22 | `88abbd3` | J36: Year ahead has months for every art | 29 | 939 | 127 |
| 2026-12-22 | `013373e` | Add the small arts: moles, seven numbers, unlucky ages and the Maya day (J44) | 34 | 1748 | 14 |
| 2026-12-22 | `0d93ef2` | Merge branch 'integ2' into wip-j38 | 0 | 0 | 0 |
| 2026-12-22 | `cee7fef` | Merge the prayer corrections (J35) | 0 | 0 | 0 |
| 2026-12-22 | `31f18eb` | Chants: the Thai expert's corrections, how to pour the water, and taller buttons on Today (J35) | 6 | 53 | 27 |
| 2026-12-22 | `9153f36` | Merge J37 readings by subject | 0 | 0 | 0 |
| 2026-12-22 | `c970fbd` | Readings by subject: love, work, money, health and family (J37), with the audit fixes left from Western, Bazi and Saju | 32 | 1444 | 61 |
| 2026-12-22 | `6dfcf97` | Third batch from the audit: roadmap, handover and update history | 3 | 123 | 11 |
| 2026-12-22 | `9e23a32` | J38: easier-to-tap detail rows on Compatibility | 1 | 1 | 1 |
| 2026-12-22 | `8859f81` | Snapshots: ไท้ส่วย spelling in the feng shui readings | 4 | 106 | 106 |
| 2026-12-22 | `60449de` | Merge J33 bracelet and J34 charm finder | 0 | 0 | 0 |
| 2026-12-22 | `e014072` | Merge J35 chants and vows | 0 | 0 | 0 |
| 2026-12-22 | `2a9135d` | J38: Thai wording by the style guide | 5 | 13 | 13 |
| 2026-12-22 | `704709c` | Merge J32 dream details, diary and other countries | 0 | 0 | 0 |
| 2026-12-22 | `a25a0e7` | Merge J42 rooms on the plan, condos, Vastu and 鬼門 | 0 | 0 | 0 |
| 2026-12-22 | `4e4428b` | Merge integ2 (J22 and the second batch) into the charm finder and bracelet maker | 0 | 0 | 0 |
| 2026-12-22 | `412defa` | Contrast check: visit the chants and vows pages (J35) | 1 | 13 | 4 |
| 2026-12-22 | `553d1ea` | Your rooms on the plan, condos read two ways, Vastu and 鬼門 (J42) | 36 | 1412 | 65 |
| 2026-12-22 | `c1b0f26` | Chants and vows: calmer words, links only where no old source was found, key counts (J35) | 8 | 17 | 16 |
| 2026-12-22 | `619b659` | Merge the second batch from the audit into J30 and J36 | 0 | 0 | 0 |
| 2026-12-22 | `9a37a0b` | J38: good days for two people, and Compatibility cards that say what goes well, where you may rub and what to do | 35 | 1333 | 93 |
| 2026-12-22 | `0ec4d13` | Chants to read aloud, and a private list of vows (J35) | 48 | 2241 | 71 |
| 2026-12-22 | `e8ac954` | Merge the dream choices and diary (J32) into the newest work | 0 | 0 | 0 |
| 2026-12-22 | `552d8dd` | Charm finder: 40 charms by wish and tradition, with first use, care, taboos and safety, and a guide to getting one safely | 18 | 1270 | 17 |
| 2026-12-22 | `97bfa21` | Dream diary: unsaved text is kept as a draft per person until it is saved or discarded (J32) | 8 | 170 | 54 |
| 2026-12-22 | `0319251` | J30: Home's Your day card, and the next good day when a day says avoid | 39 | 1117 | 109 |
| 2026-12-22 | `993dc22` | Dreams page: What happened in it, After a bad dream, the diary, and taller source links (J32) | 18 | 776 | 106 |
| 2026-12-22 | `aea28ac` | Dream diary: kept on the device per person, and part of the people file (J32) | 8 | 228 | 8 |
| 2026-12-22 | `73fb23d` | Dreams: choices inside a dream, other countries, and customs after a bad dream (J32 data) | 8 | 839 | 0 |
| 2026-12-22 | `3998d7c` | Second batch from the audit: one answer everywhere, good days, feng shui by period, calculation fixes | 327 | 22508 | 16745 |
| 2026-12-22 | `3255af7` | Second batch from the audit: roadmap, handover, update history and snapshots | 47 | 17790 | 15489 |
| 2026-12-22 | `3958a5e` | Merge J25 good days you can rely on | 0 | 0 | 0 |
| 2026-12-22 | `3ed0377` | Merge J26 smaller calculation fixes | 0 | 0 | 0 |
| 2026-12-22 | `8046bd8` | Merge J24 feng shui by current period | 0 | 0 | 0 |
| 2026-12-22 | `13e9c12` | Merge J22 one choice, one answer | 0 | 0 | 0 |
| 2026-12-22 | `f14cc52` | Bracelet maker: the birth-weekday stone first, everyday stones in place of precious ones, no barred pairs, swap a stone, keep your choices | 18 | 678 | 192 |
| 2026-12-22 | `ac5ea64` | Merge branch 'wip-j22' into wip-j38 | 0 | 0 | 0 |
| 2026-12-22 | `b723e50` | First batch from the audit: roadmap, handover, update history, snapshots and checked Thai wording | 25 | 1362 | 857 |
| 2026-12-22 | `292c852` | Good days: Thai wording checked against the style guide, and a day both best and worst stays a bad one in the calendar | 7 | 11 | 8 |
| 2026-12-22 | `e6b7f6b` | Thai wording after a last read: pairs joined with และ, plainer element lines | 6 | 9 | 7 |
| 2026-12-22 | `df23521` | Keep Western years in the Thai feng shui article (J24) | 1 | 1 | 1 |
| 2026-12-22 | `493754c` | Thai wording on the names page follows the style guide: site names in Thai letters, no อัปมงคล | 3 | 47 | 47 |
| 2026-12-22 | `48d5aab` | Two older tests expect the new date and name spacing | 2 | 2 | 2 |
| 2026-12-22 | `b6e1e5b` | Keep the calendar open without birth details; advice points to good times only when there are some | 12 | 34 | 24 |
| 2026-12-22 | `efa4517` | Merge J28 and J29 clash year and birthday | 0 | 0 | 0 |
| 2026-12-22 | `d648f8f` | Merge J27 names, phones and plates | 0 | 0 | 0 |
| 2026-12-22 | `13cdc14` | Merge J31 dream search and 72 more dreams | 0 | 0 | 0 |
| 2026-12-22 | `28c7dce` | Merge J23 Japanese lucky days | 0 | 0 | 0 |
| 2026-12-22 | `b28e4ae` | J28 and J29: the clash year (ปีชง) and Your birthday | 26 | 1686 | 10 |
| 2026-12-22 | `db6953e` | Places to pray: the seven missing birth-year chedis, three clash-year temples and a link to one place | 4 | 249 | 3 |
| 2026-12-22 | `a5872d4` | Feng shui: read older homes by the period running now (J24) | 39 | 1070 | 232 |
| 2026-12-22 | `8840bde` | Names, phone numbers and plates: one correct checker (J27) | 42 | 1927 | 603 |
| 2026-12-22 | `a7417f7` | Korean years and days and the Western surgery and New Moon advice: verdicts that follow the art's own rules | 11 | 142 | 21 |
| 2026-12-22 | `29f8732` | Dreams and Signs: search box, close dreams, care line, and tests (J31) | 17 | 578 | 44 |
| 2026-12-22 | `b26e3e1` | Thai: proper respectful words for kings, Buddha images, monks and gods in Places to pray | 8 | 44 | 26 |
| 2026-12-22 | `f098630` | Work out Japanese lucky days on Japan's own calendar | 29 | 768 | 117 |
| 2026-12-22 | `027dae8` | Thai good days: one voice when the books disagree, the harsh hours' own uses, and Friday births' Wednesday night | 8 | 205 | 33 |
| 2026-12-22 | `d4ef1ce` | Zi Wei: harsh stars, 七殺朝斗; plain At a glance lines for Zi Wei, Saju and Nine Star Ki | 23 | 166 | 87 |
| 2026-12-22 | `a1f87c0` | Tests for one choice, one answer; print and dates follow the choice | 25 | 298 | 64 |
| 2026-12-22 | `de72b80` | Hindu good days: cut the hours where the star, lunar day, yoga or Moon sign turns | 10 | 155 | 26 |
| 2026-12-22 | `290ae3a` | Rule: no slang at all, Po's final word | 1 | 1 | 1 |
| 2026-12-22 | `41fed34` | Rule: timeless slang is fine, trend slang is not | 1 | 1 | 1 |
| 2026-12-22 | `ecb0f7c` | Rule: no slang | 1 | 1 | 1 |
| 2026-12-22 | `0dcd259` | Roadmap: Gen Z and late Gen Y readers join J48 | 1 | 2 | 2 |
| 2026-12-22 | `252bb63` | Rule: English words in Thai text are written in Thai letters; add job J48 | 2 | 6 | 3 |
| 2026-12-22 | `03f5580` | Dreams: 72 more dreams, corrected entries, and a new search shared with Signs (J31) | 28 | 1680 | 95 |
| 2026-12-22 | `9dcd62b` | Bazi and Saju: patterns, stars, stretch dates, two-way charts, the useful element and why a year is hard | 32 | 395 | 108 |
| 2026-12-22 | `b983668` | Numerology: the best personal number makes a good day by itself | 2 | 27 | 5 |
| 2026-12-22 | `e689902` | Zi Wei: hours for charts with an empty palace, one verdict for day, calendar and month | 11 | 274 | 121 |
| 2026-12-22 | `7d37ce0` | One choice of what to see gives one answer on every page | 105 | 1040 | 328 |
| 2026-12-22 | `ff5d7e6` | Chinese good days: obey the almanac's closed days, warn on wedding customs, and one rating for hours and best time | 10 | 380 | 115 |
| 2026-12-22 | `202eb11` | Vedic: a colour is never both lucky and to avoid, and Today follows the same rule | 4 | 102 | 25 |
| 2026-12-22 | `a3d5ba9` | Western: Lilith, return dates, ties, day births, Sun and Moon strength, and the Moon with no birth time | 22 | 233 | 72 |
| 2026-12-22 | `7aa644f` | Share the UTC+9 lunar calendar between Korea and Japan | 2 | 216 | 132 |
| 2026-12-22 | `38c6ec8` | Thai: rising sign abroad, yearly wheel centre, star number, inner planet and plainer Thai | 20 | 258 | 61 |
| 2026-12-21 | `ca735de` | Tidy old notes (J11) | 5 | 152 | 141 |
| 2026-12-21 | `51e0e57` | Handover: the contrast check passed in the build | 1 | 1 | 1 |
| 2026-12-21 | `a3eacdf` | Make your own lucky bracelet (J2) | 14 | 912 | 93 |
| 2026-12-21 | `d5e7e74` | Faster long exports in Web Workers (J10) | 16 | 865 | 40 |
| 2026-12-21 | `8906d73` | Roadmap: J9 is #164 | 1 | 4 | 4 |
| 2026-12-21 | `be88ccc` | Feng shui compass (J9) | 24 | 1606 | 16 |
| 2026-12-21 | `f38c23a` | Claim J2, J9, J10 and J11 | 1 | 6 | 5 |
| 2026-12-21 | `4d07bc8` | A computer layout of its own (J21) | 27 | 1028 | 109 |
| 2026-12-21 | `d931fee` | Mark J20 done (#161) in the roadmap | 1 | 3 | 3 |
| 2026-12-21 | `d8d777a` | The other pages, answer first (J20) | 60 | 1209 | 429 |
| 2026-12-21 | `e1c538d` | Claim J20 and J21 | 1 | 3 | 3 |
| 2026-12-21 | `48fceae` | J19 on top of J17 and J18: the day panel closes with Android's back button | 2 | 12 | 1 |
| 2026-12-21 | `e67c40e` | Calendar month grid with traditional dates (J19) | 24 | 1371 | 83 |
| 2026-12-21 | `c7d55fc` | J18 on top of J17: the bottom panel closes with Android's back button | 1 | 1 | 1 |
| 2026-12-21 | `553d895` | Today and Year ahead, answer first (J18) | 29 | 2953 | 2704 |
| 2026-12-21 | `d081ad0` | Roadmap: J17 done (#156) | 1 | 2 | 2 |
| 2026-12-21 | `baed52f` | Bottom bar and slim header (J17) | 31 | 936 | 187 |
| 2026-12-21 | `0bc0dd4` | Claim J17, J18 and J19 | 1 | 5 | 4 |
| 2026-12-21 | `d8c0478` | Contrast check: check everything combined, and the What to see panel | 1 | 9 | 1 |
| 2026-12-21 | `47abf23` | Roadmap: J16 pull request number | 1 | 2 | 2 |
| 2026-12-21 | `1ad5ba9` | What to see (J16): one choice in the header for the whole app | 37 | 926 | 90 |
| 2026-12-21 | `55a0ce4` | Bring branch up to date with main (all work already merged) | 0 | 0 | 0 |
| 2026-12-21 | `ca5f389` | Roadmap: J14 is #152 | 1 | 3 | 3 |
| 2026-12-21 | `410ef26` | Roadmap: J14 done, Po checked both apps on a real phone | 1 | 4 | 3 |
| 2026-12-21 | `682d78d` | Claim J2 (lucky bracelet) | 1 | 1 | 1 |
| 2026-12-21 | `5e5f733` | Merge main (J1, J4, J5, J6) into J7 | 0 | 0 | 0 |
| 2026-12-21 | `bc94a31` | Merge main (J1, J4, J5) into J6 | 0 | 0 | 0 |
| 2026-12-21 | `fa5a8f7` | Merge main (J5) into J1 branch | 0 | 0 | 0 |
| 2026-12-21 | `0361258` | Merge main (J4 dream meanings) into the J1 branch | 0 | 0 | 0 |
| 2026-12-21 | `e2eb06d` | Merge main into J6 after dream meanings (J4) | 0 | 0 | 0 |
| 2026-12-21 | `005f787` | Merge main (J4 dream meanings) and fix the reading snapshot's Thai date | 0 | 0 | 0 |
| 2026-12-21 | `4ec180a` | Back to the top button on phones; keep the phone layout in desktop-site mode | 16 | 279 | 1 |
| 2026-12-21 | `34cf434` | Merge main into J6, and fix the reading snapshot's date | 0 | 0 | 0 |
| 2026-12-21 | `14e3de2` | Merge main (J8 festivals) into J7 branch; pin the Thai reading snapshot to the test's date | 0 | 0 | 0 |
| 2026-12-21 | `7a16f8f` | Roadmap: J5 done (#150) | 1 | 4 | 3 |
| 2026-12-21 | `a596f04` | Handover: Signs and everyday beliefs, and the order with signs and festivals | 1 | 10 | 2 |
| 2026-12-21 | `67a6ddf` | Roadmap: J1 is pull request 149 | 1 | 3 | 3 |
| 2026-12-21 | `b40c3b6` | Merge the branch's earlier claim commit (already in main as #139) | 0 | 0 | 0 |
| 2026-12-21 | `65b819c` | Charms: 34 stones with beliefs, care, cleansing and sources (J1) | 14 | 951 | 31 |
| 2026-12-21 | `7bc5fc5` | Merge remote-tracking branch 'origin/main' into claude/vigilant-newton-gi02z1 | 0 | 0 | 0 |
| 2026-12-17 | `a4a00d3` | Signs and everyday beliefs: real section with sourced omens and ways to undo bad luck (J5) | 32 | 1794 | 77 |
| 2026-12-17 | `98a56ab` | Merge main (J8 festivals) into J4 dream meanings | 0 | 0 | 0 |
| 2026-12-17 | `012e06a` | Merge main into J7 branch | 0 | 0 | 0 |
| 2026-12-17 | `ebdf7c0` | Roadmap and handover: J7 Lucky home done (#148) | 2 | 20 | 6 |
| 2026-12-17 | `4d16ff1` | Roadmap and handover: J8 done (#147) | 2 | 20 | 4 |
| 2026-12-17 | `815bc81` | Lucky home (J7): Thai house beliefs and Chinese feng shui for the home | 26 | 1195 | 27 |
| 2026-12-17 | `d441e0e` | Merge remote-tracking branch 'origin/main' into claude/compassionate-davinci-bga00v | 0 | 0 | 0 |
| 2026-12-17 | `1dd00e2` | Festivals and offerings: 37 Thai, Chinese, Indian and Japanese festivals with dates for any year (J8) | 28 | 1829 | 25 |
| 2026-12-17 | `64726ce` | Roadmap and handover: J4 dream meanings done | 2 | 19 | 6 |
| 2026-12-17 | `efa91a2` | Merge remote-tracking branch 'origin/main' into claude/stoic-cerf-6pl3p3 | 0 | 0 | 0 |
| 2026-12-17 | `d05ae46` | Dream meanings (J4): 53 dreams in Thai, Chinese and Western dream books | 23 | 1464 | 33 |
| 2026-12-17 | `08000b0` | Roadmap: J6 done (#145) | 1 | 4 | 3 |
| 2026-12-17 | `c198d72` | Merge branch 'main' of https://github.com/popo54321/Destiny-Atlas into claude/admiring-einstein-768yop | 0 | 0 | 0 |
| 2026-12-17 | `9276fa5` | J6: lucky names and numbers becomes a real section | 19 | 930 | 29 |
| 2026-12-17 | `a962ece` | Merge main into claude/claim-j6 | 0 | 0 | 0 |
| 2026-12-17 | `702a169` | Merge remote-tracking branch 'origin/main' into claude/claim-j4 | 0 | 0 | 0 |
| 2026-12-17 | `b120d95` | Merge main into the J8 claim | 0 | 0 | 0 |
| 2026-12-17 | `7171c21` | Roadmap: claim J8 festivals and offerings | 1 | 1 | 1 |
| 2026-12-17 | `86c7910` | Roadmap: claim J6 lucky names and numbers | 1 | 1 | 1 |
| 2026-12-17 | `3784592` | Roadmap: claim J4 dream meanings | 1 | 1 | 1 |
| 2026-12-17 | `270d45b` | Roadmap: take J1 (charms: stones and gems) | 1 | 1 | 1 |
| 2026-12-17 | `cd7f83f` | Roadmap: pull request number (#138) | 1 | 1 | 1 |
| 2026-12-17 | `7e81a08` | A real Android app: Capacitor, offline from the first launch, with its own updates | 82 | 3026 | 3404 |
| 2026-12-17 | `2f78b15` | CLAUDE.md: keep the roadmap up to date in every pull request (Po's rule) | 2 | 5 | 0 |
| 2026-12-17 | `4e2b2f1` | Job board: J13 done (#132) | 1 | 2 | 2 |
| 2026-12-17 | `25b6710` | J13: buttons inside the arts take the Holy Moo look | 4 | 11 | 9 |
| 2026-12-17 | `f200d6a` | Job board: J3 done (#128) | 1 | 6 | 8 |
| 2026-12-17 | `a58ce23` | Job board: a table of what each job needs, and a set reply when a job is done | 2 | 45 | 19 |
| 2026-12-16 | `e645559` | Roadmap: Po's 16 December asks and where they stand | 1 | 13 | 2 |
| 2026-12-16 | `08b8a62` | Chart: four pillars grid in plain words first, terms as small notes | 4 | 151 | 20 |
| 2026-12-16 | `fef8947` | Chart: ten-year periods and years in plain words, details behind a toggle | 5 | 267 | 27 |
| 2026-12-16 | `57fe22e` | Year ahead: art filter | 5 | 108 | 3 |
| 2026-12-16 | `106f232` | Update compatibility golden snapshots for topics and advice | 3 | 201 | 37 |
| 2026-12-16 | `4b6638d` | Compatibility: six kinds of bond and advice on what to do | 13 | 725 | 115 |
| 2026-12-16 | `8cabf86` | Numerology: no crash when a name has only vowels or only consonants | 2 | 13 | 3 |
| 2026-12-16 | `6a33b01` | Thai life periods: say which period comes next | 3 | 10 | 1 |
| 2026-12-16 | `fc69ee2` | Show the error instead of a blank page when a tab crashes | 4 | 116 | 16 |
| 2026-12-15 | `403a95d` | Roadmap: add self-updating Android app as the last step | 1 | 9 | 1 |
| 2026-12-15 | `b9b84c5` | Roadmap: Android APK auto-update kept for last | 1 | 7 | 3 |
| 2026-12-15 | `6fedea8` | Year ahead page: twelve months read by every art | 7 | 694 | 5 |
| 2026-12-15 | `5cb6a1c` | Every number box can be emptied and retyped | 13 | 118 | 17 |
| 2026-12-15 | `2a83374` | Good days: 104 purposes in 13 sections, each judged by every art | 17 | 433 | 94 |
| 2026-12-15 | `3f20562` | Make Destiny Atlas installable as an app that works offline | 17 | 336 | 2 |
| 2026-12-15 | `c70f2da` | Today: clear the lint warning on the day memo | 2 | 19 | 11 |
| 2026-12-15 | `af5e45a` | Add a Today page: good and poor times now, across every art | 11 | 441 | 29 |
| 2026-12-15 | `c3b5bb0` | Roadmap: tick step 1 | 1 | 5 | 5 |
| 2026-12-15 | `37473bc` | Merge remote-tracking branch 'origin/main' into claude/atlas-home | 0 | 0 | 0 |
| 2026-12-15 | `7ab3d5f` | Add ROADMAP.md so work can resume in any chat | 2 | 87 | 0 |
| 2026-12-15 | `b2e2cca` | Rename the app Destiny Atlas, with an adventure map first page | 19 | 475 | 36 |
| 2026-12-15 | `2de576d` | Good days: clearer art and culture headings | 1 | 2 | 2 |
| 2026-12-15 | `497fd17` | Good days: tighter culture picker and controls that fit a phone | 2 | 21 | 16 |
| 2026-12-15 | `1065e00` | Rate every time slot of the day in each art's own hour system | 12 | 1216 | 64 |
| 2026-12-15 | `8198c24` | Good days: group arts by culture and show each day's time slots | 4 | 183 | 27 |
| 2026-12-15 | `97c83ac` | Write plain-English text for every art's reading | 31 | 3800 | 25 |
| 2026-12-15 | `a8dcbc6` | Add a plain-English mode to readings (shared parts) | 5 | 152 | 16 |
| 2026-12-15 | `95c2579` | Add a lock to each saved person | 6 | 61 | 8 |
| 2026-12-15 | `31c313b` | Theme the whole page for the art being read | 15 | 133 | 28 |
| 2026-12-15 | `bd66f05` | Keep every page inside the screen on phones | 1 | 17 | 0 |
| 2026-12-15 | `5204da8` | Add an Export tab: one document for Claude with any arts' profiles and calendar over a period | 15 | 1839 | 3 |
| 2026-12-15 | `d35ef62` | Gua summary always uses the birth gender now that it is male or female only | 2 | 5 | 27 |
| 2026-12-15 | `5a83302` | Merge remote-tracking branch 'origin/main' into claude/groups | 0 | 0 | 0 |
| 2026-12-15 | `c0463fa` | Merge remote-tracking branch 'origin/main' into claude/gooddays | 0 | 0 | 0 |
| 2026-12-15 | `4ab22a1` | Good days finder for every art, with All arts together | 17 | 1906 | 81 |
| 2026-12-15 | `7b2a89b` | Group the readings and calendars by tradition, add Read together summaries and per-art themes | 14 | 1390 | 76 |
| 2026-12-15 | `8da6ed0` | Drop the 'Not given' gender option; migrate old data to male | 23 | 268 | 276 |
| 2026-12-15 | `028daa0` | Merge remote-tracking branch 'origin/main' into claude/vedic | 0 | 0 | 0 |
| 2026-12-15 | `e3b31bf` | Merge remote-tracking branch 'origin/main' into claude/ziwei | 0 | 0 | 0 |
| 2026-12-15 | `8fd21b2` | Merge remote-tracking branch 'origin/main' into claude/flyingstars | 0 | 0 | 0 |
| 2026-12-15 | `454e690` | Merge remote-tracking branch 'origin/main' into claude/numerology | 0 | 0 | 0 |
| 2026-12-15 | `aebc341` | Add numerology: Pythagorean, Chaldean and Thai เลขศาสตร์ with calendar | 15 | 2607 | 1 |
| 2026-12-15 | `60ad2bd` | Add Vedic astrology (Jyotish) reading and Hindu panchang calendar | 14 | 2494 | 1 |
| 2026-12-15 | `3f80c3f` | Add Feng shui Flying Stars: Ming Gua, home natal charts, yearly and monthly stars, and calendar | 14 | 2048 | 1 |
| 2026-12-15 | `43c8bfd` | Add Korean Saju reading and Korean almanac calendar | 13 | 2033 | 2 |
| 2026-12-15 | `dd85e2d` | Add Zi Wei Dou Shu chart, reading and calendar | 13 | 1998 | 1 |
| 2026-12-15 | `872ab4e` | Bring the handover notes and README up to date | 2 | 60 | 179 |
| 2026-12-15 | `ec408a0` | Add Plum Blossom I Ching casting and reading | 9 | 1025 | 0 |
| 2026-12-15 | `7128dee` | Add Japanese Nine Star Ki reading and calendar | 11 | 888 | 1 |
| 2026-12-15 | `a8563f4` | Add Western astrology calendar: moon phases, sign changes, retrogrades, eclipses and planetary hours | 5 | 411 | 0 |
| 2026-12-15 | `2a9a009` | Add Thai calendar and a calendar picker for each art | 6 | 373 | 2 |
| 2026-12-15 | `02dbc3d` | Add Thai astrology: rasi chart, taksa, life periods and profile reading | 10 | 830 | 3 |
| 2026-12-15 | `501fe11` | Add Western astrology: chart wheel, houses, aspects and profile reading | 17 | 872 | 1 |
| 2026-12-15 | `3641acd` | Saved people, a system picking page and plain-English time options | 16 | 715 | 157 |
| 2026-12-15 | `93e4b67` | Add an in-app Bazi profile reading and a reading-system picker | 9 | 472 | 6 |
| 2026-12-15 | `94426cf` | Link my chart to the calendar, add the almanac and a good-day finder | 9 | 759 | 9 |
| 2026-12-15 | `d343fb3` | Deeper chart analysis: Ten Gods profile, strength, useful elements, pattern, stars, palaces, yearly pillars | 12 | 1115 | 38 |
| 2026-12-15 | `a8d81d8` | Use the light paper theme only, with no dark mode | 2 | 5 | 23 |
| 2026-12-15 | `88c8479` | Give the app a Bazi look | 7 | 120 | 77 |
| 2026-12-15 | `765a3fa` | Share one day rule between chart and calendar; use exact year and luck dates | 16 | 186 | 41 |
| 2026-12-15 | `4b7ed33` | Deploy to GitHub Pages and run checks on every push | 2 | 48 | 0 |

# Dreams and signs: report (id `dreams-signs`)

## 1. Verdict

The sourcing is honest and most of it checks out: all 131 quoted lines of 周公解夢 are word for word on Wikisource, and 75 of the 76 Thai number sets are on the pages cited. The weak part is coverage. With 53 dreams and a search that only matches single words, a person typing a real dream gets the right entry 37% of the time (67 of 180). There is no entry for an ex, a cheating partner, being chased, an exam, a car crash or a thief. Signs is better written and wider, with useful undo steps, but it has no search box and the great body-reading tables (moles, twitches by body part) are absent. Neither page connects to anything else in the app, and neither uses the person's own chart or today's date.

| Page | Score /10 |
|---|---|
| Dreams: accuracy of what is there | 8 |
| Dreams: coverage and search | 3 |
| Dreams: use ("so what do I do?") | 3 |
| Signs | 6.5 |
| Ways to undo bad luck | 6 (nothing for a bad dream) |
| Charms, Lucky home, Names, Festivals, Pray, from a dream master's view | 5: good pages with no link to or from a dream or sign |
| Today, Calendar, Good days | 3: no dream-day, no "a sign happened today" |
| Compatibility, Year ahead, Compass, Export | Nothing is needed from this art (Export could include the diary) |

## Search test

180 queries typed as people type them, run through the app's own `filterDreams` (script: `(scratch folder, not kept) dreams-signs/search.mjs`). "Hit" means the right dream is among the results.

| | Queries | Hit | Only the right one shown | Topic is in the data but search misses it | Topic not in the data |
|---|---|---|---|---|---|
| English | 91 | 32 (35%) | 26 | 7 | 52 |
| Thai | 89 | 35 (39%) | 27 | 7 | 47 |

**In the data, but typing it finds nothing (or the wrong thing):** my dad who passed away; my late mother; i'm pregnant; drowning; naked in public; shaving my head; tsunami (gives Sun or moon, because "tSUNami"); ฝันเห็นพ่อที่เสียไปแล้ว; ฝันถึงคนที่เสียชีวิต; ฝันเห็นญาติที่ล่วงลับ; ฝันเห็นยายที่ตายไปแล้ว (gives "Dying yourself"); ฝันว่าอึ; ฝันเห็นอึ; ฝันว่าโป๊.

**Wrong answers given with full confidence:**

| Typed | Shown | Why |
|---|---|---|
| ants | elephant, pregnant, baby, ghost | elephANTS, infANT |
| cheating husband / boyfriend cheating on me | Rice | cheATING contains "eating" |
| train | Rain | "t-rain" |
| lost | Shoes | "lost shoes" keyword |
| key | Monkey | mon-KEY |
| butterfly | Flying | |
| ฝันเห็นผีเสื้อ (butterfly) | Ghost | ผี inside ผีเสื้อ |
| ฝันเห็นกระต่าย (rabbit) | Bird | นก is made by the end of เห็น and the start of กระ: any “ฝันเห็น” + a word starting with ก finds Bird |
| ฝันว่าทะเลาะกับแฟน (quarrel with partner) | Water | ทะเล inside ทะเลาะ |
| ฝันเห็นตัวเงินตัวทอง (monitor lizard) | Gold | |
| ฝันว่าแม่ตาย (my mother died) | Dying yourself: "Not a bad dream at all" | ตาย; a tactless answer |
| ฝันเห็นงูหมายถึงอะไร (what does a snake mean) | Snake and Dog | หมา inside หมายถึง |
| หนูฝันเห็นพระ / ผมฝันว่าโดนหมากัด | adds Rat / adds Hair | หนู and ผม are also "I" |

The same slip means ฝันเห็นกบ (frog) and ฝันเห็นกระจก (mirror) also bring up Bird.

**Most wanted topics with no entry:** ex-partner; cheating or break-up; quarrel; being chased or running away; exam, school, late; car crash, car, plane; being shot or killed, killing someone; thief, lost phone or wallet; parent dying (alive in life); sex or kissing; boss, celebrity, the King; illness, vomiting, cutting nails; centipede, scorpion, ants, cockroach, worms, butterfly, rabbit, lion, monitor lizard; stairs, lift; earthquake, lightning, stars, rainbow; fruit; knife, key; lost on the way; twins; sleep paralysis (ผีอำ currently opens Ghost).

## 2. Errors and contradictions

1. **`src/pages/dreams/filters.ts:18`, search by raw substring in both directions, in list order.** Results above. *Confirmed* (reproduced). English should match whole words (with stems and synonyms) and drop filler ("i dreamed about my"). Thai should strip ฝันว่า/ฝันเห็น/ฝันถึง, หมายถึงอะไร and the pronouns, use `Intl.Segmenter('th')` where present, let the longest keyword win (ผีเสื้อ beats ผี), and put the best match first.
2. **`src/sections/dreams/data.ts:448` (Baby, Thai reading).** The app says "A good time to buy or grow a business". The Amarin page prints the same sentence, word for word, under ฝันว่าตัดผม (cutting hair). It is template text, which is the reason HANDOVER gives for not using that page's meanings elsewhere. *Confirmed.* Replace with a properly sourced Thai reading. The Chinese part is also one-sided: the same chapter says 新生男女主大吉 (a newborn is very lucky), which is not quoted.
3. **`data.ts:351` (Gecko numbers).** App: 1, 7, 149. Page: "เลขนำโชค 1 7 / 1 4 9", single digits as on its other lines. Should be 1, 7, 1, 4, 9, or 1, 4, 7, 9. *Likely* (the page may have meant a three-digit set).
4. **"In every book" summaries that the books don't support.** *Confirmed* by reading the app's own three readings beneath them:
   - `data.ts:728` "Clear water is good in every book": the Thai reading only covers floods.
   - `data.ts:836` "Bright, fresh flowers are good in every book": the Chinese lines quoted are a dead tree blooming (good) and sharing flowers (parting).
   - `data.ts:390` "Neat hair is good in every book": only Miller says it.
   - `data.ts:290` "a white rat is lucky everywhere": Miller has no white rat.
   Say "Miller and the Chinese book" or the like.
5. **`data.ts:538` (Someone who has died), Chinese reading "Mixed".** It leaves out the book's most direct line: 見先亡尊長大吉, "seeing elders who have died: very lucky". Also 先祖考言求食吉 (ancestors asking for food: lucky). For the commonest comforting dream there is, that line should lead. *Confirmed omission.*
6. **`data.ts:358` (Teeth, Thai).** The app says "a nudge to look after loved ones". The cited pages say plainly that an older relative may be lost. Softening is house policy, but the sentence "Thai books read it as a nudge" is not what they say. Better: "The old Thai saying is that it warns of losing an older relative, and most people answer it by making merit." The same goes for Miller on pregnancy (`data.ts:430`): only the one kind clause is given and the reader isn't told the rest is unkind. *Confirmed.*
7. **`data.ts:950` (time of night).** The same cited Thairath page gives the day-of-the-week reading in the paragraph above and it was left out. An omission, and the easiest win here.

Not errors: Thai, Chinese and Western books contradicting each other; right/left eye versions; different number sets.

## 3. What to add, ranked

**1. Search that understands how people type (M).** Rules in error 1, plus a "Did you mean…" row and a useful empty state ("Nothing on that yet. Closest: …"). Test file with these 180 queries. Target: 100% of dreams in the data, no wrong-word matches. Plugs into `filters.ts` and the keyword lists. *Confidence: high.*

**2. About 60 more dreams, in the order people have them (L, 2 or 3 jobs).** First 25: ex, cheating, break-up, quarrel, chased, exam/school, car crash, car, plane, shot/killed, killing, thief, lost phone/wallet, parent dying, kissing/sex, illness, centipede, scorpion, ants, cockroach, butterfly, monitor lizard, stairs, earthquake/lightning, fruit. Sources already open:
   - Sanook on the ex (https://www.sanook.com/horoscope/168217/): "your run of bad luck is ending… single people will meet someone new", numbers 32, 86, 569, 661, 983.
   - Sanook on breaking up (https://www.sanook.com/horoscope/248225/, found, not read).
   - Pages the app already cites hold entries it never used: centipede, crab, relatives, washing hair, the sea, termite mound, amulets, Ganesha, novice monk, losing something important.
   - 周公解夢 has unused lines on being killed (被人殺害者大吉), killing (殺死他人大富貴), carts and driving, prison, ants on the bed (床上有蟻至不祥), wells, weapons, clothes.
   - Miller (Gutenberg 926) has accident, stairs, lightning, earthquake, lion, ants, scorpion, thief, stealing, kiss, knife, school, husband, murder. He has no entry for an ex, being chased or an exam; for those say so.

**3. "What happened in the dream?" variants inside big entries (M).** One snake answer is too coarse. The Thairath snake page the app cites has more than 20 cases: one snake (wedding soon), two (watch for a third person), cobra (a hidden love comes out), python (a partner), white snake (a good friend), killing it, round the neck (a richer partner), round the legs, crawling in without biting (a friend with a motive). The poo and crocodile pages do the same, each with its own numbers. Show as tappable chips: "It bit me · It coiled round me · It came into the house · There were many". Do snake, teeth, dead relative, water, fire, poo, crocodile, gold, monk/Buddha. New optional `cases[]` on `Dream` (`types.ts`); search opens the case directly for งูรัด. *High.*

**4. When you dreamt it: day and hour together (S).** Same source as the present time note (https://www.thairath.co.th/lifestyle/life/969788): Sunday, the wider public or someone senior; Monday, close relatives and friends; Tuesday, parents or guardians; Wednesday, spouse or children; Thursday, teachers; Friday, people and things of your household; Saturday, yourself. Two pickers, "Which night?" and "About what time?". Example for a dream at 03:00 after Tuesday night, 22 December 2026: "Thai belief: this one is about your parents or whoever raised you, and if it comes true it will be between 3 and 15 days." Decide and state how the small hours are counted; the Thai chart already begins the day at 06:00. India's old rule can sit beside it: first quarter of the night a year, second six months, third three, fourth a fortnight, sunrise ten days; of two dreams in a night, read the later (Agni Purana 229, https://www.wisdomlib.org/hinduism/book/the-agni-purana/d/doc1083458.html). *High.*

**5. After a bad dream: แก้ฝัน (M).** The biggest missing piece of Thai practice; nothing about it is in the app. Sanook gives the custom and 18 matched remedies (https://www.sanook.com/horoscope/32377/): tell it to someone, they answer "ฝันดี จะมีลาภ", you put your hands together and say "สมพรปากเถิด". Then by dream: fire, wash your face with river or canal water and ask Mae Khongkha for protection; a dog bite, tell a monk; a sinking boat, tell it under a big tree; falling, tell it at the doorsill. The page credits a forwarded e-mail, so call it "as passed round", not a text. Beside it:
   - Japan: say three times "Baku-san, come eat my dream" (https://en.wikipedia.org/wiki/Baku_(mythology)).
   - India: go back to sleep, bathe, pray (Agni Purana 229).
   - The protective verse ยันทุนนิมิตตัง, whose text asks for bad omens and bad dreams (ทุสสุปินัง) to be destroyed. Needs a temple or Pali chanting-book source; only a shop blog was opened (https://shopee.co.th/blog/yan-thun-chanting).
   Also tell people a good dream calls for the opposite: Agni Purana says don't go back to sleep after one. Lives as a "Had a bad dream?" button on Dreams and as entries in `signs/undo.ts`. A calm line for people with frequent nightmares: talk to a doctor. *High for the custom, medium for the matched list.*

**6. A dream diary on the device (M).** Date, time, words, tags matched to the dream list, how it felt, and "Did anything come of it?" which returns after the 3–15 days or 1–3 months the belief gives. Shows "You have dreamt of water 4 times since October". Keyed per saved person in `src/core/store/keys.ts`, with a delete-all button, a text export (web and Android) and a line that it never leaves the phone. Backup matters: clearing the browser loses it. *High.*

**7. Links out, from one table (S–M).** Each dream and sign ends with "What people do next". Examples: dead relative → Festivals (Sart Thai, Qingming) and how to pour water for merit; crocodile → Places to pray, "keep a promise you made"; naga → naga shrines; ring or wedding → Compatibility; house → Lucky home; numbers → Lucky names and numbers, and "matches your own lucky number" where it does. In the other direction, Signs' snake and Dreams' snake should point to each other ("Did you dream it or see it?"), as should mirror, gecko, crow/bird, spider and monitor lizard. Hash links open pages but not entries; the in-memory `gooddays/handoff.ts` pattern would do it. *High.*

**8. Moles (ไฝ), a tap-the-face lookup (M).** Fixed lookup, no casting, hugely asked in Thailand. Thairath (https://www.thairath.co.th/horoscope/belief/2944418) gives 7 lucky and 4 awkward places: "Cheek: likeable, people help you when you are stuck." "Under the lower lip: watch blunt words." An outline of a face with dots, then a list for the rest of the body. Indian body-mark lore: Brihat Samhita ch. 52 (https://www.wisdomlib.org/hinduism/book/brihat-samhita/d/doc229220.html covers marks and pimples by place; check wording against moles). **Safety:** the Thairath page calls pale, uneven, blurred-edged moles unlucky and suggests removal. Leave the removal advice out, and say first that a mole that changes, bleeds or has uneven edges needs a doctor. *High; see section 5.*

**9. Japanese, Korean and Indian dream lore (M).** With "Japanese", "Korean" or "Indian" chosen, Dreams shows exactly the same page as "All", and says nothing about it. Add as optional readings and one short article each:
   - 初夢: the first dream of the year; Fuji, a hawk, an aubergine; the treasure-ship picture under the pillow (https://en.wikipedia.org/wiki/Hatsuyume, https://intojapanwaraku.com/culture/65931/). Timely on 1 and 2 January; also a Festivals entry and a Today card.
   - 태몽: birth dreams, dreamt by the mother or family, and "buying" a good dream (https://en.wikipedia.org/wiki/Taemong). Leave out predictions of the baby's sex or mark them as custom only. Pig and poo as money dreams.
   - India: climbing a hill, riding an elephant, white flowers and clear water are good; losing hair, a fall, muddy water and one's own wedding are not (Agni Purana 229). Free to retell.
   *High for the first and third, medium for Korea (better source wanted).*

**10. How the lucky numbers are made (S).** The PPTV page already cited explains it: a snake curls like a 6 or 9; the dead are 0 because all is gone; some things go by their first letter; the number seen in the dream comes first, so two snakes give 26 or 29. A two-line note under the numbers makes the chips make sense. Let the user type "how many did you see?". Keep the no-promise line. *High.*

**11. More signs (M).** Thai signs people ask about, each needing an opened source: tripping as you leave home; a bird flying into the house; a snake crossing your path; a picture falling; whistling at night in Thailand (the entry has only Japan and Korea, and I found no source in two searches); twitching of brows, lips, arms and legs. Japan: an upright tea stalk is lucky (https://intojapanwaraku.com/culture/100508/). Korea has only 9 of 51 signs. Caution: Sanook's "itching" page (https://www.sanook.com/horoscope/325494/) credits a Vietnamese site, so it is not a Thai source.

**12. Artemidorus as a second Western voice (S).** The founder of the subject (2nd century) asks who the dreamer is: his rule is that the same dream means different things to different people. A line of method in "Where the meanings come from" is enough. The usable English text (White, Hammond) is in copyright, so quote little. The 1656 English edition is the free one; I did not open it.

## 4. Improve what is there

- **Give one answer first.** "Three books, three answers: take the one that cheers you" is charming once. After that, end each entry with one thing to do today: snake, "Single? Say yes to an introduction this week"; teeth, "Ring your parents". Few entries do this now.
- **Signs needs a search box.** 51 entries behind an Adjust panel. "ตาขวากระตุก", "itchy hand" and "black cat" should work from the first screen. Reuse the new dream search.
- **Eye twitch should know the time.** The two tables have 5 and 12 rows; highlight "Now: 07:00–08:59". Today could carry a small "Did something happen? Eye, lizard, dream" row. Note beside the Thai table that Thairath's hourly readings go against "right is bad" at most hours.
- **Miller's own words.** Out of copyright, so show the original under a fold like the Chinese lines. It also ends the softening worry in error 6.
- **The Chinese lines have no reading aid.** A plain line-by-line gloss beside each would help; today only the summary is in words.
- **Numbers shown on list cards** ("5 6 45") have no label in the list. Say "Thai lucky numbers".
- **Keep the notice, trim the repeats.** The same "a dream cannot tell" message appears on the list, in each entry and under the numbers.
- **More page order.** Dreams is third under More, two taps down. A morning card on Today ("Dreamt something?") fits how it is used.

## 5. Needs Po's decision

1. **Moles.** Fixed lookup by place, with a doctor's note. I'd put it well clear of the line: nothing is cast, and it is a body sign like a twitch.
2. **Face reading (โหงวเฮ้ง).** Also fixed lookup, but it judges looks and can hurt. If wanted: self-chosen features only, kind wording, no camera, no scoring.
3. **Palm reading (ลายมือ).** Closest to the line. It is what most people mean by a fortune teller, the user has to judge their own lines, and answers turn general, which is the reason fortune telling was removed. My advice: hand shape and the main lines as an article at most.
4. **Taking the lottery side further** (number of things seen, matching to your own number). It serves เลขเด็ด culture but leans towards gambling. I'd explain, not generate daily numbers.
5. **How blunt to be.** Say what the old book says and then comfort, or keep today's softened versions?

## Checked and not checked

Checked: search on 180 queries; every Chinese line; Thai number sets against all cited pages; the Miller text for about 25 entries; Thai meanings for snake, gecko, rat, spider, baby, crocodile, poo, teeth and the timing page; page views at phone width; the code for links and storage. Not checked: the Signs entries against their own sources one by one; the Thai wording of all 53 entries; meanings of the other Thai dream readings; the Android app; Compass, Compatibility and Year ahead beyond asking whether this art belongs there.

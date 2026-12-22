# Numerology and name-giving: audit (id: numbers)

Test person: born 15 April 1994, 09:31, Bangkok, male, Friday. Test name in the scratch copy: Somchai Jaidee / สมชาย ใจดี. Nothing in the repo was changed.

## 1. Verdict

The Western side is sound. I worked the Life Path (4 + 6 + 5 = 15/6), Birthday, pinnacles, challenges, personal cycles, name numbers, transits and the Chaldean total by hand, and all match the Decoz and Cheiro methods the app says it follows. The Thai side is a good letter-and-digit checker with honest sources, but it has five confirmed faults. Some change the grade a user sees. The bigger gap is usefulness: the page says a name or number is weak and then stops. Thai lucky-name and lucky-number sites also suggest names, compare candidates, read house and bank numbers, and use a fourth naming system (อายตนะ 6) that Holy Moo lacks. Everything they do can run in the browser.

| Page | Score /10 | Why |
|---|---|---|
| Numerology reading | 8 | Complete for a popular book reading; lacks period cycles, Planes of Expression, lucky days |
| Names: Thai name | 5 | Checks ทักษา and one total; no separate surname total, no อายตนะ 6, no suggestions |
| Names: phone | 5 | Right three checks; the way they combine misleads, no "what to change" |
| Names: plate | 5 | Digits-only total is wrong for modern plates; no pair reading |
| Chinese, Japanese, Korean names | 0 | Not there at all |
| Lucky colours and numbers | 6 | Clear, but the numbers are never used anywhere |
| Today | 6 | Good one-line personal day; no use of the lucky digits |
| Calendar (month dots) | 4 | Many people get no green dot for months on end when numerology is the only art |
| Good days | 7 | Purposes well chosen; name-changing and buying a number are missing |
| Year ahead | 5 | Every month is "Not rated", yet the page still asks for best and hardest months |
| Compatibility | 6 | Good core; leaks other arts; no Thai name or phone matching |
| Lucky home | 3 | No house-number check |
| Export | 7 | Full numerology section; not the names page's results |
| About the arts | 7 | Fair article; says house numbers matter, but the app cannot read one |
| Charms, Dreams, Festivals, Signs, Places to pray | 2-3 | No link from numbers to these pages or back |

## 2. Errors and contradictions

**E1. Plate, "digits only" total counts the digit in front of the letters. Confirmed.**
`src/sections/names/check.ts:158`. For 1กข 4567 the page says 23; it should say 22. The app's own source (Wongnai, listed in `sources.ts`) says to add the digits *after* the letters, with the example 4กข 5900 = 5 + 9 + 0 + 0 = 14. The app gives 18. The page says "counted both ways Wongnai describes" (`src/pages/names/words.ts`, `plateMethod`). Every plate with a leading digit gets a wrong meaning and possibly a wrong grade. The second total (letters plus all digits, 26) is right.
Source: https://www.wongnai.com/articles/lucky-car-registration

**E2. Phone numbers typed with +66 are added up wrongly. Confirmed.**
`src/arts/numerology/thaiNumbers.ts:117-124`. 081 465 6545 totals 44; the same number as +66 81 465 6545 totals 56, with a different meaning. Phones store contacts in the +66 form. Turn a leading 66 (with 11 digits) or 0066 into 0. The numerology reading's own checker has the same fault.

**E3. Total 32 has its meaning back to front. Confirmed.**
`src/arts/numerology/thaiTexts.ts:48` ("good start, weaker finish") and `src/arts/numerology/thaiTexts.th.ts:40` ("เริ่มดี ปลายแผ่ว"). The cited Sanook list says มักต้นร้ายปลายดี: a bad start and a good end. I set the whole list against the Sanook text (62 and 85 only as a summary); this is the only reversed one I found.
Source: https://www.sanook.com/horoscope/84525/

**E4. "Weak on most checks" when only one of two is weak. Confirmed.**
`src/sections/names/check.ts:112-116`. With no birth day there are two checks, and one weak one is "at least half". 065 165 4565 has six good pairs out of six and a weak total (43), and the page says "Weak on most checks". It also contradicts the numerology reading, which says "Pairs count more than the sum" (`src/arts/numerology/viewWords.ts:40`); here the two weigh the same. In 20,000 random mobile numbers with no birth day, 65% came out weak, 19% mixed and 16% good. Fix: strictly more than half for "weak", and give pairs the greater weight the app itself claims.

**E5. The bad-luck digit is looked for in the network prefix. The contradiction is confirmed; the rule itself is a school difference.**
`src/sections/names/check.ts:108, 135`. The page says "the first three digits belong to the network, so only the last seven are read", then fails the number for a digit in those three. Everyone born on a Friday fails with any 08 number, and everyone born on a Sunday with any 06 number, whatever follows (0 of 20,000 random numbers passed in each case). Thairath, the cited source, does say the number must not hold the digit at all. Other Thai sites treat the prefix as weightless and care most about the last four: https://thaksa.ai/guide/thai-numerology and https://tarotmod.com/phone-numerology/born-friday/. Say where the digit is: "The 8 is only in the network part, which most teachers ignore", and save the warning for the last seven, stronger in the last four.

**E6. Compatibility shows arts the user did not choose. Confirmed.**
`src/match/advice.ts:105-107`. With "What to see" on Numerology only, "Who does what" lists Nine Star Ki and Bazi lines ("Tester takes the lead ... (Nine Star Ki)"). `roleVotes(a, b)` reads the people, not the chosen arts in `m.arts`. J16 says Compatibility shows only the chosen arts. This affects every single-art choice.

**E7. Good days mentions the Chinese almanac to a numerology-only reader. Confirmed.**
`src/pages/gooddays/PurposeNote.tsx:27`. "The Chinese almanac looks for days it marks good for signing contracts..." shows whichever arts are chosen.

**E8. Months with no green dot. Confirmed as behaviour; a scoring fault rather than a wrong calculation.**
`src/arts/numerology/goodDays.ts:86-87`. For "Any important matter" the test person has no good day in ten of the twelve months of 2027 (9 in May, 10 in July), and a person born on 22 June 1970 is the same. Someone born on 3 November 1987 gets 9 to 13 every month. The cause: Personal and Universal Day always sit a fixed distance apart for one person, so for some birthdays a best personal number always meets a poor universal one. The text then reads "The best number for this" on a day graded Fair. Let a best Personal Day stand as Good by itself, with the Universal Day only adding.

**E9. Same tone in the source, different grades in the app. Likely.**
`src/arts/numerology/thaiTexts.ts:51, 97, 110`. Sanook opens 35 with "ไม่ค่อยดีนัก", 81 with "ไม่ดีเลย" and 94 with "ไม่ค่อยดี", but the app marks all three "mixed". 49, 61 and 78, which open the same way, are "weak". The grades are the app's own judgement, so set one rule and note it.

**E10. Small wording faults. Confirmed.**
- `src/pages/names/words.ts:69`: "The number has a 8" (needs "an 8").
- `src/arts/numerology/plainView.ts:92`: "This year is a 11/2 year".
- `src/pages/names/words.ts`, `hasBad`: "This name has ย: letters the Thai rule says..." (plural for one letter).
- `src/sections/names/sources.ts`: the source notes stay in English on the Thai page.

**School differences, not errors, but worth saying on the page**
- *Monday births and the sign ◌ั.* The app counts it as a bad-luck vowel, as Wongnai does. Sanook's ทักษา article allows both ไม้หันอากาศ and การันต์ for the Sun's letters (https://www.sanook.com/horoscope/238457/). Monday parents ask this first. Show it as "some teachers allow this one" instead of a flat fail.
- *ฤ.* The app puts it with the vowels; Wongnai, the page's cited source, puts it with ย ร ล ว for Friday. A Friday child named กฤษณ์ is passed with no word about it.
- *อ for Sunday.* Already noted on the page. Good.

## 3. What to add, ranked by value to users

**A1. Name finder: names that suit you. Size M to L.**
Pick a birth day, boy or girl, and a wish (money, standing, support), and get a list of real Thai names with meanings, already filtered: no bad-luck letters, first letter from เดช, ศรี or มนตรี, good total. Then type your surname to see the full-name total change.
Example for the test person: "พิพัฒน์: progress and prosperity. No bad-luck letters for Friday, starts with พ (support from above), total 41 (good), six-senses number 8 (good)." I computed these with the app's own functions.
Why: people come to a naming teacher for a name; a verdict alone sends them away. It is the main feature of the Thai naming sites. Page: Lucky names. Plugs in: new `src/sections/names/data.ts` (500 to 1,000 names, meanings written by us and checked against the Royal Institute dictionary) plus `readName`. Do not copy another site's list. Source of rules: Sanook 238457, https://www.amarinbabyandkids.com/baby-name/alphabetical-naming-guidelines/. Confidence: high on rules; the name data needs work.

**A2. อายตนะ 6, the fourth Thai naming system. Size S.**
Each letter takes its planet's strength (Sun 6, Moon 15, Mars 8, Mercury 17, Jupiter 19, Venus 21, Saturn 10, Rahu 12); add up and reduce to one digit. 1, 2, 6, 7, 8 and 9 are wanted; 3, 4 and 5 are not. The app already has the letter groups (`PLANET_LETTERS`).
Example: "สมชาย: 21 + 19 + 8 + 6 + 12 = 66, which comes to 3: works hard for others and feels undervalued. Teachers prefer 1, 2, 6, 7, 8 or 9."
I tested the method against three published results and all match (กชกมล 6, ศรัณยพงศ์ 9, สุวโรจน์ 3). Tone marks, ั, ์, ฤ, ใ and ไ carry no value. Some schools count fewer vowels; say so. Sources: https://www.theluckyname.com/อายตนะ-6/, Sanook 238457 (good numbers), http://powerfullofnumber.blogspot.com/p/blog-page_316.html. Confidence: high.

**A3. House, flat and bank account numbers. Size S.**
Two more tabs. House: add every digit, ignore the slash, reduce to one digit. Example: "122/19 adds to 15, then 6: peace and family harmony. Suits a couple starting a family." Then a line on whether the number holds your bad-luck digit, and simple customs if it does not suit (Wongnai: a protective sign, coins behind the number plate). Bank account: one digit, money meaning.
Page: Lucky names, with a card on Lucky home. The app's own article already says people check a house number before buying. Sources: https://www.wongnai.com/articles/house-number-numerology, https://www.sanook.com/horoscope/329538/ (they differ on 4 and 7, so say so), https://today.line.me/th/v3/article/Yal9eZ8 for bank accounts (one source only; find a second). Plugs in: `src/sections/names/check.ts`, `digitRoot`. Confidence: high for houses, medium for accounts.

**A4. Compare and shortlist. Size M.**
Paste up to ten phone numbers, plates or names and see them ranked for you, best first, with one reason each. Save them to the person. Example: "081 465 6545: good total (44), six good pairs; the 8 for Friday is only in the prefix. Best of your four."
Why: anyone in a phone shop or at the plate auction has a list, not one number. Plugs in: `NamesPage.tsx` and a store beside `src/arts/numerology/names.ts`. All local. Confidence: high.

**A5. "What to change": the build-a-number helper. Size M.**
For a phone: show the last four digits as the strongest part, name the weakest pair, and list good last-four endings for your birth day. For the test person: "Look for endings such as 2456 or 2415: every pair is good, there is no 8, and they use your helping digits 2 and 5." For a plate: read the digit pairs, with Wongnai's list of pairs to avoid on a car (13, 31, 37, 73, 35, 53, and 00, 03, 30, 07, 70), and its picks by trade. Note that 35 is good on a phone and poor on a car, and say why (hot-headed driving). Sources: Wongnai plate article; thaksa.ai on last-four weight. Confidence: high for plates, medium for position weight (schools differ).

**A6. Read the first name, surname and whole name separately, with a rule for boys and girls. Size S.**
Today the page gives one total for everything typed. A title such as นาย is added in too (นาย สมชาย ใจดี = 57 instead of 43). Show three totals: "สมชาย 23, ใจดี 20, together 43", as the numerology reading already does, and drop นาย, นาง, นางสาว and ด.ช./ด.ญ. Add the traditional first-letter rule: เดช for a boy, ศรี for a girl, with ศรี now common for both. For the test person that is ก to ง first, then จ to ญ. Source: Sanook 238457, Amarin. Confidence: high.

**A7. Chinese name reading 五格剖象, with the Japanese and Korean versions. Size L (Chinese M; the others S to M each after it).**
Type the characters and get the five totals, the three-element flow 三才 and the 81-number meanings. Example: "王小明: 5 / 7 / 11 / 9 / 15". Many Thai-Chinese families keep a Chinese name, and the app already reads Chinese, Japanese and Korean arts without reading a name in any of them. Needs Kangxi stroke counts (for instance 氵 counts as 4, 艹 as 6). Let the user correct the count by hand. Japanese adds a spirit number 霊数 of 1 for one-character names and a choice of old or new forms. Korean uses four totals (원형이정) and the element of each sound, and ties to Saju: "your chart needs Wood". Be honest that this is a 20th-century Japanese method (熊崎健翁), not an ancient one. Sources: https://hugkum.sho.jp/151831, https://jobcannon.io/ja/seimei-handan, https://brunch.co.kr/@name/33; stroke data from Unicode Unihan (https://unicode.org/reports/tr38/). Still to find: a citable full 81-number table and the data licence. Confidence: high on the grids; medium on Korean, whose sound table I did not confirm.

**A8. A name chosen for your chart. Size M, after A1 or A7.**
A naming teacher reads the birth chart first. For the test person the app already knows "Your chart needs Wood and Water". Use it to rank Chinese characters by element, and tell Thai readers which planet group is strongest in their Thai chart. Sanook 238457 gives that rule: use the letters of the planet that helps most, never those ruling the hard houses. Confidence: medium; needs a second source for the Thai half.

**A9. Name and number links in Good days and Today. Size S.**
Add purposes "Changing your name", "Starting a new phone number", "Getting a new number plate"; at present only "Naming a baby" exists (`src/calendar/purposes.ts:65`). On the names page add "Pick a good day to change it". A short, dated note on the legal side fits well: a Thai surname may have at most ten consonants, and the district office handles changes. Confirm the current rule and fee with the Department of Provincial Administration before writing. Confidence: high on usefulness, medium on legal wording.

**A10. Deeper Western reading: period cycles, Planes of Expression, lucky days. Size S to M.**
Period cycles: the birth month, day and year each rule a stretch of life. For the test person 4, then 6, then 5: "early years of hard work and order, middle years of home and care, later years of change and freedom". The numbers are already computed (`dateNumbers`), so only the ages are needed. Source: https://worldnumerology.com/numerology-period-cycles (the age chart there is a picture; copy it by hand). Cheiro also gives each birth number lucky days, colours and stones. That would let Charms and Lucky colours show a real numerology source in place of "a modern custom". Open the book before writing.

**A11. Couples, families and businesses by name. Size S to M.**
Compatibility uses only romanised names. Add Thai: does either person's name hold the other's bad-luck letters, and do the first letters support each other? Add a shop-name check from the owner's birth day. One site describes the first-letter method (https://www.namemongkol.com/articles/baby-naming-guide-2569); a second source is needed. Confidence: medium.

## 4. Improve what is there

1. **Finish every result with one thing to do.** For สมชาย: "One letter, ย, is the problem. Many people keep the name and add a nickname from your good letters (ก to ง, จ to ญ)." Do not frighten people out of a name they like.
2. **Use the names page as the one checker.** The numerology reading has a second phone and plate checker (`src/arts/numerology/NumberCheck.tsx`) with other rules and no birth day, so the same plate can read differently in two places. Replace it with a link, or share `readPhone` and `readPlate`.
3. **Save what was typed.** The Thai name on the names page is not saved, though the numerology reading has a store for it. Offer "Save to Tester".
4. **Good grades are rare.** With a birth day chosen, only 3% to 9% of random numbers score good. Say so: "Most numbers are mixed", so people do not think theirs is cursed.
5. **Year ahead with numerology alone** prints "Not rated" twelve times under an empty best-and-hardest list. Hide those lines and lead with the theme: "2027: enjoy, create, meet people; July is the month to start something."
6. **Gendered lines in the Sanook list** (19 "good for men, bad for women") have been turned into "harder in love" for everyone. Say "the old list says this for women", or drop it.
7. **Link the pages.** Lucky home to house numbers; Dreams (lucky numbers) to the names page; Lucky colours to "use these digits in a phone number".
8. **About the arts** opens on Bazi for someone who chose Numerology. Start it on the chosen art.

## 5. Needs Po's decision

1. **Weight of the bad-luck digit in the 08/06/09 prefix:** strict (Thairath, as now) or prefix ignored (most calculators). I suggest ignoring it and saying so.
2. **Name suggestions (A1):** is Po happy for the app to propose names, and should it cover babies, adults changing a name, or both? Both is my advice.
3. **Chinese, Japanese and Korean names (A7):** worth several jobs, or Chinese only first? I suggest Chinese first.
4. **Lottery numbers.** Thai number sites live on them. I left them out of the list because they come close to gambling and fortune telling.
5. **SIM shops and plate auctions.** The app could link to official sellers, but that turns a belief page towards selling. I would not.

## Not checked

The Android app, printing, digit-pair meanings one by one against simdeedonjai.com and muutelu.com, the Cheiro compound texts against the book, and the Thai wording line by line. Thairath's house-number article, Silpa-Mag and myhora.com refused the page. The Decoz period-cycle ages, a full 81-number table and the Korean sound table still need a source.

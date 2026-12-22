# Mahabote: source check

Written 22 December 2026 for J57 by the historian, who had no part in writing the rules. It checks `rules.md` and `calculation.md`. The Burmese was read by me and has had no native reader.

**Result: still a full art, after the changes in section 1.** The birth-house rule is solid. The readings no longer have to rest on one man: a second Burmese astrologer has published all seven. The largest weak point is now the seven kinds of year.

## How the marks work

- **Sourced (n)**: n independent voices say it. Copies, two pages of one website, and a teacher with her own students each count once.
- **Partly sourced**: one voice, or the source supports only some of it.
- **App's own**: our choice, our arrangement, or advice nobody published.

### Who counts as a separate voice

| Voice | What it is | Counts for |
|---|---|---|
| **Nyein Aye Lu** (ဆရာငြိမ်းအေးလူ) | Working astrologer, [2021 post](https://nyeinayelu.blogspot.com/2021/07/blog-post.html) and forecasts | Readings, table, year chart |
| **Saya Wayda** (ဆရာဝေဒ, "ဘဝစိမ့်စမ်း") **new** | Astrologer, credited by name at the end of a [2015 page](http://galliumgin.blogspot.com/2015/11/blog-post_51.html) | Readings of all seven houses, rule, example, year chart |
| **Youth Astrology** (လူငယ် ဗေဒင်) **new** | Burmese blog, unsigned, 2013: [seven houses](https://ayeiksis.blogspot.com/2013/06/blog-post_4350.html), [short method](https://ayeiksis.blogspot.com/2013/06/blog-post_9.html) | House meanings, method, example |
| **Dr Tin Bo Bo** (Compu Bayda Thukhuma) **new** | Astrologer, [birthday method](http://compubaydathukhuma.blogspot.com/2013/08/blog-post_3257.html) and [other posts](http://compubaydathukhuma.blogspot.com/2009/) | Year chart, what each house means in a year, examples |
| **Burmese Wikipedia** | Signed inside the text by an astrologer, Moe Htet Kyaw | Rule, layout, house owners |
| **Kaung Myat Thar** | Student astrologer, [SarPhat, 2025](https://www.sarphat.com/articles/26475), partly behind a paywall | Year chart |
| **Shway Yoe** (J. G. Scott) | *The Burman*, 1882, read in the 1896 copy | Couples, days, directions |
| **Barbara Cameron's line** | Sage Asita, Crowther. De Looff uses the same English house names, so he is counted here too | Rule, English meanings, year chart |
| **achawlaymyar.com** | One popular site; all its pages are one voice | Couples, days |
| **A 2009 blog** ([ayadaw](http://ayadaw.blogspot.com/2009/03/blog-post_16.html)) **new** | Personal blog copying older rhymes | Couples, wedding months |

**These don't count:**

- **The GitHub "reference file"** cited three times in `rules.md`. Its last lines say it was put together by Claude, an AI, from web searches on 18 April 2026. It is no source at all. Take it out of `rules.md` everywhere, including the 6 p.m. remark, the *kathit* remark and the list of "left out" rules.
- **sharingknowledges.com/886** and **baydin001**. I compared the texts by machine: 89% and 92% of Nyein Aye Lu's readings appear in them letter for letter. The same readings are also on goldenfuture999 and kokoswe99.
- **Yan Naing Aye's Mahabote formula.** His page names Burmese Wikipedia as its source, so his agreement with the table proves nothing new. His day tables are separate and still count.

## 1. What has to change before anything is built

1. **Rewrite the birth-house readings (section 5 of `rules.md`)** from the shared table below. They follow Nyein Aye Lu too closely, and several lines are ours and not his.
2. **Delete the GitHub file** as a source.
3. **Birth houses as a pair:** `rules.md` says the art has no such rule. It has one, from two sources, and it is a "don't marry" rule. Change the sentence to "The old rule here only forbids matches, so the app leaves it out."
4. **Shway Yoe's good days for Tagu are Friday and Monday**, not Wednesday and Friday. Correct "all 3" to: Friday (all 3), Wednesday (Yan Naing Aye and the Burmese page). The days shown stay the same.
5. **One good-day table.** `calculation.md` section 8 still prints Yan Naing Aye's full list, which `rules.md` cuts down. A builder working from `calculation.md` would show the wrong days in Nayon, Thadingyut, Tazaungmon and Tabaung.
6. **Cut the seven kinds of year** to the short lines in section 4 below, or label the whole table as ours on the page.
7. **Keep the claim that Burmese pages use the business pairs for marriage.** It is right. Add the sources in section 3.

## 2. The rule and the birth chart

| Item in `rules.md` | Mark | Notes |
|---|---|---|
| Year ÷ 7, remainder 0 counts as 7 | Sourced (6) | Burmese Wikipedia, Nyein Aye Lu, Wayda, Youth Astrology, Tin Bo Bo, Cameron's line |
| Circle 1, 4, 7, 3, 6, 2, 5 and its rhyme | Sourced (5) | The rhyme is in three Burmese voices |
| Order of the seven houses | Sourced (5) | |
| The drawing of the chart | Sourced (3) | Burmese Wikipedia, De Looff and Crowther give the same shape |
| All 49 results | Sourced (3 or more) | Printed by Nyein Aye Lu, Wayda and sharingknowledges.com. I reworked both files' tables: 98 cells, no mistake |
| Wednesday afternoon is Rahu but uses 4 | Sourced (4) | |
| Rahu starts at noon | Sourced (3) | Shway Yoe, Burmese Wikipedia, Cameron's line. One [2013 page](http://baydinbook.blogspot.com/2013/10/blog-post_15.html) gives noon to 6 p.m. to Rahu and the evening to Ketu, but it says it follows Indian astrology |
| Animals, planets, corners | Sourced (2 or more) | Shway Yoe; common knowledge at every pagoda |
| Which planet owns each house | Partly sourced | The full list has one source, Burmese Wikipedia. Nyein Aye Lu's forecasts fit five owners. I found nothing else for Ahtun–Jupiter or Adipati–Mars. Keep it as background and build no reading on it |
| Year changes at 00:00 on New Year's Day | App's own, and a good one | Teachers use fixed dates and disagree. Cameron's line and De Looff: the new year from 16 April. Youth Astrology: births up to 17 April belong to the old year. Add him to `calculation.md`, sections 3 and 13 |
| Day starts at midnight | Partly sourced | Shway Yoe. No Mahabote teacher says so |
| Second answer for the last festival day and before sunrise | App's own | |

### Published cases, worked again

Done with my own script, written from the rule and without looking at the earlier experts' numbers.

| Published case | Published answer | Mine |
|---|---|---|
| Burmese Wikipedia: year 1342, Monday | Adipati | Same |
| Wayda: year 1275, Friday **(new)** | Remainder 1, Yaza | Same |
| Nyein Aye Lu: year 1350, Sunday and Monday | Thike, Marana | Same |
| Tin Bo Bo: U Thant, 22 January 1909, a Friday **(new)** | Year 1270, remainder 3, Marana | Same. The best test case: a real person, a full date and all three steps |
| Youth Astrology: year 1345, or AD 1983, Thursday **(new)** | Remainder 1 and the full chart | Same |
| Crowther: 3 August 1977, Wednesday | Thike | Same |
| Sage Asita: 1 January 1997, Wednesday | Year 1358, Saturn in the first house | Same; the house works out as Adipati |
| De Looff: 20 February 1985 | Year 1346, full chart | Same. The day was really a Wednesday; he treats it as a Thursday to show his reading |
| [Feng shui page](http://shirleydlao-shirleydlao.blogspot.com/2009/01/mahabote-charts-reveal-influence-of.html): 20 February 1945 **(new)** | Year 1306, full chart | Same chart. She calls it a Friday; it was a Tuesday |
| Tin Bo Bo: Patrick Swayze, 18 August 1952, Monday **(new)** | Remainder 0, Thike | **Different.** 1952 − 638 = 1314, which leaves 5, so Adipati. The slip is his: his own rule gives 5. Don't use it as a test |

Ten birth charts, nine right and one published mistake. The "house" for Sage Asita's case in `rules.md` is ours, because her page prints only the chart.

## 3. Couples

### Do Burmese pages use the business pairs for marriage?

**Yes. This is now one of the best-sourced claims in the art.** Four voices call Sunday–Friday, Tuesday–Thursday, Saturday–Wednesday and Monday–Rahu marriage partners:

1. achawlaymyar.com (both pages).
2. The 2009 blog: "partners in marriage… a wedding is suitable", with a version of the rhyme that promises long life.
3. [Burmese Wikipedia's page on the proverb](https://my.wikipedia.org/wiki/ဦးသာစိန်ပန်း၊_ဒန်းလှကိုရှာ၊_မိတ်ဖက်သာ). It quotes *Myanmar Proverbs* (Myanmar Language Commission, October 1996) and says the verse means marriage partners and not simply friends.
4. A [Burmese language school's podcast notes](https://learnburmese.buzzsprout.com/1944334/episodes/12044716-what-s-in-a-burmese-name-destiny-for-a-start): "a verse describing the compatible nuptial pairs".

Shway Yoe (page 385) gives the same four for trade only. Both uses are real. The last word of the rhyme is spelt both ကိုရှာ and ကိုရွာ; the proverb page has ကိုရှာ, so prefer that.

### The six lists

| List | Pairs | Mark |
|---|---|---|
| Marriage partners | Sun–Fri, Tue–Thu, Wed morning–Sat, Mon–Wed afternoon | Sourced (4 for marriage, plus Shway Yoe for business) |
| Opposed pairs | Thu–Sat, Mon–Fri, Sun–Wed morning, Tue–Wed afternoon | Sourced (4): Shway Yoe page 62, achawlaymyar, the 2009 blog, the podcast notes (which name the verse only) |
| Friends | Sun–Thu, Mon–Wed morning, Tue–Fri, Sat–Wed afternoon | Sourced (2): achawlaymyar, Crowther |
| Element partners | Sun–Sat, Mon–Thu, Tue–Wed afternoon, Wed morning–Fri | Sourced (2): the same two |
| World enemies | Sun–Tue, Mon–Thu, Fri–Sat, Wed morning–Wed afternoon | Sourced (2): the same two |
| Element opposites | Sun–Wed morning, Mon–Tue, Thu–Wed afternoon, Fri–Sat | Sourced (2): the same two |
| Fifth quarrelling pair, Tue–Wed morning | | One source. **Drop it** and show "no rule" |

I rebuilt the pair table by script. The 28 different-day pairs come out as 10 good, 2 mixed, 8 needing patience and 8 with no rule, once the fifth pair is dropped. `rules.md` agrees.

- **Joining six lists in one answer** is the app's own arrangement. So is showing one level of "patience". Both are fair. Say in "Details" which list the answer comes from.
- **"Two days that strengthen each other"** for element partners is our wording. The page says prosperous and peaceful.
- **"Nobody should call off a wedding over this"** is ours, but the 2009 blog says much the same: these rules can't be right for a person's whole life.
- **Same-day couples do have a rhyme**, on the 2009 blog: Sunday, Monday, Thursday and Friday pairs are good, Tuesday, Wednesday and Saturday pairs are troubled. One source, and nearly half of it is bad news. Keep "no rule we use" and correct the sentence that says there is none.
- **The birth-house rule.** Nyein Aye Lu ([2021](https://sayarnyeinayelu.com/2021/11/13/1050/)) and the 2009 blog both say not to marry someone whose weekday sits in your Binga or Puti house. Their seven lines match and fit the chart. It is a "don't marry" rule for two of seven weekdays, so it stays out.
- **Shway Yoe's marriage figure:** agreed, leave out.

## 4. The house of the year

### The second chart is real

**Sourced (6)**: Burmese Wikipedia, Wayda, Tin Bo Bo, Kaung Myat Thar, Nyein Aye Lu's forecasts and Crowther. Burmese names are ကောဇာမဟာဘုတ် and သက္ကရာဇ်မဟာဘုတ်. Wayda defines it as the chart made from the year now running.

| Published year chart | Published answer | Mine |
|---|---|---|
| Tin Bo Bo: 28 February 2010 | Remainder 6; Tuesday in Adipati, Sunday in Thike, Thursday in Ahtun | Same |
| Tin Bo Bo: Aung San Suu Kyi's birthday, 19 June 2012 | Remainder 2; Tuesday in Puti, Thursday in Marana | Same |
| Tin Bo Bo: General Aung San's birthday, 13 February 1947 | Remainder 6, a Thursday; Thursday in Ahtun, Saturday in Puti | Same |
| Nyein Aye Lu, 1388: Monday, Tuesday, Wednesday, Thursday, Saturday | On Mercury, Moon, Venus, Saturn, Sun | Same, through the house owners |
| Crowther, 2008 | Seven houses | Same for year 1370 |
| Kaung Myat Thar, 1387 | Remainder 1 | Same |

The first is the one to use as a test: it gives a date, a remainder and house names. The Nyein Aye Lu cases are weaker, because they need the owners table to turn a planet into a house. The rows for 1388 and 1389 in `rules.md` are right.

**What `rules.md` leaves out about it.** Only Tin Bo Bo's "easy method" reads the year chart alone. His first method, Kaung Myat Thar and Crowther compare it with the birth chart, so two people born on the same weekday can get different years. Tin Bo Bo also starts the person's year on their birthday. The page may say "everyone born on a Monday shares this" only if it adds that an astrologer would also look at the birth chart.

**The change date** at Burmese New Year: it follows from the rule, and the forecasts are written for Burmese years. Mark as partly sourced.

### The seven kinds of year: the app's own

`rules.md` admits this, and the forecast count is right: 16 forecasts, with three each for Binga, Thike, Yaza and Adipati, two each for Marana and Puti, and one for Ahtun. (A 1384 Sunday forecast would be a third for Marana.) I read the love, marriage and money paragraphs of all 16, though not every other line. Three problems:

1. **He never says these lines belong to a house.** He also uses other planets' places that year, people's ages and the last letter of their names.
2. **Some lines are too tidy.** For Binga, "hard to keep in one place" fits two of three. The 1387 forecast says it is a year when saving is likely.
3. **Another astrologer does publish year meanings by house, and disagrees in places.** `rules.md` missed him:

| House | Tin Bo Bo: a planet standing here in the year's chart | The master's line | Verdict |
|---|---|---|---|
| Ahtun | Success, good name, money comes in, good relations | Lay foundations, enough money | One forecast only. Use Tin Bo Bo's outline |
| Thike | Contentment, money, family happiness, **good luck in love** | Money grows; **love cools, small quarrels** | Money agrees, love contradicts. Drop the love line |
| Yaza | Promotion, help from seniors, honours; love gets tangled; rivals | Better post, support from seniors; love second | **Agrees.** The strongest row |
| Adipati | In charge, big duties, winning, busy and stressed | Effort rewarded, good for real work | Agrees on work. Love line has one voice |
| Puti | Very good or very bad; talk behind your back; **watch your health** | **"An easier year"** | Contradicts. Drop "easier" |
| Binga | Changes of work and home; large problems, love included | Moves and changed plans; **very good for love** | Moves agree. The love line is only Nyein Aye Lu's, though all three of his forecasts have it |
| Marana | Danger, mistakes, going too far | The unplanned happens; effort carries you | Only "don't overdo it" is shared |

**Safest form:** one line for each house, no table of work, money and love.

| House | A line both can carry |
|---|---|
| Binga | A year of moves and changes. Leave room for plans to shift |
| Marana | Take things one at a time and don't overdo it |
| Ahtun | A good year to be seen and to build something |
| Thike | A good year for earning and for home |
| Yaza | A year for moving up. Seniors help. Go gently in love |
| Puti | Ups and downs. Look after yourself and your good name |
| Adipati | More duties, and effort pays. Leave time to rest |

If Po wants the fuller table, it can go in only with "our own summary of one astrologer's forecasts" beside it, not only in the About article.

## 5. The seven birth houses

### Can the readings stand on more than one author?

**Yes, for a shorter text.** Wayda's seven readings are independent: different sentences, different order, and often a different picture. Youth Astrology gives the meaning of each house as a place in the chart. Cameron's line gives a few English words for each. The Thai pages use the same names for another purpose and are not support.

| House | Nyein Aye Lu | Wayda | Youth Astrology and Cameron's line | **What a summary can safely say** | One voice only: leave out or attribute |
|---|---|---|---|---|---|
| **Binga** | Determined, blunt, kind; early luck weak, later better | Falls often, gets up again, firm once successful; worries; must persist | Beginning, quick change, nothing fixed; "impermanence" | Life changes a lot, and the early part is harder. Keeps going, and comes back stronger | Blunt speech, arguing, trusting new friends, moves before 12, avoiding partnerships |
| **Marana** | Intense, fair, helps others; hard youth, very good old age | Hard early years, then a high place and comfort; gives up things for friends; speaks straight; likes risk | "Make or break" | All or nothing. A harder start and a better later life. Honest, and will go far for a friend | Forgetful, changes jobs, strangers over relatives, quick-return work |
| **Ahtun** | Most upright; careful, hard-working; answers at once if blamed | Keeps moral rules, won't accept unfair blame, brave, hard-working, self-made | Dignified, well known, learns easily; "fame, self-made" | Upright and hard-working. Learns well and builds a life by their own effort. Won't leave unfair blame unanswered | Distant with strangers (Wayda says the opposite: mixes with many and is loved) |
| **Thike** | Practical, kind, sulks and forgives, trusts too easily | Gentle, generous, trusts too easily, quick to anger and quick to forgive, prefers being alone | Religion and old things; "generous, respected" | Kind and generous. Upset quickly and over it quickly. Trusts too easily | Three years for one, money short, many friends, asking advice (Wayda: others ask **them**) |
| **Yaza** | Kind, honest, proud, puts things off, leaves things unfinished | Honest, dislikes deceit, sharp, leaves things half done, helped by seniors | Power and command; "may reach a high post" | Honest, with high standards. Starts more than they finish. Can rise with a clear goal | Likes being alone (Wayda: lives warmly among family and friends), saving after mid-life, marriage advice |
| **Puti** | Disciplined, respected, shaped by company, ups and downs, changes jobs | Relies on self, criticised, travels to work, no short cuts | Letting go; "changing" | A life with changes and moves. Succeeds through real effort, not short cuts | Good company (one voice, though it is the title), spends freely (Wayda: careful with money), good partner |
| **Adipati** | Leads, persuades, knows a little of everything, plans more than does | Leads, commands, studies many subjects, changes course, good at trade and persuading | Chief or teacher; "talks well, leads" | Wants to lead. Talks well and learns many things. Needs to finish what is started | Money runs away, lending, juniors (NAL); bold, good at trade (Wayda) |

*NAL is Nyein Aye Lu.*

**So on screen:** two or three sentences for each house from the "safely say" column, marked *Sourced (2 or more)*. Extra lines from one voice may follow as "One Burmese astrologer adds…", at most one or two for each house.

**What this costs.** Work and character stay full. **Money has no shared line for any house.** Love has none either. `rules.md` section 10 should change Money from "Good" to "Thin; one voice" and Love (birth house) from "Medium" to "Thin; one voice".

### Is it too close to Nyein Aye Lu?

**Yes, as written.** Facts and beliefs can be summarised, but section 5 follows his article point by point for all seven houses and keeps his own images. That would replace his article. These are the closest:

- Thike: "What takes others one year may take three."
- Puti: "Flattery doesn't turn their head and threats don't scare them."
- Yaza: "Finds easy jobs hard and does the jobs others gave up on", "works day and night once started", and not marrying "out of pity or because it's awkward to refuse".
- Adipati: "Uses the head more than the hands", "Money seems to run away when chased", "People think they're richer than they are".
- Marana: "Carries troubles alone", "Looks quick from outside but wavers over decisions".
- Binga: "Treats rich and poor alike", "tells them too much".

Write from the shared table above, without his text open. This isn't legal advice.

**Lines credited to him that he doesn't say** (*app's own*):

- Puti, "Count to ten before you answer in anger". He says only to avoid anger.
- Ahtun, "Ask for the credit you've earned". He says they don't care about it and are content with duty done.
- Thike, "Turn the idea into work today", and Yaza, "then start today". He gives the general point, not this advice.
- All seven titles ("The one who does it their own way" and so on). Ours, and fine if we say so. **"Good company brings out your best" for Puti rests on one voice**; something about change and effort is safer.

**Word notes:** sourced. Binga, breaking or impermanence; Marana, death; Puti, gone bad; Yaza, king; Adipati, lord. Youth Astrology calls Marana the one house everyone must meet, so the "only a name" note is **our** kindness and should be worded as ours: "In this app it is only a name."

**The two groups of houses.** Tin Bo Bo says that Adipati is mixed and Puti not wholly bad. That is good support for not grading houses on screen.

## 6. Good and slow days, weddings, travel

| Item | Mark | Notes |
|---|---|---|
| Slow days, all 12 months | Sourced (3) | Yan Naing Aye, Shway Yoe pages 382–383, achawlaymyar. All match |
| Good days, 11 months | Sourced (2 or 3) | Matches after the Tagu correction. Nadaw: the Burmese page has Monday and Saturday, so two sources, as `rules.md` says |
| No good day in Tazaungmon | App's own, right | Three sources, three answers |
| Splitting Wednesday at noon in Waso and Tabaung | App's own | Fair reading of two tables |
| Show to everyone, with a line for the reader's own day | Partly sourced | Shway Yoe says it counts only for people born on that day; the other two show it to all |
| Slow days: "rest or put off something big" | Partly sourced | Shway Yoe: better to stay at home. Good days "for starting something" is not in him: he says only that people work with energy |
| Good wedding months | Sourced (3) for Tagu, Kason, Nayon, Thadingyut, Tazaungmon | The 2009 blog has the same six as English Wikipedia |
| Tabodwe | Two for, one against | "No answer" is still the honest choice |
| Lent | Sourced (2) | |
| Naga's head | Sourced (2) for the positions, one for the direction to avoid | Shway Yoe page 384 is reported correctly |
| Birthday materials | Partly sourced | The two pages agree on six days. The Wednesday words mean precious stones in general, so leave Wednesday out |
| Ten other day tables | One source | **Drop**, as `rules.md` does |
| Nakhat (year ÷ 3) | Sourced (4), so the "one source" remark is wrong | Burmese Wikipedia, Yan Naing Aye, Wayda's host blog and the 2009 blog, which also uses it for couples. Still leave out: the couple meanings have one voice, and one of them is "ruin" |

## 7. Planet of the year, directions, lucky things

- **Planet of the year by age:** partly sourced, and the two old sources differ on remainder 0. **Drop**, as `rules.md` says. `calculation.md` section 6 says the app can show both; change it.
- **Eight directions by birthday:** one teaching line. **Drop.**
- **Colours, lucky numbers and days:** not settled. **Drop.**

## 8. How old is it?

| Claim | Finding |
|---|---|
| "Founded by Jivaka, the Buddha's physician" | A tradition. Burmese Wikipedia reports it as a saying, and Cameron's line says the maker is unknown |
| Weekday rhymes in print by the late 19th century | Right: Shway Yoe, first published 1882 |
| The seven-house chart in Shway Yoe | **Not there.** He has the weekday planets, the age count and the couples, but no division by seven and no houses. Don't let the About article suggest that he describes Mahabote |
| The marriage verse | Burmese Wikipedia's footnotes point to a text of about Burmese year 1120 (about AD 1758) and one of about 1296 (about AD 1934). I couldn't see either book, so this is second-hand. It dates the verse, not the chart |
| First English book | Barbara Cameron, *MaHaBote, the Little Key*, 1981 (from library listings; not opened) |
| Scholarly work | `rules.md` says none was found. There is work on Burmese astrology in general, below. **I found no scholarly study of Mahabote itself** |

**Scholars worth naming**

- The *Journal of Burma Studies* gave a whole issue to Burmese astrology: volume 26, number 2, December 2022, edited by Aurore Candier and Jane M. Ferguson. Candier's article covers the 1780s to the 1890s, when King Bodawphaya sent for Sanskrit texts from India and had them translated. I read only search summaries: the journal's site asked for a check I left alone.
- Bénédicte Brac de la Perrière, ["Min Theinhka"](https://hal.science/hal-03500630v1), the author's copy, opened. It confirms that the weekday, its planet and its number are central to Burmese astrology. A 20th-century astrologer began with monastery manuscripts on number squares. The word Mahabote is not in it.

**What the app can say:** "Traditional. Nobody has shown how old the seven-house chart is. Its weekday planets and marriage rhymes were in print by 1882." Nothing stronger.

## 9. Do the two files agree?

They agree on the year, the remainder, the circle, the houses, all 49 results, the noon split and the 2008 year chart. They disagree here:

| Subject | `rules.md` | `calculation.md` | Follow |
|---|---|---|---|
| Good days | Cut to two-source days | Yan Naing Aye's full list; test 31 and 32 use months where both agree | `rules.md` |
| Good days in Tagu | "All 3" agree | Says Shway Yoe differs in Tagu | `calculation.md`; he does |
| Planet of the year | Leave out | "Can show both"; sections 6a and 10, and tests 6, 7, 8 and 30 | `rules.md`; mark those tests as unused |
| Birthplace | Always asked for | Only for a few edge cases | `calculation.md` |
| Birth time | Only for a Wednesday | Also the last festival day and before sunrise | `calculation.md` |
| Teachers' year change | Not given | Only De Looff, 15 April | Add Cameron's line and Youth Astrology |

`calculation.md` should add three tests: U Thant, Wayda's 1275 and Tin Bo Bo's 28 February 2010.

I didn't rework its lunar calendar, which is the previous expert's check against Irwin's table.

## 10. Drop list

1. Money, love and family lines in the birth houses, unless marked as one astrologer's.
2. The work, money, love and people columns of the seven kinds of year.
3. The Tuesday and Wednesday morning pair.
4. Everything resting on the GitHub file.
5. Already left out by `rules.md`, and rightly: planet of the year, ten day tables, directions by birthday, colours, Shway Yoe's marriage figure, all death and illness lines.

## 11. Still a full art?

**Yes.** The birth house has six voices for the rule and at least two for every reading. The year chart has six voices for the method. Couples are better sourced than before, and the good days hold. It is a smaller art than `rules.md` describes: strong on character, work and couples, and thin on money, love, family and timing.

**Not opened:** MPT Lotaya (not reachable from here) and Myanmar Wedding Guide (server error), which both seem to carry birth-house readings; the MUSE articles; the British Library's horoscope post; Cameron's book. A Burmese reader should check section 5 before release, if Po ever finds one.

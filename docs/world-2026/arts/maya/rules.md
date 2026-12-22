# Maya day count (Cholq'ij): the rules

Written 22 December 2026 for J52 and J61. This is a scholar's account of what daykeepers have said and published. It is not written by a daykeeper, and the app must not sound like one. Turning a calendar date into a Maya day is in `calculation.md`.

**In short**

- Barbara Tedlock's book, which earlier checks couldn't open, is now read. It is an independent second source for the numbers and for the character of the years.
- The thesis misreports Tedlock. She names **K'at** and Tz'ikin as the year's secretaries, not Kan and Tz'ikin. The two accounts still differ, so the secretary stays out of the reading.
- No rule compares two people's birth days. There are real days for proposing and marrying.
- It is still a larger small art. Money and family have lines for most signs, but love has kind lines for only four.

## 1. Names

| English | K'iche' | Thai |
|---|---|---|
| Maya day count | Cholq'ij, also written Chol Q'ij | นับวันแบบมายา (small note: โชลคิฆ) |
| Daykeeper | ajq'ij, plural ajq'ijab' | ผู้ดูแลปฏิทิน (already in the app) |
| Year bearer | Mam, "grandfather" | วันประจำปี (small note: มัม) (proposed) |
| Number of the day | | เลขของวัน (proposed) |

The names of the 20 days in K'iche', Yucatec and Thai are already in `src/sections/small/tzolkinText.ts` and stay as they are. "Tzolk'in" is the scholars' name. Never write "Mayan horoscope", "Mayan zodiac" or "prophecy".

## 2. Sources

| Mark | Source | Whose words | Opened |
|---|---|---|---|
| **KT** | Komon Tohil daykeepers, [English](https://maya.nmai.si.edu/sites/default/files/resources/The%20Meaning%20of%20the%20Days%20in%20the%20Maya%20Sacred%20Calendar.pdf) and [Spanish](https://maya.nmai.si.edu/sites/default/files/resources/Significado%20de%20los%20dias%20del%20calendario%20sagrado%20maya.pdf) | K'iche' daykeepers of **Zunil**, their own text, Smithsonian | Yes, both |
| **VA** | [Paul van den Akker, Leiden thesis, 2018](https://hdl.handle.net/1887/61632), pp. 33 to 38, 59 to 62, Appendix B (pp. 239 to 244) | Four daykeepers blended by the author: don José Angel Xeloj and don Rigoberto Itzep Chanchavac (**Momostenango**), don Miguel Chan (**Chichicastenango**), don Roberto Poz Pérez (**Zunil**) | Yes |
| **T** | Barbara Tedlock, *El tiempo y los mayas del altiplano*, Fundación Yax Te', 2002, translated from *Time and the Highland Maya*; [scan](https://popol-mayab.org/wp-content/uploads/2017/10/barbara-tedlock-el-tiempo-y-los-mayas-del-altiplano.pdf), pp. 75 to 115, 133 to 145, 190 to 192 | Her fieldwork in **Momostenango** in the 1970s, where she trained as a daykeeper | Yes. New |
| **B** | Ruth Bunzel, *Chichicastenango* | Daykeepers of **Chichicastenango** | No, lending copies only. Known here as quoted by T, pp. 92, 112 and 113 |
| **E** | [Canek Estrada Peña, 2013](https://www.mesoweb.com/Simposio/pdf/26/Estrada.2013.pdf), pp. 501 to 507 | His own talks with K'iche' daykeepers, one of them in **Totonicapán** | Yes. New |
| **PL** | [Prensa Libre](https://www.prensalibre.com/?p=364026) | Ulmil Mejía, director of the Fundación Maya Cholsamaj | Yes. New |
| **MC** | [Garay and Xoyon, *Armonización de los calendarios mayas*, 2016](https://mcd.gob.gt/wp-content/uploads/2017/02/Armonizacion-Maya.pdf), pp. 34 to 38 | Guatemala's Ministry of Culture | Yes. New |
| **IX** | [Prensa Comunitaria, 2026](https://prensacomunitaria.org/2026/02/umal-chee-el-relevo-del-tiempo-y-la-defensa-de-la-democracia-en-el-ano-nuevo-maya-2026/) | Report from the **Ixil** new year | Yes |
| **H** | [Eike Hinz, *Existence and Identity*](https://www.kulturwissenschaften.uni-hamburg.de/personen/hinz/publications/quanjobal.pdf), pp. 101 to 108, 141 and 142 | Mateo Raymundo Velásquez, **Q'anjob'al** diviner of San Juan Ixcoy | Yes. New |

T's scan has a rough text layer, so I checked the key page (87) by eye. The scan may not be an authorised copy: **cite the book in the app and don't link to the file.** T also reports in English editions with other page numbers.

How independent are they? T and VA both worked in Momostenango about 40 years apart, with different daykeepers. VA knew T's book, but he gives his interviews as his own evidence and says where he disagrees with her. KT is separate from both. For the numbers, B, E and PL add three more voices.

## 3. School followed

**K'iche', mainly Momostenango and Zunil**, because the only full sources are from there. It has one consistent set of days, numbers and years.

Other peoples keep the same count with other names, meanings or year bearers. H's Q'anjob'al list is quite different: the day matching Aj is for food and health, and the one matching Kej is for working animals. Don't mix that list in.

What the app needs: a birth date for the birth day, and today's date for the rest. No birth time or birth place reading exists.

## 4. The calculation in brief

1. The day has a number from 1 to 13 and one of 20 names. Both move on one step a day, so a pair returns after 260 days (KT, VA p. 33, T p. 76).
2. The same name returns every 20 days with its number 7 higher: 1, 8, 2, 9, 3, 10, 4, 11, 5, 12, 6, 13, 7 (VA p. 36).
3. After 40 days the same name returns with its number **one** higher (VA p. 36, E). This matters for weddings in part 9.
4. The year is 365 days long and takes the name and number of its first day. Only Kej, E, No'j and Iq' can open it, in that order. The number goes up by one a year, and the set repeats after 52 years (VA p. 60, T pp. 75, 86 and 87).

For the exact anchor, time zones and the start of the day, see `calculation.md`.

## 5. The 13 numbers

### What the sources say

| | Light | Middle | Strong |
|---|---|---|---|
| Momostenango, VA p. 36 | 1 to 5, "small day" | 6 to 8, "medium day" | 9 to 13, "big day" |
| Chichicastenango, B in T p. 92 | 1, 2, 3 "gentle" | 7, 8, 9 "indifferent", days of moderate strength | 11, 12, 13 "violent" |
| Momostenango, T p. 92 | Young or new | | Older, riper, more serious |
| Ulmil Mejía, PL | 1 is the lowest energy | | 13 is the highest |
| K'iche', E pp. 503 to 505 | 1 is a beginning, the newest and most tender | 8 is balanced, a return | 13 is the ripest and strongest |

**They agree on the main rule:** low is light, the middle is balanced and high is strong. They differ on where the bands meet. The app should use VA's bands, since they are the only ones that cover all 13, and say under Details that Chichicastenango counted 9 as middle. B's list is silent on 4, 5, 6 and 10.

**For a birth day** the number shows how strongly the sign's character comes out. VA p. 36: someone born on 13 has a more pronounced character than someone born on 1. T p. 96 says the same of Kan. The number isn't a score, and 13 isn't better than 1.

### Every number

"Daykeepers also say" is what the sources add for that number. An empty cell means I found nothing, and it must stay empty.

| No. | Band | Line for the reader | Daykeepers also say |
|---|---|---|---|
| 1 | Light | Soft and new. A beginning. | The start of a movement (VA p. 37); the first step (E) |
| 2 | Light | Soft and new. | |
| 3 | Light | Soft and new. | Good for business; linked to the three hearth stones of a home (VA p. 37) |
| 4 | Light | Light, and steady on its feet. | Stability, like something with four legs (VA p. 37) |
| 5 | Light | Light, close to the middle. | |
| 6 | Middle | Balanced, neither soft nor strong. | A day for ceremonies in Momostenango (VA p. 38, T p. 92) |
| 7 | Middle | The middle of the thirteen. | Easily tipped either way, because it is the centre (VA p. 38) |
| 8 | Middle | Balanced, disciplined, able to lead. | Authority (VA p. 38); a return, something that comes full circle (E) |
| 9 | Strong | Strong, the first of the big days. | Women, new life and those who came before us (VA p. 38) |
| 10 | Strong | Strong. | |
| 11 | Strong | Strong and ripe. | |
| 12 | Strong | Strong and ripe. | |
| 13 | Strong | The strongest. One round is complete. | Completion, and something new about to begin (VA p. 38); the ripest (E) |

"Close to the middle" (5) and "the first of the big days" (9) only describe position. The rest comes from the sources.

**Number lines with one source only (VA pp. 36 and 37).** Leave these off the card:

- Even numbers are steadier than odd ones, and 3, 7 and 11 need care. B calls 7 moderate, and VA himself calls 3 good for business. Someone born on 3 would read a warning with thin support.
- People born on a number above 5 can lead because of a strong mind. It is kind, but it tells everyone born on 1 to 5 that they lack it.
- Nine as a "feminine" number and thirteen as "masculine". Don't tell the reader this about themselves.

## 6. The 20 days: character

The order is the app's present one, from Imox. Many Guatemalan lists begin with B'atz'. T p. 92 says there is no fixed first day, while VA p. 34 says daykeepers in Momostenango now call 8 B'atz' the first.

The three columns stay separate, each under its own name. Blanks are honest gaps. Harsh lines are already out (see part 13).

| Day | Zunil (KT) | Four daykeepers (VA) | Momostenango, 1970s (T) |
|---|---|---|---|
| Imox | Works hard, creative, intuitive | Loves water, good with flowers and with the hands, cooperative, thinks a lot | |
| Iq' | Feeling, sociable, considerate. A life that changes often | Full of life and imagination, a dreamer, strict about rules, could trade | Strong-minded; often reaches a high position |
| Aq'ab'al | Brave, humble, serious; bears being told no | Calm, strong, kind; up early, travels well, gives good advice; stubborn | Good with words, does well with money |
| K'at | Good; promotes laws and puts them to use | Good listener, wise, likes accounts and economics; could be an artist or trader; can be unsure what they want | |
| Kan | Strong, skilful, wise, sincere | Strong sense of justice; a teacher or judge; sincere; can be lazy | Strong, powerful |
| Kame | Strong | Humble, friendly, respectful, tenacious; good at work and art | Good with words, does well with money; brings people together |
| Kej | Defends other people, strong; quick temper | Confident, agile, persuasive, responsible; travels and builds; can be demanding | Strong in body, mind and words; a leader |
| Q'anil | Does best with someone's encouragement | Harmonious, responsible, patient, follows intuition; good with growing things; can envy | |
| Toj | Makes peace between people, teaches themselves; ups and downs | Creative, honest, dynamic, generous, does things by the rules | |
| Tz'i' | Intelligent; jealous | Friendly, respected, fair, brave, knows what is right; can be unsure | |
| B'atz' | Respected, sociable, intelligent, defends others, teaches | Very artistic, good at trade and investing; finds deciding hard | Lucky in business, marriage and life |
| E | Sociable, travels, generous | Intelligent, organised, kind, leads people; unsure of themselves, often away from home | A good life |
| Aj | Very lucky, calm, intelligent; moods can change | Kind, attentive, thankful; loves nature and animals; needs understanding | Lucky in love, business and family life; responsible |
| I'x | Strong, vigorous | Good at trade, negotiation and music; patient, generous, practical; easily annoyed | Close to the earth, does well with money |
| Tz'ikin | Good, kind, romantic | Good with money and trade, kind, analytic, in charge of their own future; can envy | Goes after what makes a good life, for themselves and others; speaks beautifully |
| Ajmaq | Brave; quick temper | A good go-between, plans ahead, studies, good memory, respectful, patient; shy, can be vain | Lucky in business; family forgives them |
| No'j | Good, careful; a trader or doctor; quick temper | Wise, patient, looks after resources, cares for old and young; curious; loses things | Creative, thinks of new ways to solve problems; a leader |
| Tijax | Good, brave, a healer; should keep clear of gossip | A good speaker, helps others, takes their problems as their own; can contradict themselves | |
| Kawoq | Sees what is coming, judges well | Calm, balanced, tender; a responsible parent, knows plants; slow to trust | |
| Ajpu | Good, gifted, affectionate; quick temper | A born leader, wise, brave, stands up for a cause; holds a grudge | Close to those who came before |

Notes on particular cells:

- **T has only hard birth lines for seven days:** K'at, Toj, Tz'i', Tijax, Kawoq, Imox and, mostly, Kan. T's Q'anil line is a call to become a daykeeper, which the app doesn't tell people. All of those are blank or cut.
- **KT's two languages differ on three signs.** Iq': "a pleasant life" in English, "una vida variable" in Spanish. Toj: "good in psychology, morals..." against "variables". Ajpu: "judgmental" against "juiciosos" (sound judgement). The app follows the Spanish throughout, and should go on doing so.
- **Q'anil.** KT says these people "always need moral support". The app's present wording is a softened version, and is honest enough.
- T gives different lines for boys and girls on E, Aj and I'x. They are merged here.

## 7. How the sets of meanings fit together

Four rules keep the voices from contradicting each other:

1. **One voice leads.** The present Zunil text stays first. Komon Tohil wrote it themselves, so it is the best credited.
2. **The others follow under their own heading**, for example "Daykeepers in other towns add". Say once that VA's text blends four people. No line of it can be pinned on one of them.
3. **Say that the towns differ.** VA p. 34 says there is general agreement on each day's main character, but each person's experience of it differs. T pp. 111 to 113 shows the same day treated differently in two towns, because each town uses it for different ceremonies.
4. **Where they clash, show only what fits, and don't average.** The clashes are in this table.

| Day | Clash | What to do |
|---|---|---|
| Aj | T: lucky in love. VA: problems in marriage | Show "lucky in love and family" (T) and "needs understanding" (VA). Leave out the marriage problem |
| B'atz' | KT and T: lucky in marriage. VA: suffers over feelings, finds deciding hard | Show the luck. Under "to work on": taking a long time to decide |
| Aq'ab'al | T, Momostenango: day for a proposal. B, Chichicastenango: a day of slander | Name Momostenango beside the proposal line |
| Kawoq | VA: calm and balanced. T: restless | Show VA and KT |
| Toj | VA: "balanced" and "unstable" in the same entry | Use KT's "ups and downs" |
| Iq' | KT: considerate. T: fierce | Show KT first, then "strong-minded" |

**Near the top of the page:** "Your day shows things you can work on. It doesn't fix who you are." This is VA p. 34, from his daykeepers. Nobody has a "bad" birth day here: T p. 85 and p. 111 and VA p. 37 all say no day is simply good or bad.

## 8. What each day suits

"Used for" means people really do this on the day. "Asked for" means it is what people ask for in prayer on it. The app must keep the two apart and not give instructions for prayer.

| Day | Suits, in plain words | Behind it |
|---|---|---|
| Imox | Calming your mind; being thankful for rain; thinking of someone far away | Asked for: KT, VA |
| Iq' | Clearing the air at home and letting stress go | Asked for: KT, VA |
| Aq'ab'al | Making things clear; ending a family quarrel; a visit about a proposal; introducing a new baby to the family's ancestors | KT, VA; the last two are used in Momostenango (T p. 93) |
| K'at | Paying back what you owe; untangling a problem before it grows | T p. 94 (used for debts); VA |
| Kan | Asking for fair treatment; letting go of anger; solving a problem | KT, VA |
| Kame | Remembering those before us; putting down a burden; proposals and weddings on low numbers | VA; T p. 96 (used) |
| Kej | Taking on a responsibility; choosing leaders; meeting; time in nature | VA; T p. 97 (the town elders' meetings) |
| Q'anil | Sowing and harvest; starting a business | VA; T p. 98 (used) |
| Toj | Paying a debt; saying thank you; giving a present | VA; T p. 99 (used for payments) |
| Tz'i' | Settling a legal matter; staying away from bad habits and gossip | KT, VA |
| B'atz' | Making art, weaving; proposals and weddings; solving a problem | VA; T p. 101 (used); KT for new beginnings |
| E | Setting out on a journey; starting a project; a first proposal; wishing someone well | VA; KT |
| Aj | Home, children, family meetings; building a house; also used for proposals | VA; T pp. 101, 103 and 108 (used) |
| I'x | Honouring the earth; asking for strength; hoping for land or a house of one's own | VA; T pp. 103 and 104 |
| Tz'ikin | Money, business, trade | KT, VA; T p. 104 |
| Ajmaq | Saying sorry; making peace in the family; telling the grandparents' story; journeys and money | VA; T p. 105 (used) |
| No'j | Study, ideas, giving and taking advice; being thankful for a problem solved | KT, VA; T p. 106 (used) |
| Tijax | Cutting away what isn't good for you; speaking plainly; studying stones | VA (healers' day, softened) |
| Kawoq | Family matters; asking for a project to go well. Go gently, since things can tip over | KT, VA |
| Ajpu | Asking for wisdom; solving a problem; remembering ancestors; planning a house with the family's blessing | VA; T p. 108 (used) |

Two sourced customs of avoiding a day, for Details only, worded as custom: many traders in Momostenango put off deals on high-numbered Iq' days (T p. 110), and deals and journeys aren't begun on Tz'i' (T p. 100). VA p. 241 adds that Tijax isn't for planting. The app never marks a day "bad" and never adds "avoid" to Good days.

**Three days with a name of their own**, for the calendar:

| Day | What it is | Source |
|---|---|---|
| 8 B'atz' | A new round; new daykeepers presented | KT, VA p. 34, T p. 101, E |
| 9 B'atz' | Day of women's work, 40 days later | E p. 504 (many Maya towns, a growing custom). VA p. 38 ties 9 B'atz' to pregnancy and midwives |
| 1 Ajmaq | Day of the children, five days after 9 B'atz' | E pp. 504 and 505 |

E also mentions 6 Toj, 13 Toj and 13 Iq', which are daykeepers' ceremony days. Leave them out.

## 9. Good days: the finder

This is a lookup of days to choose from. It gives no score or grade.

| What for | Days, best attested first | Extra rule on the number |
|---|---|---|
| Proposal of marriage | B'atz' (VA, T), Aq'ab'al, Kame, Aj (T p. 101), E (KT) | Low numbers for B'atz' and Kame (T); Aq'ab'al 2 to 9 for the visits (T p. 93) |
| Wedding | The proposal's day name **40 days later**, one number higher. T's example: propose on 1 B'atz', marry on 2 B'atz'. E repeats it from T | Follows from the rule |
| Journey | E (VA), Ajmaq (T) | |
| Business, money | Tz'ikin (KT, VA, T), Q'anil to start one (VA), Ajmaq (T) | Ajmaq: the higher the better (T p. 105). 3 is good for business (VA) |
| Starting a project | E (VA), Q'anil (VA) | |
| Asking for a project to succeed | Kawoq (KT) | |
| Study, ideas, advice | No'j (KT, VA) | |
| Home and family | Aj (VA), Aq'ab'al for ending a quarrel (VA), Kawoq (VA) | |
| Building a house | Aj, Ajpu (T p. 108) | |
| Saying sorry | Ajmaq (VA, T) | T names 1, 6, 8 and 9 for the ceremony; not needed here |
| Paying a debt | Toj (VA, T), K'at (T) | |
| Giving a present | Toj (VA) | |
| Sowing | Q'anil (VA, T) | |
| Fairness, legal matters | Tz'i' (VA, KT), Kan (KT, VA) | |
| Art and making things | B'atz' (VA) | |
| Remembering family who have died | Ajmaq, Ajpu, Kame (VA, T) | 9 Kame in particular (VA p. 38) |
| Haircut, medical treatment, moving house, buying a car | **No rule found** | Show nothing |

Credit the wedding rule to Momostenango in the 1970s. T p. 113 says Chichicastenango didn't use the count for weddings at that time, but looked for a Monday or Thursday.

## 10. The year

### The four year bearers

| Year | Momostenango, 1970s (T pp. 87 and 88) | Don Rigoberto Itzep, Momostenango, 2010s (VA p. 61) | Do they agree? | Line for the reader |
|---|---|---|---|---|
| Kej | Strong-willed, throws its load; losses in business | New leaders, strength | Both say strong. T is much darker | A forceful year. New people take the lead. Spend with care |
| E | Quiet, calm, lasting; good for business | A road; making plans | Yes, both gentle | A calm year for making plans and for trade |
| No'j | A good head, many thoughts; creative, for good and ill. New public plans, clever or foolish (T p. 106) | Wisdom; carrying the plans out | Yes | A year for thinking. Check an idea before you follow it |
| Iq' | Very fierce; too much rain or none | Upsets and clears away what was built | Yes | A changeable year. Clear out what no longer works and leave some slack |

For Kej there is a third voice. The Ixil authorities took over their staffs of office on 1 Kej in 2026 and spoke of balance, strength and holding things up (IX). That fits don Rigoberto's account.

**So the year readings now have two independent sources**, one of them a named daykeeper. Name both on the page. T gives it as her own summary and names no one.

- **The number makes the year stronger or milder** (VA pp. 60 and 61, don Rigoberto). 13 Iq' was the strongest wind year and 1 Kej begins a new 13-year run. The day name counts for more than the number (VA p. 60). For numbers in general see part 5; for the year's number VA is the only source.
- **The year is for everybody.** There is no reading of the year against a person's birth day in any source opened. "Year ahead" must say "what kind of year it is for all", without "for you".
- Leave out T's illness, drowning, lightning and hunger in Kej and Iq' years, and VA's "havoc" and "chaos".
- **Different peoples, different bearers.** MC pp. 37 and 38: K'iche', Mam, Ixil and Kaqchikel use Iq', Kej, E and No'j. Q'anjob'al, Popti' and Chuj name the year from the next day: Aq'ab'al, Q'anil, Aj, Tijax. Q'eqchi', Poqomchi' and Achi mark their year 40 days later ([Rex We](https://comunidadrexwe.wordpress.com/calendario-maya/)). One line in About covers this.
- The five days before the new year are quiet ones, when trade and social life slow down (T p. 88; IX calls them a pause). The calendar can show "five quiet days before the new year". Leave out T's word "dangerous", and her red thread, food rules and other observances.

### The year's secretary: settled as "leave it out"

| Year | T p. 87 | VA p. 61 |
|---|---|---|
| Kej | Tz'ikin | Tz'i' |
| E | K'at | Tz'ikin |
| No'j | K'at | Kawoq |
| Iq' | Tz'ikin | K'at |

1. **The thesis misquotes her.** VA p. 61 says T gives "Tz'ikin and Kan". Her book has K'at in the text and in figure 24 (p. 87), again under the day K'at (p. 94: secretary for E and No'j) and under Tz'ikin (p. 104). Source check 3 repeated the slip. This is from the Spanish edition, as I couldn't open the English one.
2. **The difference is real.** In T two secretaries serve two years each, and a town official she recorded says so himself (p. 191). They arrive 13 days after the year, with the same number: 4 Iq' on 2 March 1977 and 4 Tz'ikin on 15 March. In VA there are four, arriving two or three days after the year with a number two or three higher.
3. Neither can be called wrong. They are different informants about 40 years apart in one town.
4. **The secretary tells the reader nothing about the year.** It decides which altar is visited. It stays out of the card, Details and exports. At most, About can say that towns and teachers differ over the year's helpers.

The same goes for the "two Mam" (T p. 87). Don Rigoberto and don José Angel told VA there is only one.

## 11. Subjects

### Love

| Day | Line | Source |
|---|---|---|
| Aq'ab'al | Lucky in love | VA |
| B'atz' | Lucky in marriage | KT, T |
| Aj | Lucky in love and family life; needs understanding | T, VA |
| Tz'ikin | Romantic, falls in love easily | KT |
| Tz'i' | Intelligent, but jealousy is something to watch | KT |

**The other 15 days have no love line the app can use.** Show nothing under "Love" for them. Don't write one from the character lines.

### Work

VA names work or a skill for every sign, though Kame gets only "work and art". Lines are VA's unless marked.

| Day | Work | Day | Work |
|---|---|---|---|
| Imox | Flowers, handwork, art | B'atz' | Arts, weaving, trade |
| Iq' | Trade, posts with authority | E | Organising, leading people |
| Aq'ab'al | Public life, advising | Aj | Animals, plants |
| K'at | Accounts, economics, art, trade | I'x | Trade, negotiation, music |
| Kan | Teaching, law | Tz'ikin | Trade, analysis |
| Kame | Art; steady work | Ajmaq | Mediation, planning, study |
| Kej | Building, advising, leading | No'j | Science, advising; KT: trade, medicine |
| Q'anil | Farming, administration, advising | Tijax | Medicine, speaking in public |
| Toj | Work done by the rules (weak) | Kawoq | Midwifery, medicinal plants; KT: judging |
| Tz'i' | Law, investigation | Ajpu | Leading, farming |

Leave out "spiritual guide" and "daykeeper" wherever they appear.

### Money

| Day | Line | Source |
|---|---|---|
| Tz'ikin | Lucky with money | VA |
| B'atz' | Good with investing and trade | VA, KT, T |
| Aq'ab'al, Kame, I'x | Does well with money | T |
| Ajmaq | Lucky in business | T |
| Aj | Lucky in business | T |
| K'at | Likes accounts | VA |
| No'j | Looks after resources, but tends to lose things | VA |
| Toj | Generous, happy to pay what is owed | VA |

Nothing for Imox, Kan, Kej, Q'anil, Tz'i', E, Tijax, Kawoq and Ajpu. For Iq' there is only "could trade". The app shouldn't treat any of this as financial advice.

### Family

| Day | Line | Source |
|---|---|---|
| Aj | Close to family, loved at home, keeps family ties | VA, T |
| Kawoq | A responsible parent | VA |
| No'j | Cares for the old and the young | VA |
| E | Often on the road, so make time for home | VA |
| Ajmaq | Makes peace; family forgives them | VA, T |

Nothing usable for the other 15.

### Health

**Leave health out.** VA has a health line for nearly every sign and most of them name illness. Showing only the kind ones would mark out the rest.

### Couples: no rule from birth days

- None of KT, VA, T, E or MC compares two people's birth days. My search for a couple's rule by birth day led only to general websites. One of them advertises a "compatibility analysis", and I couldn't open that page or find a source for it.
- What daykeepers do is **cast seeds** and read the days that come up. In T pp. 142 to 145 the question is whether a proposal will go well. In H pp. 141 and 142 a Q'anjob'al diviner makes one count for each partner, and the same final day in both means they fit. Both begin from a day the diviner chooses, and neither uses the couple's birthdays.
- That is a daykeeper's work, and cast arts are out by Po's decision. **Compatibility shows nothing for this art**, and nobody should turn H's example into a birthday rule.
- What the app can offer a couple is part 9: days for proposing and marrying.

### Other subjects

| Subject | Result |
|---|---|
| Lucky colours | None for a person. The colours of the year bearers belong to altars and directions |
| Lucky numbers | None. The day's number isn't a lucky number, and never goes near the lottery |
| Life periods | Four spans of 13 years (forming, youth, adulthood, respected adult), then an elder at 52 (VA p. 61). One source, the same for everyone. One line in About, no page |

## 12. Published examples

All were worked again with GMT 584283.

| Example | Source | Result |
|---|---|---|
| 22 June 1975 = 9 Aq'ab'al | T p. 92 | Matches |
| 2 March 1977 = 4 Iq', opening the year; 22 March = 11 Iq' | T pp. 87 and 88 | Match |
| 15 March 1977 = 4 Tz'ikin; 4 April = 11 Tz'ikin | T p. 88 | Match |
| Years: 1974 Kej, 1975 E, 1976 3 No'j, 1977 4 Iq', 1978 5 Kej, 1979 6 E | T pp. 86 and 87 | Match |
| 28 February 2014 = 9 I'x, year 2 Kej | VA, Appendix A | Matches |
| 21 February 2015 = 3 E, after 2 Kej | VA p. 62 and chapter II | Matches |
| 12 March 1937 = 3 Iq'; 10 March 1947 = 13 E (Mam) | MC p. 33, from older fieldwork | Match |
| 3 May 1722 opens the year 9 Kej (K'iche' calendar) | MC p. 36 | Matches |
| 18 February 2026 = 1 Kej | IX, Rex We | Matches |
| Propose on 1 B'atz', marry on 2 B'atz' 40 days later | T p. 101 | Matches |

MC p. 35 also prints the first day of every year from 1917 to 2018, which would make a good test. I checked eight of its rows (1917, 1937, 1947, 1958, 1984, 2000, 2016 and 2018) and all match. The line in VA that makes 28 March "4 Ajpu" is a counting slip; don't test on it.

## 13. What to leave out

**From the 20 days (VA, T, KT).** These may not appear anywhere, including Details, search and exports:

| Kind | Where it is |
|---|---|
| Death, short or long life, illness, accidents, weakness | VA on almost every sign; T on Toj, I'x, Kej, Q'anil and E; KT on Kame, Q'anil, Kej and Tijax |
| Mental illness, "crazy", possession | VA on Imox, Toj, Tz'i'; T on Imox and Iq'; KT on Kawoq and Imox |
| Violence, revenge, crime, lying, cheating | VA on Tijax, Kame, Iq', Imox, Aq'ab'al, Ajmaq, Kan, Tz'ikin, Ajpu; T on Aq'ab'al and Kej |
| Unfaithfulness, sexual behaviour, sexuality | VA on Ajmaq, Kame and Tz'i'; T on K'at, Tz'i' and Ajmaq |
| Alcohol, addiction | VA on Kawoq and Tz'i' |
| Poverty or debt as fate, suffering | T on Toj and K'at; VA on K'at; KT on Kame and Q'anil |
| "Feminine" or "masculine" people | T on Aq'ab'al, Kame, Kej and No'j |
| Sorcery, enemies, divine punishment | T on Kan, Iq', Imox and several others |
| "Don't marry this person" | T on Kan, Tz'i', Imox, Tijax and Iq', all from seed casting |
| Being called to be a daykeeper, priest or medium | T on most signs, VA on E, Kawoq and K'at |

Put one sentence in About: "We left out old lines about death, illness and crime, on every day." Don't mark the days they came from. Every day has kind lines from at least one source, so no card looks different.

**Kame** is about remembering those before us and putting down a burden. If the word's meaning is given, say that the sources see it as rest after work, "not a forecast" (VA p. 243).

**Rules and practices left out**

- Seed casting, twitches of the blood, ceremonies, offerings, prayers, altars and directions.
- The Maya cross. T, VA, E and KT don't describe it.
- The secretary and the double year bearer (part 10); odd and even numbers (part 5).
- Meanings from Q'anjob'al, Yucatec or ancient sources. The Dresden Codex makes Iq' a year of plenty (MC), the opposite of Momostenango. Don't blend them.
- Anything I couldn't open: Bunzel's and Lincoln's books, the UNAM thesis on the days, Cano Contreras 2020 and the Kaqchikel book *Ruxe'el mayab' k'aslemäl*.

**Lines on the present app page to change** under the team's rule on illness:

| Day | Now | Change to |
|---|---|---|
| Iq', day | "ask for illness and trouble at home to blow away" | "ask for trouble at home to blow away" |
| Kan, day | "strength, health and work" | "strength and work" |
| Kej, born | "strong, and rarely ill" | "strong" |
| Kame, day | "to be kept from accidents" | "to be kept from wrong turns" (KT: "malos caminos") |

The Thai lines for the same days need the same cut (ความเจ็บป่วย, สุขภาพ, ไม่ค่อยป่วย). Ajmaq's thanks for "being well" can stay.

## 14. What outsiders usually get wrong

- **It isn't a zodiac of months.** The day changes daily, and there are 260.
- **It isn't ancient wording.** The count is old. These readings were given by daykeepers from the 1970s to the 2010s.
- **It isn't one Maya voice.** Towns and peoples differ.
- **It isn't Dreamspell**, a modern invention that gives a different day.
- **A high number isn't good luck**, and a low one isn't bad luck.
- **8 B'atz' and the February new year are different things**: one opens the 260-day round and the other the 365-day year.
- **It isn't finished or lost.** People use it now.

## 15. What is new compared with the present page

The page now shows the number and name, the name's meaning, what the day is for, what people born on it are like (Zunil only), the next return, today's day, the next 8 B'atz' and the note on respect. All of that stays, with the four changes above.

| New | Where | Strength |
|---|---|---|
| What your number adds | Readings | Good: five voices, and the bands differ slightly |
| A second and third voice on your day, credited by town | Readings | Good |
| Something to work on | Readings | Good. Use only the mild points in part 6 |
| Work | Readings | One source, all 20 days (weak for Toj) |
| Money and family | Readings | Some days only |
| Love | Readings | Four kind lines, and jealousy to watch for Tz'i' |
| Today's day and what it suits | Today | Good |
| Day names, 8 B'atz', 9 B'atz', 1 Ajmaq, five quiet days, new year | Calendar | Good; 9 B'atz' and 1 Ajmaq rest mainly on E |
| Next day for a journey, money, study, an apology and so on | Good days | Good |
| Days for a proposal, and the wedding 40 days on | Good days | T, repeated by E. The best find for couples |
| What kind of year it is, for everybody | Year ahead | Two sources, four short lines |
| Compatibility, health, lucky colours, lucky numbers, personal life periods | Nowhere | Empty |

**A sample card**, made up from the tables for someone born on 9 I'x:

> **9 I'x** · the jaguar
> Your day is one of the strong ones, so its character shows clearly.
> *Daykeepers in Zunil say:* strong and full of life.
> *Daykeepers in other towns add:* good at trade, negotiation and music. Patient and practical, but easily annoyed.
> *Your day shows things you can work on. It doesn't fix who you are.*

**Size.** The second sources make the number and year safe to build. They don't fill love, couples, colours or lucky numbers, so I agree with source check 3: a larger small art.

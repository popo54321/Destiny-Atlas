# Charms, signs, moles, dreams, lucky home and unlucky ages: the source check

> **Changed by Po's rule of 22 December 2026: nothing from the Abrahamic religions** (the words are in `docs/world-expansion.md`). Everything that rests on a saint, prophet, angel, holy book or church is out, the Turkish weekday customs and saints' name days included.

Checked 22 December 2026. Research only; nothing in the app has changed.

**Result.** 109 entries checked: **56 confirmed, 49 confirmed with changes, 4 not confirmed**. Four of the 49 (SG-20, SG-36, MO-10 and MO-12) are true to their source, but I advise leaving them out. DR-12 is replaced by another line from the same book.

**What I checked.** The entries in the seven regional reports that the [culture check](../check-culture.md) passed as "fine" or "fine with conditions" and the app doesn't have, plus the notes Po agreed for Naples and name days, and the two charms the app has under "Western". Festivals and holy places are not in this file, except the Bolivian miniatures (a charm bought at a festival) and the name-day note.

**How to use the tables.** One row is one entry. "Say" is what the source supports, in plain words, and is a starting point for the English text. Thai text still has to be written and checked. "Sources" gives how many separate sources I opened and read:

- **2**: two that don't copy each other.
- **1**: one good source. Put its place and date on the card.
- **1p**: one popular page, or several that share one origin.

"Search only" means that the page itself was not opened, and nothing rests on it.

**Sizes.** None of this is a new art. Everything confirmed is ready as a card or as a reading inside a card the app already has. Artemidorus, the Assyrian dream book and the Mongolian and Bhutanese haircut lists are still on hold.

## Serious errors to fix first

1. **The coconut for the house spirit is a Mon custom in the source, not simply "Burmese".** Shway Yoe says Talaing (Mon) houses "may usually be known by" the coconut hanging on the south side. For Burman houses he describes white cotton hoods on the tops of the posts.
2. **The Turkish Friday rule has a grim reason.** In the village study, washing before the Friday call to prayer sends soapy water into the mouths of dead relatives. The report gave the rule without it. Give the rule and leave the reason out.
3. **Hawaiian house signs are nearly all about death or illness.** The report's list ("door facing a cliff", "path past the door") hides that. Only "good" and "not a good spot" can be used.
4. **The Hawaiian canoe dream is not simply bad.** Haleʻole gives a good version too (launching a loaded canoe means gain) and says people disagreed.
5. **The throbbing foot does not mean "a journey".** Haleʻole gives two meanings only: moving home, or a stranger arriving.
6. **The *figa* page cited in the report doesn't say it is a Brazilian lucky charm.** It calls the sign "mildly obscene". The Portuguese page does describe the charm. The card needs a warning that the hand sign is rude in several countries.
7. **The fixed date for the "borrowed day" is wrong for Morocco.** It is 12 February in the Fezzan (southern Libya), but Westermarck's Moroccan versions put it in the stormy week of 10 to 17 March.
8. **When a mushel year starts is disputed more than the report says.** One ethnographer counts it from the new year after the birthday, another from Nauryz (22 March), and other people from the birthday. Show the ages and no dates.

## 1. Nazar and hamsa: where they should go

The culture check is right. In `src/sections/charms/charmsIndiaWest.ts` both have `traditions: ['western']`, and the file's heading for them is "The West and the Mediterranean". Their own text already says Turkey, Greece, North Africa and the Middle East, so the filter contradicts the card.

| Id | Charm | Whose it is, by the sources | Put it under | Change on the card | Sources |
|---|---|---|---|---|---|
| CH-01 | Blue eye bead (`nazar`) | Turkey (*nazar boncuğu*), Greece (*máti*), Iran (blue beads among many charms), and neighbours | **Turkish, Greek and Iranian**, in the menu region "The Middle East and Africa" | Add Greek μάτι and Persian چشم‌نظر as local names. Add one line: "In Iran, blue beads, shells and agate do the same job." The line about the cracked bead is right | 2: [University of Kansas](https://crees.ku.edu/nazar), [Iranica on the evil eye](https://www.iranicaonline.org/articles/casm-zakm); also [Wikipedia](https://en.wikipedia.org/wiki/Nazar_(amulet)) |
| CH-02 | Hand (`hamsa`, *khamsa*) | North Africa and the Middle East; Muslims and Jews, and Christians of the Levant | **North African and Jewish**, same region | Put "khamsa, five" first. Add Hebrew חמסה beside the Arabic. Add: "The name Hand of Fatima was spread by Europeans in colonial North Africa." Keep the note about Muslim scholars | 2: [British Museum, a Moroccan pendant](https://islamicworld.britishmuseum.org/collection/RRM46563), [Wikipedia](https://en.wikipedia.org/wiki/Hamsa) citing Brill's handbook |

This needs step A8 of [the app plan](../arts/app-fit.md), where a charm can belong to a people (`OriginId`) and not only to one of the six cultures. New ids needed: `turkish`, `greek`, `iranian`, `north-african`, `jewish`. If the two charms have to move before that step, leave them in the list with "Turkey, Greece and Iran" and "North Africa and the Middle East" on the card, and take them out of the Western filter. The horseshoe, clover, St Christopher and Italian horn stay Western.

Greece is also in Europe, so a person who picks "Western" may still expect to see the bead. Showing it to both is a choice for Po. My advice is to list Greek as one of its peoples and let the region be the Middle East and Africa.

"Charms against the evil eye" in `undo.ts` (id `indian-nazar`) is a different thing, the Indian *nazar battu*. It is filed correctly.

## 2. Unlucky ages page

| Id | Status | Say | Rule for the code | Don't say | Sources |
|---|---|---|---|---|---|
| AG-01 Mushel (мүшел жас, Kazakh; мүчөл, Kyrgyz) | Confirmed with changes | "Kazakhs and Kyrgyz mark the ages 13, 25, 37, 49 and 61, and every twelve years after. People give away a favourite piece of clothing, give to charity, and put off long, hard trips." "The first is 13 because the time in the womb is counted." "13 and 37 get the most care." | A list only: 13, 25, 37, 49, 61, 73, 85, 97. **No personal dates**, because the sources give three starting points | "Dangerous year", "death and rebirth", the illness stories, or that it is linked with เบญจเพส. The five ages match `BENJAPHET_AGES`; say only that they are the same numbers | 2+: [Mukhambetova and others](https://conservation-science.unibo.it/article/download/17360/16544) (scholarly), [e-history.kz](https://e-history.kz/en/news/show/8501), [Informburo](https://informburo.kz/kaz/elaynasy/qazaq-xalqy-museldi-nege-qaterli-zas-sanaidy), [Zakon.kz](https://www.zakon.kz/stati/6508320-mshel-zhas-kogda-nastupaet-i-kak-sdobrit-opasnyy-period-zhizni.html), [Kazinform](https://www.inform.kz/ru/mushel-zhas-opasniy-period-ili-noviy-zhiznenniy-etap-558fce). For the Kyrgyz ages, [Kyrgyz Wikipedia](https://ky.wikipedia.org/wiki/%D0%9C%D2%AF%D1%87%D3%A9%D0%BB) only |
| AG-02 Climacteric years (Greek and Roman) | Confirmed | "Roman writers watched every seventh year, and the 63rd most of all. In AD 1 the emperor Augustus wrote happily to his grandson that he had passed it." "Others named 49 (seven sevens) or 81 (nine nines)." | A list only: 21, 42, 63, 84; rivals 49 and 81. **No dates and no "you are in it".** The 63rd year runs from the 62nd birthday to the 63rd, the same as ย่าง 63 | That it was the year old men died. Gellius does say that, so nobody should paste his words | 2: [Gellius 15.7](https://archive.org/download/atticnightsofaul0003unse/atticnightsofaul0003unse_djvu.txt) (2nd century AD), [Censorinus](https://elfinspell.com/ClassicalTexts/Maude/Censorinus/DeDieNatale-Part1.html) (AD 238) |

The year AD 1 is my sum: Augustus was born in 63 BC and the letter is for his "sixty-fourth birthday", counting the day of birth as the first.

Both change the page's opening line, "Thailand and Japan both have ages when...", and the line `notInChoice`, "Unlucky ages are a Thai and Japanese custom".

## 3. Charms

Every charm here is described as a belief. None may say it heals, prevents illness or helps a pregnancy.

### Confirmed

| Id | Charm and whose it is | Say | Age | Care | Sources |
|---|---|---|---|---|---|
| CH-03 | **March thread**: *martenitsa* (Bulgaria), *martinka* (North Macedonia), *mărțișor* (Romania, Moldova) | A red and white thread worn from 1 March and taken off when you see the first blossom, stork or swallow. People give them to each other. It is said to see you safely from winter into spring | Living custom. UNESCO listed it in 2017. How old it is, is not settled | Leave out "wards off illness". Name each country | 2: [UNESCO](https://ich.unesco.org/en/RL/cultural-practices-associated-to-the-1st-of-march-01287), Wikipedia on [martenitsa](https://en.wikipedia.org/wiki/Martenitsa) and [mărțișor](https://en.wikipedia.org/wiki/M%C4%83r%C8%9Bi%C8%99or) |
| CH-04 | **Thor's hammer** (Mjölnir), Norse | A small hammer pendant worn in the Viking Age. Archaeologists think it was worn for protection. One found in Denmark says in runes "this is a hammer". Some people of the modern Norse faith wear it today | About 1,000 found; 9th to 11th century AD | One line on racists: "Some have misused it, but the hammer alone doesn't mean that" (from the ADL). No runes as decoration | 2: [Smithsonian](https://www.smithsonianmag.com/smart-news/small-viking-charms-really-do-represent-thors-hammer-180951912/), [Wikipedia](https://en.wikipedia.org/wiki/Mj%C3%B6lnir), [ADL](https://www.adl.org/resources/hate-symbol/thors-hammer) |
| CH-05 | **Wind horse flags** (*lungta*, རླུང་རྟ), Tibet | The wind horse stands for well-being and good fortune, and gives its name to the flags. When things go well, people say the wind horse is rising | Folk custom older than its Buddhist form, according to the Tibetan scholar Samten Karmay | Sacred words are printed on them: don't put them on the ground or on clothing. Old ones are burned | 1p: Wikipedia on the [wind horse](https://en.wikipedia.org/wiki/Wind_horse) (quoting Karmay) and [prayer flags](https://en.wikipedia.org/wiki/Prayer_flag) |
| CH-06 | **Red string**, Jewish folk custom | A red thread round the left wrist against the evil eye. Many are sold as having been wound round Rachel's Tomb | Seen in the early 20th century; how it began is unclear | Say plainly that no Jewish law asks for it, and that an old rabbinic text may forbid it. Keep apart from the Chinese and Indian threads the app has | 2: [My Jewish Learning](https://www.myjewishlearning.com/article/ask-the-expert-red-string-bracelet/), [Wikipedia](https://en.wikipedia.org/wiki/Red_string_(Kabbalah)) |
| CH-07 | **Agate, cowrie shells, blue beads, mother-of-pearl**, Iran | Agate is cut so its rings look like an eye. A cowrie is called "eye cracker": it is said to send the look back and crack the envious eye | Described in 1938; agate and beads also in modern studies | Put it inside the blue eye bead's card or beside it | 2: [Donaldson](https://archive.org/details/in.ernet.dli.2015.217783), p. 20; [Iranica](https://www.iranicaonline.org/articles/casm-zakm) |
| CH-08 | **Saying *māshā'allāh***, Iran and much of the Muslim world | "What God wills." People say it when they praise a child or a fine thing, so that the praise does no harm | Living custom | It's a phrase of faith. It belongs in Signs, in the card `praising-a-baby`, as "Iran" | 2: Donaldson, p. 18; Iranica, as above |
| CH-09 | **Tumar** (тұмар), Kazakh | A small leather or silver case, often a triangle, worn at the neck for protection. Today many hold a prayer from the Qur'an, and many are simply jewellery | Older than Islam on the steppe, according to Kazakh writers | Describe it and don't offer it. Leave out the owl feathers in the same article | 2: [Astana Times](https://astanatimes.com/2023/07/kazakh-amulets-guardians-of-luck-blessings-and-ancient-traditions/), [Dartmouth interview](https://journeys.dartmouth.edu/folklorearchive/?p=13369); the Turkmen kind at the [Ringling Museum](https://emuseum.ringling.org/objects/32192/amulet-breastplate-tumar) |
| CH-10 | **Alasita miniatures and the Ekeko**, La Paz, Bolivia (Aymara) | From 24 January, for two or three weeks, people buy tiny versions of what they hope for and have them blessed by an Andean ritualist or a priest. The Ekeko is the city's kindly god of plenty | UNESCO listed it in 2017 | Living religion: describe the god with respect, no cartoon | 2: [UNESCO](https://ich.unesco.org/en/RL/ritual-journeys-in-la-paz-during-alasita-01182), [Wikipedia](https://en.wikipedia.org/wiki/Ekeko) |

### Confirmed with changes

| Id | Charm and whose it is | What to change | Say | Sources |
|---|---|---|---|---|
| CH-11 | **Bonfim ribbon**, Salvador, Brazil (Catholic) | 1809 is the basilica rector's date; the writer Nelson Cadena says a document of 1804 already mentions the ribbons. The wrist ribbon is modern: the old one vanished by about 1940 to 1950. The old one was the length of the statue's right arm, 47 cm. The basilica itself doesn't sell them | "Wind it round the wrist and tie three knots, a wish for each. The wishes are said to come true when it wears through by itself. It should be a gift." | 2: [Correio](https://www.correio24horas.com.br/salvador/do-algodao-ao-ouro-conheca-a-historia-das-fitinhas-do-bonfim-0119), [InfoEscola](https://www.infoescola.com/cultura/fita-do-senhor-do-bonfim), [Portuguese Wikipedia](https://pt.wikipedia.org/wiki/Fita_do_Senhor_do_Bonfim). Leave out the list of orixá colours |
| CH-12 | **Figa**, Brazil and Portugal, with older Mediterranean roots | Cite the Portuguese page. Add the warning. Don't print the sexual meaning; say "a rude sign in some countries" | "A small fist with the thumb between two fingers, in wood, stone or metal. In Brazil and Portugal it's kept for luck and against the evil eye. Don't make the sign with your own hand abroad: in some countries it's rude." | 1p: [Portuguese Wikipedia](https://pt.wikipedia.org/wiki/Figa), [Catraca Livre](https://catracalivre.com.br/noticias/pendurar-uma-figa-de-madeira-na-porta-de-casa-para-que-serve-e-por-que-muitos-recomendam/), [English Wikipedia](https://en.wikipedia.org/wiki/Fig_sign). They name Russia and Indonesia as places where it is rude now, and Italy in the past |
| CH-13 | **St Brigid's cross**, Ireland (Christian) | Made on the evening of **31 January** and put up on 1 February. First recorded in the 17th century, so not "ancient". Straw as well as rushes | "Woven from rushes or straw on the eve of St Brigid's Day and hung in the house, to ask the saint's blessing for the year." | 2: [RTÉ](https://www.rte.ie/brainstorm/2024/0130/1429191-st-brigid-cross-rushes-straw-history-folklore), [Wikipedia](https://en.wikipedia.org/wiki/Brigid%27s_cross). The National Museum of Ireland page did not load |
| CH-14 | **Vegvísir**, Iceland | The date is disputed: Wikipedia says 1860, the Icelandic witchcraft museum says 1847. Write "a 19th-century Icelandic manuscript". That is about 800 years after the Vikings | "A sign to carry so you don't lose your way in bad weather. Often sold as a 'Viking compass', but it isn't from the Viking Age." | 2: [Wikipedia](https://en.wikipedia.org/wiki/Vegv%C3%ADsir), [Museum of Icelandic Sorcery and Witchcraft](https://galdrasyning.is/en/galdraskraedur/) (the manuscript's date only) |
| CH-15 | **Eye of Horus** (*wedjat*), ancient Egypt | "From about 2600 BC" is too exact: say "for more than 2,000 years, from the late Old Kingdom to Roman times". No healing claim | "The eye of the god Horus, hurt in a fight and made whole again. Egyptians wore it for protection and were buried with it." | 2: [V&A](https://collections.vam.ac.uk/item/O1443468), [Wikipedia](https://en.wikipedia.org/wiki/Eye_of_Horus) |
| CH-16 | **Dzi beads** (གཟི), Tibet and the Himalayas | "No source" is too strong for the eyes. Published writers do repeat meanings for each pattern, but give no old text. Copies are common, in plastic, clay and metal. Some old beads were ground up for medicine: don't print that | "Agate beads with a pattern, often of 'eyes', worn for protection. How the oldest were made is still a puzzle. Sellers give each number of eyes a meaning, and they don't agree." | 2: [*Heritage*, 2020](https://www.mdpi.com/2571-9408/3/3/56/html) (scientific study), [Wikipedia](https://en.wikipedia.org/wiki/Dzi_bead) |
| CH-17 | **Coconut for the house spirit**, Mon people, Burma | See error 1. Hung on the south side, wrapped in strips of red or yellow cloth, for Min Mahagiri, guardian of the house. The aim in the source is to keep fever away: leave that out | "In Mon homes a coconut in red or yellow cloth hangs for the guardian of the house." Label "from an account of the 1880s". Living worship: describe only | 1: [Shway Yoe](https://archive.org/details/cu31924098140456), *The Burman*. Modern pages were search only, and say many Burmese homes do it |
| CH-18 | **Pazuzu**, ancient Mesopotamia | History only. The amulets were for pregnant women and babies, against the demon Lamashtu. Say "to guard the home from a worse demon" and leave miscarriage out | "A frightening wind demon, kept as a guard because he scared off a worse one." | 1p: [Wikipedia](https://en.wikipedia.org/wiki/Pazuzu) |
| CH-19 | **Wild rue** (*esfand*, اسپند), Iran | Add the safety line. Leave out every cure in the sources; Iranica lists dozens. Some countries control the plant (Wikipedia names France, Finland, Canada and Australia), so give no buying advice. **Thailand's rule was not checked** | "Seeds burned at sunset, and the smoke passed round someone thought to have had an envious look. Old Persian poems mention it." "Don't swallow the seeds: they are poisonous." | 2: Donaldson, pp. 20–22; [Iranica](https://www.iranicaonline.org/articles/esfand). Safety: [Wikipedia](https://en.wikipedia.org/wiki/Peganum_harmala) |

## 4. Everyday signs

### Turkish weekday customs (agreed by Po)

| Id | Status | Say | Source and age | Sources |
|---|---|---|---|---|
| SG-01 Tuesday | Confirmed | "Tuesday wobbles (*Salı sallanır*). What you begin won't get finished, so people put off starting work, moving house or a long trip." | Fieldwork in Sugözü, a village in Adana, 2017. One woman put off knitting a vest. The ministry's list has no weddings and no sowing on Tuesday | 2: [Alptekin and others](https://dergipark.org.tr/en/download/article-file/383970), [Turkish culture ministry](https://www.ktb.gov.tr/EN-98566/good-luck--bad-luck.html) |
| SG-02 Wednesday | Confirmed | "Wednesday gets tangled in its sheet (*Çarşamba çarşafa dolanır*). Work done then gets into a muddle." | Same village. The folklorist Boratav also has Wednesday as a day for no big jobs | 2: as above; Boratav as quoted by [Kınay](https://dergipark.org.tr/en/download/article-file/31784) |
| SG-03 Friday | Confirmed with changes | "On Friday, leave the laundry until after the call to prayer." No reason given: see error 2 | Sugözü. It is about respect for the holy day, so tone `neutral` | 1. The ministry has a different Friday rule, no work or knitting |

Label them "Turkey", and add one line: "Turkey's religious authority says no day is unlucky." (The culture check read that paper; I didn't reopen it.) The same lists say cruel things about babies born on Tuesday: never print those. Leave out haircuts and nails. The old Ottoman texts contradict each other, and only the village study has a rule against Tuesday haircuts. Azerbaijanis avoid Monday instead, and the ministry's list says Monday's work goes slowly, so don't present Monday as lucky.

These three could be one card, "Days of the week", with Morocco (SG-05) and Iran (SG-12) as further readings.

### Turkish twitches

| Id | Status | Say | Sources |
|---|---|---|---|
| SG-04 Twitches | Confirmed with changes | Top of the head: a good position. Eyebrow: friendship. Outer corner of the eye: joy on the right, money on the left. Under the eye: joy on the right, anger on the left. Cheek: good on the right, money on the left. Above the upper lip: a living on the right, joy on the left. Ear: good news. **Hand** (the text doesn't say palm): a living and money | 1: [İbrahim Hakkı, *Mârifetnâme*](https://archive.org/details/ErzurumluIbrahimHakkHazretleriMarifetname), 18th century. Label it "an 18th-century Ottoman book". Turkey's culture ministry records the opposite today, that an eye twitch is a bad sign, so tone `mixed` |

### The rest

| Id | Sign and whose it is | Status | Say | Leave out | Sources |
|---|---|---|---|---|---|
| SG-05 | Tuesday in Morocco | Confirmed | "In Fez and Tangier, Tuesday was a poor day to start work, travel or marry. In Fez people said 'Wednesday is the master of gain'." Always name the town: Berber groups such as the Ntifa liked Tuesday for travel | Everything about birth days, evil spirits, bloodletting and shaving | 1: [Westermarck](https://archive.org/details/edward-westermarck-ritual-and-belief-in-morocco-vol-2-1968-university-books-inc), vol. 2, pp. 40–46, 1926 |
| SG-06 | One sneeze, Iran | Confirmed | "One sneeze: stop and wait. A second one says go on." Iranica calls it *sabr āmad*, "patience has come", and says two sneezes mean hurry. A single sneeze at night doesn't count (Donaldson) | The jinn and the cures | 2: Donaldson, pp. 182–183; [Omidsalar for Iranica](https://iranian.com/Sep96/Iranica/IranicaDivine/IranicaDivine.html) |
| SG-07 | Crows, Iran | Confirmed | "A crow cawing early: news, or a traveller from far away. One crow in the morning is a bad sign, two are good." | – | 1: Donaldson, p. 164. Turkey's ministry also has a crow by the house bringing news from abroad |
| SG-08 | Owl, Iran | Confirmed with changes | "An owl calling from the roof is a bad sign, unless it seems to laugh, which means happiness. To turn it round, people tell it: 'You are welcome, there is a wedding here.'" Good for the `undo` line of the `owl` card | "Someone in the family will die", the ruin of the house, the blood cure | 1: Donaldson, pp. 165 and 199 |
| SG-09 | Hoopoe, Iran | Confirmed | "Seeing a hoopoe in the morning is a good sign. In the story it carried Solomon's letter to the Queen of Sheba." | Its use in magic | 1: Donaldson, p. 165 |
| SG-10 | Rainbow, Iran | Confirmed with changes | Green only: "If green stands out, a year of plenty." It is also called "Rustam's bow". | Red for war. **Yellow is "many deaths", not just "illness" as the report has it** | 1: Donaldson, p. 99 |
| SG-11 | Thirteen, Iran | Confirmed | "Some people skip it when counting: 'twelve, twelve and one, fourteen'." A new reading for `number-thirteen` | – | 2: Donaldson, on numbers; Iranica, as SG-06 |
| SG-12 | Weekdays, Iran | Confirmed with changes | "Sunday is good for starting to build, Monday for trade, Thursday for visits and journeys. Friday is a bad day to set out." Wednesday is "generally bad", but the same page gives it good points too, so leave it out | Doctors, medicine, bloodletting and the dead | 1: Donaldson, pp. 127–128 |
| SG-13 | Hair-washing days, Burma | Confirmed | "Don't wash your hair on a Monday, Friday or Saturday." Fits beside `haircut-wednesday`, which Thai readers know | – | 1: Shway Yoe, p. 382. Label "1880s" |
| SG-14 | Haircut days by the moon, Tibet | Confirmed with changes | Good days only: "the 8th to 11th, 26th and 27th of the Tibetan month." The two lists of bad days don't match (4, 6, 15, 17 and 30 in one; 1 and 2 in the other). Needs the Tibetan calendar, so build it with that art | "Shortens life", "harms your life force" | 1p: [Nine Ways](https://ravencypresswood.com/2016/09/17/lunar-calendar-cutting-hair-nails/), a Bön teacher's site. The University of Virginia text agrees on the good days (search only; the page came back empty) |
| SG-15 | Pointing at the moon, Lithuania | Confirmed with changes | "Don't point at the moon with your finger." A Western reading beside `pointing-at-rainbow` | The threats: a withered finger, blindness, paralysis. Say "your finger will suffer for it" | 1: [Vaiškūnas](https://www.folklore.ee/folklore/vol32/moon.pdf), 2006 |
| SG-16 | First cuckoo of spring, Lithuania and Latvia | Confirmed with changes | "Have money in your pocket when you hear the first cuckoo, and you'll have some all year." Latvia should be named: its source is the clearer one | The count of years left to live | 2: [Wikipedia, *Laima*](https://en.wikipedia.org/wiki/Laima), [Ludza district, Latvia](https://nattour.ludzasnovads.lv/en/blog/post/common-cuckoo) |
| SG-17 | Pleiades at dawn, Xhosa and Zulu | Confirmed | "In June the 'digging stars', isiLimela, come back before sunrise: time to prepare the soil." | Initiation, which both sources mention | 2: [CFAH](https://cfah.org.za/fullmoon/sisters-moon/), [African star lore](https://heksie.com/media/South%20Africa/African%20Starlore.pdf) quoting Callaway |
| SG-18 | Dark moon, Xhosa | Confirmed | "The nights with no moon are a time for doing nothing new. The crescent is greeted with joy." | De-worming at full moon | 1p: African star lore, as above |
| SG-19 | Tilt of the new moon, Somali | Confirmed | "If the new moon leans north, rain and plenty for the north; if south, for the south." | The last Wednesday of the month as an evil day | 1: [Galaal](https://arcadia.sba.uniroma3.it/bitstream/2307/737/1/Stars_%20seasons%20and%20weather%20in%20somali%20pastoral%20traditions.pdf), p. 28, about 1970 |
| SG-20 | Comet, Somali | Confirmed with changes | "Some see a year with plenty of milk." In Mudug people believe the opposite | War and bloodshed, and the lines about children born then. Too little is left: my advice is to skip it | 1: Galaal, p. 26 |
| SG-21 | Black nights and white nights, North Africa | Confirmed with changes | "The coldest forty days: twenty 'white nights' and twenty 'black nights', from about 25 December to 2 February." Which twenty come first depends on the place, so don't say | "Death" in the desert sources | 2: [*Encyclopédie berbère*](https://archive.org/download/encyclopedie_berbere_n_16/encyclopedie_berbere_n_11.pdf), [Wikipedia](https://en.wikipedia.org/wiki/Berber_calendar) |
| SG-22 | The borrowed day | Confirmed with changes | See error 7. "Winter borrowed one more day to teach an old woman who laughed at it." No fixed date | In the source she and her animals are killed or turned to stone: stop at the bad weather | 2: Westermarck, pp. 174–175; *Encyclopédie berbère* |
| SG-23 | Hayyan or husum, Morocco | Confirmed | "A cold, stormy week from 10 to 17 March. People put off travel and field work." Dates from Westermarck's 25 February to 4 March, old calendar | Weddings: that comes from Wikipedia, not from him. The animals and people who died | 2: Westermarck, pp. 174–176; Wikipedia |
| SG-24 | Nisan rain, Morocco | Confirmed with changes | "Rain between 10 and 16 May is lucky. People let it fall on their heads, and teachers put a drop in the ink to help children learn to write." | Kept in bottles "for health", headaches, eyes, snakes and having children. **Never suggest drinking it** | 1: Westermarck, pp. 177–179 |
| SG-25 | Ansara, Morocco | Confirmed | "Midsummer by the old calendar, 7 July: smoky fires in the fields and orchards to bring them blessing." | Jumping over fire, cures and childbearing | 1: Westermarck, from p. 182 |
| SG-26 | Smaim, Morocco | Confirmed with changes | "The great heat, forty days from 25 July." | **Thunder then means sickness and death**, not just "a poor sign". Leave it out | 2: Westermarck, in the part on August; Wikipedia |
| SG-27 | A sneeze, Nahua | Confirmed | "Someone far away is talking about you, well or badly." The Thai card says much the same | – | 1: [Florentine Codex 5](https://florentinecodex.getty.edu/book/5/folio/22r), folios 21v–22r. Label "Nahua, 16th century" for SG-27 to 29 |
| SG-28 | A folded tortilla, Nahua | Confirmed | "If a tortilla folds over on the griddle, someone is on the way: a visitor, or your husband coming home. They have kicked it over." | – | 1: same book, appendix, chapter 14 |
| SG-29 | Chillies for slow sales, Nahua | Confirmed | "Cloth sellers who sold nothing put two or three chillies among the goods, to 'feed' them, and they would sell." It was done at home, after the market | – | 1: same book, folio 20v |
| SG-30 | Spider, Hawaiʻi | Confirmed | "One dropping down right in front of you: something good, or a visitor. At your side or behind you, nothing." | – | 1: [Haleʻole, 1862](https://www.gutenberg.org/ebooks/74570), for SG-30 to 35 |
| SG-31 | Twitching eye, Hawaiʻi | Confirmed with changes | "A visitor is coming." | Mourning | 1 |
| SG-32 | Ringing in the ear, Hawaiʻi | Confirmed with changes | "Someone is speaking ill of you." | Blaming a man (right) or a woman (left), and sickness | 1 |
| SG-33 | Throbbing foot, Hawaiʻi | Confirmed with changes | "You will move house, or a visitor will come." See error 5 | – | 1 |
| SG-34 | Called from behind, Hawaiʻi | Confirmed | "Being called back as you set out spoils the trip. So people first told those they met where they were going, and said goodbye." | – | 1 |
| SG-35 | Stubbing a toe, Hawaiʻi | Confirmed | "Stub your toe on the way and you won't get what you went for." | – | 1 |
| SG-36 | Weekday of birth, old English | Confirmed with changes | Four kind days exist, three are cruel. Wednesday is "sharp and **bitter**, and very wary in his words", not just "careful". My advice: mention only that older English lists said quite different things | The whole list: Monday, Tuesday and Friday can't be printed, and gaps would mark those days out | 1: [Cockayne](https://archive.org/details/LeechdomsWortcunningStarcraftV3), p. 163 |
| SG-37 | "Monday's child is fair of face" | Confirmed | The whole rhyme, as a rhyme, with no "your day". The 1836 Devon wording has "fair **in** face" and ends with Christmas Day, not Sunday | "Wednesday's child is full of woe" must never be shown as someone's reading | 1: [Bray, 1836](https://archive.org/details/b33282419_0002), pp. 287–288, opened; [Wikipedia](https://en.wikipedia.org/wiki/Monday%27s_Child) |

**Already in the app.** Friday the 17th in Italy and Tuesday the 13th in Spanish- and Greek-speaking countries are both in the card `number-thirteen`. I checked them and they are right ([17](https://en.wikipedia.org/wiki/Friday_the_17th), [Greek Reporter](https://greekreporter.com/2026/01/13/greeks-tuesday-13th/), [Spanish Wikipedia](https://es.wikipedia.org/wiki/Martes_13)). One line could be added: XVII can be rearranged as *vixi*, "I have lived". They are not in the count.

**True to the source, but not for the app.** Florentine Codex: stepping over a child stops it growing, and the owl's call. Both are confirmed, but they are child and death omens, which the culture check rules out. The way of answering the owl back is a string of insults.

## 5. Moles: Hawaiʻi, 1862

All twelve rows of the report match the English text. Haleʻole says readers disagreed. The Moles page (`moles.ts`) has only `thai` and `chinese` readings, so these need a third field.

| Id | Place | Status | Say |
|---|---|---|---|
| MO-01 | Forehead | Confirmed | Attentive and upright; keeps a decision once made |
| MO-02 | Crown of the head | Confirmed | Very learned, and good company for people in charge |
| MO-03 | Wrist | Confirmed | Strong at wrestling and games |
| MO-04 | Nose | Confirmed | The "kissing mole", because of where it is |
| MO-05 | Back of the neck, down to the shoulders | Confirmed | Strong at carrying loads |
| MO-06 | Foot to knee | Confirmed | Moves about, and won't stay in the birthplace |
| MO-07 | Knee to thigh | Confirmed | Won't settle at home, but works hard |
| MO-08 | Lip | Confirmed with changes | "Loves to talk." The source says a tell-tale who can't keep a secret, women above all: leave that out |
| MO-09 | Instep and top of the foot | Confirmed with changes | "Likes to wander." The source says "the laziest of all persons" |
| MO-10 | Palm | Confirmed with changes | **Leave out.** The source says "stealing without being seen" |
| MO-11 | Throat | Confirmed with changes | "Loves food", or leave out. The source says glutton |
| MO-12 | Back | Confirmed with changes | **Leave out.** Selfish towards relatives |

Leave the eye, the eyebrow and private parts out without a note. Don't use the page's `'harsh'` marker for Hawaiʻi: the culture check says not to tell someone that their own line was too harsh to print. Its use for the Chinese book breaks the same rule, and the builder should look at it.

## 6. Dreams

### Talmud (Babylonian Talmud, Berakhot 56b–57b)

Label: "an opinion in the Talmud". Text put together by about AD 500 to 600 (general knowledge, not checked here). One source, the [Soncino translation](https://halakhah.com/berakoth/berakoth_57.html). Most rest on a pun or a Bible verse. The app's custom for a bad dream already cites the Talmud; these are new.

| Id | Dream | Status | Say | Card in the app |
|---|---|---|---|---|
| DR-01 | Wheat | Confirmed | Peace | new, or `rice` |
| DR-02 | A fig tree | Confirmed | What you have learned stays with you | `fruit` |
| DR-03 | Small olives | Confirmed | Business grows | `fruit` |
| DR-04 | A goat | Confirmed | A blessed year; several goats, several years | new |
| DR-05 | A goose | Confirmed | Hope for wisdom | `bird` |
| DR-06 | Eggs | Confirmed | Whole: your request is still waiting. Broken: it is granted | `eggs` |
| DR-07 | A snake | Confirmed | Your living is assured. If it bites, doubled. One rabbi said the same even if you kill it; the page answers that he said so because he had dreamed it himself | `snake` |

### Ancient Egypt (Papyrus Chester Beatty III, British Museum)

About 1279–1213 BC, the reign of Ramesses II, so "about 1220 BC" in the report is one possible date. It was written for men. Two popular pages quote Gardiner's 1935 translation, which I could not open: [Egypt and the Bible](http://www.egyptandthebible.com/index.php/2019/02/05/dreams-interpretation/) and [Lifo](https://en.lifo.gr/2025/08/01/if-a-person-sees-himself-dead-in-his-sleep-it-means-that-he-will-live-to-a-ripe-old-age/). The [British Museum's own text](https://artsandculture.google.com/asset/the-dream-book/MwFiHsBS2T_Qug) backs the window.

| Id | Dream | Status | Say | Card |
|---|---|---|---|---|
| DR-08 | A large cat | Confirmed | Good: a big harvest. Both pages | `cat` |
| DR-09 | The god above | Confirmed with changes | Good: plenty of food. One page | `angels-gods` |
| DR-10 | Yourself in mourning | Confirmed with changes | Good: what you own will grow. One page | `crying` |
| DR-11 | Feeding cattle | Confirmed with changes | Bad: wandering from place to place. One page | `cow-buffalo` |
| DR-12 | A deep well | Confirmed with changes | **Leave out**: it means prison, and the culture check rules that out. Use this in its place: looking out of a window, good, your cry is heard (British Museum) | none |

### Iran, 1938 (Donaldson, pp. 174–176)

One source. Label "Iran, 1930s".

| Id | Dream | Status | Say | Card |
|---|---|---|---|---|
| DR-13 | A snake | Confirmed | You will be wealthy | `snake` |
| DR-14 | Going to the bath house | Confirmed | You will go on a pilgrimage | `bathing` |
| DR-15 | Climbing a mountain | Confirmed | Success at work | `mountain` |
| DR-16 | The moon | Confirmed | Good news | `sun-moon` |
| DR-17 | A cow with her calf | Confirmed with changes | "You will meet someone who is against you", softened from "an enemy" | `cow-buffalo` |
| DR-18 | A dead body | Confirmed | You will see someone in full health | `dead-person` |
| DR-19 | A wedding | Confirmed with changes | "Something may make you sad." Show it with DR-18 as dreams that mean the opposite. The name "women's dreams" can go | `wedding` |
| DR-20 | When you dream | Confirmed | Early-night dreams don't come true; those in the last third of the night do; those at the spring equinox come true fastest. The app has a Thai version of this | time-of-night note |

### Hawaiʻi, 1862 (Haleʻole)

| Id | Dream | Status | Say | Card |
|---|---|---|---|---|
| DR-21 | A canoe | Confirmed with changes | "For most people, don't expect to get what you want today. Launching a canoe loaded with goods means gain." See error 4 | `boat` |
| DR-22 | Bananas | Confirmed | "No luck today." People called off a fishing trip. Meeting someone carrying bananas on the way counts too; touching the bananas undoes it | `fruit` |
| DR-23 | A house on fire | Confirmed | Talk or a complaint tomorrow. If the fire goes out, it's settled at home | `fire` |
| DR-24 | Flying a kite | Confirmed with changes | Reel it in: a large fortune. It breaks away: no luck tomorrow. **Leave out** what it says about gambling | new |
| DR-25 | Fresh water | Confirmed with changes | The source calls a water dream "a good sign". It then has a healer promise recovery to a very sick patient: **leave that out** and say only "a good sign" | `water` |

### Medieval England, 11th century

| Id | Entry | Status | Say | Sources |
|---|---|---|---|---|
| DR-26 | The dream book of Daniel, Old English version | Confirmed with changes | The report gave no lines, so here are kind ones I read. Bees carrying honey: money from rich people. Building your house: your wealth grows. Climbing a high cliff: good. Speaking with the king: a happy gift. A full moon: good. Riding a white horse: honour. A ship sailing: a pleasant message. Hearing a bell: honour. Ploughing or sowing: gain. A white sheep: good. Many hens: good. Fish: rain | 1: [Cockayne, vol. 3](https://archive.org/details/LeechdomsWortcunningStarcraftV3), pp. 169–177. Background: [Wikipedia](https://en.wikipedia.org/wiki/Somniale_Danielis). The century is not in what I read; ask the historian of the moon book. Credit it to medieval England, not to the prophet |

### Naples and the lottery (one note, agreed by Po)

| Id | Status | Say | Sources |
|---|---|---|---|
| DR-27 | Confirmed with changes | "People in Naples look a dream up in a book called *la Smorfia*, which gives a number from 1 to 90 for each thing. Coffee is 42, bread is 50 and fear is 90. Other cities have their own lists. No number is luckier than another." Nothing to tap, no "your numbers", and no lottery link | 2: [Italian Wikipedia](https://it.wikipedia.org/wiki/La_smorfia), [Napolike](https://www.napolike.it/la-smorfia-napoletana-numeri-sogni-cabala) |

I swapped the cat (3) for coffee (42), because only Wikipedia has the cat and both pages have coffee, bread and fear. Two more in both lists are Christmas 25 and music 55. The lottery reached Naples in about 1680. Leave out the origin of the name (a guess), Kabbalah (unproven) and everything rude.

## 7. Lucky home: Hawaiʻi, 1862

One source, sections 4 to 10 of Haleʻole. The Lucky home page has four traditions (`HOUSE_TRADITIONS`), so Hawaiʻi would be a fifth. I suggest **one card**, "What a Hawaiian house diviner looked for", with these as its lines.

| Id | Point | Status | Say | What the source gives as the reason, not to be printed |
|---|---|---|---|---|
| HO-01 | A nice, level place never built on before | Confirmed | A good house; a chief will come in | – |
| HO-02 | A taller house in the row | Confirmed | Its owner will do well | – |
| HO-03 | A house behind the row | Confirmed | Quarrels with the houses in front | – |
| HO-04 | Door facing a cliff | Confirmed with changes | "Not a good spot; better to move." | The people in it die |
| HO-05 | On top of a mound or hill | Confirmed with changes | "Lonely once the season is over." The text also says a house at the foot of a hill is perfect if its front faces the hill | Same as the cliff |
| HO-06 | A road running past the door | Confirmed with changes | "Not a good spot." Close to the Thai and Chinese ideas about roads; no link is known | Constant illness |
| HO-07 | On a burial place or in a temple | Confirmed with changes | "Not a place to live, out of respect." | Everyone dies |

The culture check also asked for the credit "from an 1862 Hawaiian account".

## 8. Name days (one festival entry, agreed by Po)

| Id | Status | Say | Sources |
|---|---|---|---|
| NM-01 | Confirmed | "In many Christian countries people have two days a year: their birthday, and the feast of the saint they're named after. In Bulgaria, for example, 6 May is the day for people named after St George. Each country has its own list." Christian custom, kept above all by Catholics, Orthodox Christians and Lutherans, since the Middle Ages. No name search | 2: [Wikipedia](https://en.wikipedia.org/wiki/Name_day), [OrthodoxWiki](https://orthodoxwiki.org/Name_day) |

## 9. Not confirmed

| Id | Entry | Why | What would settle it |
|---|---|---|---|
| NC-01 | Mongolian haircut days | No list opened. Only a search summary says that GoGo advises against the 1st and the 29th; the GoGo pages I opened hold no list | A Mongolian almanac (*tsag toony bichig*) for a named year |
| NC-02 | Bhutanese haircut list | The report's page wouldn't open for the reporter, and I found no other | The Bhutanese government almanac |
| NC-03 | Artemidorus, *Interpretation of Dreams* | No translation could be opened. The report gives no dream lines, only the title | Hammond's translation (Oxford, 2020), in print |
| NC-04 | Assyrian dream book: eating a raven means income | One [Wikipedia](https://en.wikipedia.org/wiki/I%C5%A1kar_Zaq%C4%ABqu) line quoting Oppenheim. The next line there is about eating human flesh, so the book needs a careful reader | Oppenheim, 1956 |

## 10. For the builder

- **New readings need peoples, not more "Western".** Signs has six traditions. Turkish, Moroccan, Iranian, Somali, Xhosa, Nahua and Hawaiian readings can't be filed there truthfully. Wait for step A8 of the app plan. Lithuanian, Latvian and English ones fit `western` with a `where`.
- **Search words, exports and tooltips** follow the same rule as cards: none of the lines under "Leave out" may appear in them.
- **Dates on the card.** "Iran, 1930s", "Burma, 1880s", "Morocco, 1920s", "Hawaiʻi, 1862", "Nahua, 16th century". Those writers were mostly outsiders: Donaldson, Shway Yoe (a British official) and Westermarck. Haleʻole and Galaal wrote about their own people.
- **Best first:** the March thread, nazar and hamsa moved, the mushel and Roman ages, Tuesday in Turkey, the Iranian sneeze, the first cuckoo, the snake dreams (Iran and the Talmud), and Alasita.
- **No readers.** Nobody from these cultures has seen the wording. For most of these the risk is a clumsy line. It is greater for the living religious items: the Mon coconut, prayer flags, the tumar, māshā'allāh, the Ekeko and the Bonfim ribbon. Po can leave those out without losing anything else here.

## 11. What I did not check, or could not open

- **Left alone after a refusal or an empty page:** Museum of Ireland, Attalus, University of Virginia (haircuts), the National Library of Iceland's manuscript catalogue, the Met, the British Museum's main catalogue, the Brooklyn Museum, and one Turkish Islamic questions site.
- **Not checked:** the culture check's verdicts themselves, Diyanet's paper, the *fêzan* objects (they belong inside that art's page), and everything the culture check left out, such as eagle owl feathers, huayruro seeds, dreamcatchers, adinkra and hei matau.
- **Festivals and holy places** in the seven reports are still mostly unchecked.
- **No second source** for any Hawaiian, Nahua or Talmud line, nor for most of Donaldson's.
- **My readings** of Turkish, Kazakh, Kyrgyz, Portuguese, Spanish, Italian and French need a native reader before a phrase is quoted. Several old books were read as scanned text with errors, so check a quotation against the page image.

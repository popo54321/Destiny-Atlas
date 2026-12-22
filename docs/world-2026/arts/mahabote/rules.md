# Mahabote: the rules and tables

Written 22 December 2026 for J59 by the master of the art. The dates, time zones and test cases are in `calculation.md`. That file also works out the planet of the year and gives Yan Naing Aye's good days in full. For what goes on screen, follow this one: no planet of the year (section 6), and only the good days that two sources share (section 8). Research only; nothing in the app has changed.

"Opened" means I read the page or scan itself. The Burmese was read by me and has had no native reader. The Thai labels marked † are suggestions for the Thai writer. All English readings below are summaries in our own words, because the Burmese pages and Sage Asita's lessons are copyright. **Don't paste or translate the originals into the app.**

## 1. What was settled

| Question | Decision |
|---|---|
| Whose house meanings? | **The Burmese ones**, as the astrologer Nyein Aye Lu (ဆရာငြိမ်းအေးလူ) writes them. Section 4 says why |
| Couples | Redone in section 7. The four "lucky partner" pairs **are** a marriage rule in Burma as well as a business one: a Burmese page calls them "marriage partners". The checker was right about Shway Yoe's book, which gives them only for trade. Shway Yoe's marriage figure stays out |
| The extra kinds of day | All copied in section 9. Only two tables go in: good weekdays and slow weekdays. The rest have one source and no meaning beyond "good" or "bad" |
| The thin yearly planet | Leave it out. Use the **house of the year** instead (section 6), which the earlier report didn't have. It has real readings for all seven houses |
| Overlap with the app's Thai arts | Four of the six couple lists, the life periods and the weekday planets are the same as the Thai ones. Section 11 says what to do with each |

## 2. What the art is

- Burmese **မဟာဘုတ်**, English **Mahabote** (ma-ha-BOTE), Thai **มหาภูติ** or **มหาภูต**. The name comes from Pali *mahā* (great) and *bhūta* (what has come to be). [Burmese Wikipedia](https://my.wikipedia.org/wiki/မဟာဘုတ်)
- It describes a person from two things: the weekday they were born on, and the Burmese year. No birth time is needed, except to tell the two halves of a Wednesday apart.
- Tradition credits Jivaka, the Buddha's physician. No early dated text was found, so the app says "traditional, age unknown". The weekday rhymes, partner rules and good and bad days were in print by the end of the 19th century, in [Shway Yoe's *The Burman*](https://archive.org/details/cu31924098140456) (first published 1882; the scan is an 1896 copy).

**Inputs:** birth date and birth place. The birth time matters only for a Wednesday.

## 3. The rule

### Step 1: the Burmese year

AD year − 638 from Burmese New Year onwards, or − 639 before it. New Year falls in mid-April; `calculation.md` has the exact moment.

### Step 2: the remainder

Divide the Burmese year by 7 and keep the remainder. **0 counts as 7.**

### Step 3: the weekday number

| Born on | Planet | Number | Animal | Corner |
|---|---|---|---|---|
| Sunday တနင်္ဂနွေ | Sun | 1 | Galon (garuda) | North-east |
| Monday တနင်္လာ | Moon | 2 | Tiger | East |
| Tuesday အင်္ဂါ | Mars | 3 | Lion | South-east |
| Wednesday until noon ဗုဒ္ဓဟူး | Mercury | 4 | Elephant with tusks | South |
| Wednesday from noon ရာဟု (Yahu) | Rahu | 8, but **4 for finding the house** | Elephant without tusks | North-west |
| Thursday ကြာသပတေး | Jupiter | 5 | Rat | West |
| Friday သောကြာ | Venus | 6 | Guinea pig | North |
| Saturday စနေ | Saturn | 7 | Naga | South-west |

Planets, animals and corners: Shway Yoe, pages 6 and 9. The house numbers, with Rahu as 4: [sharingknowledges.com, table](https://sharingknowledges.com/archives/2266).

- Both halves of a Wednesday share a house. They differ in the couples rule and the corner. If the birth time isn't known, give the house as usual and show both answers for those two.
- Rahu starts at noon in Shway Yoe, Burmese Wikipedia and both English teachers. One unsigned [Burmese reference file](https://github.com/PYI-SOE-LTD/Myanmar-BayDin/blob/main/public/Mahabote_astrology_reference5.md) says 6 p.m. Use **noon**.

### Step 4: the chart

The planets follow a fixed circle: **1, 4, 7, 3, 6, 2, 5**. Burmese children learn it as a rhyme, အောင် လံ ထူ စစ် သူ ကြီး ပွဲ. Start from the number that equals the remainder and put them into the seven houses in this order:

**Binga → Marana → Ahtun → Thike → Yaza → Puti → Adipati**

The house holding your weekday number is your **birth house**. The chart is drawn like this ([Burmese Wikipedia](https://my.wikipedia.org/wiki/မဟာဘုတ်)):

| | Adipati | |
|---|---|---|
| **Ahtun** | **Thike** | **Yaza** |
| **Marana** | **Binga** | **Puti** |

### All 49 results

| Remainder | Sun | Mon | Tue | Wed (both halves) | Thu | Fri | Sat |
|---|---|---|---|---|---|---|---|
| 1 | Binga | Puti | Thike | Marana | Adipati | Yaza | Ahtun |
| 2 | Ahtun | Binga | Puti | Thike | Marana | Adipati | Yaza |
| 3 | Yaza | Ahtun | Binga | Puti | Thike | Marana | Adipati |
| 4 | Adipati | Yaza | Ahtun | Binga | Puti | Thike | Marana |
| 5 | Marana | Adipati | Yaza | Ahtun | Binga | Puti | Thike |
| 6 | Thike | Marana | Adipati | Yaza | Ahtun | Binga | Puti |
| 0 (7) | Puti | Thike | Marana | Adipati | Yaza | Ahtun | Binga |

Worked by script from the rule and compared with the published tables of [sharingknowledges.com](https://sharingknowledges.com/archives/2266) and [Nyein Aye Lu](https://nyeinayelu.blogspot.com/2021/07/blog-post.html).

**The short formula** ([Yan Naing Aye](https://cool-emerald.blogspot.com/2013/12/myanmar-astrological-calendar-days.html)): (Burmese year − weekday) mod 7, where Saturday is 0, Sunday 1 and Friday 6. The answer 0 is Binga, 1 Ahtun, 2 Yaza, 3 Adipati, 4 Marana, 5 Thike, 6 Puti. It agrees with the table in all 49 cases.

### Which planet owns each house

This is a second, fixed layout called ကသစ် (kathit). It never changes with the year.

| Binga | Marana | Ahtun | Thike | Yaza | Puti | Adipati |
|---|---|---|---|---|---|---|
| Mercury | Saturn | Jupiter | Venus | Sun | Moon | Mars |

Source: Burmese Wikipedia's kathit chart. Nyein Aye Lu's forecasts for 2026 name five of the seven owners in passing, and all five match: Mercury, Saturn, Venus, Sun and Moon. The GitHub file above says kathit means "the chart of the current year". Its own rhyme is the fixed one, so don't follow it there.

### Published examples

| Born, or year | Chart | House | Source |
|---|---|---|---|
| Year 1342, Monday | Remainder 5 | Adipati | Burmese Wikipedia |
| Year 1350, Sunday and Monday | Remainder 6 | Thike and Marana | [Nyein Aye Lu](https://nyeinayelu.blogspot.com/2021/07/blog-post.html) |
| Remainder 3, Monday | | Ahtun | [sharingknowledges.com](https://sharingknowledges.com/archives/2266) |
| 3 August 1977, Wednesday morning | 1339, remainder 2 | Thike | [Sandy Crowther](https://saptarishisshop.com/?p=24007) |
| 1 January 1997, Wednesday | 1358, remainder 0 | Adipati | [Sage Asita, part one](https://www.sageasita.com/mahabote-part-one.html) |
| 20 February 1985 | 1346, remainder 2; the full chart | (the source doesn't name the weekday) | [dirah.org](https://dirah.org/mahabote.htm) |

All were worked again here and match.

## 4. Which school's meanings

| House | Burmese (Nyein Aye Lu) | English (Cameron, Crowther) | Thai (มหาภูติ) |
|---|---|---|---|
| Binga ဘင်္ဂ · ภังคะ | Determined, blunt, kind, stubborn | Impermanence: not constant, does exactly as they like | Self-confidence, fixed opinions; or loss (as โลกาวินาศ) |
| Marana မရဏ · มรณะ | Intense, resilient, all or nothing | Extremity: make or break | Uncertainty, sacred things; or inheritance, old things, delay |
| Ahtun အထွန်း · ธงชัย | Upright, careful, works hard for others | Fame: self-made, educated, brave | Victory, fame, fussiness |
| Thike သိုက် · ขุมทรัพย์ | Practical, slow reward, daydreams | Wealth: respected, generous, high aims | Property, savings, patience |
| Yaza ရာဇ · ราชา | Kind, proud, puts things off, can do the impossible | Kingly: sharp, may reach a high post | Ability, standing out; or beauty, freedom, comfort |
| Puti ပုတိ · ปูติ | Disciplined, respected, shaped by company | Sickly or changing: "the most annoying house" | Change, travel; or obstacles and rivals |
| Adipati အဓိပတိ · อธิบดี | Clever, persuasive, leads, dreams more than does | Leader: talks well, may head something | Quick wit, alertness; or moves and distant travel |

Sources: English, [Sage Asita part one](https://www.sageasita.com/mahabote-part-one.html). Thai, [thaibabyname.com](https://www.thaibabyname.com/astrology_angkavicha.asp) first and [Blockdit](https://www.blockdit.com/posts/610081001945440c9532a6b4) second.

**Follow the Burmese school.** The reasons:

1. It's the art's home, and the author is a named working astrologer. He says he first learned Mahabote at 11 and has published these readings since about 2016.
2. It's the only one with several paragraphs for each house, on character, work, money, people and stages of life.
3. It reads every house with good and testing sides. The English school calls three houses "liabilities" and puts illness in two of them, which the culture check rules out.
4. The two Thai sources disagree with each other. They use the houses for names or for the เลข ๗ ตัว systems, and neither says how to find a birth house from the weekday and year.

**Count this as one author.** [sharingknowledges.com](https://sharingknowledges.com/archives/886) and [baydin001](https://baydin001.blogspot.com/2023/01/blog-post.html) carry the same text as his, with small changes. He complains of copies in the 2021 post. The other schools support only the outlines, so the About article should say: "The readings follow the Burmese astrologer Nyein Aye Lu. Other teachers describe the houses differently."

Don't mix schools inside a reading. Don't grade houses as good or bad on screen, although many Burmese teachers put Ahtun, Thike, Yaza and Adipati in an "upper" group and the other three in a "lower" one.

## 5. The seven birth houses

Source for every line in this section: [Nyein Aye Lu, 2021](https://nyeinayelu.blogspot.com/2021/07/blog-post.html) (opened, Burmese, all seven readings read in full). "Not said" means that he says nothing the app can use; section 12 lists what was dropped. The plain title comes first on screen and the house name after it. The name is a label for the house, never a forecast.

### Binga ဘင်္ဂ · ภังคะ: "The one who does it their own way" · "คนที่เดินทางของตัวเอง" †

*Word note: the word means breaking up. In this art it is the house of change.*

| Subject | The rule |
|---|---|
| Character | Good-hearted and very determined. Once decided, hard to turn, even when wrong. Regrets pass quickly. Loves the truth and enjoys an argument. Treats rich and poor alike |
| Work | Likes to lead and dislikes depending on others. Works from a sense of duty and doesn't look for favours, so the effort can go unnoticed. Do your own business; be wary of partnerships that lean on someone else |
| Money | Thinks a lot about how to earn, but is content with what there is |
| Love and people | Speaks bluntly and is misread at first. People who stay long enough see the kindness and don't want to lose the friendship. Trusts new friends like family and tells them too much |
| Family | Not said, beyond the parents' business growing while their costs grew too |
| Timing | Many moves of home, town or school up to about age 12. The first part of life is the weaker one; the second and third are stronger |
| What to do | Keep private matters private. Pick the right road first, because you will walk it to the end |

### Marana မရဏ · มรณะ: "A life of ups and downs" · "ชีวิตที่มีขึ้นมีลง" †

*Word note: the word is the Pali for death. Here it is only the name of the second house in the circle and says nothing about anyone's life or health. Show this note wherever the name appears.*

| Subject | The rule |
|---|---|
| Character | Strong feelings and a sharp mind. Very patient until pushed too far. Fair, and loves the truth. Looks quick from outside but wavers over decisions and worries afterwards. Forgets things. Carries troubles alone |
| Work | Good at speaking up for others and at settling disputes. Starts with great energy and then gets bored, so changes jobs. Suits quick, hands-on work with fast results more than projects that take many years |
| Money | Not said directly. Work with quick returns suits better than slow investments |
| Love and people | Helps others with full effort when trusted. Plain talk can put people off. Strangers often help more than relatives do |
| Family | Tends to settle and do well away from the home town |
| Timing | A tiring early life; the later years are described as first-class |
| What to do | Finish what you start. Chances come often, so be ready to take them. The obstacles are what make you succeed |

### Ahtun အထွန်း · ธงชัย: "The steady one people respect" · "คนมั่นคงที่ใครก็นับถือ" †

*Word note: shining, coming up.*

| Subject | The rule |
|---|---|
| Character | The most upright of the seven. Careful, orderly and patient. Avoids anything shameful and answers at once if their honour is questioned. Worries at the start, then finds it goes well. Holds no grudges |
| Work | Treats other people's work as their own and doesn't like being idle. Good luck with work, best when one job is followed for a long time. Others may take the credit |
| Money | Success comes little by little. No separate money line |
| Love and people | Warm with friends and distant with others, so can look proud. Gives more than they get in friendship. Honest to the point of bluntness. Enjoys outings, festivals and travel |
| Family | Only lines about difficult children, which are left out. Show nothing |
| Timing | Slow and rising. Learns easily and does very well with support for study |
| What to do | Stay with one thing. Ask for the credit you've earned |

### Thike သိုက် · ขุมทรัพย์: "The practical builder" · "คนลงมือทำจริง" †

*Word note: a hidden treasure. In this school the treasure is dug out by work. It does not promise wealth.*

| Subject | The rule |
|---|---|
| Character | Kind and patient with people, but quick to sulk over small things and quick to forgive. Quiet with strangers, very talkative with close friends. Loves daydreams and loses heart when they don't come true. Believes that good deeds bring good results |
| Work | Practical steps work; long dreams don't. What takes others one year may take three. Promotion and praise come slowly. Does neat work. Succeeds in speaking work and the arts |
| Money | Spends in an orderly way, but family needs use it up, and money runs short at times |
| Love and people | Easy to like and always meeting new people, though friendships may not last. Trusts too easily, so can be cheated. Asks for advice before every decision |
| Family | Helps to pay for the family |
| Timing | Not said, except that rewards take longer |
| What to do | Turn the idea into work today. Finish one thing before starting the next |

### Yaza ရာဇ · ราชา: "The proud heart with big goals" · "คนใจใหญ่ มีเป้าหมาย" †

*Word note: king.*

| Subject | The rule |
|---|---|
| Character | Kind, honest and always encouraging others. Proud of their skill and work. Puts things off, then works day and night once started. Likes peace, quiet and time alone. Old-fashioned; loves history, heroes, tradition and mysterious things. Hides both joy and trouble |
| Work | Finds easy jobs hard and does the jobs others gave up on. Works best at what they enjoy. Does well with a shared business. Needs a goal: with one, succeeds even without great luck |
| Money | Close to money. Careful, except when they really want something. Saving is hard until about the middle of life |
| Love and people | Take time over marriage. Say yes because you want to, not out of pity or because it's awkward to refuse, and get to know the person well first. A match that both families like is very good. Women may be a help |
| Family | The parents' approval of the partner matters, as above |
| Timing | Money starts to stay from about mid-life |
| What to do | Set the goal, then start today |

"Women may be a help" is written for a male reader. Leave it off the screen.

### Puti ပုတိ · ปูติ: "Good company brings out your best" · "ยิ่งอยู่กับคนดี ยิ่งไปได้ไกล" †

*Word note: the word means something gone bad. Show it only as "the sixth house, about looking after yourself".*

| Subject | The rule |
|---|---|
| Character | Believes what they can test. Flattery doesn't turn their head and threats don't scare them. Disciplined, humble and keeps promises. Calm outside, but hard to stop when angry. Takes on the colour of the people around them |
| Work | Takes every job seriously and acts decisively. Good at bringing people together. Never idle. Changes jobs several times |
| Money | Money comes often and goes easily. Means to be careful and isn't |
| Love and people | Respected by many. Tends to find a good partner |
| Family | Only a line that children won't help them, which is left out. Show nothing |
| Timing | Ups and downs all through, with narrow escapes from trouble. The second part of life is very good: success and a good name |
| What to do | Choose your company well. Count to ten before you answer in anger |

### Adipati အဓိပတိ · อธิบดี: "The one people follow" · "คนที่ใครๆ ก็อยากฟัง" †

*Word note: lord, the one in charge.*

| Subject | The rule |
|---|---|
| Character | Wants to lead and to advise, and hates being under someone. Very quick to learn, inventive and curious about everything, but knows many things only on the surface. Lives quietly and simply |
| Work | Uses the head more than the hands. Talks well and wins people over. Has a gift for art and crafts. Makes more plans than are carried out. Be careful how much you hand over to juniors |
| Money | Money seems to run away when chased. Lends out of pity and doesn't get it back. People think they're richer than they are |
| Love and people | Soft-hearted; finds it hard to refuse. Gives time to neighbours, charity and public life |
| Family | Not said |
| Timing | Not said |
| What to do | Has the luck and the brains; what is missing is steady effort. Carry out one plan before drawing the next |

## 6. The house of the year (Year ahead)

**The rule.** Make a chart exactly as in section 3, but from the **current** Burmese year. The house holding your weekday number is your house for that year. Everyone born on the same weekday has the same one. The Burmese name is ကောဇာမဟာဘုတ်, "Mahabote of the year" ([Kaung Myat Thar, SarPhat, 2025](https://www.sarphat.com/articles/26475)). Burmese Wikipedia, Crowther and Sage Asita describe it too.

**When it changes.** At Burmese New Year in mid-April. The two English teachers change it on 1 January. Don't follow them.

| Burmese year | AD | Remainder | Sun | Mon | Tue | Wed | Thu | Fri | Sat |
|---|---|---|---|---|---|---|---|---|---|
| 1388 | April 2026 to April 2027 | 2 | Ahtun | Binga | Puti | Thike | Marana | Adipati | Yaza |
| 1389 | April 2027 to April 2028 | 3 | Yaza | Ahtun | Binga | Puti | Thike | Marana | Adipati |

**Published examples.** For 1388 Nyein Aye Lu says that [Monday](https://sayarnyeinayelu.com/2026/03/01/4740/) is in Binga, on Mercury. He puts [Tuesday](https://sayarnyeinayelu.com/2026/04/14/4872/) on the Moon, [Wednesday](https://sayarnyeinayelu.com/2026/04/17/4884/) on Venus, [Thursday](https://sayarnyeinayelu.com/2026/05/04/4938/) in Saturn's house and [Saturday](https://sayarnyeinayelu.com/2026/05/23/4997/) in the Sun's. By the owners in section 3, the last four are Puti, Thike, Marana and Yaza, as the table says. Crowther's 2008 chart (year 1370, remainder 5) puts Mercury in Fame (Ahtun) and Venus in Sickly (Puti). It also matches.

### The seven kinds of year

Nyein Aye Lu writes a forecast for each weekday, not for each house, so parts of each one belong to that weekday and year only. I put his forecasts for 1386, 1387 and 1388 into the seven houses and compared them. **A line below stands only where at least two forecasts for the same house say it.** Ahtun has just one forecast, so its lines are weaker. This grouping is ours, and the About article must say so.

| House | Forecasts read | The year in a line | Work | Money | Love and partner | People |
|---|---|---|---|---|---|---|
| **Binga** | Sat 1386, Sun 1387, Mon 1388 | A year of moves and changed plans. Travel light | Start something small beside your job. Don't leave a job before the next one is fixed. You may be sent elsewhere | It comes in, but it's hard to keep in one place | A very good year to meet someone, hear yes or plan a wedding | New friends and useful contacts |
| **Marana** | Tue 1386, Thu 1388 | What you didn't plan happens, and effort carries you through. Old matters come back to be settled | More duties, rivals and envy. Do important things yourself | It comes from work and goes out fast. Avoid lending and borrowing | Admirers, and perhaps a hard choice. Stay close to your partner | Very good: new friends and people who help. Help others too |
| **Ahtun** | Fri 1386 only | Lay foundations: a home, a place to settle, a small start. Don't spread yourself thin | People listen to you. More duties, and supporters appear | Enough comes when it's needed; little is left over | Time for a clear decision. Couples need patience | Closer to those nearby. Some envy from far away |
| **Thike** | Mon 1386, Tue 1387, Wed 1388 | Change with the times and take care over details | Good for new places and new customers. A posting away can turn out well | Income grows. Be careful with shared investments | Feelings cool or change; don't rush into a new love. Couples may quarrel over small things | A smaller circle, by choice |
| **Yaza** | Thu 1386, Fri 1387, Sat 1388 | A strong year for getting ahead. Take the chance in front of you | Recognition, a better post, support from seniors. Build slowly and honestly | Good. Late payments and old debts can come back. Put it in savings | Love takes second place, and lovers may be apart. Couples need patience and openness about money | Possible friction with close family |
| **Puti** | Mon 1387, Tue 1388 | An easier year. Peace of mind comes first. Look after yourself and lighten the load | Not a year to push. Steady effort still gets there. Doing things for others goes well | Good | You may meet someone while travelling or abroad. Couples: don't look for faults | Friendly and well liked |
| **Adipati** | Wed 1386, Thu 1387, Fri 1388 | You make your own road. Effort is rewarded, idleness is not | You see what has to be done. Good for real effort, and for spouses who work together | It comes through work. Don't invest in what you don't understand | Good and steady | New friends and help from unexpected people |

Sources: the five 1388 pages above, [Friday 1388](https://sayarnyeinayelu.com/2026/05/17/%e1%81%81%e1%81%83%e1%81%88%e1%81%88%e1%80%81%e1%80%af%e1%80%94%e1%80%be%e1%80%85%e1%80%ba%e1%80%a1%e1%80%90%e1%80%bd%e1%80%80%e1%80%ba-%e1%80%9e%e1%80%b1%e1%80%ac%e1%80%80%e1%80%bc%e1%80%ac%e1%80%9e/), and the 1386 and 1387 pages listed in his [Mahabote category](https://sayarnyeinayelu.com/category/mahar-boke/) and [forecast list](https://sayarnyeinayelu.com/hawsatan/). His health paragraphs name diseases, so nothing is taken from them. Show no health line, only the "look after yourself" of Puti.

**The birth house and the year house together.** Burmese and English teachers both say to read the year against the birth chart, but I found no table for it. Show the two side by side without inventing a combined reading.

### The planet of each year: leave out

Count clockwise from the birth planet round the eight corners: Sun, Moon, Mars, Mercury, Saturn, Jupiter, Rahu, Venus. The birth planet itself is 1. The place reached by the running age, divided by 8, is the planet of that year.

- Shway Yoe's example, a Thursday-born person of 29, reaches the Moon. Crowther's reaches the Moon in the 31st year of life, Mars in the 32nd and the Moon in the 47th. Sage Asita's Tuesday-born reaches the Moon in the 48th and Mars in the 49th. All six agree **if the running age is used** (completed years + 1).
- When nothing is left over, Shway Yoe says the birth planet; the other two say the planet before it. Theirs is the count that works.
- The only meaning given for all eight is that east, south, west and north are "happy", while the corners between are "not so good". Shway Yoe adds harsh words on Saturn and Rahu. That isn't enough for a reading, and it would mark some birthdays as unlucky.
- The app's Thai astrology already has a yearly wheel, ทักษาจร, which takes nine steps. This one takes eight, so the two would show different planets for the same year.

## 7. Couples, friends and business

The pairs use the **weekday of birth**, with the two halves of Wednesday apart. Man and woman make no difference. The main source is a [Burmese page on choosing a partner](https://achawlaymyar.com/archives/71228), which gives six lists with their memory words. Its [longer companion page](https://achawlaymyar.com/archives/82200) gives four of the six again.

| List | Memory words | Pairs | What the source says | A second source |
|---|---|---|---|---|
| Marriage partners အိမ်ထောင်ဖက် | ဦးသာ စိန်ပန်း ဒန်းလှ ကိုရွာ | Sun–Fri, Tue–Thu, Wed morning–Sat, Mon–Wed afternoon | Couples who grow rich | Shway Yoe gives the same four for **business** partners |
| Friends မိတ်ဖက် | အောင်ပ ကုလား ဆွေသား နောင်ရင်း | Sun–Thu, Mon–Wed morning, Tue–Fri, Sat–Wed afternoon | Peaceful, happy couples | Crowther, "friends" |
| Element partners ဓာတ်ဖက် | အန္တော ဂဗ္ဘေ စရေ ဝံသေ | Sun–Sat, Mon–Thu, Tue–Wed afternoon, Wed morning–Fri | Doing well, in peace | Crowther, "positive elements" |
| Opposed pairs ရန်ဖက် | ဓမ္မာ သောက အင်းဝ ရာဇာ | Thu–Sat, Mon–Fri, Sun–Wed morning, Tue–Wed afternoon | Not to be printed: it threatens early death | Shway Yoe's rhyme, the same four and the same threat |
| World enemies ကမ္ဘာ့ရန် | ဦးညို ခေမာ သုတ ဝေရီ | Sun–Tue, Mon–Thu, Fri–Sat, Wed morning–Wed afternoon | Frequent quarrels | Crowther, "permanent enemies" |
| Element opposites ဓာတ်ရန် | ဦးဝေ စံကူး ရေဘူး တောသူ | Sun–Wed morning, Mon–Tue, Thu–Wed afternoon, Fri–Sat | Frequent quarrels | Crowther, "negative elements" |

### The answer for every pair

This table joins the six lists. "Patience" means a pair that needs patience. "No rule" means that no list names the pair, and the app says exactly that.

| | Sun | Mon | Tue | Wed a.m. | Wed p.m. | Thu | Fri | Sat |
|---|---|---|---|---|---|---|---|---|
| **Sun** | no rule | no rule | patience | patience | no rule | good: friends | good: partners | good: element |
| **Mon** | | no rule | patience | good: friends | good: partners | mixed | patience | no rule |
| **Tue** | | | no rule | patience (one source) | mixed | good: partners | good: friends | no rule |
| **Wed a.m.** | | | | no rule | patience | no rule | good: element | good: partners |
| **Wed p.m.** | | | | | no rule | patience | no rule | good: friends |
| **Thu** | | | | | | no rule | no rule | patience |
| **Fri** | | | | | | | no rule | patience |
| **Sat** | | | | | | | | no rule |

- **Mixed:** Monday and Thursday are both element partners and world enemies. Tuesday and Wednesday afternoon are both element partners and opposed. Say both halves: "You feed each other's energy, and you clash."
- **Tuesday and Wednesday morning** come from the same page as ရန်စီစီ, a fifth quarrelsome pair with no second source. Showing "no rule" would be safer. My advice is to leave it out.
- "Patience" is one level. A pair on two difficult lists (Sun–Wed morning, Fri–Sat) gets no stronger words.

**Words to use.**

- Partners: "Burmese families call these two days partners. You build well together, at home or in business."
- Friends: "Two days that get on. Life together is said to be peaceful."
- Element: "Two days that strengthen each other."
- Patience: "Old rhymes say these two days rub each other up. Give each other time and talk things over." Then: "Nobody should call off a wedding over this."

**By relationship.** Marriage and love use all the lists. Business uses the first (Shway Yoe). For friends, workmates, parents and siblings the art has no separate rule; the word "friends" in the second list is still about couples on that page.

**Birth houses as a pair:** the art has no rule that I could find. Say so.

### Shway Yoe's marriage figure: leave out

I read the scan of page 63. Man first, it lists as happy: Sun–Tue, Mon–Fri, Tue–Thu, Tue–Sat, Thu–Mon, Thu–Wed afternoon, Fri–Thu, Fri–Sat, Sat–Wed and Wed afternoon–Sun. Four of the ten are difficult pairs above, one of them in the rhyme on the page before. One is mixed, two agree and three are on no list. No second source has the figure.

## 8. Good and slow weekdays

This belongs to the Burmese calendar and not to the Mahabote chart, but Burmese people use them together. It needs the Burmese month, which `calculation.md` covers.

"All 3" means that Yan Naing Aye, Shway Yoe and the [Burmese page](https://achawlaymyar.com/archives/82200) agree. Where only two do, they are named. The "roughly" column is only a guide, and Shway Yoe puts every month a little later.

| Burmese month | Roughly | Good days, Yatyaza ရက်ရာဇာ | Slow days, Pyathada ပြဿဒါး (all 3) |
|---|---|---|---|
| Tagu တန်ခူး | Mar–Apr | Wed, Fri (all 3) | Thu, Sat |
| Kason ကဆုန် | Apr–May | Thu, Sat (all 3) | Wed, Fri |
| Nayon နယုန် | May–June | Tue (all 3) | Sun, Mon |
| Waso ဝါဆို | June–July | Sun, Wed (all 3) | Tue, Wed afternoon |
| Wagaung ဝါခေါင် | July–Aug | Wed, Fri (all 3) | Thu, Sat |
| Tawthalin တော်သလင်း | Aug–Sept | Thu, Sat (all 3) | Wed, Fri |
| Thadingyut သီတင်းကျွတ် | Sept–Oct | Tue (all 3) | Sun, Mon |
| Tazaungmon တန်ဆောင်မုန်း | Oct–Nov | **None to use.** Yan Naing Aye: Sun, Wed. Shway Yoe: Tue, Wed afternoon. Burmese page: Fri, Wed afternoon | Tue, Wed afternoon |
| Nadaw နတ်တော် | Nov–Dec | Wed, Fri (Yan Naing Aye, Shway Yoe) | Thu, Sat |
| Pyatho ပြာသို | Dec–Jan | Thu, Sat (all 3) | Wed, Fri |
| Tabodwe တပို့တွဲ | Jan–Feb | Tue, Thu (all 3) | Sun, Mon |
| Tabaung တပေါင်း | Feb–Mar | Wed (all 3), Sat (Shway Yoe, Burmese page) | Tue, Wed afternoon |

**Only days with two sources go in.** Leave out Yan Naing Aye's Thursday in Nayon and Thadingyut and his Sunday in Tabaung, and show no good day in Tazaungmon. Two sources do give Wednesday afternoon there, but all three also call it slow in the same month. In Waso and Tabaung, Wednesday is good until noon and slow after it.

**Whose day is it?** Shway Yoe says the days count only for people born on that weekday. Modern calendars and the Burmese page give them to everyone. Show them to everyone, and add a line when the day is also the reader's own birth weekday: "In the old custom this day counts most for people born on it, as you were."

**What the days are for.** A good day is for starting something or doing important work. A slow day is one to rest or to put off something big. The sources give **no list of purposes**, so the art can't pick a day for a haircut, a move or a contract. The app may use the same mark for every kind of start.

### Weddings, by month

| Month | Shway Yoe | Wikipedia's list of good months | Use |
|---|---|---|---|
| Tagu, Kason | Very rich | Yes | Good |
| Nayon | They will love each other | Yes | Good |
| Thadingyut, Tazaungmon | Plenty of everything | Yes | Good |
| Tabodwe | Unlucky | Yes | No answer: the sources disagree |
| Waso, Wagaung | Unlucky; Buddhist Lent | Not listed | "Buddhist Lent, when weddings usually wait" |
| Tawthalin, Nadaw, Pyatho, Tabaung | Loss, or misfortune | Not listed | Say nothing |

Sources: Shway Yoe, page 64; [Marriage in Myanmar](https://en.wikipedia.org/wiki/Marriage_in_Myanmar), which cites The Myanmar Times (that article wasn't opened). Lent also covers Tawthalin and ends at the full moon of Thadingyut, so a date early in Thadingyut gets no good mark.

### Travel: the Naga's head နဂါးလှည့်

The Naga lies round the world and turns through the year. Don't travel from its head towards its tail.

| Months | Head | Direction to avoid |
|---|---|---|
| Tabaung, Tagu, Kason | West | East |
| Nayon, Waso, Wagaung | North | South |
| Tawthalin, Thadingyut, Tazaungmon | East | West |
| Nadaw, Pyatho, Tabodwe | South | North |

Shway Yoe (page 384) and Yan Naing Aye give the same positions; the directions to avoid are Shway Yoe's. The other three directions are fine. A small extra for the Travel purpose. Say "the old custom was to avoid going…" and never use it as a safety warning.

## 9. Yan Naing Aye's other kinds of day

Source: [his 2013 page](https://cool-emerald.blogspot.com/2013/12/myanmar-astrological-calendar-days.html), with the meanings he gives. I ran his code against his tables and they agree. "Lunar day" is the day of the waxing or waning half, 1 to 15.

**By month**

| Month | Thamanyo ("losing") | Yatyotema ("withered"), lunar day | Mahayatkyan ("avoid"), lunar day | Shanyat ("avoid"), lunar day |
|---|---|---|---|---|
| Tagu | Sat, Sun | 6 | 5 | 8 |
| Kason | Mon, Tue | 4 | 6 | 8 |
| Nayon | Wed, Thu | 8 | 6 | 2 |
| Waso | Fri, Sat | 6 | 1 | 2 |
| Wagaung | Sun, Mon | 10 | 1 | 9 |
| Tawthalin | Tue, Wed | 8 | 2 | 3 |
| Thadingyut | Thu, Fri | 12 | 2 | 3 |
| Tazaungmon | Sat, Sun | 10 | 3 | 5 |
| Nadaw | Sat, Sun | 2 | 3 | 1 |
| Pyatho | Sun, Mon | 12 | 4 | 4 |
| Tabodwe | Tue, Wed (his table says Wed afternoon) | 4 | 4 | 7 |
| Tabaung | Thu, Fri | 2 | 5 | 4 |

**By weekday and lunar day**

| Weekday | Amyeittasote ("good, fulfilling") | Warameittugyi ("hindered") | Warameittunge ("hindered") | Yatpote ("withered") | Thamaphyu ("losing") | Nagapor ("dissatisfying") |
|---|---|---|---|---|---|---|
| Sun | 8 | 1 | 12 | 1 | 1, 2 | waxing 2; waning 4, 6 |
| Mon | 3 | 4 | 11 | 4 | 6, 11 | waxing 1, 2, 4, 12; waning 3 |
| Tue | 7 | 8 | 10 | 6 | 6 | waxing 10 |
| Wed | 2 | 9 | 9 | 9 | 5 | waxing 9; waning 3 |
| Thu | 4 | 6 | 8 | 8 | 3, 4, 6 | waxing 2 |
| Fri | 1 | 3 | 7 | 7 | 3, 7 | waning 6 |
| Sat | 5 | 7 | 6 | 8 | 1 | waning 2, 11 |

He also lists **sabbath days** (full moon, new moon, and the 8th of each half) and their eves, and **Nakhat**: the Burmese year divided by 3, with remainder 0 ogre, 1 elf and 2 human. Burmese Wikipedia divides birth types the same way.

**Decision**

- **Leave out all ten tables, and Nakhat.** They have one source, a word or two of meaning, and no word on what the day affects. Nine of the ten mark bad days, and together they would mark a large part of the month. They also contradict the good days: in Thadingyut his own Thursday is good and "losing" at once. A search result for another calendar app counted Thamaphyu as good; its page refused my request, so I note this only as a warning.
- **Sabbath days** are a Buddhist calendar fact. The app already has the Thai holy days. Show no Mahabote reading for them.

## 10. The subjects, one by one

| Subject | What the art gives | Strength |
|---|---|---|
| Character | A full reading for each of the 7 birth houses | Full; one Burmese author |
| Work | A line for each birth house and each kind of year | Full |
| Money | Birth house: 5 of 7 have a proper line, Marana and Ahtun only a hint. A line for each kind of year | Good |
| Love and marriage | How they are with people, for all 7. A real marriage line only for Yaza and Puti. A line for each kind of year | Medium |
| Couples | 28 pairs of days: 10 good, 2 mixed, 8 or 9 that need patience, and 7 or 8 with no rule. Same-day pairs have no rule | Good; two sources or more |
| Health | **The art has no rule we can use.** It has a branch called medical Mahabote, not opened. What was opened ties days and houses to diseases, and that stays out | Empty |
| Family | Something small for Binga, Marana, Thike and Yaza, nothing for the other three. No reading of parents or children | Thin |
| Timing, stages of life | Binga, Marana, Yaza and Puti have a life-stage line. The life periods are the same as the Thai ones and aren't repeated | Thin |
| Year ahead | The house of the year, from April to April | Good; the grouping by house is ours |
| Month by month | **The art has no rule** | Empty |
| Good and slow days | 11 months with agreed good days, 12 with slow days | Good, but no purposes |
| Wedding date | Five good months, plus the good days | Fair |
| Travel | Direction to avoid by season | Fair; two sources |
| Study | Binga, Thike, Yaza, Puti: not said. Ahtun and Adipati learn quickly | Thin |
| Lucky colours | **No settled rule** (below) | Empty |
| Lucky numbers | **The art has no rule.** 1 to 8 are the days' numbers, not lucky ones | Empty |
| Other lucky things | Birthday corner, animal and material | Small |
| Today | Good or slow weekday, for the reader and for everyone. No daily reading of the chart | Small |

### Lucky things

- **Birthday corner and animal:** the table in section 3. At Shwedagon and many other pagodas people pay their respects at the corner of their birth weekday. This is what Thai visitors will recognise.
- **The day's material:** Sunday copper, Monday ruby, Tuesday gold, Thursday silver, Friday pearl, Saturday iron. The [Burmese page](https://achawlaymyar.com/archives/82200) and an [English page that credits de Looff](http://shirleydlao-shirleydlao.blogspot.com/2009/01/mahabote-charts-reveal-influence-of.html) agree on all six (the English one adds other stones). For Wednesday the English page says emerald; the Burmese word there isn't clear to me, so mark it as having one source. Call it "the material that goes with your day". Don't tell anyone to buy or wear it, because the teachers use it as a cure for a bad chart.
- **Colours:** the English page gives Sun red, Moon white, Mars red, Mercury green, Jupiter yellow, Venus white, Saturn black and Rahu dark colours. Nyein Aye Lu's yearly "avoid" lists fit four of those, but he pairs Venus with sky blue and the Sun with orange. Not settled, and the Thai art already gives weekday colours. Leave out.
- **Nyein Aye Lu's lucky days, numbers and directions for the year** change with each forecast, and he doesn't say how he gets them. Leave out.

### Directions by birthday: left out of the first version

Starting from your own corner and going clockwise, the eight corners stand for: 1 work and high position, 2 long life, 3 house and town, 4 the unlucky one, 5 savings, 6 holy places, 7 bedroom, 8 garden. Crowther works it for Wednesday morning and [Sage Asita](https://www.sageasita.com/mahabote-part-three.html) for Tuesday, and both fit. It is still one teaching line (Daw Hla Than to Barbara Cameron to her student), with no Burmese source opened. It also looks like the Thai ทักษา but puts the unlucky place fourth, where the Thai has it eighth, which would confuse a reader who sees both.

## 11. Next to the app's Thai arts

Checked in `src/arts/thai/` and in the `suriyayatra` library that it uses.

| Mahabote | Thai art in the app | What to do |
|---|---|---|
| Birth house from the Burmese year | Nothing like it | New. The heart of the art |
| House of the year | Nothing like it. ทักษาจร is another method and turns on the birthday | New |
| Weekday planets, with Rahu on Wednesday | The same planets. Rahu starts at **noon** here and is Wednesday **night** in the Thai art | Say so in one line wherever both show, or it will look like a bug |
| Partners, friends, element partners, world enemies | คู่สมพล, คู่มิตร, คู่ธาตุ, คู่ศัตรู: the **same 16 pairs** | Show them when Mahabote is chosen alone. In a combined answer count them once |
| Opposed pairs and element opposites | Not there. Seven pairs in all, five of them on no Thai list | New. This is what Mahabote adds to Couples |
| Life periods of 6, 15, 8, 17, 10, 19, 12 and 21 years | มหาทักษา, the same numbers | Leave out here. One line: "Burma and Thailand share these life periods; see Thai astrology" |
| Planet of the year, eight steps | ทักษาจร, nine steps | Leave out here |
| Character by weekday (Shway Yoe has one word for each) | A full weekday reading | Leave out here. His words are harsh: jealous, short-tempered, mean with money |
| Good and slow weekdays by Burmese month | Its own good-day tables | New, with different answers. Label them "Burmese calendar" |
| Colours | Its own colours of the day and of the person | Leave out here |
| มหาภูติ in Thai name choosing | Not in the app | Stays out, by Po's rule on names |

## 12. Left out

**No source, or not enough**

- Shway Yoe's marriage figure, the planet of each year, the ten extra kinds of day and Nakhat (reasons above).
- A reading for every planet in every house. De Looff shows how with one sample chart, but his table of planet meanings is in a paid course. Draw the full chart, and read only the house of the birth weekday.
- Judging a planet strong or weak in its house, sums from two birthdays, dangerous ages and stages of life by planet. They're only in the unsigned GitHub file, which mixes in Indian rules and gives no source for each.
- Marriage forecasts by the remainder of the birth year, on [one Burmese page](https://achawlaymyar.com/archives/76090). They are split into men and women and count how many times each will marry.
- "Hostile combinations", confirmation charts and questions by the hour, from the English school. The first forecasts bad years; the last two answer single questions, which is oracle work.

**Not allowed, by Po or the culture check**

- Early death for opposed pairs, childlessness, "only girls" and any line that a couple should not marry.
- Illness by weekday, house or year, which is in every source.
- Harsh character lines: Marana as cruel or like a viper, Puti as turning wicked, Yaza as waiting for revenge.
- Difficult or ungrateful children (Ahtun, Puti), weak childhoods (Binga, Marana), staying single (Thike) and staying poor (Adipati).
- Cures ယတြာ, offerings, prayers and stones to wear.
- Everything about names. The yearly forecasts also warn people by the last letter of their name.
- His lines on lottery wins.

One general sentence in the About article covers this: "We left out old lines about death, illness and misfortune, for every house." Don't say it on a card.

## 13. What outsiders usually get wrong

1. Calling the eight weekday animals "Mahabote". Those are only the weekday signs. The art is the chart of seven houses, and it needs the year.
2. Taking 1 January as the start of the year.
3. Treating Rahu as an eighth planet in the chart. It sits with Mercury.
4. Taking the house names literally, as if Marana meant death or Thike meant riches.
5. Calling three houses bad. Nyein Aye Lu gives Puti fame and success in the middle of life and Marana a first-class old age, while Thike, "treasure", has to work three times as long.
6. Claiming that Burmese monks invented or own it. Shway Yoe says that some monks refused to accept these books at all.

One plain line for the screen: "Many Burmese families use this. Some Buddhist teachers say it should not be used."

## 14. Sources

| Source | Kind | Used for |
|---|---|---|
| [Nyein Aye Lu, 2021](https://nyeinayelu.blogspot.com/2021/07/blog-post.html) and [his forecasts, 2024–2026](https://sayarnyeinayelu.com/category/mahar-boke/) | Burmese astrologer | Birth houses, kinds of year, table, examples |
| [Burmese Wikipedia, မဟာဘုတ်](https://my.wikipedia.org/wiki/မဟာဘုတ်) | Burmese, signed by an astrologer, Moe Htet Kyaw | Rule, layout, house owners, example |
| [sharingknowledges.com 2266](https://sharingknowledges.com/archives/2266) | Burmese, popular | 49-line table, example |
| [achawlaymyar.com 71228](https://achawlaymyar.com/archives/71228) and [82200](https://achawlaymyar.com/archives/82200) | Burmese, popular, unsigned | Couples, good and slow days, materials |
| [SarPhat, Kaung Myat Thar, 2025](https://www.sarphat.com/articles/26475) | Burmese student of the art | That the year chart is standard practice, and its name |
| [Yan Naing Aye, 2013](https://cool-emerald.blogspot.com/2013/12/myanmar-astrological-calendar-days.html) | Burmese programmer | Formula, all day tables |
| [Shway Yoe (J. G. Scott), *The Burman*](https://archive.org/details/cu31924098140456) | British official, 19th century | Corners, animals, pairs, days, months, Naga |
| [Crowther, 2008](https://saptarishisshop.com/?p=24007) and [Sage Asita](https://www.sageasita.com/mahabote-part-one.html) | English, one author and one teaching line | Second source for the rule, pairs and year chart |
| [dirah.org](https://dirah.org/mahabote.htm) | Dutch teacher | Example chart |
| [thaibabyname.com](https://www.thaibabyname.com/astrology_angkavicha.asp), [Blockdit](https://www.blockdit.com/posts/610081001945440c9532a6b4) | Thai, popular | Thai house names, comparison only |

**Refused or not found:** Asia Society, pdfcoffee.com (a Thai collection of posts on Burmese astrology) and imyanmarhouse.com refused the request, and I left them. The 1931 Thai book and Barbara Cameron's *Mahabote: The Little Key* weren't found online. No scholarly study was found.

**Weak points to tell Po:** the birth-house readings rest on one living author; the kinds of year are our own grouping of his forecasts; the Burmese has had no native reader.

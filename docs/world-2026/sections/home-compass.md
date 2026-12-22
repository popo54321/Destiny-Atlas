# Lucky home and directions, going west and round the globe

Written 22 December 2026. Research only. It follows [the sections README](README.md), part 2 of [the culture check](../check-culture.md), [the Thai style guide](../../thai-style.md) and the plan in [`fit.md`](fit.md): the compass stays a Chinese feng shui tool, with one fold after the answer called "This direction in other traditions".

**Po's rule, the same day: nothing from the Abrahamic religions** ([the exact words](../../world-expansion.md)). Everything here was gone through again with that rule. What it took out is listed at the end.

**How to read the sources.** "Read" means I read the words in the book scan or PDF. "Page" means I opened the web page through a reader that summarises it. "Search" means I saw only a search extract. Nobody from any of these peoples has checked the text.

## In short

- **Part 1:** 26 home cards in English and Thai, 22 ready to build (4 of them on one opened page) and 4 waiting. Europe 9, the Middle East and Africa 4, the Americas and the Pacific 4, Asia 9.
- **Part 2:** 8 traditions can be drawn on a compass ring, 1 belongs on a house plan, 3 should wait, and 6 make sense only as text.
- **Good to start with:** the Latvian threshold, the Pennsylvania broom, the highland Malagasy house corners, the Peruvian bulls, the Roman rooms by compass, and the Balinese mountain side.
- **One technical point:** a phone compass points to magnetic north. In Thailand that is under 1° from true north. In Maine it is about 16° off. See the end of part 2.

---

# Part 1. Lucky home

## How it fits the code

`HouseTip` in `src/sections/house/types.ts` holds every card below: `names`, `tradition`, `topic`, `terms`, `summary`, `belief`, `doThis`, `avoid`, `sense`, `sources`. Four changes are needed.

1. `tradition` becomes a people (`OriginId`), as `fit.md` plans. Ids used here: `german`, `pennsylvania-dutch`, `latvian`, `lithuanian`, `russian`, `norwegian`, `swedish`, `basque`, `greek`, `turkish`, `merina`, `igbo`, `ethiopian`, `andean`, `mexican`, `gullah`, `hawaiian`, `balinese`, `javanese`, `mongolian`, `tibetan`, `korean`, `vietnamese`, `filipino`.
2. Two new topics: **`guardian`**, "Household guardians" (ผู้ดูแลบ้าน), and **`guests`**, "Welcoming guests" (ต้อนรับแขก). Everything else fits the topics the page has.
3. An optional `age` line (`Both`), such as "Written down in 1915". Today it would have to hide inside `belief`.
4. An optional `describeOnly` flag. When it is set, the page shows "Good to know" (น่ารู้) in place of "What to do".

In the cards, lines marked *(ours)* are our own way of doing it in a flat. The app should print them as an idea ("In a flat, you could…", "ถ้าอยู่คอนโด ลอง…") and never as part of the old custom.

---

## Europe and the West

### H1. `bread-salt` · Bread and salt go in first — **ready**

- **Names:** Bread and salt for a new home · ขนมปังกับเกลือสำหรับบ้านใหม่ · German *Brot und Salz*
- **Whose:** Germans, also Finns, Estonians, Latvians and Lithuanians, and parts of Italy. Topic `moving`. File under German.
- **Summary:** Bring bread and salt to someone who has just moved, so the home never goes hungry. · ถือขนมปังกับเกลือไปฝากคนที่เพิ่งย้ายบ้าน ขอให้บ้านนั้นมีกินไม่ขาด
- **Belief:** In Germany people still give bread and salt to anyone who moves into a new house or flat. Bread is what you need every day. Salt keeps food and gives it taste. · ที่เยอรมนี คนยังให้ขนมปังกับเกลือแก่คนที่ย้ายเข้าบ้านหรือห้องใหม่ ขนมปังคือของที่ต้องกินทุกวัน เกลือช่วยถนอมอาหารและทำให้อร่อย
- **Do:** Take a loaf and a small jar of salt to a friend's new place. · ถือขนมปังกับเกลือกระปุกเล็กไปบ้านใหม่ของเพื่อน / Moving yourself? Carry them in before the boxes, and eat the bread on the first night *(ours)*. · ถ้าย้ายเอง ถือเข้าไปก่อนขนกล่อง แล้วกินขนมปังด้วยกันคืนแรก
- **Avoid:** Nothing.
- **Sources:** [Planet Wissen, Bräuche und Sagen](https://www.planet-wissen.de/gesellschaft/lebensmittel/salz/pwiebraeucheundsagen100.html) (page); [Wikipedia, Bread and salt](https://en.wikipedia.org/wiki/Bread_and_salt) for the Baltic and Finland (page); [Livingetc](https://www.livingetc.com/advice/housewarming-rituals-from-around-the-world) for Italy (page). Leave out the religious sayings and uses on those pages.

### H2. `old-broom` · Leave the old broom behind — **ready**

- **Names:** Leave the old broom behind · ย้ายบ้านไม่เอาไม้กวาดเก่าไป
- **Whose:** Pennsylvania Dutch, the descendants of German settlers. Topic `moving`.
- **Summary:** Don't take the old broom when you move. Send a broom and a loaf of bread ahead, so nobody gets homesick. · ย้ายบ้านไม่เอาไม้กวาดเก่าไปด้วย ให้ส่งไม้กวาดกับขนมปังไปก่อน จะได้ไม่คิดถึงบ้านเดิม
- **Belief:** In 1915 Edwin Fogel printed a long list of sayings from farm families. Never move an old broom. Send a broom and a loaf ahead. Send sugar, salt and pepper ahead for luck. Leaving something behind is lucky too. · เมื่อ ค.ศ. 1915 เอ็ดวิน โฟเกล รวมคำสอนของครอบครัวชาวไร่ไว้เป็นเล่ม เช่น อย่าเอาไม้กวาดเก่าไป ส่งไม้กวาดกับขนมปังไปก่อน ส่งน้ำตาล เกลือ และพริกไทยไปก่อนจะโชคดี และลืมของไว้ที่บ้านเก่าสักชิ้นก็ถือว่าดี
- **Do:** Put a new broom in the new place first, with a loaf, sugar and salt. · เอาไม้กวาดใหม่ไปวางที่ห้องใหม่ก่อน พร้อมขนมปัง น้ำตาล และเกลือ / Give the old broom away if it's still good *(ours)*. · ไม้กวาดเก่าถ้ายังดีก็ให้คนอื่นใช้ต่อ
- **Sense:** An old broom carries old dirt *(ours)*. · ไม้กวาดเก่าพาฝุ่นเก่าไปด้วย
- **Leave out:** no. 699, a death or birth in a new house; no. 702, illness after a Wednesday or Friday move; the note under no. 692 about a Bible in the cupboard; and the cat, on which Fogel and the Russians say opposite things.
- **Source:** Edwin Miller Fogel, [*Beliefs and Superstitions of the Pennsylvania Germans*](https://archive.org/details/cu31924029888660), 1915, nos. 685, 686, 692 and 694, pp. 147–148 (read).
- Many websites call the broom rule Irish or very old. I found no source for that.

### H3. `latvian-threshold` · Good luck lives under the threshold — **ready**

- **Names:** Good luck lives under the threshold · โชคดีอยู่ใต้ธรณีประตู · Latvian *slieksnis*, "threshold"
- **Whose:** Latvians, from their old folk religion. Topic `door`. Also a Latvian reading for the Signs card `door-sill`.
- **Summary:** Laima, goddess of luck, is said to live under the threshold. So don't sweep dirt over it, or shake hands or pass things across it. · เล่ากันว่าไลมา เทพีแห่งโชค อยู่ใต้ธรณีประตู จึงไม่กวาดขยะข้าม ไม่จับมือหรือส่งของข้ามธรณีประตู
- **Belief:** Dirt swept over the threshold goes in her eyes. Something handed across it gives the home's blessing away. When the paper was written, in 1995, Latvians still wouldn't shake hands there, though the reason they gave was that it starts a quarrel. A new couple goes into every room and over every threshold to settle in. · ถ้ากวาดขยะข้ามธรณีประตู ฝุ่นจะเข้าตาท่าน ถ้าส่งของข้าม ก็เท่ากับยกสิริมงคลของบ้านให้คนอื่น คนลัตเวียยุคหลังยังไม่จับมือกันตรงนั้น แต่บอกว่ากลัวทะเลาะกัน ส่วนคู่แต่งงานใหม่จะเดินเข้าทุกห้องและก้าวข้ามธรณีประตูให้ครบทุกบาน
- **Do:** Step inside before you greet someone or take a parcel. · เดินเข้ามาก่อน แล้วค่อยทักทายหรือรับของ / Sweep inwards at the door and use a dustpan. · กวาดเข้าหาตัวแล้วตักขยะไปทิ้ง / On your first day in a new flat, go into every room, right foot first. · วันแรกที่ย้ายเข้า เดินให้ครบทุกห้อง ก้าวเท้าขวาก่อน
- **Leave out:** spirits of the dead, illness, and the unmarried girl.
- **Source:** Edita Olupe, ["The semantics of threshold in Latvian traditions"](https://www.folklore.ee/rl/pubte/ee/usund/fbt/olupe.pdf), *Folk Belief Today*, Tartu, 1995 (read).
- **Next to the app:** Thai, Chinese and Korean readings of the sill are in Signs already, and Russians say much the same (H5). I looked for no link between them.

### H4. `gabija` · Tuck the fire in at night — **ready, short, one page**

- **Names:** Gabija, the hearth fire · กาบิยา ไฟในเตา · Lithuanian *Gabija*
- **Whose:** Lithuanians, in old folk religion. Topic `kitchen`.
- **Summary:** Lithuanian women covered the embers each night so the fire would stay home, and sometimes left clean water beside it. · ผู้หญิงลิทัวเนียสมัยก่อนเอาขี้เถ้ากลบถ่านทุกคืนให้ไฟอยู่กับบ้าน บางครั้งวางน้ำสะอาดไว้ข้างเตา
- **Belief:** Gabija is the fire of the home and guards the family. People gave her bread and salt, and water to wash in. Uncovered, she might "wander around". · กาบิยาคือไฟประจำบ้านที่คอยดูแลครอบครัว คนให้ขนมปังกับเกลือ และวางน้ำไว้ให้ล้างตัว ถ้าไม่กลบถ่าน เชื่อกันว่าไฟจะออกไปเดินเที่ยว
- **Do:** Last thing at night, wipe the hob and check that the gas is off *(ours)*. · ก่อนนอนเช็ดเตาให้สะอาดและดูว่าปิดแก๊สแล้ว
- **Avoid:** Leaving a flame burning while you sleep. · จุดไฟหรือเทียนทิ้งไว้ตอนนอน
- **Source:** [Wikipedia, Gabija](https://en.wikipedia.org/wiki/Gabija) (page).

### H5. `domovoy` · Ask the house spirit to come along — **ready, described**

- **Names:** The domovoy moves with the family · โดโมวอย ผู้ดูแลบ้านที่ย้ายตามครอบครัว · Russian *домовой*
- **Whose:** Russians and other Slavs. Topic `guardian`, `describeOnly`.
- **Summary:** The domovoy looks after a family. When people moved, they invited him to the new house with bread. · โดโมวอยเป็นผู้ดูแลครอบครัว เวลาย้ายบ้าน คนสมัยก่อนจะเชิญไปอยู่บ้านใหม่ด้วยขนมปัง
- **Belief:** He belongs to the family more than to the building. People left him some supper. He is also said to live at the threshold, which is why many Russians won't shake hands or kiss across a doorway. · เขาผูกกับครอบครัวมากกว่าตัวบ้าน คนแบ่งอาหารเย็นไว้ให้ บางคนเล่าว่าเขาอยู่ตรงธรณีประตู คนรัสเซียจำนวนมากจึงไม่จับมือหรือหอมแก้มกันข้ามประตู
- **Good to know:** Invite a Russian guest in before you shake hands. · ถ้ามีแขกชาวรัสเซีย ชวนเข้าบ้านก่อนแล้วค่อยจับมือ / Before a long trip, sit down together quietly for a minute, as Russians do. You may remember what you forgot *(last part ours)*. · ก่อนเดินทางไกล นั่งเงียบๆ ด้วยกันสักนาทีแบบคนรัสเซีย เผื่อนึกได้ว่าลืมอะไร
- **Leave out:** animal sacrifice, blood, prayers, the spoken invitation as a spell, and anger that harms the family.
- **Sources:** [Wikipedia, Domovoy](https://en.wikipedia.org/wiki/Domovoy), citing Jan Máchal, 1918 (page); [Moscow Times, 2015](https://www.themoscowtimes.com/2015/06/09/11-russian-superstitions-because-we-were-scared-to-do-13-a47241) (page).
- **For Thai readers:** it will remind many of telling the house guardian before moving in. Claim no link.

### H6. `nisse` · Porridge for the farm guardian — **waits for J67**

- **Names:** Winter porridge for the nisse · โจ๊กหน้าหนาวให้นิสเซอ · Norwegian *nisse*, Swedish *tomte*
- **Whose:** Norwegians, with the same figure in Sweden. Topic `guardian`.
- **Why it waits:** The nisse is a farm spirit and has nothing to do with any church. But the porridge is put out on **Christmas Eve**, and what the app does with Christmas is Po's open question in J67. If Christmas goes, show the nisse with no date, or leave him out.
- **Summary:** People put out porridge for the small guardian of the farm. · คนวางโจ๊กนมไว้ให้คนตัวเล็กที่ดูแลฟาร์ม
- **Belief:** He is strong and helps on the farm if he's treated well. Forget the porridge and he plays tricks. · นิสเซอแข็งแรงและช่วยงานในฟาร์มถ้าคนดูแลดี ถ้าลืมวางโจ๊กก็จะแกล้ง
- **Do:** Make rice porridge with milk, put butter on top, and share it. · ต้มข้าวกับนม วางเนยไว้ข้างบน แล้วแบ่งกันกิน
- **Leave out:** the tale of the killed cow.
- **Sources:** [NIBIO, Norwegian Institute of Bioeconomy Research](https://nibio.no/en/news/norwegian-christmas-traditions-a-rich-cultural-heritage-shaped-by-food-drink-and-nature) (page); [Sons of Norway](https://www.sofn.com/wp-content/uploads/2018/11/MP40.pdf) (search).

### H7. `vardtrad` · The tree that looks after the yard — **ready**

- **Names:** A tree to care for · ต้นไม้ประจำบ้านแบบสวีเดน · Swedish *vårdträd*, "care-tree"
- **Whose:** Farm families in southern Sweden, 1800s and early 1900s. Topic `trees`.
- **Summary:** Swedish farms had a tree in the yard that stood for the luck of the home. They looked after it and didn't cut it. · ฟาร์มในสวีเดนมีต้นไม้ประจำลานบ้านที่แทนโชคของบ้าน ทุกคนช่วยกันดูแลและไม่ตัด
- **Belief:** The tree was said to show how well the farm was doing. Some people greeted it. Harming it was thought to drive the luck away. · เชื่อกันว่าต้นไม้บอกได้ว่าบ้านนั้นเป็นอยู่ดีแค่ไหน บางคนทักทายต้นไม้ และเชื่อว่าถ้าทำร้ายต้นไม้ โชคจะหายไป
- **Do:** Choose one pot plant as the home's plant and give it a fixed day for water *(ours)*. · เลือกต้นไม้กระถาง 1 ต้นเป็นต้นประจำบ้าน แล้วกำหนดวันรดน้ำ
- **Leave out:** illness and death after cutting, and passing an illness into a tree.
- **Source:** ["Praktiker kring vårdträd"](https://lup.lub.lu.se/student-papers/record/9223830/file/9223831.pdf), student thesis, Lund University, from the folklife archives of Småland, Skåne and Blekinge (abstract and extracts read).

### H8. `eguzkilore` · A sun on the door — **ready, with a warning**

- **Names:** The sun flower on the door · ดอกตะวันบนประตูของชาวบาสก์ · Basque *eguzkilore* (*eguzki* sun, *lore* flower)
- **Whose:** Basques, in Spain and France. Topic `door`.
- **Summary:** Basque homes hang a dried thistle that looks like the sun on the door, so nothing bad comes in at night. · บ้านชาวบาสก์แขวนดอกทิสเซิลแห้งที่ดูเหมือนดวงอาทิตย์ไว้หน้าประตู กันสิ่งไม่ดีเข้าบ้านตอนกลางคืน
- **Belief:** In the story Mother Earth made the moon to light the night, but the night spirits got used to it. So she made a flower like the sun. · เรื่องเล่าว่าแม่ธรณีสร้างดวงจันทร์ให้แสงตอนกลางคืน แต่พวกที่ออกมาตอนกลางคืนชินกับแสงจันทร์ จึงสร้างดอกไม้ที่เหมือนดวงอาทิตย์
- **Do:** Hang a drawing or paper sun inside your door *(ours)*. · วาดหรือตัดกระดาษเป็นรูปดวงอาทิตย์แขวนไว้หลังประตู
- **Avoid:** Picking wild ones. The plant is protected. · อย่าเก็บดอกจากป่า เพราะเป็นพืชคุ้มครอง
- **Sources:** [Buber's Basque Page, 2025](https://buber.net/Basque/2025/01/05/basque-fact-of-the-week-the-eguzkilore/) (page); [Labayru Institute](https://labayru.eus/en/basque-ethnography-at-a-glance/nature-serving-updated-tradition) (search).

### H9. `pomegranate-door` · Break a pomegranate at the door — **ready**

- **Names:** A pomegranate at the door for New Year · ทุบทับทิมหน้าประตูรับปีใหม่ · Greek *ρόδι*
- **Whose:** Greeks. Topic `door`. Festivals can link to it from New Year.
- **Summary:** Greek families break a pomegranate at the front door at New Year. The more seeds scatter, the better the year. · ปีใหม่ ครอบครัวกรีกทุบทับทิมที่หน้าประตู เมล็ดกระจายมากเท่าไร ปีนั้นยิ่งดีเท่านั้น
- **Belief:** Its many seeds mean plenty. The first person in, called *podariko*, is chosen with care too, since they bring the year's luck. · เมล็ดจำนวนมากหมายถึงความอุดมสมบูรณ์ คนแรกที่ก้าวเข้าบ้านในปีใหม่ก็ต้องเลือกดีๆ เพราะเชื่อว่าเป็นคนพาโชคของปีเข้ามา
- **Do:** Put the pomegranate in a clean bag before you break it, then share the seeds *(ours)*. · ใส่ทับทิมในถุงสะอาดก่อนทุบ แล้วแบ่งเมล็ดกันกิน
- **Avoid:** Leaving juice on a shared corridor. It stains and it's slippery *(ours)*. · อย่าทิ้งน้ำทับทิมไว้บนทางเดินส่วนกลาง เปื้อนและลื่น
- **Leave out:** hanging it from Christmas and taking it to church first, which some families do; "since ancient times"; and the sea onion on the door, seen in search only.
- **Sources:** [Greek Herald](https://greekherald.com.au/culture/why-greek-people-smash-a-pomegranate-every-new-years), [Dartmouth Folklore Archive](https://journeys.dartmouth.edu/folklorearchive/2017/11/13/pomegranate-smashing/) and [Wikipedia, First-foot](https://en.wikipedia.org/wiki/First-foot) (pages).

**Lines for cards the app has**

- *"An odd number of stairs"* (Thai) gains a Roman neighbour. The architect Vitruvius asked for an odd number of steps up to a temple, so that the right foot, which takes the first step, is also the first to arrive ([*On Architecture* 3.4.4](https://www.gutenberg.org/ebooks/20239), read). · วิทรูเวียส สถาปนิกโรมันเมื่อราว 2,000 ปีก่อน แนะนำให้บันไดหน้าวิหารมีจำนวนคี่ เท้าขวาที่ก้าวขั้นแรกจะได้เป็นเท้าที่ขึ้นไปถึงก่อน
- *The Roman house god*, the *Lar*, had a small shrine near the hearth and shared the family's food ([Wikipedia](https://en.wikipedia.org/wiki/Lares_Familiares), page). It reads well beside a Thai spirit house. One source and nothing to do, so it's a line for a Learn article.
- *Old Scottish houses:* it was unlucky to be handed a spotless house, because a jealous tenant swept the luck out on leaving. "Dirt's luck", people said (Walter Gregor, [*Notes on the Folk-Lore of the North-East of Scotland*](https://archive.org/details/notesonfolkloreo00greg_0), 1881, p. 53, read). A nice extra for H2. Don't print the cat that was thrown in to test the house.
- *First-footing* in Scotland is in Festivals already. Don't make it twice.

---

## The Middle East and Africa

### H10. `turkish-honey-door` · Honey on the door — **waits, one source**

- **Names:** Honey on the door, bread on the step · ทาน้ำผึ้งที่ประตู หักขนมปังตรงทางเข้า · Turkish *bal*, *ekmek*
- **Whose:** Turks. Topic `door`. The source traces it to old Turkic and Anatolian custom, with no religion in it.
- **Summary:** A Turkish bride puts honey on the door of her new home for sweet words and peace, or breaks bread there for plenty. · เจ้าสาวชาวตุรกีทาน้ำผึ้งที่ประตูบ้านใหม่ ขอให้พูดจากันหวานๆ และบ้านสงบ หรือหักขนมปังให้บ้านมีกินมีใช้
- **Do:** Share something sweet at the door on the first day *(ours)*. · วันแรกที่ย้ายเข้า แบ่งของหวานกันกินตรงประตู
- **Avoid:** Real honey on a rented door. It brings ants *(ours)*. · ถ้าเป็นห้องเช่าไม่ต้องทาน้ำผึ้งจริง เดี๋ยวมดขึ้น
- **Source:** [Habertürk, from the Anadolu news agency](https://www.haberturk.com/aa-3880556) (page). It speaks of "the bride's sweet tongue"; we say it of everyone in the house.

### H11. `merina-corners` · Every corner has its place — **ready, the strongest African entry**

- **Names:** The honoured north-east corner · มุมตะวันออกเฉียงเหนือที่คนให้เกียรติ
- **Whose:** The Merina and other highland people of Madagascar. Say "highland Malagasy", never just "Malagasy". Topic `facing`.
- **Summary:** In an old highland house, the north-east corner belonged to the ancestors and was the most honoured. · ในบ้านแบบเก่าบนที่ราบสูงมาดากัสการ์ มุมตะวันออกเฉียงเหนือเป็นมุมของบรรพบุรุษ และเป็นมุมที่คนให้เกียรติที่สุด
- **Belief:** Twelve birth signs sit round the walls, starting in the north-east. In 1838 William Ellis wrote that every Merina house stood north to south, with the door in the south-west and a window in the north-west. · ราศีวันเกิด 12 ราศีวางเรียงรอบผนังบ้าน เริ่มจากมุมตะวันออกเฉียงเหนือ เมื่อ ค.ศ. 1838 วิลเลียม เอลลิส บันทึกว่าบ้านของชาวเมรินาวางแนวเหนือใต้ทุกหลัง ประตูอยู่ทางตะวันตกเฉียงใต้ หน้าต่างอยู่ทางตะวันตกเฉียงเหนือ
- **Do:** Keep the north-east corner tidy, and put a family photo there *(ours)*. · เก็บมุมตะวันออกเฉียงเหนือให้เรียบร้อย แล้ววางรูปครอบครัวไว้ตรงนั้น
- **Avoid:** Copying a rite. Offerings are for families and their astrologer. · อย่าทำพิธีเอง ของไหว้เป็นเรื่องของครอบครัวและโหรของเขา
- **Sources:** Ellis, [*History of Madagascar*](https://archive.org/details/b29350943_0001), vol. 1, 1838, p. 111 (read; he calls the Merina "Hovas", a word not to print); the signs, [region 4](../africa.md), confirmed by [source check 4](../check-sources-4.md).
- **Next to the app:** Vastu, Thai custom and south Bali also honour the north-east, while Japan watches it as the side where bad luck comes in. I found no source for a shared origin. A good Learn article.

### H12. `kola-welcome` · Kola before anything else — **ready**

- **Names:** Kola nut for a guest · ลูกโคล่าต้อนรับแขก · Igbo *ọjị*
- **Whose:** Igbo people, Nigeria. Topic `guests`.
- **Summary:** An Igbo host offers kola nut before anything else. It stands for life and peace. · เจ้าบ้านชาวอิกโบยื่นลูกโคล่าให้แขกก่อนอย่างอื่น แทนชีวิตและความสงบสุข
- **Belief:** The plate goes round, the oldest person says good wishes over it, often with a proverb, and everyone shares. · เจ้าบ้านส่งจานให้ทุกคน ผู้อาวุโสที่สุดกล่าวคำอวยพร มักมีสุภาษิตด้วย แล้วแบ่งกันกิน
- **Do:** Have one small thing ready to share with whoever comes to your door *(ours)*. · เตรียมของกินเล็กๆ ไว้แบ่งแขกทุกคนที่มาถึงบ้าน / If kola is offered to you, use your right hand and wait for the eldest to speak. · ถ้ามีคนยื่นลูกโคล่าให้ ใช้มือขวา แล้วรอผู้อาวุโสกล่าวก่อน
- **Leave out:** the number of parts as an omen, since that is reading a broken nut, and rules about women.
- **Sources:** [BusinessDay, Nigeria](https://businessday.ng/bd-weekender/article/why-kolanuts-are-not-grown-in-igboland-but-cherished-by-igbos/) and [IgboGuide, chapter 8](https://igboguide.org/HT-chapter8.htm) (pages).

### H13. `three-coffees` · Stay for the third cup — **ready, one page**

- **Names:** Coffee in three rounds · กาแฟ 3 รอบ · Amharic *abol*, *tona*, *baraka*
- **Whose:** Ethiopians and Eritreans, whatever their religion. Topic `guests`.
- **Summary:** Coffee is served three times, and the third cup carries good wishes. · เสิร์ฟกาแฟ 3 รอบ รอบที่สามเป็นรอบของคำอวยพร
- **Belief:** Fresh grass is spread on the floor, sometimes with small yellow flowers, and the pot goes round until the third cup. · ปูหญ้าสดบนพื้น บางครั้งโรยดอกไม้สีเหลืองดอกเล็กๆ แล้วรินกาแฟไปจนครบรอบที่สาม
- **Do:** Ask neighbours in, and don't hurry them before the third cup *(ours)*. · ชวนเพื่อนบ้านมาดื่ม แล้วนั่งคุยกันจนครบ 3 รอบ
- **Avoid:** Burning charcoal in a flat. The fumes are dangerous *(ours)*. · อย่าจุดเตาถ่านในห้อง ควันอันตราย
- **Note:** the third cup's name means "blessed". The custom is about neighbours, so say "good wishes" and no more.
- **Source:** [Wikipedia, Coffee ceremony](https://en.wikipedia.org/wiki/Coffee_ceremony_of_Ethiopia_and_Eritrea) (page).

---

## The Americas and the Pacific

### H14. `pucara-bulls` · Two bulls on the roof — **ready**

- **Names:** The two bulls of Pucará · วัวคู่จากปูการา · Spanish *Toritos de Pucará*
- **Whose:** Andean families in Peru. Made first by potters in Checa Pupuja, Puno. Topic `guardian`.
- **Summary:** Families in the Andes put two clay bulls on the roof or above the door, for protection and plenty. · ครอบครัวแถบเทือกเขาแอนดีสวางวัวดินเผา 2 ตัวบนหลังคาหรือเหนือประตู ให้ช่วยดูแลบ้านและมีกินมีใช้
- **Belief:** They usually come in pairs and are said to bring happiness and well-being to the people below. They are named after Pucará because they were sold at its railway station. · มักวางเป็นคู่ เชื่อว่านำความสุขมาให้คนในบ้าน ที่ชื่อปูการาเพราะเคยขายกันที่สถานีรถไฟของเมืองนั้น
- **Do:** Put a pair on a shelf that faces the door. Any two animals you like will do *(ours)*. · ถ้าอยู่คอนโด วางเป็นคู่บนชั้นที่หันไปทางประตู ใช้ตุ๊กตาสัตว์ที่ชอบสัก 2 ตัวก็ได้
- **Avoid:** Anything heavy above a door or on a balcony rail *(ours)*. · อย่าวางของหนักเหนือประตูหรือบนราวระเบียง
- **Sources:** [Andina, Peru's news agency, 2015](https://andina.pe/agencia/noticia-torito-pucara-simbolo-de-perpetua-identidad-andina-569359.aspx) and [Peru Travel](https://www.peru.travel/en/masperu/toritos-de-pucara-simbols-protection-prosperity) (pages).
- **Picture:** draw the bulls alone. Photos often show a cross between them *(from general knowledge)*, so choose with care.

### H15. `aloe-ribbon` · Aloe with a red ribbon — **ready**

- **Names:** Aloe by the door with a red ribbon · ว่านหางจระเข้ผูกริบบิ้นแดงข้างประตู · Mexican Spanish *sábila*
- **Whose:** Mexico, and also Cartagena in Colombia. Topic `trees`.
- **Summary:** A pot of aloe with a red ribbon by the door is said to keep envy out. · วางกระถางว่านหางจระเข้ผูกริบบิ้นแดงไว้ข้างประตู เชื่อกันว่าช่วยกันความอิจฉา
- **Belief:** Shops do it too. It is said to protect the people who live or work there. · ร้านค้าก็ทำกัน เชื่อว่าช่วยคุ้มครองคนที่อยู่หรือทำงานที่นั่น
- **Do:** Put it by a sunny window near the door and tie the ribbon loosely *(ours)*. · วางใกล้หน้าต่างที่มีแดดแถวประตู ผูกริบบิ้นหลวมๆ
- **Avoid:** Letting pets chew it *(ours; the builder adds a source)*. · อย่าให้สัตว์เลี้ยงกัดกิน
- **Leave out:** "if it withers, someone has cursed you", and saints' cards or crosses hung with it.
- **Sources:** Gabriel Medrano de Luna, [Centro Virtual Cervantes](https://cvc.cervantes.es/lengua/biblioteca_fraseologica/n3_sardelli/medrano_03.htm) (page); [El Universal, Cartagena, 2023](https://www.eluniversal.com.co/cartagena/2023/02/19/sabila-por-que-los-cartageneros-colocan-la-penca-detras-de-la-puerta/) (search).

### H16. `haint-blue` · A sky-blue porch — **ready, with its history, one page**

- **Names:** Haint blue · เพดานระเบียงสีฟ้าของชาวกัลลา
- **Whose:** Gullah Geechee people of coastal Georgia and South Carolina, descendants of enslaved Africans. Topic `door`.
- **Summary:** Gullah families painted porches, doors and window frames pale blue, so restless spirits would take it for sky or water and stay out. · ครอบครัวชาวกัลลาทาระเบียง ประตู และกรอบหน้าต่างเป็นสีฟ้าอ่อน ให้วิญญาณเร่ร่อนนึกว่าเป็นท้องฟ้าหรือผืนน้ำ จะได้ไม่เข้าบ้าน
- **Belief:** The blue came from indigo, a crop that enslaved people were forced to grow. Many others use the colour now, and not every Gullah person believes in it. · สีฟ้านี้มาจากต้นคราม พืชที่คนแอฟริกันซึ่งตกเป็นทาสถูกบังคับให้ปลูก ทุกวันนี้คนอื่นก็ใช้สีนี้ และชาวกัลลาเองก็ไม่ได้เชื่อกันทุกคน
- **Do:** Hang pale blue cloth or stand a blue glass bottle at the balcony door *(ours; blue bottles in trees are part of the custom)*. · แขวนผ้าสีฟ้าอ่อนหรือวางขวดแก้วสีฟ้าใกล้ประตูระเบียง
- **Always say** whose it is and where the indigo came from. No study shows that it keeps insects away.
- **Source:** [Wikipedia, Haint blue](https://en.wikipedia.org/wiki/Haint_blue) (page); [Snopes](https://www.snopes.com/articles/463906/southerners-paint-porch-ceilings-blue/) and others (search).

### H17. `hawaii-house` · What a Hawaiian house diviner looked for — **ready**

Written and checked already: lines HO-01 to HO-07 in [the charms and signs check](../gaps/charms-signs-dreams.md), section 7. One card, topic `plot`, labelled "From an 1862 Hawaiian account".

- I read the source again and add one kind line. A house whose door faces a stone wall, with a hill right behind it, is put right by **opening a door at the back** ([Fornander collection, "Divining a location for the house"](https://www.gutenberg.org/ebooks/74570)).
- **Names:** What a Hawaiian house diviner looked for · คนดูที่ปลูกบ้านของฮาวายดูอะไรบ้าง
- **In a flat:** Choose a place that is level, clear and light, and keep the way in free *(ours)*. · เลือกห้องที่พื้นเรียบ โล่ง และสว่าง อย่าวางของขวางทางเข้า
- The line on building inside a temple means an old Hawaiian temple. The ti plant stays out, as the culture check says.

---

## Asia, for peoples the page doesn't have yet

### H18. `bali-mountain` · Head towards the mountain — **ready**

- **Names:** Sleep with your head to the mountain · นอนหันหัวไปทางภูเขา · Balinese *kaja*, *kelod*, *kangin*, *kauh*
- **Whose:** Balinese Hindus. Topic `sleeping`.
- **Summary:** In Bali the mountain side is the pure side. People sleep with their heads towards it. · ที่บาหลี ฝั่งภูเขาเป็นฝั่งบริสุทธิ์ คนจึงนอนหันหัวไปทางนั้น
- **Belief:** *Kaja* is towards the mountain, *kelod* towards the sea, *kangin* where the sun rises and *kauh* where it sets. The best corner is mountain and sunrise together, and the family temple stands there. In the south of the island that is the north-east. In the north of Bali the mountain lies to the south, so *kaja* is south. · กาจาคือทางภูเขา กะลอดคือทางทะเล กางินคือทางที่ดวงอาทิตย์ขึ้น เกาฮ์คือทางที่ดวงอาทิตย์ตก มุมที่ดีที่สุดคือทางภูเขากับทางดวงอาทิตย์ขึ้นรวมกัน ศาลประจำบ้านจึงอยู่ตรงนั้น ทางใต้ของเกาะ มุมนี้คือตะวันออกเฉียงเหนือ แต่ทางเหนือของเกาะ ภูเขาอยู่ทางใต้ กาจาจึงเป็นทิศใต้
- **Do:** Staying in Bali? Ask which way *kaja* is. · ถ้าไปพักที่บาหลี ลองถามว่ากาจาอยู่ทางไหน / At home, try your head to the east, where the sun rises *(ours; east is good in Thai custom too)*. · ที่บ้านลองหันหัวไปทางตะวันออก ตำราไทยก็ถือว่าดี
- **Source:** [NOW! Bali](https://www.nowbali.co.id/asta-kosala-kosali-ordering-space-mirroring-the-cosmos/) (page).

### H19. `asta-kosala-kosali` · A house measured by its owner — **ready, described**

- **Names:** A house measured by its owner's body · บ้านที่วัดจากตัวเจ้าของ · Balinese *Asta Kosala Kosali*
- **Whose:** Balinese builders, the *undagi*. Topic `building`, `describeOnly`.
- **Summary:** A Balinese builder measures with the owner's own body. · ช่างบาหลีวัดบ้านจากตัวเจ้าของ
- **Belief:** The span of the arms is a *depa*, elbow to fingertip a *hasta*, the sole of the foot a *tapak*. The parts of the home have their places too: the temple in the mountain and sunrise corner, a sleeping pavilion to the north, the kitchen often to the south near the way out. A wall called *aling-aling* stands just inside the gate. · กางแขนสุดเรียกว่าเดปา ศอกถึงปลายนิ้วเรียกว่าฮัสตา ฝ่าเท้าเรียกว่าตาปัก แต่ละส่วนของบ้านก็มีที่ของมัน ศาลอยู่ทางภูเขากับทางดวงอาทิตย์ขึ้น เรือนนอนอยู่ทางเหนือ ครัวมักอยู่ทางใต้ใกล้ทางออก และมีกำแพงบังตาอยู่หลังประตูรั้ว
- **Good to know:** Measure a desk or bed against your own arms before you buy *(ours)*. · ก่อนซื้อโต๊ะหรือเตียง ลองวัดเทียบกับแขนของตัวเอง
- **Don't give** a full table or a lucky measurement. The rules sit in palm-leaf books and with the builder, and no source I opened has a complete one.
- **Sources:** [NOW! Bali](https://www.nowbali.co.id/asta-kosala-kosali-ordering-space-mirroring-the-cosmos/), [Wikipedia, Balinese architecture](https://en.wikipedia.org/wiki/Balinese_architecture) (pages).

### H20. `java-north-south` · A Javanese house looks north or south — **ready, one page**

- **Names:** A house that looks north or south · บ้านชวาหันเหนือหรือใต้
- **Whose:** Javanese. Topic `facing`.
- **Summary:** Old Javanese houses face north or south. · บ้านชวาแบบเก่าหันหน้าไปทางเหนือหรือใต้
- **Belief:** The south is the home of the Queen of the Southern Sea, Nyai Roro Kidul, and the north is guarded by Wisnu. A house that faces rightly is said to bring luck. · ทางใต้เป็นที่อยู่ของเจ้าแม่แห่งทะเลใต้ ทางเหนือมีพระวิษณุคุ้มครอง เชื่อกันว่าบ้านที่หันถูกทิศจะโชคดี
- **Do:** Open north and south windows for light and air, and shade the west one *(ours)*. · เปิดหน้าต่างทางเหนือกับใต้รับลม ส่วนทางตะวันตกติดม่านกันแดด
- **Sense:** Houses that face east or west get too much direct sun. · บ้านที่หันตะวันออกหรือตะวันตกโดนแดดตรงๆ มากเกินไป
- **Source:** [Kumparan](https://kumparan.com/pandangan-jogja/mengapa-rumah-orang-orang-jawa-selalu-menghadap-utara-atau-selatan-1vXSS8MGcyo), quoting Risqi Cahyani, Universitas Brawijaya (page). It links the east with the lord of death: leave that out.

### H21. `ger-threshold` · Don't step on a ger's threshold — **ready**

- **Names:** In a Mongolian ger · มารยาทในกระโจมมองโกล · Mongolian *гэр*
- **Whose:** Mongolians. Topic `door`. Also a Mongolian reading for `door-sill` in Signs.
- **Summary:** Step over the threshold. Respect the fire. The seat opposite the door is for the honoured guest. · ก้าวข้ามธรณีประตู อย่าเหยียบ ให้เกียรติไฟในเตา ที่นั่งตรงข้ามประตูเป็นของแขกสำคัญ
- **Belief:** The spirit of the ger is said to live in the threshold, so standing on it insults the owner. The stove holds the fire god and stands for the family going on. The door usually looks south or south-east, away from the wind. · เชื่อว่าผู้ดูแลกระโจมอยู่ที่ธรณีประตู ถ้าเหยียบจึงเท่ากับไม่ให้เกียรติเจ้าของ เตาเป็นที่อยู่ของเทพแห่งไฟและแทนการสืบต่อของครอบครัว ประตูมักหันใต้หรือตะวันออกเฉียงใต้ หลบลมแรง
- **Do:** Throw no rubbish in the fire and put no knife in it. · อย่าทิ้งขยะลงไฟ อย่าเอามีดแหย่ไฟ / At home, keep your best chair, the one that looks towards the door, for the guest *(ours)*. · ที่บ้าน เก็บเก้าอี้ที่นั่งสบายที่สุดซึ่งมองเห็นประตูไว้ให้แขก
- **Sources:** [Facts and Details, Life in a ger](https://factsanddetails.com/asian/cat65/sub422/entry-8221.html) (page); [Wanderlust](https://www.wanderlustmagazine.com/inspiration/the-ins-and-outs-of-visiting-a-mongolian-ger/) (search).

### H22. `tibet-stove` · Keep the stove clean — **waits, one weak source**

- **Names:** The three stove gods · เทพประจำเตาของทิเบต
- **Whose:** Tibetans. Topic `kitchen`.
- **Summary:** Gods of water, fire and food are said to live at the stove, so people treat it with respect. · เชื่อว่าเทพแห่งน้ำ ไฟ และอาหารอยู่ที่เตา คนจึงดูแลเตาอย่างให้เกียรติ
- **Do:** Walk round a floor stove, never over it. Wipe up spills at once *(second part ours)*. · เดินอ้อมเตาที่ตั้งกับพื้น อย่าข้าม หกแล้วเช็ดทันที
- **Leave out:** disaster if they are offended, and smoke as an omen.
- **Source:** [Tibet Travel](https://www.tibettravel.org/news/201403242225.html) (page), a tour company.

### H23. `korea-rice-cooker` · The rice cooker goes in first — **ready**

- **Names:** Carry the rice cooker in first · ยกหม้อหุงข้าวเข้าบ้านก่อน · Korean *밥솥*
- **Whose:** Koreans. Topic `moving`.
- **Summary:** Fill the rice cooker with raw rice and carry it in before anything else. · ใส่ข้าวสารในหม้อหุงข้าว แล้วยกเข้าบ้านใหม่ก่อนของชิ้นอื่น
- **Belief:** A full rice pot is a wish for a home that never runs short. People like to move when the wandering spirit *son* is away (손 없는 날), and some still share red-bean rice cake with the neighbours. · หม้อที่มีข้าวเต็มเป็นการขอให้บ้านไม่ขาดแคลน คนเกาหลีชอบย้ายในวันที่ผีเร่ร่อนชื่อซนไม่อยู่ และบางบ้านยังแจกขนมถั่วแดงให้เพื่อนบ้าน
- **Do:** Rice cooker first, then a small treat for the flat next door. · ยกหม้อหุงข้าวเข้าไปก่อน แล้วเอาขนมไปฝากห้องข้างๆ
- **Avoid:** Paying a lot more only to move on such a day. Movers in Korea charge 10 to 20 per cent extra. · อย่าจ่ายแพงขึ้นมากเพียงเพื่อย้ายในวันนั้น ที่เกาหลีค่าขนย้ายแพงขึ้นราว 10 ถึง 20 เปอร์เซ็นต์
- **Sources:** [Asia News Network](https://asianews.network/from-piggy-banks-to-fake-fish-the-modern-pursuit-of-good-fortune/), [Ajungdang](https://www.ajd.co.kr/contents/basic-tip/detail/%EC%9D%B4%EC%82%AC%ED%95%A0_%EB%95%8C_%EB%B0%A5%EC%86%A5_%EB%A8%BC%EC%A0%80_%EC%B1%99%EA%B8%B0%EC%84%B8%EC%9A%94._%EA%B7%B8_%EC%9D%B4%EC%9C%A0%EB%8A%94-42458) (pages). The second gives wrong dates for the *son* days. Use the app's own: 9, 10, 19, 20, 29 and 30.

### H24. `vietnam-stove` · Nobody goes in empty-handed — **waits, one weak source**

- **Names:** Entering a new home, Vietnam · เข้าบ้านใหม่แบบเวียดนาม · Vietnamese *lễ nhập trạch*
- **Whose:** Vietnamese. Topic `moving`.
- **Summary:** The mat or mattress you sleep on goes in first, then the stove. Everyone carries something. · เอาเสื่อหรือที่นอนที่ใช้อยู่เข้าบ้านก่อน ตามด้วยเตา ทุกคนต้องมีของติดมือ
- **Do:** Boil the kettle early in the new kitchen. · ต้มน้ำในครัวใหม่เป็นเรื่องแรกๆ / Carry in rice, water and a new broom. · ถือข้าวสาร น้ำ และไม้กวาดเข้าไป
- **Avoid:** A lit stove in a doorway. Some guides have people step over one. · อย่าจุดเตาตั้งขวางประตู
- **Source:** [Mytour](https://mytour.vn/en/blog/xep-hang/top-7-best-practices-for-conducting-the-housewarming-ceremony-moving-into-a-new-home-properly-mytour.html) (page), a travel firm. Look for a Vietnamese book first. The house ages (Kim Lâu) are in [the South-East Asia gap report](../gaps/south-east-asia-more.md).

### H25. `philippines-coins` · Coins in the corners — **ready**

- **Names:** Coins, salt, and counting the stairs · โปรยเหรียญ โรยเกลือ นับบันได · Filipino *oro, plata, mata*
- **Whose:** Filipinos. Topic `moving`.
- **Summary:** Bring in rice and salt, throw coins into the corners, and don't let the stairs end on the third word. · เอาข้าวกับเกลือเข้าบ้านก่อน โปรยเหรียญตามมุมห้อง และอย่าให้บันไดขั้นบนสุดตรงกับคำที่สาม
- **Belief:** People count steps "gold, silver, bad luck" and start again, so the top step should be gold or silver. In the Visayas they like to move in at the full moon with rice, salt and water. · คนนับขั้นบันไดว่า ทอง เงิน โชคไม่ดี วนไปเรื่อยๆ ขั้นบนสุดจึงควรเป็นทองหรือเงิน ส่วนแถบวิซายัสชอบย้ายเข้าวันพระจันทร์เต็มดวง พร้อมข้าว เกลือ และน้ำ
- **Do:** Leave a coin in each corner for a day, then put them in a jar *(jar ours)*. · วางเหรียญไว้มุมละเหรียญ 1 วัน แล้วเก็บใส่กระปุกออมสิน
- **Avoid:** Coins where a small child can find them *(ours)*. · อย่าวางเหรียญในที่ที่เด็กเล็กหยิบเข้าปากได้
- **The word *mata* means death here.** Print "bad luck" on the card and put the meaning in Details, as the culture check asks for names of that kind.
- **Leave out:** a priest's house blessing, which many Filipino pages list first.
- **Sources:** [BluPrint](https://bluprint-onemega.com/architecture/residential/a-few-filipino-superstitions-when-moving-into-a-new-home) (page); Demetrio on the Visayas, in [the South-East Asia gap report](../gaps/south-east-asia-more.md). The stairs had no opened source there; now they do.

### H26. `india-milk` · Let the milk boil over — **ready**

- **Names:** Milk that boils over · ต้มนมให้ล้นหม้อ · Hindi *गृह प्रवेश*, "entering the house"
- **Whose:** Hindu families in India. Topic `moving`. Fits today's `indian.ts`, which has Vastu only.
- **Summary:** One of the first things done in a new kitchen is to boil milk, and it is meant to spill over. · เรื่องแรกๆ ที่ทำในครัวใหม่คือต้มนม และตั้งใจให้ล้นหม้อ
- **Belief:** The overflow is a wish that the house will always have more than enough. It is linked with Annapurna, goddess of food. · นมที่ล้นคือการขอให้บ้านมีกินเหลือเฟือเสมอ เกี่ยวกับพระแม่อันนปุรณะ เทวีแห่งอาหาร
- **Do:** Let a little spill, switch off, and make a sweet with the rest *(ours)*. · ให้ล้นนิดเดียวแล้วปิดไฟ ที่เหลือเอาไปทำขนม
- **Avoid:** Walking away from the pan. Milk can put out a gas flame while the gas still flows *(ours)*. · อย่าเดินหนีจากเตา นมอาจดับไฟทั้งที่แก๊สยังเปิดอยู่
- **Leave out:** which side it spills on.
- **Sources:** [Daily Jagran](https://www.thedailyjagran.com/spiritual/griha-pravesh-ritual-why-is-milk-boiled-in-a-new-home-for-the-first-time-10333452), [Livingetc](https://www.livingetc.com/advice/housewarming-rituals-from-around-the-world) (pages).

**Burma** has no card. Shway Yoe ([*The Burman*](https://archive.org/details/burmanhislifenot00scotrich), pp. 76–77, read) sorts house posts into male, female and neuter, with good luck from the female and misery from the neuter. Nobody can do anything with that in a flat. The coconut for the house guardian is charm CH-17 already. Burma's strength is in directions, below.

---

# Part 2. Directions

## The rule for the compass

`fit.md` is right that the compass should stay a feng shui tool. Everything here goes in **one fold after the answer, "This direction in other traditions"**, plus a small ring that can be switched. These rules keep it honest:

1. **One tradition on the ring at a time.** Never lay two over each other or add them up into one answer. On a Tuesday the Javanese handbook says set out north, and an Indian rule says leave north alone.
2. **Name the people on the ring.** Don't call it a world compass.
3. **Say what the direction is for:** a room, a trip, a year, a ceremony. A direction with no use isn't advice.
4. **Avoided directions are shown as custom,** in one plain line, with "if you have to go that way, go". Never as a safety warning.
5. **Nothing here is about which way to pray.**
6. A row that depends on the person says so: birth weekday, or age.

## Which can be drawn

| | Tradition | Depends on | Slices | Draw it? | Quality |
|---|---|---|---|---|---|
| D1 | Vastu, rooms and guardians | Nothing | 8 × 45° | **Yes** | Good |
| D2 | Bali, nine guardians and colours | Nothing | 8 × 45° | **Yes**, as south Bali | Good, two pages agree |
| D3 | Burma, weekday corners | Birth weekday, and noon on a Wednesday | 8 × 45° | **Yes**, "your corner" | Good |
| D4 | Tibet, directions of the year | Age, by a man's or woman's count | 8 × 45° | **Yes**, the 4 good ones | Good |
| D5 | Japan, the year's lucky direction 恵方 | Year | One line | **Yes** | Very good |
| D6 | Korea, where *son* is today | Lunar day | 4 × 90° | **Yes**, one side to leave alone | Good; code exists |
| D7 | Java, the way to set out today | Weekday | 4 points | **Yes** | One handbook |
| D8 | Rome, rooms by the sun | Nothing | 4 sides | **Yes** | Very good, one author |
| D9 | Highland Madagascar, twelve signs round the house | Birth sign, for a person | 12 places on a rectangle | **On a house plan,** not the ring | Good, checked |
| D10 | India, the way not to travel | Weekday | 4 points | Wait | Wednesday disputed |
| D11 | Burma, the Naga's head | Burmese month | 4 points | Wait for its art | Two sources |
| D12 | Maya, colours of the directions | Nothing | 4 points and the centre | Wait | A meaning but no use |
| – | Roman temples, Etruscan sky, Mongolian ger and first steps, Navajo hogan, Java's houses | – | – | **Text only** | See below |

The West has one ring of its own, D8. I looked for others and found none that has a table, a source, and no tie to a religion that Po has ruled out.

### Code notes

- Bearings are the same as in the app: north 0°, east 90°. A 45° slice is the direction ± 22.5°.
- `MountainRing` belongs to the Flying Stars art and holds 24 slices of 15°. A new small ring with 4 or 8 slices is simpler than bending it. Turn it the same way, by `180 − heading`.
- D1, D2 and D4 (for the bed) are read **from the middle of the home, looking out**. D5, D6, D7, D10 and D11 are read from where you stand. D8 is the side a room's windows look to.
- D1, D2 and D8 are constant data. D3 needs the birth weekday and time, which the app has. D6 is `SON_DIR` in the Korean `goodDays.ts`.

## Tables for the ring

### D1. Vastu: the eight guardians — India

The rooms are in the app already (`VASTU` in `src/arts/flyingstars/rooms.ts`, tips in `indian.ts`). New here is the guardian of each side, the *Aṣṭa-Dikpāla*.

| Side | Guardian | ไทย | Script | Rooms the app already gives it |
|---|---|---|---|---|
| North | Kubera | ท้าวกุเวร | कुबेर | Door |
| North-east | Ishana | พระอีศาน | ईशान | Door, prayer shelf, living room |
| East | Indra | พระอินทร์ | इन्द्र | Door, desk, living room |
| South-east | Agni | พระอัคนี | अग्नि | Kitchen |
| South | Yama | พระยม | यम | – |
| South-west | Nirrta | พระนิรฤติ | निरृति | Bedroom, storage |
| West | Varuna | พระวรุณ | वरुण | – |
| North-west | Vayu | พระพาย | वायु | Toilet |

Names and sides: [Wikipedia, Guardians of the directions](https://en.wikipedia.org/wiki/Guardians_of_the_directions) (page). The Thai names and the scripts are mine and need the checker. Fire in the south-east is the one tie the app's Vastu tips give a reason for: it's why the kitchen goes there. Give Yama and Nirrta as names only. Their meanings are death and decay.

### D2. Bali: nine guardians and their colours

| Side, south Bali | Guardian | Colour | สี |
|---|---|---|---|
| North (*kaja*) | Wisnu | Black | ดำ |
| North-east | Sambhu | Blue or grey-blue | ฟ้าหม่น |
| East (*kangin*) | Iswara | White | ขาว |
| South-east | Maheswara | Pink | ชมพู |
| South (*kelod*) | Brahma | Red | แดง |
| South-west | Rudra | Orange | ส้ม |
| West (*kauh*) | Mahadewa | Yellow | เหลือง |
| North-west | Sangkara | Green | เขียว |
| Centre | Siwa | Many colours | หลายสี |

- **What it is:** *Dewata Nawa Sanga*. Living Hindu worship, so describe it. No offerings, no weapons as charms, and no "wear this colour to please the god".
- **North Bali:** *kaja* is the south there. The opened sources don't say whether the guardians turn round as well, so draw the ring for south Bali and say so. Anywhere else, caption it "as seen from south Bali".
- **Each weekday has a direction too** ([Java and Bali rules](../arts/javabali/rules.md), section 2): Sunday east, Monday north, Tuesday south-west, Wednesday west, Thursday south-east, Friday north-east, Saturday south. Good for "today's side" once that art is in.
- **Sources:** [NOW! Bali](https://www.nowbali.co.id/kober-dewata-nawa-sanga-flags-of-the-nine-guardians/) and [Wikipedia](https://en.wikipedia.org/wiki/Dewata_Nawa_Sanga) (pages). They agree on every side.

### D3. Burma: your weekday's corner

| Born on | Corner | Animal | สัตว์ |
|---|---|---|---|
| Sunday | North-east | Garuda | ครุฑ |
| Monday | East | Tiger | เสือ |
| Tuesday | South-east | Lion | สิงห์ |
| Wednesday, before noon | South | Elephant with tusks | ช้างมีงา |
| Saturday | South-west | Naga | นาค |
| Thursday | West | Rat | หนู |
| Wednesday, from noon | North-west | Elephant without tusks | ช้างไม่มีงา |
| Friday | North | Guinea pig | หนูตะเภา |

- **What it is for:** At the Shwedagon in Yangon, people go to the corner of their birth weekday and pour water over the Buddha image. It's a place to stand. The sources don't make it a side for a bed or desk. **Text:** "At a Burmese pagoda, your corner is the north-east." · "ถ้าไปเจดีย์ในพม่า มุมประจำวันเกิดของคุณคือมุมตะวันออกเฉียงเหนือ"
- **The wheel of eight meanings** that starts from your corner is held back by the Mahabote master: it rests on one teaching line, and it clashes with the Thai wheel.
- **Next to the Thai art:** compare this table with the app's ทักษา directions before building. If they match, say "the same as the Thai corner" and count it once.
- **Source:** Shway Yoe, pp. 6 and 9, in [Mahabote rules](../arts/mahabote/rules.md).

### D4. Tibet: directions for one year

The rule and table are settled in [the Tibetan rules](../arts/tibetan/rules.md), section 8. They are copied here for the ring; that file wins if they ever differ.

Count age with the birth year as 1, then divide by 8. Remainder 1, 2, 3, 4, 5, 6, 7, 0 gives, by the man's count, Fire, Earth, Iron, Sky, Water, Mountain, Wood, Wind. By the woman's count it gives Water, Sky, Iron, Earth, Fire, Wind, Wood, Mountain. Offer both to everyone.

| Seat | Best | Lively: head of the bed | Gain: buying and bringing home | Travel: setting out |
|---|---|---|---|---|
| Fire | N | E | SE | S |
| Earth | NW | NE | W | SW |
| Iron | NE | NW | SW | W |
| Sky | SW | W | NE | NW |
| Water | S | SE | E | N |
| Mountain | W | SW | NW | NE |
| Wood | SE | S | N | E |
| Wind | E | N | S | SE |

- **Draw** four coloured slices. The other four stay plain, with "less favoured this year" and no ranking.
- It needs the line "Feng shui gives you lasting directions. These are only for this year."
- Don't tell people to turn their bed every year. "If you're moving the bed anyway, try…" *(ours)*. · ถ้าจะย้ายเตียงอยู่แล้ว ลองหันหัวไปทาง…

### D5. Japan: the year's lucky direction 恵方

| Last digit of the year | Stem | Direction | Bearing |
|---|---|---|---|
| 4, 9 | 甲 己 | East-north-east | 75° |
| 0, 5 | 庚 乙 | West-south-west | 255° |
| 1, 3, 6, 8 | 辛 癸 丙 戊 | South-south-east | 165° |
| 2, 7 | 壬 丁 | North-north-west | 345° |

- 2026 is 165° and **2027 is 345°**. People turn to the new year's direction at 節分, 3 February in 2027.
- The four bearings are the middles of 甲, 庚, 丙 and 壬 on the app's own 24-slice ring, so this one can be a mark on the ring that exists.
- **Whose direction it is:** the side where 歳徳神 is, the year's kindly god. The National Diet Library's page calls it lucky for everything.
- **Text:** "This year's lucky direction in Japan is a little west of north." · "ปีนี้ทิศมงคลของญี่ปุ่นคือทิศเหนือค่อนไปทางตะวันตกเล็กน้อย" (for 2027)
- **Job:** [the Japanese report](../core/japanese.md), rule G, has this for J65. Build it there, once.
- **Sources:** [JR East](https://media.jreast.co.jp/articles/2681), [Netlab](https://nlab.itmedia.co.jp/cont/articles/3275583/), [National Diet Library](https://www.ndl.go.jp/koyomi/chapter3/s2.html) (pages).

### D6. Korea: where *son* is today

| Last digit of the lunar day | 1, 2 | 3, 4 | 5, 6 | 7, 8 | 9, 0 |
|---|---|---|---|---|---|
| Side to leave alone | East | South | West | North | None: 손 없는 날 |

- **For** moving house and work on the home, such as hammering nails.
- **Another version:** some pages use eight sides, with south-east on 3 and 4 and south-west on 7 and 8 (search). Keep the four, as the app does, and say so in Details.
- **Text:** "Today Koreans would rather not move towards the south." · "วันนี้คนเกาหลีเลี่ยงการย้ายบ้านไปทางใต้"
- **Source:** [Yuga Crew wiki](https://www.yugacrew.com/yugawiki/%EC%86%90%EC%9E%88%EB%8A%94%EB%82%A0) (page), and the [Korean audit](../../audit-2026-12/korean.md).

### D7. Java: the way to set out today

| Sun | Mon | Tue | Wed | Thu | Fri | Sat |
|---|---|---|---|---|---|---|
| South or east | South | North | North or east | South or east | North | West |

- **For** leaving home to earn a living. Show the good side only. The handbook's name for the bad side is a word for death.
- **Source:** *Betaljemur Adammakna*, pages 8 to 10, quoted in a 2023 thesis; see [Java and Bali rules](../arts/javabali/rules.md), "The direction to set out in". Another handbook names other directions for some days. The thesis was written at an Islamic university: use the handbook's table and none of its religious comment.
- When the Javanese art is built it can fill `dayDirection` on Today. Until then use it only in the fold.

### D8. Rome: which room faces where

| Side | Rooms | Vitruvius's reason |
|---|---|---|
| East | Bedrooms, libraries; spring and autumn dining | Morning light. Books don't decay |
| North | Summer dining, picture galleries, studios | Always cool, and the light stays even |
| South-west | Winter dining, baths | The evening sun warms the room |
| South | *Not for books* | Damp winds bring worms and mould |

| ทิศ | ห้อง | เหตุผล |
|---|---|---|
| ตะวันออก | ห้องนอน ห้องหนังสือ | ได้แดดเช้า หนังสือไม่ขึ้นรา |
| เหนือ | ห้องกินข้าวหน้าร้อน ห้องทำงานศิลปะ | เย็นและแสงนิ่งทั้งวัน |
| ตะวันตกเฉียงใต้ | ห้องกินข้าวหน้าหนาว ห้องอาบน้ำ | แดดเย็นช่วยให้อุ่น |

- **Whose:** Vitruvius, a Roman architect, about 2,000 years ago, writing for Italy. His reasons are light, heat and damp. Luck doesn't come into it, and the page should say so.
- **How to use it:** the West's own neighbour to Vastu and feng shui. Thailand is hotter, so a south-west room is the last place to eat dinner in April. South of the equator, north and south change places *(both ours)*.
- **In a flat:** put the bookshelf on an inside wall or the east side, away from the bathroom *(ours)*. · วางชั้นหนังสือไว้ผนังด้านในหรือฝั่งตะวันออก ให้ห่างห้องน้ำ
- **Source:** Vitruvius, *On Architecture* 6.4, translated by M. H. Morgan, [Project Gutenberg](https://www.gutenberg.org/ebooks/20239) (read).

## On a house plan

### D9. Highland Madagascar: twelve signs round the house

Going round from the most honoured corner:

| Place in the house | Sign |
|---|---|
| **North-east corner** | Alahamady |
| East wall | Adaoro, Adizaoza |
| **South-east corner** | Asorotany |
| South wall | Alahasaty, Asombola |
| **South-west corner** | Adimizana |
| West wall | Alakarabo, Alakaosy |
| **North-west corner** | Adijady |
| North wall | Adalo, Alohotsy |

- The house is a rectangle standing north to south. Four signs have corners and eight share the walls, so **equal 30° slices would be wrong**. Draw a rectangle with twelve places.
- **Without the vintana art** it is a picture with one meaning: the north-east corner is the most honoured (H11). **With it,** a person's birth sign lights up its place.
- Opposite signs clash in the art. Leave that off the plan. Nobody should be told that their corner fights with a relative's.
- **Sources:** as H11.

## Could be drawn, but wait

### D10. India: the way not to set out (*disha shool*, दिशा शूल)

| Side to leave alone | Days |
|---|---|
| East | Monday, Saturday |
| South | Thursday |
| West | Sunday, Friday |
| North | Tuesday, and Wednesday in some lists |

[Dekho Panchang](https://dekhopanchang.com/en/learn/modules/17-3) (page) says Wednesday is free in every direction. Another list gives north, and a third site has quite different sides (both search). The rule is mainly for long journeys. Settle Wednesday from a printed panchang first. After that it belongs in the Indian art's Travel purpose more than on a ring, since it only says where not to go.

### D11. Burma: the Naga's head

By Burmese month: Tabaung to Kason, don't set out east. Nayon to Wagaung, not south. Tawthalin to Tazaungmon, not west. Nadaw to Tabodwe, not north. The other three sides are fine. Two sources, in [Mahabote rules](../arts/mahabote/rules.md). It needs the Burmese month, so it waits for that art.

### D12. Maya: the colours of the directions

East red, north white, west black, south yellow, centre blue-green, from the Dresden Codex and later Yucatec books ([Ancient Maya Life](https://ancientmayalife.blogspot.com/2017/12/the-cardinal-directions.html), page). Name it as Yucatec Maya. It has no use for a room or a trip, and the K'iche' rules leave altars and directions to daykeepers. A picture for Learn. Don't sell it as "lucky colours for your walls".

## Text only

| Who | What to say | Care | Source |
|---|---|---|---|
| **Roman temples** | "Vitruvius wanted a temple to face west, so that people at the altar looked towards the sunrise. If that couldn't be done, it should look over the city, the river or the road." | He is giving a rule. Don't say that all of them followed it | *On Architecture* 4.5 (read) |
| **Etruscans** | "They split the sky into sixteen parts to read lightning. The east side was good, and north to east the best start. West to north was the worst." | It was for lightning, so it isn't a lucky side for homes | Pliny, *Natural History* 2, [Bostock and Riley](https://www.gutenberg.org/ebooks/57493) (read) |
| **Mongolian ger** | "The door usually looks south or south-east. The place of honour is opposite." | – | H21 |
| **Mongolian New Year** | "People take their first steps of the year in a direction that suits them, and come home from another." | One published case only. Make no table | [Tibetan rules](../arts/tibetan/rules.md), section 8 |
| **Navajo hogan** | "The door of a hogan looks east, to greet the rising sun." | The hogan is sacred. Say no more, and never as a tip to copy | [Wikipedia, Hogan](https://en.wikipedia.org/wiki/Hogan) (page) |
| **Java's houses** | North or south | Leave out the east | H20 |

**An idea for Learn:** "Why do so many homes look to the sunrise?" Vitruvius's bedrooms, the hogan, Thai beds and *kangin* on Bali all turn east. They share a sun, and I claim no other link. · บทความ "ทำไมหลายที่ให้ความสำคัญกับทิศตะวันออก"

## A technical point: the compass in the West

The phone's heading is magnetic. The compass help text says this is under 1° from true north, which is right in Thailand. Elsewhere it isn't: about 16° west in Maine, 6° west in Florida, 0° in Louisiana, 4° east in Texas, and about 0° in London ([Wikipedia, Magnetic declination](https://en.wikipedia.org/wiki/Magnetic_declination), page).

- **Feng shui** uses a magnetic compass, so today's reading needs no change.
- **Traditions that go by the sun or the building** (Vastu, Rome, Madagascar) mean true directions. An 8-slice ring has slices 45° wide, so a few degrees only matter near an edge.
- **Smallest fix:** make the help text say "in Thailand", and tell people elsewhere that the needle can be off by some degrees. A proper correction needs a magnetic model and the person's place, which isn't worth it for this fold.
- **The southern hemisphere:** "sense" lines that speak of a hot south or a cool north turn round there. Say so in one sentence.

---

# Left out, and why

## Under Po's rule: nothing from the Abrahamic religions

These were in the research or in the task and are out. Don't explain the rule to users.

| What | Part |
|---|---|
| The mezuzah, and other verses or holy words on doors and walls | 1 |
| Jewish moving-in customs: bread and salt as a Jewish custom, the best weekday to move, the unpainted patch, the house dedication | 1 |
| House blessings by a priest, in the Philippines, Greece and elsewhere | 1 |
| Saints: Saint George's sword plant by the door (Brazil, where the plant carries the saint's name), a buried Saint Joseph, saints' cards with the aloe, St Brigid's cross | 1 |
| Crosses on roofs, doors and windows, in the Andes and Mexico | 1 |
| The Qur'an carried into a new home, recitation, and Afghan and Iranian house-warmings built round it | 1 |
| Palestinian henna or dough on the new door: a wedding blessing with thin sources, so not worth the doubt | 1 |
| The Bible, salt and oatmeal in the cupboard | 1 |
| Blood on lintels and thresholds in Morocco, which goes with the Muslim feast of sacrifice (and any sacrifice is out anyway) | 1 |
| Church facing, mosque facing, any direction of prayer, and plaques that mark one | 2 |
| **The Irish four quarters** (knowledge west, battle north, prosperity east, music south, kingship in the centre). A lovely table, but the medieval tale it comes from has an angel of God explain it and ties it to the crucifixion | 2 |

**Folk customs that stay** because they stand without the religion: bread and salt as a German gift, the broom, the Latvian threshold, Gabija, the domovoy, the Swedish tree, the Basque sun, the New Year pomegranate, Turkish honey, kola, coffee, the bulls and the aloe. The nisse waits for J67. Charm CH-19, wild rue, is for the J67 or charms work to settle; I link to it nowhere.

## For other reasons

| Entry | Why |
|---|---|
| Lithuanian, Latvian and Armenian house snakes | Snakes do come into Thai homes, and some are venomous. "Feed it milk" is unsafe advice |
| Uzbek ram's head on the house | Animal parts |
| Nahua beliefs about pillars and the home (Florentine Codex, book 5) | The Getty page wouldn't show its text to my reader. Worth a second try by hand: best chance of an Aztec card |
| West African thresholds, Swahili doors, Andean roof parties | No source opened that was good enough |
| Māori houses and thresholds | Tapu. Left out by the culture check |
| Broom behind the door to make guests leave (Brazil) | Unkind to guests |
| Cat first across the threshold | Russians say lucky, the Pennsylvania Dutch say unlucky, and Scots used it as a test for evil. A line for Learn at most |
| "Wealth corners" and the bagua map laid from the front door | A modern Western form of feng shui. The app has the full method |
| Elements at the four quarters (Wicca, "Celtic compass") | Modern, and often sold as ancient. No source opened |
| "Medicine wheel", and Lakota or Hopi colour directions | Ceremonial. No community source opened |
| Tibetan names for the bad directions, the Javanese "death" direction | Culture check, part 2 |
| Slavic, Baltic, Nordic, Mexican and West African lucky directions | I found no rule with a table |

# For the builder

1. **Order:** the topics and ids in part 1, then H2, H3, H9, H11, H12, H14, H15, H18 and H26, because they cover every region. After those, the other ready cards. H6 waits for J67. H10, H22 and H24 wait for a second source.
2. H4, H13, H16 and H20 rest on one opened page each. Build them short, or find a second source first.
3. **Compass fold:** D5 first, with J65. Then D8, D2, D1 and D3. D4, D7 and D9 come with their arts.
4. **Page order and "What to see"** follow `fit.md`. Thai and Chinese stay on top for a Thai reader.
5. **No Good days claims.** None of the moving customs here scores a day.
6. **Names in Thai letters** (ไลมา, กาบิยา, โดโมวอย, นิสเซอ, กาจา, กะลอด, เกาฮ์, เมรินา, ปูการา) are my spellings and need the Thai checker.
7. **Safety lines** (fire, gas, coins, plants) are part of the card, and stay even if a card is shortened.

# For Po to decide

1. **The nisse and his Christmas Eve porridge:** same answer as Christmas in J67.
2. **Is a Roman ring worth having when it is about sunlight and not luck?** I say yes, with that said on the page. It is the only sound Western one I found.
3. **Rings or words first?** Words alone would do for a first version. The rings need one new small drawing.

# J41 name finder: cultural check (commit 01fe078)

Read: all 646 first names, 63 nicknames, every word meaning, finder.ts, the left-out list, find.words.th.ts.
In parts 1 to 4 each row is `name | reason`, so a script can split on ` | `.
"Opened" = I opened or searched a source. Everything else is my own judgement of how Thai people hear the name.

## 1. TAKE OUT: first names (A)

ลำยอง | The neglectful, hard-drinking mother in the famous drama ทองเนื้อเก้า; her name is still used for a bad mother (Sanook, searched)
เรณู | The lead of กรงกรรม, a woman who sold sex to support her family (Matichon, searched); also a dated name
เสาวรส | Everyone now hears the fruit (passion fruit), and the app's own English meaning says so
ยืนยง | Tied to one person, the singer ยืนยง โอภากุล (แอ๊ด คาราบาว); hardly given otherwise
เฉลิม | Tied to a well-known politician, like the ones already left out; dated
เอกลักษณ์ | An everyday noun, "identity"; the Thai meaning given ("ลักษณะที่มีร่วมกัน") says the opposite of what people understand
ฉวี | Means "skin"; a name of the great-grandmother generation, easily teased
ลีลา | In daily speech "ลีลา" means stalling or showing off, and it has a sexual second sense
มโนรมย์ | A district in Chainat and a literary word, not a name people give
สุพรรณ | People hear the province (สุพรรณบุรี); the usual names are สุพรรณี and สุวรรณ
สวัสดิ์ | Heard as the greeting; grandfather generation
ดรุณี | Means "young lass"; hard to carry as an adult, and dated
นารี | Simply "woman", as in นารีพิฆาต; dated
มิตร | Tied to the film star มิตร ชัยบัญชา; otherwise just the word "friend"

## 2. TAKE OUT: nicknames (A)

ช้าง | Used to tease a child about weight. Children do have it, but the app should not suggest it

## 3. YOUR CHOICE (B): real names, each with one thing to know

สมหวัง | Often the unlucky man in jokes and films
อนุสรณ์ | A real man's name, but the word is best known from อนุสรณ์งานศพ (the book given at a funeral)
มานะ | The boy in the old school reader (มานะ มานี); harmless teasing
สิริ | Sounds the same as the phone assistant Siri; สิริพร, สิริกร and สิริกานต์ are fine
การะเกด | Tied to the drama บุพเพสันนิวาส; kindly meant, but the name belongs to that character
ลำดวน | The flower used as the sign of Older Persons Day; heard as a grandmother's name
บวร | Real name, but the word is known from royal and temple titles (กรมพระราชวังบวรฯ, วัดบวรฯ)
ยินดี | An everyday word ("glad"), so it is teased
ภักดี | Far more common as a surname
อิ่ม | Nickname. "Full"; heard as an old lady's name, may be teased about eating
ชบา | Nickname. Older people may remember it as an unlucky flower to wear; not checked in a source

## 4. OLDER NAMES: keep, but do not put them at the top for a baby

These are good, respectable names, right for adults who want one, but few new parents choose them.
Suggestion: mark them, and sort them below others with the same score.

จงกล | older
จรรยา | older
จรัส | older
จรูญ | older
จินดา | older
จันทร์ | older
จันทร์เพ็ญ | older
ชวาล | older
ดวงเดือน | older
ดวงใจ | older
ถาวร | older
ทวี | older
ทอง | older
ทองสุข | older
นวลจันทร์ | older
นิพนธ์ | older
บุญ | older
บุญชัย | older
บุญเรือง | older
บุหงา | older
บุหลัน | older
ปทุม | older
ประทีป | older
ประไพ | older
ประเสริฐ | older
ผกา | older
ผดุง | older
พิกุล | older
มณฑา | older
มาลัย | older
มาลี | older
ยุพา | older
ยุพดี | older
ลออ | older
วันเพ็ญ | older
วิเชียร | older
วิไล | older
ศรี | older
ศรีวรรณ | older
สกุณา | older
สง่า | older
สมชาย | older
สมบัติ | older
สมบูรณ์ | older
สมพงศ์ | older
สมพร | older
สมยศ | older
สมศักดิ์ | older
สมใจ | older
สร้อย | older
สายใจ | older
สุคนธ์ | older
สุมาลี | older
อำนวย | older
อำไพ | older
อุไร | older
เจริญ | older
เพ็ญศรี | older
เยาวลักษณ์ | older
เสถียร | older
เสาวคนธ์ | older
แสง | older
โกสุม | older

## 5. LINES TO CHANGE

`where | now | change to | why`

### firstNames.ts
ชัย, reading | ชัย | ไช | It repeats the spelling; every compound already uses ไช
พจนา, who | f | a | Men have it too
น้ำหนึ่ง, English | a diamond of the finest water | a flawless diamond | Old jeweller's phrase; people read "water"
สมชาย, English and Thai | every bit a man / สมเป็นชาย | a fine man / ชายที่ดีพร้อม | Reads as pressure to be manly
กนกวรรณ, Thai | ผิวพรรณงามเหมือนทอง | งามเหมือนสีทอง | See the note below; the English already says "colour of gold"
จารุวรรณ, English and Thai | golden or lovely skin / ผิวพรรณงามเหมือนทอง | lovely golden colour / งามเหมือนสีทอง | same
ทิพวรรณ, Thai | ผิวพรรณงามเหมือนนางฟ้า | งามเหมือนนางฟ้า | same
พรพรรณ, English and Thai | blessed with fine skin / พรแห่งผิวพรรณงาม | a blessing of beauty / พรแห่งความงาม | same
วรรณพร, Thai | พรแห่งผิวพรรณงาม | พรแห่งความงาม | same
วรรณวิภา, English and Thai | bright in colour / ผิวพรรณผ่องใส | bright and lovely / งามผ่องใส | same
วิไลวรรณ, English and Thai | beautiful skin / ผิวพรรณงาม | beautiful colour / สีสันงดงาม | same
ศรีวรรณ, Thai | ผิวพรรณงามเป็นสิริ | งามเป็นสิริมงคล | same
อรพรรณ, English and Thai | beautiful skin / ผิวพรรณงาม | beautiful / งดงาม | same
อรวรรณ, Thai | ผิวพรรณงาม | งดงาม | same

Note on these: วรรณ and พรรณ do mean colour as well as complexion, so nothing is wrong. But ten girls' names in a row praising skin reads badly to a modern family. Leave the word meaning of วรรณ/พรรณ ("สี ผิวพรรณ") as it is.

### find.words.th.ts
usualNote | แบ่งตามที่คนนิยมใช้ จริงๆ แล้วใครจะใช้ชื่อไหนก็ได้ | แอปแบ่งคร่าวๆ ตามที่มักใช้กัน จริงๆ แล้วใครจะใช้ชื่อไหนก็ได้ | The data file says the sorting is the app's own; say so
wishes.work | ขยันแล้วได้ผล | เรียนดี งานก้าวหน้า | Parents look for "good at school" first and cannot find it. The names behind it are already about wisdom and growth. Change the English the same way
wishes.honour | ตำแหน่งและความสำเร็จ | ความสำเร็จและคนนับถือ | "Position" sounds like office rank, odd for a baby
count | เจอ n ชื่อ ชื่อที่เข้ากับเรื่องที่เลือกที่สุดอยู่บนสุด | เจอ n ชื่อ เรียงจากชื่อที่เข้ากับเรื่องที่เลือกมากที่สุด | ที่สุด twice in one breath
noLetter | แอปเลยเอาชื่อที่ความหมายตรงขึ้นก่อน | แอปจึงเอาชื่อที่ความหมายตรงขึ้นก่อน | จึง in written text
choice, add at the end | (nothing) | ก่อนแจ้งเกิดหรือเปลี่ยนชื่อ ถามที่อำเภอหรือเขตได้ว่าชื่อนี้ใช้ได้ไหม | The law: a first name must not match or imitate the King's or Queen's name or a royally given title (ราชทินนาม), and must have no coarse word or meaning (Interior Ministry manual, opened: https://www.bora.dopa.go.th/?p=36845)

The other wishes, and "ใครก็ได้ / ผู้หญิง / ผู้ชาย" with the note that anyone may use any name, suit modern families. The gentle surname note and "ชื่อเป็นเรื่องที่ครอบครัวเลือกเอง" are good.

### finder.test.ts, KEPT_OUT: names to add (none is in the list today; this guards later additions)
ศรีนครินทร์ สังวาลย์ สินีนาฏ สิริภา สิริภาจุฑาภรณ์ เสาวภา รำไพพรรณี สุวัทนา เพชรรัตน เพชรรัตน์ พลอยไพลิน จักรี ตากสิน นวมินทร์ อดุลยเดช
These are from my own knowledge; a source for the full royal list could not be opened.

## 6. CHECKED AND FINE

- No name is the same as that of the present or recent King, Queen or their children. ภูมิภัทร, ภูริเดช, จุฑารัตน์, รัตนาวดี, นราธิป, นครินทร์, อุบล, สุทัศน์ and อาทิตย์ share a word with a royal or temple name, but are ordinary, widely used names.
- No monk's rank or title. อานนท์, เมธี, วินัย and ปัญญา are ordinary names.
- Readings: only ชัย needs a change. Names with two accepted readings (ชัยวัฒน์, เกียรติศักดิ์, พิมพ์ชนก) use a common one.
- No coarse word or sound found.
- Joined names all sound like real names. ภพธร, พิมพ์พร and รุ่งรัตน์ are rare but natural.
- The other 60 nicknames are fine for a child.

## 7. NOT CHECKED

- How many people have each name: no official figures were found. Which names are "older" is judgement.
- ราชทินนาม: there is no one list to compare against, which is why the line about asking the district office matters.
- Word meanings were judged from knowledge, not looked up again one by one in the Royal Society's dictionary.
- Taking names out leaves some words in ROOTS unused, and a test fails on that: remove those words too, then run the tests that need more than 45 names per birth day. I did not run them.

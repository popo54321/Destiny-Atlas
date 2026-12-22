// Living festivals of Europe (J101), beside the older ones in ../western.ts. Evidence:
// docs/world-2026/sections/festivals.md and gaps/festivals-places.md.
import { addDays, type YMD } from '../../../core/time/date.ts'
import { everyYear, sunDay, weekdayFrom } from '../calendars.ts'
import { b } from '../sources.ts'
import type { WorldFestivals } from '../world.ts'

/** Iceland's First Day of Summer: the first Thursday after 18 April. The month of Þorri begins 90 days before it. */
const icelandSummer = (year: number): YMD => weekdayFrom({ year, month: 4, day: 19 }, 4)
const NO_JUMP = b('Some people jump over the fire. Please don’t.', 'บางคนกระโดดข้ามกองไฟ อันตราย อย่าทำตาม')

export default {
  festivals: [
    {
      id: 'survakane',
      names: { en: 'Survakane, a branch full of wishes', th: 'ซูร์วากาเน กิ่งไม้อวยพรปีใหม่ของบัลแกเรีย', local: [{ lang: b('Bulgarian', 'บัลแกเรีย'), text: 'Сурвакане' }] },
      origins: ['bulgarian'],
      when: b('The morning of 1 January.', 'เช้าวันที่ 1 มกราคม'),
      dates: everyYear(1, 1),
      whatFor: b('Bulgarian children tap everyone in the family lightly on the back with a decorated branch and recite a wish for a good year.', 'เด็กบัลแกเรียเอากิ่งไม้ที่ตกแต่งสวยงามแตะหลังทุกคนในบ้านเบาๆ พร้อมท่องคำอวยพรปีใหม่'),
      offerings: [b('A cornel branch with popcorn, dried fruit, small breads and coins tied to it.', 'กิ่งไม้ผูกข้าวโพดคั่ว ผลไม้แห้ง ขนมปังชิ้นเล็ก และเหรียญ'), b('Sweets or small money for the children.', 'ขนมหรือเงินเล็กน้อยให้เด็กๆ')],
      whatToDo: [b('The children start with the oldest at home, then go to relatives and neighbours.', 'เด็กๆ เริ่มจากคนในบ้าน แล้วไปอวยพรญาติและเพื่อนบ้าน')],
      avoid: [b('A tap, never a hit.', 'แตะเบาๆ อย่าตี')],
      firstTime: b('Let the youngest in the house give everybody a wish, and give them a treat.', 'ให้เด็กที่สุดในบ้านอวยพรทุกคน แล้วให้ขนมเป็นรางวัล'),
      sources: [{ title: 'Survakane', by: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Survakane' }],
    },
    {
      id: 'surova',
      names: { en: 'Surova, masks for a new year', th: 'ซูโรวา ขบวนหน้ากากปีใหม่ของบัลแกเรีย', local: [{ lang: b('Bulgarian', 'บัลแกเรีย'), text: 'Сурова' }] },
      origins: ['bulgarian'],
      when: b('13 and 14 January, the new year of the old calendar.', '13 และ 14 มกราคม ซึ่งเป็นปีใหม่ของปฏิทินเก่า'),
      dates: everyYear(1, 13, 2),
      whatFor: b('In villages round Pernik, people in masks and fur light fires, tease the crowd and bring good wishes to every house.', 'ในหมู่บ้านรอบเมืองเปร์นิก คนสวมหน้ากากและชุดขนสัตว์ก่อไฟ หยอกล้อคนดู แล้วเดินอวยพรทุกบ้าน'),
      offerings: [b('A meal and small gifts laid out for the masked guests.', 'อาหารและของขวัญเล็กๆ ที่เจ้าของบ้านจัดไว้ให้คนสวมหน้ากาก')],
      whatToDo: [b('On the first night the groups meet at the fires. The next morning they walk from house to house.', 'คืนแรกมารวมกันที่กองไฟ เช้าวันต่อมาเดินไปทีละบ้าน'), b('The money they are given often goes to orphans and people in need.', 'เงินที่ได้มักเอาไปช่วยเด็กกำพร้าและคนที่ลำบาก')],
      firstTime: b('Wish a neighbour a good year out loud, and pass on something you were given.', 'อวยพรเพื่อนบ้าน แล้วส่งต่อของที่ได้มาให้คนอื่น'),
      sources: [{ title: 'Surova folk feast in Pernik region', by: 'UNESCO', year: 2015, url: 'https://ich.unesco.org/en/RL/surova-folk-feast-in-pernik-region-00968' }],
    },
    {
      id: 'thorrablot',
      names: { en: 'Þorrablót, Iceland’s midwinter feast', th: 'ทอร์ราบลอต งานเลี้ยงกลางฤดูหนาวของไอซ์แลนด์', local: [{ lang: b('Icelandic', 'ไอซ์แลนด์'), text: 'Þorrablót' }] },
      origins: ['icelandic'],
      when: b('From a Friday in late January, when the old winter month of Þorri begins. Feasts go on for about a month.', 'เริ่มวันศุกร์หนึ่งปลายเดือนมกราคม ซึ่งเป็นวันแรกของเดือนฤดูหนาวในปฏิทินเก่า จัดเลี้ยงกันต่อไปราว 1 เดือน'),
      dates: (y) => [{ start: addDays(icelandSummer(y), -90) }],
      whatFor: b('Half the winter is over. Icelanders meet to eat, make speeches and sing. Students started these feasts in 1873, after an old name in the sagas.', 'ผ่านหน้าหนาวมาครึ่งทางแล้ว ชาวไอซ์แลนด์มากินเลี้ยง กล่าวสุนทรพจน์ และร้องเพลงด้วยกัน กลุ่มนักศึกษาเริ่มจัดเมื่อ ค.ศ. 1873 โดยหยิบชื่อเก่าจากตำนานมาใช้'),
      offerings: [b('Nothing is offered. The table has cured lamb, dried fish and other foods that keep through the winter.', 'ไม่ต้องไหว้อะไร บนโต๊ะมีเนื้อแกะบ่ม ปลาแห้ง และอาหารที่เก็บไว้กินได้ทั้งหน้าหนาว')],
      whatToDo: [b('Everybody eats together, then come the speeches, poems and songs.', 'กินข้าวด้วยกัน แล้วตามด้วยสุนทรพจน์ บทกวี และเพลง')],
      firstTime: b('Invite friends for a meal in the darkest or wettest month where you live.', 'ชวนเพื่อนมากินข้าวในเดือนที่มืดหรือฝนตกหนักที่สุดของบ้านเรา'),
      sources: [{ title: 'Þorrablót', by: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/%C3%9Eorrabl%C3%B3t' }, { title: 'Bóndadagur is today', by: 'Visit Akureyri', url: 'https://visitakureyri.is/en/about-akureyri/news/bondadagur-is-today' }],
    },
    {
      id: 'march-thread',
      names: { en: 'The red and white thread of 1 March', th: 'ด้ายแดงขาวรับฤดูใบไม้ผลิ', local: [{ lang: b('Bulgarian', 'บัลแกเรีย'), text: 'Мартеница' }, { lang: b('Romanian', 'โรมาเนีย'), text: 'Mărțișor' }, { lang: b('Macedonian', 'มาซิโดเนีย'), text: 'Мартинка' }] },
      origins: ['bulgarian', 'romanian', 'north-macedonian'],
      when: b('1 March, until you see the first sign of spring.', '1 มีนาคม ใส่ไปจนเห็นสัญญาณแรกของฤดูใบไม้ผลิ'),
      dates: everyYear(3, 1),
      whatFor: b('People in Bulgaria, Romania, Moldova and North Macedonia wear a thread of red and white for a safe way from winter into spring.', 'คนบัลแกเรีย โรมาเนีย มอลโดวา และมาซิโดเนียเหนือใส่ด้ายแดงสลับขาว ขอให้ผ่านจากหน้าหนาวไปฤดูใบไม้ผลิได้ราบรื่น'),
      offerings: [b('No offering. The thread is a present.', 'ไม่ต้องไหว้อะไร ด้ายเป็นของขวัญที่ให้กัน')],
      whatToDo: [b('Make or buy threads and give them to family and friends.', 'ทำเองหรือซื้อมาให้ครอบครัวและเพื่อน'), b('Untie yours when you see the first tree in blossom, a swallow or a stork.', 'แก้ด้ายออกตอนเห็นต้นไม้ออกดอกต้นแรก นกนางแอ่น หรือนกกระสา')],
      firstTime: b('Twist red and white thread together and tie it on a friend’s wrist.', 'ฟั่นด้ายแดงกับด้ายขาวเข้าด้วยกัน แล้วผูกข้อมือให้เพื่อน'),
      sources: [{ title: 'Cultural practices associated to the 1st of March', by: 'UNESCO', year: 2017, url: 'https://ich.unesco.org/en/RL/cultural-practices-associated-to-the-1st-of-march-01287' }],
    },
    {
      id: 'iceland-summer',
      names: { en: 'First Day of Summer in Iceland', th: 'วันแรกของฤดูร้อนไอซ์แลนด์', local: [{ lang: b('Icelandic', 'ไอซ์แลนด์'), text: 'Sumardagurinn fyrsti' }] },
      origins: ['icelandic'],
      when: b('The first Thursday after 18 April.', 'วันพฤหัสบดีแรกหลัง 18 เมษายน'),
      dates: (y) => [{ start: icelandSummer(y) }],
      whatFor: b('Summer begins by the old Icelandic calendar, however cold it is outside. If the night before freezes, the summer will be a good one.', 'ปฏิทินเก่าของไอซ์แลนด์ถือว่าฤดูร้อนเริ่มวันนี้ ถึงข้างนอกจะยังหนาว ถ้าคืนก่อนหน้าน้ำแข็งเกาะ เชื่อกันว่าหน้าร้อนปีนั้นจะดี'),
      offerings: [b('No offering. Some children get a summer present.', 'ไม่ต้องไหว้อะไร เด็กบางบ้านได้ของขวัญรับหน้าร้อน')],
      whatToDo: [b('The night before, people leave a bowl of water outside and look for ice in the morning.', 'คืนก่อนหน้าวางชามน้ำไว้นอกบ้าน แล้วตอนเช้ามาดูว่าเป็นน้ำแข็งไหม'), b('There are parades and parties in the towns.', 'ในเมืองมีขบวนแห่และงานรื่นเริง')],
      firstTime: b('Put a bowl of water by the window and decide what you want from the next season.', 'วางชามน้ำไว้ริมหน้าต่าง แล้วคิดว่าอยากทำอะไรในฤดูต่อไป'),
      sources: [{ title: 'First Day of Summer', by: 'Visit Reykjavík', url: 'https://visitreykjavik.is/index.php/summer-reykjavik/first-day-summer' }],
    },
    {
      id: 'rasos',
      names: { en: 'Rasos, Lithuania’s night of dew', th: 'ราซอส คืนน้ำค้างกลางฤดูร้อนของลิทัวเนีย', local: [{ lang: b('Lithuanian', 'ลิทัวเนีย'), text: 'Rasos' }] },
      origins: ['lithuanian'],
      when: b('The shortest night, from the evening of 20 or 21 June. Some towns hold it on the 23rd.', 'คืนที่สั้นที่สุดของปี เริ่มค่ำวันที่ 20 หรือ 21 มิถุนายน บางเมืองจัดวันที่ 23'),
      dates: (y) => {
        const start = sunDay(y, '夏至', 3)
        return [{ start, end: addDays(start, 1) }]
      },
      whatFor: b('An old Baltic feast of the Sun, still kept by Lithuanians and by Romuva, the living Baltic religion. Heavy dew in the morning was a sign of a good harvest.', 'งานฉลองดวงอาทิตย์เก่าแก่ของชาวบอลติก ชาวลิทัวเนียและผู้นับถือโรมูวา ศาสนาดั้งเดิมที่ยังมีอยู่ ยังจัดกันทุกปี ถ้าเช้าวันนั้นน้ำค้างแรง ถือว่าจะเก็บเกี่ยวได้ดี'),
      offerings: [b('Wreaths of wild flowers, songs and a bonfire.', 'พวงดอกไม้ป่า เสียงเพลง และกองไฟ')],
      whatToDo: [b('People weave wreaths, sing round the fire all night and wash their faces in the dew at dawn.', 'สานพวงดอกไม้ ร้องเพลงรอบกองไฟทั้งคืน แล้วล้างหน้าด้วยน้ำค้างตอนฟ้าสาง')],
      avoid: [NO_JUMP, b('Don’t swim alone at night.', 'อย่าว่ายน้ำคนเดียวตอนกลางคืน')],
      firstTime: b('Get up early enough to touch the dew.', 'ตื่นเช้าพอที่จะได้แตะน้ำค้าง'),
      sources: [{ title: 'The magic of Rasos, the Lithuanian summer solstice', by: 'LRT', year: 2025, url: 'https://www.lrt.lt/en/news-in-english/19/2597000/the-magic-of-rasos-lithuanian-summer-solstice' }],
    },
    {
      id: 'ligo',
      names: { en: 'Līgo, Latvia’s midsummer night', th: 'ลีกัว คืนกลางฤดูร้อนของลัตเวีย', local: [{ lang: b('Latvian', 'ลัตเวีย'), text: 'Līgo, Jāņi' }] },
      origins: ['latvian'],
      when: b('The night of 23 June, until the Sun is up on the 24th.', 'คืนวันที่ 23 มิถุนายน จนพระอาทิตย์ขึ้นวันที่ 24'),
      dates: everyYear(6, 23, 2),
      whatFor: b('Latvians leave the towns and stay awake together through one of the shortest nights of the year.', 'ชาวลัตเวียออกจากเมืองไปอยู่กลางธรรมชาติ และอยู่ด้วยกันทั้งคืนในคืนที่สั้นที่สุดช่วงหนึ่งของปี'),
      offerings: [b('Home-made cheese with caraway seeds, and beer.', 'ชีสทำเองใส่เมล็ดเทียนตากบ และเบียร์')],
      whatToDo: [b('Women wear wreaths of flowers and men wreaths of oak leaves.', 'ผู้หญิงสวมมงกุฎดอกไม้ ผู้ชายสวมมงกุฎใบโอ๊ก'), b('Birch and oak branches go up on the house, and the songs last all night.', 'เอากิ่งเบิร์ชและโอ๊กมาประดับบ้าน แล้วร้องเพลงกันทั้งคืน'), b('Walking through the dew at dawn is said to bring money.', 'เชื่อกันว่าเดินย่ำน้ำค้างตอนเช้ามืดแล้วเงินจะเข้า')],
      avoid: [NO_JUMP],
      firstTime: b('Stay up with friends to see one sunrise.', 'อยู่กับเพื่อนรอดูพระอาทิตย์ขึ้นสักคืน'),
      sources: [{ title: 'Summer solstice celebrations', by: 'Latvia Travel', url: 'https://www.latvia.travel/en/summer-solstice-celebrations' }],
    },
    {
      id: 'lughnasadh',
      names: { en: 'Lughnasadh, the first harvest', th: 'ลูนาซา เทศกาลเก็บเกี่ยวแรกของไอริช', local: [{ lang: b('Irish', 'ไอริช'), text: 'Lúnasa' }] },
      origins: ['irish', 'scottish', 'manx'],
      when: b('1 August. Some places keep the nearest Sunday.', '1 สิงหาคม บางแห่งจัดวันอาทิตย์ที่ใกล้ที่สุด'),
      dates: everyYear(8, 1),
      whatFor: b('The first grain and berries are in, and the hungry weeks are over. It is named after the god Lugh, who held games for his foster mother Tailtiu. Old Irish texts name the day, but not the rites.', 'ได้ข้าวและเบอร์รี่ชุดแรกของปี ช่วงที่อาหารร่อยหรอผ่านไปแล้ว ชื่อมาจากเทพลูก ผู้จัดการแข่งขันให้ทัลทูแม่บุญธรรม ตำราเก่าของไอริชบอกชื่อวันไว้ แต่ไม่ได้บอกว่าทำพิธีอะไร'),
      offerings: [b('Fresh bread from the new flour, and a basket of berries.', 'ขนมปังอบใหม่จากแป้งชุดแรก และเบอร์รี่เต็มตะกร้า')],
      whatToDo: [b('People meet at fairs, play games and dance.', 'ไปงานออกร้าน แข่งกีฬา และเต้นรำ'), b('A small doll is made from the last stalks of grain.', 'ทำตุ๊กตาตัวเล็กจากรวงข้าวชุดสุดท้าย')],
      firstTime: b('Buy the first fruit of the season and bake or cook something with it.', 'ซื้อผลไม้ชุดแรกของฤดูมาทำขนมหรืออาหารสักอย่าง'),
      sources: [{ title: 'The joys of Lúnasa', by: 'RTÉ Brainstorm', year: 2019, url: 'https://www.rte.ie/brainstorm/2019/0731/1066240-the-joys-of-lunasa' }, { title: 'The Wooing of Emer', by: 'translated by Kuno Meyer', url: 'https://www.maryjones.us/ctexts/emer.html' }],
    },
    {
      id: 'harvest-wreath',
      names: { en: 'The harvest wreath', th: 'พวงมาลัยรวงข้าวของโปแลนด์และเพื่อนบ้าน', local: [{ lang: b('Polish', 'โปแลนด์'), text: 'Dożynki' }, { lang: b('Ukrainian', 'ยูเครน'), text: 'Обжинки' }] },
      origins: ['polish', 'ukrainian', 'slavic'],
      when: b('Late August or September. Each village picks its own day once the grain is in.', 'ปลายสิงหาคมหรือกันยายน แต่ละหมู่บ้านเลือกวันเองหลังเกี่ยวข้าวเสร็จ'),
      about: { from: [8, 20], to: [9, 30], says: b('Late August or September', 'ปลายสิงหาคมหรือกันยายน') },
      dates: () => [],
      whatFor: b('The last of the grain is in. In Poland, the Czech lands, Slovakia, Ukraine and Belarus the last stalks are woven into a wreath, and its seeds go into next year’s first sowing for luck.', 'เกี่ยวข้าวหมดแล้ว ชาวโปแลนด์ เช็ก สโลวัก ยูเครน และเบลารุสเอารวงสุดท้ายมาสานเป็นพวงมาลัย แล้วเก็บเมล็ดไว้หว่านเป็นชุดแรกของปีหน้าเพื่อให้โชคดี'),
      offerings: [b('Bread from the new flour, given to the host.', 'ขนมปังจากแป้งใหม่ มอบให้เจ้าของงาน')],
      whatToDo: [b('The wreath is carried from the field with songs, and a feast and dancing follow.', 'แห่พวงมาลัยจากทุ่งพร้อมร้องเพลง แล้วกินเลี้ยงและเต้นรำ')],
      firstTime: b('Keep a few seeds from something you ate, and plant them next season.', 'เก็บเมล็ดจากของที่กินไว้สักหน่อย แล้วปลูกในฤดูหน้า'),
      sources: [{ title: 'Dożynki: Poland celebrating the harvest', by: '3 Seas Europe', url: 'https://3seaseurope.com/dozynki-poland-celebrating-harvest/' }, { title: 'Dożynki', by: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Do%C5%BCynki' }],
    },
  ],
} satisfies WorldFestivals

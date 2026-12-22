// Festivals of Tibet, Mongolia, the Kazakh and Kyrgyz steppe, the Volga and Siberia (J101). Evidence:
// docs/world-2026/sections/festivals.md and gaps/festivals-places.md.
import { addDays } from '../../../core/time/date.ts'
import { everyYear, lunarNewYear, tibetanFullMoon } from '../calendars.ts'
import { b } from '../sources.ts'
import type { WorldFestivals } from '../world.ts'

const JANSON = { title: 'Tibetan calendar mathematics', by: 'Svante Janson', year: 2014, url: 'https://arxiv.org/abs/1401.6285' }

export default {
  festivals: [
    {
      id: 'losar',
      names: { en: 'Losar, the Tibetan New Year', th: 'โลซาร์ ปีใหม่ทิเบต', local: [{ lang: b('Tibetan', 'ทิเบต'), text: 'ལོ་གསར' }] },
      origins: ['tibetan'],
      when: b('The first day of the Tibetan year, in February or early March. Ladakh, Bhutan and some other places keep their own dates.', 'วันแรกของปีทิเบต ตรงกับกุมภาพันธ์หรือต้นมีนาคม ลาดักห์ ภูฏาน และบางพื้นที่ใช้วันของตัวเอง'),
      dates: (y) => [{ start: lunarNewYear('phugpa', y) }],
      whatFor: b('A clean start. People pray before dawn, greet their teachers and family, and put up new prayer flags.', 'เริ่มปีใหม่ให้สะอาดทั้งบ้านและใจ คนตื่นมาสวดมนต์ก่อนฟ้าสาง ไปอวยพรครูและครอบครัว แล้วขึงธงมนต์ผืนใหม่'),
      offerings: [b('Each family dresses the altar at home and makes its own offerings there.', 'แต่ละบ้านจัดหิ้งพระและของไหว้ตามแบบของครอบครัว')],
      whatToDo: [b('On the first day families stay together and greet their teachers.', 'วันแรกอยู่กับครอบครัวและไปอวยพรครู'), b('On the third day people hang new prayer flags.', 'วันที่ 3 ขึงธงมนต์ผืนใหม่')],
      firstTime: b('Clean one room the day before, then greet people with “Tashi Delek”, good luck.', 'วันก่อนหน้าทำความสะอาดสักห้อง พอถึงวันก็ทักกันว่า “ตาชิเดเล” แปลว่าขอให้โชคดี'),
      sources: [{ title: 'What Losar, New Year, means to the Tibetans and the Himalayan community', by: 'International Campaign for Tibet', year: 2019, url: 'https://weblog.savetibet.org/2019/02/what-losar-new-year-means-to-the-tibetans-and-the-himalayan-community/' }, JANSON],
    },
    {
      id: 'tsagaan-sar',
      names: { en: 'Tsagaan Sar, the Mongolian New Year', th: 'ซากานซาร์ ปีใหม่มองโกเลีย', local: [{ lang: b('Mongolian', 'มองโกเลีย'), text: 'Цагаан сар' }] },
      origins: ['mongolian'],
      when: b('Three days from the first day of Mongolia’s lunar year, in February or at the end of January. The government confirms the date, and it can move by a day.', '3 วันแรกของปีจันทรคติมองโกเลีย ตรงกับกุมภาพันธ์หรือปลายมกราคม รัฐบาลเป็นคนยืนยันวันที่ อาจเลื่อนได้ 1 วัน'),
      dates: (y) => {
        const start = lunarNewYear('mongolian', y)
        return [{ start, end: addDays(start, 2) }]
      },
      whatFor: b('The name means White Month. Families visit their oldest relatives first and wish each other a good year.', 'ชื่อแปลว่าเดือนสีขาว ครอบครัวไปหาญาติที่อายุมากที่สุดก่อน แล้วอวยพรปีใหม่กัน'),
      offerings: [b('White foods made from milk, and steamed dumplings (buuz) for every guest.', 'อาหารสีขาวที่ทำจากนม และซาลาเปานึ่งแบบมองโกเลียที่เรียกว่าบูซ ไว้รับแขกทุกคน')],
      whatToDo: [b('The younger person holds the older one’s forearms from below when they greet.', 'ตอนทักทาย คนอายุน้อยกว่าประคองแขนคนอายุมากกว่าจากด้านล่าง'), b('People go from home to home, eldest first.', 'เดินสายไปทีละบ้าน เริ่มจากผู้อาวุโสที่สุด')],
      avoid: [b('Keep a visit short: your host has many more guests to feed.', 'อย่าอยู่นาน เพราะเจ้าของบ้านยังมีแขกอีกหลายชุด')],
      firstTime: b('Visit or call the oldest person in your family before anyone else.', 'ไปหาหรือโทรหาคนที่อายุมากที่สุดในครอบครัวก่อนใคร'),
      sources: [{ title: 'How Mongolia celebrates Tsagaan Sar, Lunar New Year', by: 'Qazinform', url: 'https://qazinform.com/news/how-mongolia-celebrates-tsagaan-sar-lunar-new-year-198c24' }, { title: 'Tsagaan Sar', by: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Tsagaan_Sar' }, JANSON],
    },
    {
      id: 'nauryz',
      names: { en: 'Nauryz and Nooruz, new year on the steppe', th: 'นาวรึซ ปีใหม่ฤดูใบไม้ผลิของชาวคาซัคและคีร์กีซ', local: [{ lang: b('Kazakh', 'คาซัค'), text: 'Наурыз' }, { lang: b('Kyrgyz', 'คีร์กีซ'), text: 'Нооруз' }] },
      origins: ['kazakh', 'kyrgyz'],
      when: b('21 March. Kazakhstan keeps three days, 21 to 23 March, and Kazakhs in Mongolia greet the sunrise on the 22nd.', '21 มีนาคม คาซัคสถานฉลอง 3 วันถึง 23 มีนาคม ส่วนชาวคาซัคในมองโกเลียตื่นมารับพระอาทิตย์ขึ้นวันที่ 22'),
      dates: everyYear(3, 21),
      whatFor: b('Spring has come and the year is new. People settle debts and quarrels so that nothing bad is carried over.', 'ฤดูใบไม้ผลิมาแล้วและขึ้นปีใหม่ คนเคลียร์หนี้และคืนดีกัน เรื่องค้างใจจะได้ไม่ข้ามปี'),
      offerings: [b('A shared soup, nauryz koje, cooked in a big pot.', 'ซุปหม้อใหญ่ที่เรียกว่านาวรึซโคเฌ ทำแล้วแบ่งกันกิน'), b('Bowls filled with yogurt, milk or spring water, for plenty.', 'ชามใส่โยเกิร์ต นม หรือน้ำจากตาน้ำให้เต็ม แทนความอุดมสมบูรณ์')],
      whatToDo: [b('Two candles are lit, for happiness and plenty.', 'จุดเทียน 2 เล่ม แทนความสุขและความอุดมสมบูรณ์'), b('There are games, wrestling, music and dancing.', 'มีการละเล่น มวยปล้ำ ดนตรี และเต้นรำ')],
      firstTime: b('Make up with somebody, or pay back something you owe.', 'คืนดีกับใครสักคน หรือคืนของที่ยืมมา'),
      sources: [{ title: 'Nawrouz, Novruz, Nowrouz, Nauryz, Nooruz, Navruz, Nevruz', by: 'UNESCO', year: 2024, url: 'https://ich.unesco.org/en/RL/nawrouz-novruz-nowrouz-nowrouz-nawrouz-nauryz-nooruz-nowruz-navruz-nevruz-nowruz-navruz-02097' }],
    },
    {
      id: 'saga-dawa',
      names: { en: 'Saga Dawa, Tibet’s month of good deeds', th: 'ซากาดาวา เดือนบุญของทิเบต', local: [{ lang: b('Tibetan', 'ทิเบต'), text: 'ས་ག་ཟླ་བ' }] },
      origins: ['tibetan'],
      when: b('The fourth Tibetan month. The day shown is its full moon, the holiest day, in late May or June.', 'เดือน 4 ของทิเบต วันที่ที่แสดงคือวันเพ็ญ ซึ่งสำคัญที่สุด อยู่ในปลายพฤษภาคมหรือมิถุนายน'),
      dates: (y) => [{ start: tibetanFullMoon(y, 4) }],
      whatFor: b('Tibetan Buddhists remember the Buddha’s birth, awakening and passing on this full moon, as Thais do on Visakha Bucha. They say that the good and the harm people do in this month count many times over.', 'ชาวพุทธทิเบตระลึกถึงวันประสูติ ตรัสรู้ และปรินิพพานของพระพุทธเจ้าในวันเพ็ญนี้ แบบเดียวกับวันวิสาขบูชา เชื่อกันว่าทั้งบุญและบาปที่ทำในเดือนนี้ให้ผลมากกว่าปกติหลายเท่า'),
      offerings: [b('Butter lamps, and gifts to monasteries and to people in need.', 'ตะเกียงเนย ปัจจัยถวายวัด และของช่วยคนที่ลำบาก')],
      whatToDo: [b('People walk round holy places clockwise, say prayers and give to others.', 'เดินเวียนขวารอบสถานที่ศักดิ์สิทธิ์ สวดมนต์ และทำทาน')],
      avoid: [b('Don’t buy animals to set free. It pays people to catch more of them.', 'อย่าซื้อสัตว์มาปล่อย เพราะทำให้มีคนไปจับมาขายเพิ่ม')],
      firstTime: b('Do one generous thing that day, and don’t tell anybody.', 'ทำดีกับใครสักเรื่องในวันนั้น โดยไม่ต้องบอกใคร'),
      sources: [{ title: 'Saga Dawa', by: 'Samye Institute', url: 'https://samyeinstitute.org/wiki/saga-dawa' }, { title: 'Saga Dawa', by: 'Tibet House US', url: 'https://thus.org/?p=81582' }, JANSON],
    },
    {
      id: 'sabantuy',
      names: { en: 'Sabantuy, the plough feast', th: 'ซาบันตุย เทศกาลคันไถ', local: [{ lang: b('Tatar', 'ตาตาร์'), text: 'Сабантуй' }] },
      origins: ['tatar'],
      when: b('June to early July. Villages go first and the city of Kazan last, and each place picks its own day.', 'มิถุนายนถึงต้นกรกฎาคม หมู่บ้านจัดก่อน เมืองคาซานจัดท้ายสุด แต่ละที่เลือกวันเอง'),
      about: { from: [6, 7], to: [7, 5], says: b('June to early July', 'มิถุนายนถึงต้นกรกฎาคม') },
      dates: () => [],
      whatFor: b('The spring work in the fields is done, so Tatars and Bashkirs on the Volga rest and play. The name means the feast of the plough.', 'งานในไร่ช่วงฤดูใบไม้ผลิเสร็จแล้ว ชาวตาตาร์และชาวบัชคีร์แถบแม่น้ำวอลกาก็ได้พักและเล่นสนุกกัน ชื่อแปลว่างานเลี้ยงของคันไถ'),
      offerings: [b('No worship is needed. Tables hold meat pies, honey cakes (chak-chak) and tea.', 'ไม่ต้องไหว้อะไร บนโต๊ะมีพายเนื้อ ขนมน้ำผึ้งที่เรียกว่าชักชัก และชา')],
      whatToDo: [b('Belt wrestling is the main contest. Winners take home towels embroidered by local families.', 'การแข่งหลักคือมวยปล้ำจับผ้าคาดเอว คนชนะได้ผ้าปักที่ครอบครัวในหมู่บ้านทำมาให้'), b('There are horse races, and silly games such as sack fights on a log.', 'มีแข่งม้า และเกมสนุกๆ เช่น นั่งบนท่อนไม้แล้วเอากระสอบตีกัน')],
      firstTime: b('Finish one long job, then play a silly game with your neighbours.', 'ทำงานที่ค้างนานให้เสร็จสักอย่าง แล้วชวนเพื่อนบ้านเล่นเกม'),
      sources: [{ title: 'What is ‘Sabantuy’ and why is it celebrated all over Russia?', by: 'Gateway to Russia', url: 'https://www.gw2ru.com/travel/1080-sabantuy-tatar-holiday' }, { title: 'Sabantuy', by: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Sabantuy' }],
    },
    {
      id: 'yhyakh',
      names: { en: 'Yhyakh, new year in midsummer', th: 'อือฮือัค ปีใหม่กลางฤดูร้อนของชาวซาฮา', local: [{ lang: b('Sakha', 'ซาฮา'), text: 'Ыһыах' }] },
      origins: ['sakha'],
      when: b('21 June. The biggest gathering, near Yakutsk, is on a weekend soon after.', '21 มิถุนายน งานใหญ่ที่สุดใกล้เมืองยาคุตสค์จัดในวันเสาร์อาทิตย์หลังจากนั้นไม่นาน'),
      dates: everyYear(6, 21),
      whatFor: b('The Sakha of north-eastern Siberia thank the spirits of the sky for bringing them through the winter, and ask for a good year.', 'ชาวซาฮาในไซบีเรียตะวันออกเฉียงเหนือขอบคุณเทพแห่งท้องฟ้าที่ให้ผ่านหน้าหนาวมาได้ และขอให้ปีใหม่เป็นปีที่ดี'),
      offerings: [b('Kumis, fermented mare’s milk. A ritual specialist offers it, not the guests.', 'คูมิส นมม้าหมัก ผู้ประกอบพิธีเป็นคนถวาย แขกไม่ต้องทำ'), b('Pancakes with cream, and berries, to share.', 'แพนเค้กกับครีมและเบอร์รี่ แบ่งกันกิน')],
      whatToDo: [b('People dance in a great ring, singing.', 'จับมือเต้นรำเป็นวงใหญ่พร้อมร้องเพลง'), b('At dawn everybody greets the Sun together.', 'ตอนฟ้าสางทุกคนต้อนรับดวงอาทิตย์พร้อมกัน')],
      avoid: [b('Leave the blessing and the offering to the Sakha specialist.', 'คำอวยพรและการถวายเป็นหน้าที่ของผู้ประกอบพิธีชาวซาฮา อย่าทำเลียนแบบ')],
      firstTime: b('Get up for one sunrise and be thankful for what you came through this year.', 'ตื่นมาดูพระอาทิตย์ขึ้นสักวัน แล้วขอบคุณที่ผ่านเรื่องยากๆ ของปีนี้มาได้'),
      sources: [{ title: 'The Ysyakh festival', by: 'University of Aberdeen', url: 'https://abdn.ac.uk/ysyakh/themes/the-ysyakh-festival' }, { title: 'What is Yhyakh?', by: 'Atlas Obscura', url: 'https://www.atlasobscura.com/articles/what-is-yhyakh' }],
    },
    {
      id: 'naadam',
      names: { en: 'Naadam, Mongolia’s summer games', th: 'นาดัม เทศกาลกีฬาหน้าร้อนของมองโกเลีย', local: [{ lang: b('Mongolian', 'มองโกเลีย'), text: 'Наадам' }] },
      origins: ['mongolian'],
      when: b('11 to 13 July.', '11 ถึง 13 กรกฎาคม'),
      dates: everyYear(7, 11, 3),
      whatFor: b('A summer festival of wrestling, horse racing and archery. All three sports are in a Mongol book of the 13th century.', 'เทศกาลหน้าร้อนที่แข่งมวยปล้ำ แข่งม้า และยิงธนู กีฬาทั้งสามอย่างมีในหนังสือของชาวมองโกลตั้งแต่ศตวรรษที่ 13'),
      offerings: [b('Nothing is offered. People eat khuushuur, fried meat pasties, and drink fermented mare’s milk.', 'ไม่ต้องไหว้อะไร คนกินคูชูร์ แป้งทอดไส้เนื้อ และดื่มนมม้าหมัก')],
      whatToDo: [b('People dress up, watch the contests and meet friends from far away.', 'แต่งตัวสวย ดูการแข่งขัน และพบเพื่อนที่อยู่ไกล')],
      avoid: [b('Stay well back from the horses’ path.', 'อย่ายืนใกล้ทางวิ่งของม้า')],
      firstTime: b('Watch a match with friends and cheer for the loser too.', 'ดูกีฬากับเพื่อนสักนัด แล้วเชียร์ฝ่ายแพ้ด้วย'),
      sources: [{ title: 'Naadam, Mongolian traditional festival', by: 'UNESCO', year: 2010, url: 'https://ich.unesco.org/en/RL/naadam-mongolian-traditional-festival-00395' }],
    },
  ],
} satisfies WorldFestivals

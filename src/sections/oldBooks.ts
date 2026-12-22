// The old books and pages behind the dreams and signs of the rest of the world (J104), each with the place and
// time to show beside a line from it. Most lines were found again in the book's own text on 22 December
// 2026; docs/world-2026/sections/dreams-signs.md part 8 and gaps/charms-signs-dreams.md say more of each.
// Only the world files import this, so it is fetched with them.
import type { Both, Source } from './content.types.ts'

export interface OldBook {
  source: Source
  /** Place and time: "Kentucky, 1920". */
  where?: Both
}
const book = (title: string, by: string, url: string, en?: string, th?: string, year?: number): OldBook => ({ source: { title, by, url, ...(year ? { year } : {}) }, ...(en && th ? { where: { en, th } } : {}) })

export const BOOKS = {
  artemidorus: book('Oneirocritica (The Interpretation of Dreams)', 'Artemidorus of Daldis, Greek text from First1KGreek', 'https://github.com/OpenGreekAndLatin/First1KGreek/tree/master/data/tlg0553', '2nd century AD', 'ราว 1,800 ปีก่อน'),
  assyria: book('The Interpretation of Dreams in the Ancient Near East', 'A. Leo Oppenheim', 'https://archive.org/details/Oppenheim1956AssyrianDreamBook', 'Assyrian clay tablets, 7th century BC', 'แผ่นดินเหนียวของชาวอัสซีเรีย ราว 2,600 ปีก่อน', 1956),
  jena: book('Demotic dream book, Papyrus Jena 1209', 'G. Vittmann (translator), Attalus', 'https://www.attalus.org/egypt/dreambook.html', '4th or 3rd century BC', 'ราว 2,300 ปีก่อน'),
  beatty: book('Papyrus Chester Beatty III, the oldest known dream book', 'Lifo', 'https://en.lifo.gr/2025/08/01/if-a-person-sees-himself-dead-in-his-sleep-it-means-that-he-will-live-to-a-ripe-old-age/', 'about 1250 BC', 'ราว 3,200 ปีก่อน', 2025),
  britishMuseum: book('The Dream Book (Papyrus Chester Beatty III)', 'British Museum, Google Arts & Culture', 'https://artsandculture.google.com/asset/the-dream-book/MwFiHsBS2T_Qug', 'about 1250 BC', 'ราว 3,200 ปีก่อน'),
  burman: book('The Burman: His Life and Notions', 'Shway Yoe (J. G. Scott)', 'https://archive.org/details/TheBurmanHisLifeAndNotions', '1880s', 'ราว 140 ปีก่อน', 1882),
  malay: book('Malay Magic', 'W. W. Skeat', 'https://archive.org/details/malaymagicbeingi00skeauoft', '1900', 'ค.ศ. 1900', 1900),
  thurston: book('Omens and Superstitions of Southern India', 'Edgar Thurston', 'https://archive.org/details/b24855005', '1912', 'ค.ศ. 1912', 1912),
  lawson: book('Modern Greek Folklore and Ancient Greek Religion', 'J. C. Lawson', 'https://archive.org/details/modern-greek-folklore', '1910', 'ค.ศ. 1910', 1910),
  abbott: book('Macedonian Folklore', 'G. F. Abbott', 'https://archive.org/details/macedonianfolklo00abbouoft', 'Macedonia, 1903', 'แคว้นมาซิโดเนีย ค.ศ. 1903', 1903),
  gura: book('Вода и огонь в славянской символике сновидений (Water and fire in Slavic dreams)', 'Alexander Gura, Antropologicheskij forum 56', 'https://anthropologie.eusp.org/journal/article/download/85/82/313', undefined, undefined, 2023),
  dal: book('Пословицы русского народа: Суеверия, приметы (Proverbs of the Russian People: superstitions and signs)', 'Vladimir Dal, Wikisource', 'https://ru.wikisource.org/wiki/%D0%9F%D0%BE%D1%81%D0%BB%D0%BE%D0%B2%D0%B8%D1%86%D1%8B_%D1%80%D1%83%D1%81%D1%81%D0%BA%D0%BE%D0%B3%D0%BE_%D0%BD%D0%B0%D1%80%D0%BE%D0%B4%D0%B0_(%D0%94%D0%B0%D0%BB%D1%8C)/%D0%A1%D1%83%D0%B5%D0%B2%D0%B5%D1%80%D0%B8%D1%8F_%E2%80%94_%D0%9F%D1%80%D0%B8%D0%BC%D0%B5%D1%82%D1%8B', '19th century', 'ศตวรรษที่ 19', 1862),
  russia: book('Russian traditions and superstitions', 'Wikipedia', 'https://en.wikipedia.org/wiki/Russian_traditions_and_superstitions', 'today', 'ปัจจุบัน'),
  paris: book('La clef des songes (The key to dreams)', 'Ebbark', 'https://archive.org/details/laclefdessongeso00ebba', 'a Paris booklet, 1867', 'หนังสือเล่มเล็กจากปารีส ค.ศ. 1867', 1867),
  wilde: book('Ancient Legends, Mystic Charms, and Superstitions of Ireland', 'Lady Wilde', 'https://archive.org/details/ancientlegendsmy00wild', '19th century', 'ศตวรรษที่ 19'),
  wales: book('Cambrian Superstitions', 'William Howells', 'https://archive.org/details/b33292048', '1831', 'ค.ศ. 1831', 1831),
  boston: book('The Mystic Oracle', 'Boston', 'https://archive.org/details/mysticoracle00bost', 'Boston, 1894', 'บอสตัน ค.ศ. 1894', 1894),
  bergen: book('Current Superstitions, Collected from the Oral Tradition of English Speaking Folk', 'Fanny D. Bergen', 'https://www.gutenberg.org/ebooks/18992', 'North America, 1896', 'อเมริกาเหนือ ค.ศ. 1896', 1896),
  kentucky: book('Kentucky Superstitions', 'D. L. Thomas and L. B. Thomas', 'https://archive.org/details/kentuckysupersti00thomuoft', 'Kentucky, 1920', 'รัฐเคนทักกี ค.ศ. 1920', 1920),
  fogel: book('Beliefs and Superstitions of the Pennsylvania Germans', 'E. M. Fogel', 'https://archive.org/details/beliefssuperstit00foge', 'Pennsylvania Dutch, 1915', 'ชาวเพนซิลเวเนียดัตช์ ค.ศ. 1915', 1915),
  newMexico: book('New-Mexican Spanish Folk-Lore', 'Aurelio M. Espinosa', 'https://archive.org/details/jstor-534325', 'Spanish-speaking New Mexico, 1910', 'คนพูดสเปนในรัฐนิวเม็กซิโก ค.ศ. 1910', 1910),
  toor: book('A Treasury of Mexican Folkways', 'Frances Toor', 'https://archive.org/details/in.ernet.dli.2015.1349', 'Chan Kom, Yucatán, 1930s', 'หมู่บ้านจันกอม คาบสมุทรยูคาทาน ราว 90 ปีก่อน', 1947),
  bolivia: book('Mitos, supersticiones y supervivencias populares de Bolivia', 'M. Rigoberto Paredes', 'https://archive.org/details/mitossupersticio00pareuoft', '1920', 'ค.ศ. 1920', 1920),
  ayacucho: book('Dreams, Memory, and War', 'Arianna Cecconi', 'https://corsi.unibo.it/laurea/ScienzeAntropologiche/bacheca/seminari-di-americanistica-ricerca-di-campo-ciclo-2021/dreams-memory-and-war.pdf/@@download/file/Dreams%20Memory%20and%20War.pdf', 'two villages in Ayacucho', 'สองหมู่บ้านในแคว้นอายากูโช'),
  suriname: book('Suriname Folk-Lore', 'M. J. and F. S. Herskovits', 'https://www.dbnl.org/tekst/hers005suri01_01/hers005suri01_01_0177.php', 'one Creole person’s list, 1936', 'รายการของชาวครีโอลคนหนึ่ง ค.ศ. 1936', 1936),
  lamba: book('The Lambas of Northern Rhodesia', 'C. M. Doke', 'https://archive.org/details/in.ernet.dli.2015.283446', '1931', 'ค.ศ. 1931', 1931),
  ila: book('The Ila-Speaking Peoples of Northern Rhodesia, volume 2', 'E. W. Smith and A. M. Dale', 'https://archive.org/details/ilaspeakingpeopl02smituoft', '1920', 'ค.ศ. 1920', 1920),
  talbot: book('In the Shadow of the Bush', 'P. A. Talbot', 'https://archive.org/details/inshadowofbush00perc', '1912', 'ค.ศ. 1912', 1912),
  visayas: book('Philippine (Visayan) Superstitions', 'Journal of American Folklore', 'https://archive.org/details/jstor-534567', 'the Visayas, 1906', 'หมู่เกาะวิซายัส ค.ศ. 1906', 1906),
  demetrio: book('Towards a Classification of Bisayan Folk Beliefs and Customs', 'Francisco Demetrio, Asian Ethnology', 'https://asianethnology.org/article/148151-towards-a-classification-of-bisayan-folk-beliefs-and-customs.pdf', 'the Visayas, about 1936', 'หมู่เกาะวิซายัส ราว 90 ปีก่อน'),
  hawaii: book('Fornander Collection of Hawaiian Antiquities and Folk-Lore, volume 3 (S. N. Haleʻole on the priesthood)', 'Project Gutenberg', 'https://www.gutenberg.org/ebooks/74570', 'a Hawaiian writer, 1862', 'นักเขียนชาวฮาวาย ค.ศ. 1862'),
  donaldson: book('The Wild Rue', 'Bess Allen Donaldson', 'https://archive.org/details/in.ernet.dli.2015.217783', '1930s', 'ราว 90 ปีก่อน', 1938),
  iranica: book('Divination', 'Mahmoud Omidsalar, Encyclopaedia Iranica', 'https://iranian.com/Sep96/Iranica/IranicaDivine/IranicaDivine.html', 'today', 'ปัจจุบัน'),
  florentine: book('Florentine Codex, book 5: The omens', 'Bernardino de Sahagún and Nahua authors, Getty Research Institute', 'https://florentinecodex.getty.edu/book/5/folio/22r', '16th century', 'ศตวรรษที่ 16'),
  turkmen: book('Türkmen ırımları (Turkmen beliefs)', 'Durmuş Tatlılıoğlu, DergiPark', 'https://dergipark.org.tr/en/download/article-file/223638', '1990s', 'ราว 30 ปีก่อน'),
  uzbek: book('Özbek halk inanışlarında yaşayan hayvan kültü (Animals in living Uzbek folk belief)', 'Zehra Işık, DergiPark', 'https://dergipark.org.tr/en/download/article-file/3351292', '2023', 'ค.ศ. 2023', 2023),
  phanKeBinh: book('Việt Nam phong tục, XXX: Các cách chiêm nghiệm', 'Phan Kế Bính, Wikisource', 'https://vi.wikisource.org/wiki/Vi%E1%BB%87t_Nam_phong_t%E1%BB%A5c/III.30', 'about 1915', 'ราว 110 ปีก่อน'),
  lithuania: book('The Moon in Lithuanian Folk Tradition', 'Jonas Vaiškūnas, Folklore 32', 'https://www.folklore.ee/folklore/vol32/moon.pdf', undefined, undefined, 2006),
  laima: book('Laima', 'Wikipedia', 'https://en.wikipedia.org/wiki/Laima'),
  ludza: book('Common cuckoo', 'Ludza district, Latvia', 'https://nattour.ludzasnovads.lv/en/blog/post/common-cuckoo', 'today', 'ปัจจุบัน'),
  starlore: book('Traditional star lore of Africa', 'Marklives', 'https://heksie.com/media/South%20Africa/African%20Starlore.pdf'),
  sisters: book('Sisters’ Moon', 'Centre for Astronomical Heritage, South Africa', 'https://cfah.org.za/fullmoon/sisters-moon/'),
  galaal: book('Stars, Seasons and Weather in Somali Pastoral Traditions', 'Muusa H. I. Galaal', 'https://arcadia.sba.uniroma3.it/bitstream/2307/737/1/Stars_%20seasons%20and%20weather%20in%20somali%20pastoral%20traditions.pdf', 'about 1970', 'ราว 55 ปีก่อน'),
  akgonul: book('En Turquie, la tradition du seau d’eau', 'Samim Akgönül, Le Petit Journal', 'https://lepetitjournal.com/istanbul/comprendre-turquie/en-turquie-la-tradition-du-seau-deau-et-autres-gestes-benefiques-voire-malefiques-337252', undefined, undefined, 2022),
  water: book('Spilling water for luck', 'Wikipedia', 'https://en.wikipedia.org/wiki/Spilling_water_for_luck'),
  kohSantepheap: book('រើសថ្ងៃកាត់សក់ (Choosing a day for a haircut)', 'Koh Santepheap Daily', 'https://kohsantepheapdaily.com.kh/article/1065488.html'),
  cambodgemag: book('Gecko Oracles, Household Spirits, and Secret Names', 'Cambodge Mag', 'https://www.cambodgemag.com/en/post/gecko-oracles-household-spirits-and-secret-names-eight-beliefs-still-shaping-everyday-khmer-life'),
  smorfiaWiki: book('La smorfia', 'Wikipedia (Italian)', 'https://it.wikipedia.org/wiki/La_smorfia'),
  napolike: book('La smorfia napoletana', 'Napolike', 'https://www.napolike.it/la-smorfia-napoletana-numeri-sogni-cabala'),
} satisfies Record<string, OldBook>
export type BookId = keyof typeof BOOKS

/** The pages behind a line, and the places and times to show beside it. */
export function from(...ids: BookId[]): { where?: Both; sources: Source[] } {
  const wheres = ids.map((id) => (BOOKS[id] as OldBook).where).filter((x): x is Both => !!x)
  const once = wheres.filter((x, i) => wheres.findIndex((y) => y.en === x.en) === i)
  return { ...(once.length ? { where: { en: once.map((x) => x.en).join(' · '), th: once.map((x) => x.th).join(' · ') } } : {}), sources: ids.map((id) => BOOKS[id].source) }
}

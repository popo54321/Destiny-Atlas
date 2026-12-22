// Numbers people avoid or like in Britain, Ireland, the United States, Italy, Kabul and Vietnam, and two that
// German plate offices block (J106). The reasons told for 13 are left out on purpose: nobody can show where it began.
import type { Both } from '../../content.types.ts'
import type { WorldNames } from '../world.ts'

const b = (en: string, th: string): Both => ({ en, th })
const s = (title: string, by: string, url: string) => ({ title, by, url })

export default {
  numbers: [
    {
      id: 'thirteen',
      origins: ['english', 'irish', 'american'],
      numbers: '13',
      text: b(
        'In Britain, Ireland and the United States, many people think 13 is unlucky. Nobody knows for sure how it began. Many British streets go from house 12 to 14, and Ireland changed its number plates so that no car of 2013 had to start with 13. In Italy and France, 13 has also been a lucky number.',
        'ในอังกฤษ ไอร์แลนด์ และอเมริกา หลายคนถือว่าเลข 13 ไม่ดี ไม่มีใครรู้แน่ว่าเริ่มจากอะไร ถนนหลายสายในอังกฤษข้ามจากบ้านเลขที่ 12 ไป 14 และไอร์แลนด์เปลี่ยนแบบทะเบียนรถเพื่อไม่ให้รถปี ค.ศ. 2013 ขึ้นต้นด้วย 13 แต่ที่อิตาลีกับฝรั่งเศสก็เคยถือว่า 13 เป็นเลขนำโชค',
      ),
      match: { house: ['13'], plate: ['13'] },
      sources: [
        s('No. 13 valued lowest of 100 door numbers', 'Rightmove', 'https://rightmove.co.uk/press-centre/?p=2843'),
        s('Did you buy that car in 2013? Why Ireland changed its license plates', 'CSMonitor', 'https://csmonitor.com/Business/2013/0103/Did-you-buy-that-car-in-2013-Why-Ireland-changed-its-license-plates'),
        s('Thirteen percent of Americans bothered to stay on hotels’ 13th floor', 'Gallup', 'https://news.gallup.com/poll/26887/thirteen-percent-americans-bothered-stay-hotels-13th-floor.aspx'),
        s('13 (number)', 'Wikipedia', 'https://en.wikipedia.org/wiki/13_(number)'),
      ],
    },
    {
      id: 'seventeen',
      origins: ['italian'],
      numbers: '17',
      text: b(
        'In Italy the number to avoid is 17. In Roman numerals it is XVII, and the letters can be moved to make VIXI, Latin for “I have lived”. The airline Lufthansa said in 2017 that its planes had no rows 13 and 17.',
        'ที่อิตาลี เลขที่คนเลี่ยงคือ 17 เพราะเลขโรมัน XVII สลับตัวแล้วได้คำละตินว่า VIXI แปลว่า “ฉันได้ใช้ชีวิตมาแล้ว” สายการบินลุฟท์ฮันซ่าเคยบอกเมื่อ ค.ศ. 2017 ว่าเครื่องบินไม่มีที่นั่งแถว 13 กับ 17',
      ),
      match: { house: ['17'], plate: ['17'] },
      sources: [s('Venerdì 17: origini e significato', 'Geopop', 'https://www.geopop.it/venerdi-17-superstione-italiana-origini-significato-storia/'), s('Which airlines skip row 13?', 'Euronews', 'https://www.euronews.com/travel/2023/03/21/which-airlines-skip-row-13-and-where-does-the-superstition-come-from')],
    },
    {
      id: 'vietnam-39-79',
      origins: ['vietnamese'],
      numbers: '6 · 8 · 9 · 39 · 79',
      text: b('In Vietnam, 6 stands for things going smoothly, 8 for wealth and 9 for lasting long. At the end of a phone number or a car plate, 39 and 79 are named after the god of wealth.', 'ที่เวียดนาม เลข 6 คือราบรื่น 8 คือร่ำรวย 9 คือยั่งยืน ส่วน 39 กับ 79 ท้ายเบอร์โทรหรือทะเบียนรถ คนเรียกตามชื่อเทพแห่งโชคลาภ'),
      match: { plateEnd: ['39', '79'], phoneEnd: ['39', '79'] },
      sources: [s('Why Vietnamese are paying six digits for mobile numbers', 'VnExpress', 'https://e.vnexpress.net/news/travel-life/why-vietnamese-are-paying-six-digits-for-mobile-numbers-3526851.html'), s('SIM Thần Tài là gì?', 'MoMo', 'https://www.momo.vn/blog/sim-than-tai-la-gi-c193dt1422'), s('Car number plates for luck and prosperity', 'Mytour', 'https://mytour.vn/en/blog/bai-viet/discovering-the-harmony-optimal-feng-shui-car-number-plates-for-luck-and-prosperity.html')],
    },
    {
      id: 'kabul-39',
      origins: ['afghan'],
      numbers: '39',
      text: b('In Kabul, many drivers refused a plate with 39, because people used the number to tease them. In 2021 the government said it would stop giving those plates out. In Thailand and Vietnam, 39 is a good number.', 'ที่คาบูล คนขับรถหลายคนไม่เอาทะเบียนที่มีเลข 39 เพราะคนใช้ล้อกันในทางไม่ดี เมื่อ ค.ศ. 2021 รัฐบาลบอกว่าจะเลิกออกทะเบียนเลขนี้ แต่ที่ไทยกับเวียดนามถือว่า 39 เป็นเลขดี'),
      match: { plateEnd: ['39'] },
      onlyNear: true,
      sources: [s('License plates with the number 39 to be retired', 'Radio Free Europe/Radio Liberty', 'https://www.rferl.org/a/afghanistan-number-39-pimping-license-plates-retired/31046973.html')],
    },
    {
      id: 'germany-88-18',
      origins: ['german'],
      numbers: '88 · 18',
      text: b('88 is a lucky number in China. In Germany, extremists use 88 and 18 as code, and some states won’t put them on a plate beside certain letters. If you live there, choose another number, for your username too.', 'เลข 88 ที่จีนถือว่าดี แต่ที่เยอรมนีกลุ่มหัวรุนแรงใช้ 88 กับ 18 เป็นรหัส บางรัฐจึงไม่ให้ใช้คู่กับตัวอักษรบางตัวบนทะเบียนรถ ถ้าอยู่ที่นั่นเลือกเลขอื่นดีกว่า รวมถึงในชื่อผู้ใช้ด้วย'),
      sources: [s('Blocked number plates in Berlin', 'Berlin.de', 'https://berlin.de/en/news/7381496-5559700-senat-gesperrte-autokennzeichen-in-berli.en.html'), s('Diese Kennzeichen sind tabu', 'Auto Bild', 'https://www.autobild.de/artikel/nazi-codes-auf-nummernschildern-diese-kennzeichen-sind-tabu-28953333.html')],
    },
  ],
} satisfies Partial<WorldNames>

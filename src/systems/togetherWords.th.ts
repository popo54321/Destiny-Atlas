// Thai words for "Read together". Same shape as EN in togetherWords.ts. Each
// art's own terms come from that art's Thai word set, so the summary names a
// palace, star or sign exactly as the art's own section does. Chinese, Korean
// and Japanese terms stay in their script, as in English.
import { SIGN_TH } from '../core/text/index.ts'
import type { Point, Sign } from '../astro/ephemeris.ts'
import { thaiList } from '../i18n/thai.ts'
import type { Palace } from '../arts/flyingstars/flyingstars.ts'
import { PALACE_TH as DIR_TH } from '../core/luoshu/index.ts'
import { FLYINGSTARS_TOGETHER_TH } from '../arts/flyingstars/togetherWords.th.ts'
import { NINESTAR_TOGETHER_TH } from '../arts/ninestar/togetherWords.th.ts'
import { elKo } from '../arts/saju/korean.ts'
import { TH as SJ } from '../arts/saju/words.th.ts'
import { SAJU_TOGETHER_TH } from '../arts/saju/togetherWords.th.ts'
import { THAI_TOGETHER_TH } from '../arts/thai/togetherWords.th.ts'
import { VEDIC_TOGETHER_TH } from '../arts/vedic/togetherWords.th.ts'
import { TH as WT } from '../arts/western/words.th.ts'
import { BAZI_TOGETHER_TH, E, STRETCH, els } from '../arts/bazi/togetherWords.th.ts'
import { ZIWEI_TOGETHER_TH, zwStars } from '../arts/ziwei/togetherWords.th.ts'
import { MAIN_STAR_TH } from '../arts/ziwei/texts.th.ts'
import { PLAIN_AREA_TH } from '../arts/ziwei/plainTexts.th.ts'
import { TH as ZW } from '../arts/ziwei/words.th.ts'
import type { MainStar } from '../arts/ziwei/stars.ts'
import type { DirEl, TogetherWords } from './togetherWords.types.ts'
import { NUMEROLOGY_TOGETHER_TH } from '../arts/numerology/togetherWords.th.ts'

const list = thaiList
/** "ทิศเหนือ", or the middle. */
const dir = (p: Palace) => (p === 'C' ? 'ตรงกลาง' : `ทิศ${DIR_TH[p]}`)
const dirs = (ps: Palace[]) => list(ps.map(dir))
const describe = (ds: DirEl[]) => list(ds.map((d) => `${dir(d.p)} (ธาตุ${E[d.e]})`))
const thSign = (s: number) => `ราศี${SIGN_TH[s]}`
const wSign = (s: Sign) => WT.sign[s]
const wPoint = (p: Point) => WT.point[p]

export const TH: TogetherWords = {
  list,
  couldNot: (msg) => `สรุปไม่ได้: ${msg}`,
  bazi: BAZI_TOGETHER_TH,
  ziwei: ZIWEI_TOGETHER_TH,
  flyingstars: FLYINGSTARS_TOGETHER_TH,
  ninestar: NINESTAR_TOGETHER_TH,
  saju: SAJU_TOGETHER_TH,
  thai: THAI_TOGETHER_TH,
  vedic: VEDIC_TOGETHER_TH,
  western: {
    sun: 'ตัวตนของคุณ (ราศีเกิด ดาวอาทิตย์)',
    moon: 'ความรู้สึกและสิ่งที่ใจต้องการ (ดาวจันทร์)',
    rising: 'คนที่เพิ่งเจอมองคุณแบบไหน (ลัคนา)',
    ruler: 'ดาวที่มีผลกับทั้งดวง (เจ้าเรือนลัคนา)',
    strongest: 'ธาตุที่เด่นที่สุดของคุณ',
    sign: wSign,
    moonValue: (ss) => ss.map(wSign).join(' หรือ'),
    risingValue: (s) => `${wSign(s)} ${WT.signText[s].keywords}`,
    rulerValue: (p) => `${wPoint(p)} จึงเด่นเรื่อง${WT.plainPoint[p]}`,
    element: (e) => WT.element[e],
  },
  numerology: NUMEROLOGY_TOGETHER_TH,
  notes: {
    dirAgreeTitle: 'ทิศ: ดวงจีนกับฮวงจุ้ยตรงกัน',
    dirAgree: (o) =>
      `ธาตุที่ช่วยคุณในดวงจีนอยู่ที่${describe(o.meet)} ฮวงจุ้ยก็นับว่าเป็นทิศดีของคุณ นั่งทำงานหันหน้าไปทางนั้น หรือหันหัวเตียงไปทางนั้นได้เลย`,
    dirPartlyTitle: 'ทิศ: ดวงจีนกับฮวงจุ้ยตรงกันบางทิศ',
    dirPartly: (o) =>
      `ทั้งสองศาสตร์เห็นตรงกันว่า${describe(o.meet)}ดีกับคุณ แต่เห็นไม่ตรงกันที่${describe(o.clash)} ธาตุที่ช่วยคุณอยู่ทางนั้น แต่ฮวงจุ้ยไม่ให้หันหน้าหรือหันหัวเตียงไป เลือกทิศที่ตรงกันก่อน`,
    dirDifferTitle: 'ทิศ: ดวงจีนกับฮวงจุ้ยเห็นไม่ตรงกัน',
    dirDiffer: (o) =>
      `ธาตุที่ช่วยคุณในดวงจีนอยู่ที่${describe(o.clash)} แต่ฮวงจุ้ยไม่ให้หันหน้าหรือหันหัวเตียงไปทางนั้น ทิศดีของคุณในฮวงจุ้ยคือ${dirs(o.good)} ครูหลายคนให้ใช้ทิศของฮวงจุ้ยตอนนั่งและนอน ส่วนธาตุที่ช่วยคุณให้เติมด้วยสี วัสดุ งาน และของรอบตัว`,
    trigramTitle: 'เลขทิศประจำตัวกับธาตุของคุณ',
    trigram: (o) =>
      `ในฮวงจุ้ย เลขทิศประจำตัวของคุณคือ ${o.kua} (เลขกัว) เป็นธาตุ${E[o.el]} ในดวงจีน ธาตุ${E[o.el]}${o.state === 'useful' ? 'เป็นธาตุที่ช่วยคุณ ทิศที่ให้ความสงบและการนอน (伏位) จึงยิ่งเหมาะกับคุณ' : o.state === 'unhelpful' ? 'เป็นธาตุที่คุณมีพออยู่แล้ว ให้เลือกทิศดีทิศอื่นก่อนทิศที่ให้ความสงบและการนอน (伏位)' : 'ไม่ได้ช่วยและไม่ได้ขัดกับคุณ'}`,
    lifeStarsTitle: 'ดาวในจื่อเวยกับธาตุของคุณ',
    lifeStars: (o) => {
      const names = (xs: MainStar[]) => list(xs.map((st) => ZW.mainStar[st].en))
      const parts = [`ในจื่อเวย ดาวที่บอกว่าคุณเป็นคนแบบไหนคือ${list(o.all.map((st) => `${ZW.mainStar[st].en} (${st} ธาตุ${MAIN_STAR_TH[st].element})`))}`]
      if (o.good.length) parts.push(`ดวงจีนบอกว่าธาตุของ${names(o.good)}ช่วยคุณ นิสัยด้านนี้จึงส่งผลดี`)
      if (o.bad.length) parts.push(`ดวงจีนบอกว่าคุณมีธาตุของ${names(o.bad)}พอแล้ว นิสัยด้านนี้จึงควรใช้แต่พอดี`)
      return parts.join(' ')
    },
    stageTitle: 'ช่วงสิบปีนี้ มองได้สองแบบ',
    stage: (o) =>
      `ดวงจีนบอกว่าช่วงนี้ง่ายหรือยาก ปี ${o.start} ถึง ${o.end} ของคุณถือว่า${STRETCH[o.verdict]} (${o.gz}) จื่อเวยบอกว่าช่วงนี้เด่นเรื่องอะไร ของคุณคือ${PLAIN_AREA_TH[o.palace].area} (${o.palace} ${zwStars(o.m)})${o.ji ? ` ปีนี้ให้ใส่ใจเรื่อง${PLAIN_AREA_TH[o.ji].area.replace(/^เรื่อง/, '')}เป็นพิเศษ (化忌 ที่ ${o.ji})` : ''}`,
    elementTitle: 'ธาตุของคุณในเก้าดาวและในดวงจีน',
    element: (o) =>
      `เก้าดาวดูจากปีเกิด คุณเป็นธาตุ${E[o.nsEl]} (${o.ja}) ดวงจีนดูจากวันเกิด คุณเป็นธาตุ${E[o.dm]} (${o.stem}) ${o.nsEl === o.dm ? 'ทั้งสองศาสตร์ให้ธาตุเดียวกัน นิสัยของธาตุนี้จึงเด่นในตัวคุณ' : 'เก้าดาวพูดถึงด้านที่คนอื่นเห็น ดวงจีนพูดถึงตัวตนข้างใน คุณจึงมีนิสัยของทั้งสองธาตุ'}`,
    nsDirsTitle: () => 'ทิศดีของปีนี้',
    nsDirs: (o) =>
      o.both.length
        ? `ทิศดีของเก้าดาวปีนี้สำหรับเดินทางและย้ายบ้านมี${dirs(o.both)} ฮวงจุ้ยจีนก็นับว่าเป็นทิศดีของคุณ เดินทางหรือย้ายไปทางนั้นจึงดีทั้งสองศาสตร์`
        : 'ทิศดีของเก้าดาวปีนี้ไม่ตรงกับทิศดีของคุณในฮวงจุ้ยจีน เดินทางและย้ายบ้านปีนี้ให้ใช้ทิศของเก้าดาว ส่วนทางที่หันหน้าและหันหัวเตียงให้ใช้ทิศของฮวงจุ้ย ซึ่งใช้ได้ตลอดชีวิต',
    sajuTitle: 'ธาตุที่ช่วยคุณ ตามตำราเกาหลีและจีน',
    saju: (o) =>
      `ซาจูของเกาหลีกับดวงจีนดูจากดวงเดียวกัน ซาจูบอกว่าธาตุ${E[o.yongsin]}ช่วยคุณมากที่สุด (용신 ${elKo(o.yongsin)}) ดวงจีนบอกว่าธาตุที่ช่วยคุณคือ${els(o.fav)} ${o.agree ? 'สองศาสตร์ตรงกัน' : 'ที่ต่างกันเพราะซาจูดูเรื่องร้อนหนาวก่อน ถ้าเกิดหน้าหนาวแล้วแทบไม่มีไฟ หรือเกิดหน้าร้อนแล้วแทบไม่มีน้ำ ทั้งสองแบบเป็นวิธีตามตำราดั้งเดิม'}`,
    sajuLuckTitle: 'ช่วงสิบปีนี้ ตามตำราเกาหลีและจีน',
    sajuLuck: (o) =>
      `ซาจูว่าช่วงนี้${SJ.verdictPlain[o.verdictKo]} (${o.gzKo}) ดวงจีนว่า${STRETCH[o.verdict]} (${o.gz}) ${o.verdictKo === o.verdict ? 'สองศาสตร์ตรงกัน' : 'ที่ต่างกันเพราะซาจูวัดเทียบกับธาตุที่ช่วยคุณมากที่สุด'}`,
    risingTitle: 'ลัคนาของคุณ ตามตำราไทยและอินเดีย',
    rising: (o) =>
      o.thai === o.vedic
        ? `ลัคนาบอกว่าคนอื่นมองคุณแบบไหน ของคุณอยู่${thSign(o.thai)}ทั้งในดวงไทยและดวงอินเดีย`
        : `ลัคนาบอกว่าคนอื่นมองคุณแบบไหน ในดวงไทยอยู่${thSign(o.thai)} ในดวงอินเดียอยู่${thSign(o.vedic)} ที่ต่างกันเพราะสองตำราวางตำแหน่งดาวห่างกันไม่กี่องศา ถ้าเกิดตอนลัคนาอยู่ใกล้ขอบราศี ผลจะต่างกัน`,
    moonTitle: 'ดาวจันทร์ของคุณ ตามตำราไทยและอินเดีย',
    moon: (o) =>
      o.thai === o.vedic
        ? `ดาวจันทร์บอกเรื่องความรู้สึก ของคุณอยู่${thSign(o.thai)}ทั้งในดวงไทยและดวงอินเดีย ทั้งสองตำราจึงดูเรื่องจิตใจของคุณเหมือนกัน`
        : `ดาวจันทร์บอกเรื่องความรู้สึก ในดวงไทยอยู่${thSign(o.thai)} ในดวงอินเดียอยู่${thSign(o.vedic)}`,
    westernTitle: (o) => `${o.what === 'lifePath' ? 'เลขหลัก' : 'เลขวันเกิด'} ${o.single} กับ${wPoint(o.planet)}`,
    western: (o) => {
      const p = wPoint(o.planet)
      const hard = o.dignity === 'detriment' || o.dignity === 'fall'
      const links = o.links.map((l) =>
        l.kind === 'sun' ? `เป็นเจ้าของราศีเกิดของคุณ (${wSign(l.sign)})` : l.kind === 'ruler' ? 'เป็นดาวที่มีผลกับทั้งดวง' : `อยู่${wSign(l.sign)}ซึ่งส่งผลได้เต็มที่`,
      )
      const parts = [`เลขศาสตร์ให้เลข ${o.single} คู่กับ${p}`]
      if (links.length) parts.push(`ดวงเกิดของคุณก็ไปทางเดียวกัน เพราะ${p}${links.join(' และ')}`)
      if (o.house) parts.push(`ในดวงของคุณ ${p}อยู่ตรงเรื่อง${WT.houseText[o.house - 1]} ความหมายของเลขนี้จึงน่าจะเห็นชัดในเรื่องนั้น${hard ? ' แต่ต้องใช้ความพยายามหน่อย' : ''}`)
      else if (!links.length) parts.push(`ในดวงของคุณ ${p}อยู่${wSign(o.sign)}${hard ? ' ข้อดีของดาวนี้ต้องใช้ความพยายามถึงจะเห็น' : ''}`)
      return parts.join(' ')
    },
  },
}

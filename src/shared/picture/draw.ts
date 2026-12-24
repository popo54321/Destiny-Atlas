// Draws a card to share on a canvas, on the device: 1080 by 1350, the size that fills most of a
// phone's screen in a chat or a feed. The colours are the app's own (src/index.css).
import type { Tone } from '../../core/tone/index.ts'
import type { ShareCard } from './card.ts'
import { wrapText } from './wrap.ts'

const CARD_W = 1080
const CARD_H = 1350
const PAD = 90
const INNER = CARD_W - PAD * 2
const HEAD = `Mitr, 'Noto Sans Thai', system-ui, sans-serif`
const BODY = `'Noto Sans Thai', system-ui, 'Segoe UI', Roboto, sans-serif`
const INK = '#2b2024'
const HEADING = '#6b2440'
const MUTED = '#665a4d'
/** The bars of a chart: the app's lucky gold, over 3 to 1 on the card. */
const CHART = '#9a6f24'
/** Dark text on a light ground, 4.5 to 1 or more, as on the pages. */
const TONE_INK: Record<Tone, { bg: string; fg: string }> = {
  good: { bg: '#e3f3e4', fg: '#1f5c38' },
  mixed: { bg: '#fff1c7', fg: '#5f4300' },
  neutral: { bg: '#ece6df', fg: '#4a3f33' },
  hard: { bg: '#fde3e0', fg: '#8a241d' },
}

/** Loads the app's fonts for this text; a font that can't load is replaced by the phone's own. */
async function loadFonts(text: string): Promise<void> {
  if (!('fonts' in document)) return
  await Promise.all([`600 60px Mitr`, `400 40px 'Noto Sans Thai'`, `600 40px 'Noto Sans Thai'`].map((f) => document.fonts.load(f, text).catch(() => [])))
}

export function imageOf(svg: SVGElement): Promise<HTMLImageElement> {
  const copy = svg.cloneNode(true) as SVGElement
  copy.setAttribute('xmlns', 'http://www.w3.org/2000/svg')
  // Drawn large, so it stays sharp at any size on the canvas.
  copy.setAttribute('width', '800')
  copy.setAttribute('height', '888')
  return new Promise((resolve, reject) => {
    const img = new Image()
    img.onload = () => resolve(img)
    img.onerror = () => reject(new Error('The drawing could not be read.'))
    img.src = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(new XMLSerializer().serializeToString(copy))}`
  })
}

export const pngOf = (canvas: HTMLCanvasElement): Promise<Blob> => new Promise((resolve, reject) => canvas.toBlob((b) => (b ? resolve(b) : reject(new Error('No picture came back.'))), 'image/png'))

interface Item {
  h: number
  /** Space above it. */
  gap: number
  draw: (y: number) => void
}

function text(ctx: CanvasRenderingContext2D, s: string, font: string, size: number, colour: string, gap: number, align: 'left' | 'center' = 'center'): Item {
  ctx.font = font
  const lines = wrapText(s, INNER, (t) => ctx.measureText(t).width)
  // Thai stacks vowels and tone marks, so its lines need more room.
  const step = size * 1.5
  return {
    h: lines.length * step,
    gap,
    draw: (y) => {
      ctx.font = font
      ctx.fillStyle = colour
      ctx.textAlign = align
      ctx.textBaseline = 'middle'
      lines.forEach((l, i) => ctx.fillText(l, align === 'center' ? CARD_W / 2 : PAD, y + step * (i + 0.5)))
    },
  }
}

function pill(ctx: CanvasRenderingContext2D, s: string, tone: Tone, right: number | null, y: number, size: number): number {
  ctx.font = `600 ${size}px ${BODY}`
  const w = ctx.measureText(s).width + size * 1.4
  const x = right === null ? (CARD_W - w) / 2 : right - w
  ctx.fillStyle = TONE_INK[tone].bg
  ctx.beginPath()
  ctx.roundRect(x, y, w, size * 1.8, size * 0.9)
  ctx.fill()
  ctx.fillStyle = TONE_INK[tone].fg
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  ctx.fillText(s, x + w / 2, y + size * 0.95)
  return w
}

/** The font for a line that must stay on one line, smaller where the words are long. */
function fitted(ctx: CanvasRenderingContext2D, s: string, size: number, room: number): string {
  ctx.font = `400 ${size}px ${BODY}`
  const w = ctx.measureText(s).width
  return `400 ${w > room ? (size * room) / w : size}px ${BODY}`
}

/** Everything on the card, top to bottom, at a scale `k` for the text. */
function layout(ctx: CanvasRenderingContext2D, c: ShareCard, k: number): Item[] {
  const px = (n: number) => Math.round(n * k)
  const items: Item[] = [
    text(ctx, c.over, `400 ${px(40)}px ${BODY}`, px(40), MUTED, 0),
    text(ctx, c.title, `600 ${px(66)}px ${HEAD}`, px(66), HEADING, px(4)),
  ]
  if (c.badge) {
    const b = c.badge
    items.push({ h: px(44) * 1.8, gap: px(16), draw: (y) => void pill(ctx, b.text, b.tone, null, y, px(44)) })
  }
  for (const l of c.lines) items.push(text(ctx, l, `400 ${px(42)}px ${BODY}`, px(42), INK, px(22)))
  if (c.grid) {
    const size = px(46)
    const step = size * 1.7
    const side = INNER * 0.23
    const grid = c.grid
    const cell = (INNER - side) / Math.max(...grid.map((r) => r.cells.length))
    items.push({
      h: grid.length * step,
      gap: px(22),
      draw: (y) =>
        grid.forEach((r, i) => {
          if (i % 2 === 0) {
            ctx.fillStyle = '#fbeee4'
            ctx.beginPath()
            ctx.roundRect(PAD - 20, y + i * step, INNER + 40, step, 12)
            ctx.fill()
          }
          const mid = y + step * (i + 0.5)
          ctx.textBaseline = 'middle'
          ctx.textAlign = 'left'
          ctx.fillStyle = MUTED
          ctx.font = fitted(ctx, r.label, size * 0.72, side - 10)
          ctx.fillText(r.label, PAD, mid)
          ctx.textAlign = 'center'
          ctx.fillStyle = INK
          ctx.font = `600 ${size}px ${BODY}`
          r.cells.forEach((x, j) => ctx.fillText(String(x), PAD + side + cell * (j + 0.5), mid))
        }),
    })
  }
  if (c.chart) {
    const { max, bars } = c.chart
    const size = px(40)
    const step = size * 1.7
    const side = INNER * 0.42
    const room = INNER - side - size * 1.8
    items.push({
      h: bars.length * step,
      gap: px(22),
      draw: (y) =>
        bars.forEach((b, i) => {
          const mid = y + step * (i + 0.5)
          ctx.textBaseline = 'middle'
          ctx.textAlign = 'left'
          ctx.fillStyle = INK
          ctx.font = fitted(ctx, b.label, size, side - 16)
          ctx.fillText(b.label, PAD, mid)
          const w = Math.max(size * 0.3, (room * b.value) / max)
          ctx.fillStyle = CHART
          ctx.beginPath()
          ctx.roundRect(PAD + side, mid - size * 0.32, w, size * 0.64, [0, 8, 8, 0])
          ctx.fill()
          ctx.fillStyle = INK
          ctx.font = `600 ${size}px ${BODY}`
          ctx.fillText(String(b.value), PAD + side + w + size * 0.4, mid)
        }),
    })
  }
  for (const group of c.marked ?? []) {
    const size = px(42)
    const ink = TONE_INK[group.tone]
    items.push(text(ctx, group.head, `600 ${px(48)}px ${HEAD}`, px(48), HEADING, px(26), 'left'))
    for (const l of group.lines) {
      ctx.font = `400 ${size}px ${BODY}`
      const side = size * 2.1
      const lines = wrapText(l, INNER - side - size, (t) => ctx.measureText(t).width)
      const h = (lines.length * 1.45 + 0.7) * size
      items.push({
        h,
        gap: px(12),
        draw: (y) => {
          ctx.fillStyle = ink.bg
          ctx.beginPath()
          ctx.roundRect(PAD, y, INNER, h, 20)
          ctx.fill()
          // The shape says it as well as the colour: a circle for good, a square for care.
          const mid = y + size * 1.075
          const r = size * 0.55
          ctx.fillStyle = ink.fg
          ctx.beginPath()
          ctx.roundRect(PAD + size * 1.05 - r, mid - r, r * 2, r * 2, group.tone === 'good' ? r : 6)
          ctx.fill()
          ctx.fillStyle = '#ffffff'
          ctx.font = `600 ${size * 0.75}px ${BODY}`
          ctx.textAlign = 'center'
          ctx.textBaseline = 'middle'
          ctx.fillText(group.tone === 'good' ? '✓' : '!', PAD + size * 1.05, mid)
          ctx.font = `400 ${size}px ${BODY}`
          ctx.fillStyle = INK
          ctx.textAlign = 'left'
          lines.forEach((t, i) => ctx.fillText(t, PAD + side, y + size * (1.075 + i * 1.45)))
        },
      })
    }
  }
  for (const r of c.rows ?? []) {
    const size = px(38)
    ctx.font = `600 ${size}px ${BODY}`
    const wide = ctx.measureText(r.value).width + (r.dot ? size * 1.5 : 0)
    const room = INNER - wide - size * 2.4
    ctx.font = `400 ${size}px ${BODY}`
    const lines = wrapText(r.text, room, (t) => ctx.measureText(t).width)
    const h = Math.max(lines.length * size * 1.45, size * 1.8) + (r.bar === undefined ? 0 : size * 0.7)
    items.push({
      h,
      gap: px(16),
      draw: (y) => {
        if (r.dot) {
          ctx.font = `600 ${size}px ${BODY}`
          ctx.fillStyle = r.tone ? TONE_INK[r.tone].fg : INK
          ctx.textAlign = 'left'
          ctx.textBaseline = 'middle'
          ctx.fillText(r.value, CARD_W - PAD - wide + size * 1.5, y + size * 0.95)
          ctx.fillStyle = r.dot
          ctx.strokeStyle = '#8a7b7b'
          ctx.lineWidth = 3
          ctx.beginPath()
          ctx.arc(CARD_W - PAD - wide + size * 0.6, y + size * 0.95, size * 0.55, 0, Math.PI * 2)
          ctx.fill()
          ctx.stroke()
        } else pill(ctx, r.value, r.tone ?? 'mixed', CARD_W - PAD, y, size)
        ctx.font = `400 ${size}px ${BODY}`
        ctx.fillStyle = INK
        ctx.textAlign = 'left'
        lines.forEach((l, i) => ctx.fillText(l, PAD, y + size * (0.95 + i * 1.45)))
        if (r.bar === undefined) return
        const by = y + h - size * 0.35
        ctx.fillStyle = '#efe0d2'
        ctx.beginPath()
        ctx.roundRect(PAD, by, INNER, size * 0.3, size * 0.15)
        ctx.fill()
        ctx.fillStyle = TONE_INK[r.tone ?? 'mixed'].fg
        ctx.beginPath()
        ctx.roundRect(PAD, by, Math.max(size * 0.3, (INNER * r.bar) / 100), size * 0.3, size * 0.15)
        ctx.fill()
      },
    })
  }
  if (c.colours?.length) {
    const list = c.colours.slice(0, 4)
    const size = px(34)
    const cell = INNER / list.length
    const r = px(48)
    ctx.font = `400 ${size}px ${BODY}`
    const names = list.map((x) => wrapText(x.name, cell - 20, (t) => ctx.measureText(t).width))
    items.push({
      h: r * 2 + px(14) + Math.max(...names.map((n) => n.length)) * size * 1.45,
      gap: px(28),
      draw: (y) =>
        list.forEach((x, i) => {
          const cx = PAD + cell * (i + 0.5)
          ctx.fillStyle = x.hex
          ctx.strokeStyle = '#8a7b7b'
          ctx.lineWidth = 3
          ctx.beginPath()
          ctx.arc(cx, y + r, r, 0, Math.PI * 2)
          ctx.fill()
          ctx.stroke()
          ctx.font = `400 ${size}px ${BODY}`
          ctx.fillStyle = INK
          ctx.textAlign = 'center'
          ctx.textBaseline = 'middle'
          names[i].forEach((n, j) => ctx.fillText(n, cx, y + r * 2 + px(14) + size * (0.75 + j * 1.45)))
        }),
    })
  }
  for (const l of c.who ?? []) items.push(text(ctx, l, `400 ${px(34)}px ${BODY}`, px(34), MUTED, px(18)))
  return items
}

/** The finished card. `cow` is the Holy Moo cow, already an image; `foot` is the small print. */
export async function drawCard(c: ShareCard, cow: HTMLImageElement | null, foot: string): Promise<HTMLCanvasElement> {
  await loadFonts(JSON.stringify(c) + foot)
  const canvas = document.createElement('canvas')
  canvas.width = CARD_W
  canvas.height = CARD_H
  const ctx = canvas.getContext('2d')
  if (!ctx) throw new Error('This browser can’t draw pictures.')
  const sky = ctx.createLinearGradient(0, 0, 0, CARD_H)
  sky.addColorStop(0, '#fde3ea')
  sky.addColorStop(1, '#fff1c7')
  ctx.fillStyle = sky
  ctx.fillRect(0, 0, CARD_W, CARD_H)
  const top = 45
  const bottom = CARD_H - 230
  ctx.fillStyle = '#fffdf8'
  ctx.strokeStyle = '#f0d6cc'
  ctx.lineWidth = 4
  ctx.beginPath()
  ctx.roundRect(45, top, CARD_W - 90, bottom - top, 48)
  ctx.fill()
  ctx.stroke()

  // Smaller text until everything fits: a long dream or nine arts still go on one card.
  const room = bottom - top - 80
  const tall = (list: Item[]) => list.reduce((s, i) => s + i.h + i.gap, 0)
  let k = 1.15
  let items = layout(ctx, c, k)
  while (tall(items) > room && k > 0.4) {
    k -= 0.05
    items = layout(ctx, c, k)
  }
  let y = top + 40 + Math.max(0, (room - tall(items)) / 2)
  for (const i of items) {
    y += i.gap
    i.draw(y)
    y += i.h
  }

  if (cow) ctx.drawImage(cow, 60, CARD_H - 215, 175, 194)
  ctx.textAlign = 'left'
  ctx.textBaseline = 'middle'
  ctx.fillStyle = HEADING
  ctx.font = `600 58px ${HEAD}`
  ctx.fillText('Holy Moo', 262, CARD_H - 140)
  ctx.fillStyle = MUTED
  ctx.font = `400 34px ${BODY}`
  ctx.fillText(foot, 262, CARD_H - 76)
  return canvas
}

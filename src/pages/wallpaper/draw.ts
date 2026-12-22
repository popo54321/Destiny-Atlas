// Draws the lucky wallpaper on a canvas (ROADMAP J40). Holy Moo's own simple shapes: waves, clouds,
// flowers, stars, dots, clovers, swallows and the cow's spots. No gods, no Buddha images and no yantra (Po's rule), so the
// picture can sit on a phone that gets put face down or in a back pocket.
import { mix, type Paint } from './colours.ts'

export const PATTERNS = ['clouds', 'waves', 'flowers', 'stars', 'dots', 'clovers', 'swallows', 'spots'] as const
export type Pattern = (typeof PATTERNS)[number]

export interface Size {
  width: number
  height: number
}
/** A common phone, for someone making the picture on a computer. */
export const USUAL: Size = { width: 1080, height: 2400 }

/** The picture's size: this phone's own screen, upright. On a computer or a tablet on its side, a usual phone. */
export function wallpaperSize(screen: { width: number; height: number }, ratio: number, phone: boolean): Size {
  const short = Math.min(screen.width, screen.height)
  const long = Math.max(screen.width, screen.height)
  if (!phone || !short) return USUAL
  // Older phones run out of memory on very large canvases.
  const k = Math.min(ratio || 1, 4096 / long)
  return { width: Math.round(short * k), height: Math.round(long * k) }
}

/** Numbers that look random but come out the same for the same seed (mulberry32). */
export function randomFrom(seed: number): () => number {
  let a = seed >>> 0
  return () => {
    a = (a + 0x6d2b79f5) >>> 0
    let t = a
    t = Math.imul(t ^ (t >>> 15), t | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

export interface Spot {
  x: number
  y: number
  r: number
  turn: number
  ink: number
}
/** Where the shapes go, in a square-ish grid with each one nudged, so none lands on another. Sizes are parts of the width. */
export function scatter(size: Size, inks: number, seed: number, cols = 4): Spot[] {
  const rnd = randomFrom(seed)
  const cell = size.width / cols
  const out: Spot[] = []
  for (let row = 0; row * cell < size.height; row++)
    for (let c = 0; c < cols; c++) {
      const r = cell * (0.16 + rnd() * 0.16)
      const room = cell / 2 - r
      out.push({ x: cell * (c + 0.5) + (rnd() * 2 - 1) * room, y: cell * (row + 0.5) + (rnd() * 2 - 1) * room, r, turn: rnd() * Math.PI * 2, ink: Math.floor(rnd() * inks) })
    }
  return out
}

/** Round dots in plain, even rows. `seed` changes how big they are and which colour comes first. */
export function dotRows(size: Size, inks: number, seed: number): Spot[] {
  const cols = 5 + (seed % 3)
  const cell = size.width / cols
  const out: Spot[] = []
  for (let row = 0; row * cell < size.height; row++)
    for (let c = 0; c < cols; c++) out.push({ x: cell * (c + 0.5), y: cell * (row + 0.5), r: cell * 0.24, turn: 0, ink: (row + c + seed) % inks })
  return out
}

type Ctx = CanvasRenderingContext2D

function cloud(ctx: Ctx, { x, y, r }: Spot) {
  ctx.beginPath()
  ctx.arc(x - r * 0.75, y + r * 0.12, r * 0.42, 0, Math.PI * 2)
  ctx.arc(x - r * 0.15, y - r * 0.18, r * 0.62, 0, Math.PI * 2)
  ctx.arc(x + r * 0.62, y + r * 0.02, r * 0.5, 0, Math.PI * 2)
  ctx.rect(x - r * 0.75, y, r * 1.4, r * 0.53)
  ctx.fill()
}
function flower(ctx: Ctx, { x, y, r, turn }: Spot, heart: string) {
  for (let i = 0; i < 5; i++) {
    const a = turn + (i * Math.PI * 2) / 5
    ctx.beginPath()
    ctx.ellipse(x + Math.cos(a) * r * 0.55, y + Math.sin(a) * r * 0.55, r * 0.46, r * 0.32, a, 0, Math.PI * 2)
    ctx.fill()
  }
  ctx.fillStyle = heart
  ctx.beginPath()
  ctx.arc(x, y, r * 0.26, 0, Math.PI * 2)
  ctx.fill()
}
/** A plump five-pointed star with round corners. */
function star(ctx: Ctx, { x, y, r, turn }: Spot) {
  ctx.beginPath()
  for (let i = 0; i < 10; i++) {
    const a = turn + (i * Math.PI) / 5
    const d = i % 2 ? r * 0.5 : r * 0.9
    ctx[i ? 'lineTo' : 'moveTo'](x + Math.cos(a) * d, y + Math.sin(a) * d)
  }
  ctx.closePath()
  ctx.lineWidth = r * 0.2
  ctx.lineJoin = 'round'
  ctx.stroke()
  ctx.fill()
}
/** Always four leaves: each a heart with its point in the middle. */
function clover(ctx: Ctx, { x, y, r, turn }: Spot) {
  ctx.save()
  ctx.translate(x, y)
  ctx.rotate(turn)
  ctx.lineWidth = r * 0.12
  ctx.lineCap = 'round'
  ctx.beginPath()
  ctx.moveTo(0, 0)
  ctx.quadraticCurveTo(r * 0.5, r * 0.35, r * 0.62, r * 0.95)
  ctx.stroke()
  for (let i = 0; i < 4; i++) {
    ctx.beginPath()
    ctx.moveTo(0, -r * 0.05)
    ctx.bezierCurveTo(-r * 0.75, -r * 0.4, -r * 0.45, -r * 1.05, 0, -r * 0.74)
    ctx.bezierCurveTo(r * 0.45, -r * 1.05, r * 0.75, -r * 0.4, 0, -r * 0.05)
    ctx.fill()
    ctx.rotate(Math.PI / 2)
  }
  ctx.restore()
}
/** A swallow seen from below: two long curved wings and a forked tail. */
function swallow(ctx: Ctx, { x, y, r, turn }: Spot) {
  ctx.save()
  ctx.translate(x, y)
  // All fly upwards, a little to one side or the other.
  ctx.rotate((turn / Math.PI - 1) * 0.7)
  ctx.beginPath()
  ctx.moveTo(0, -r * 0.75)
  for (const s of [1, -1]) {
    const half: [number, number, number, number, number, number][] = [
      [0.14, -0.72, 0.16, -0.55, 0.17, -0.42],
      [0.55, -0.62, 0.95, -0.35, 1.05, 0.25],
      [0.75, -0.08, 0.45, -0.05, 0.16, 0.08],
      [0.14, 0.3, 0.2, 0.5, 0.36, 1],
      [0.15, 0.75, 0.06, 0.6, 0, 0.5],
    ]
    if (s === 1) for (const [a, b, c, d, e, f] of half) ctx.bezierCurveTo(a * r, b * r, c * r, d * r, e * r, f * r)
    else
      for (let i = half.length - 1; i >= 0; i--) {
        const [a, b, c, d] = half[i]
        const [e, f] = i ? half[i - 1].slice(4) : [0, -0.75]
        ctx.bezierCurveTo(-c * r, d * r, -a * r, b * r, -e * r, f * r)
      }
  }
  ctx.fill()
  ctx.restore()
}
function patch(ctx: Ctx, { x, y, r, turn }: Spot) {
  ctx.beginPath()
  ctx.ellipse(x, y, r * 1.1, r * 0.75, turn, 0, Math.PI * 2)
  ctx.fill()
  ctx.beginPath()
  ctx.arc(x + Math.cos(turn) * r * 0.75, y + Math.sin(turn) * r * 0.75, r * 0.6, 0, Math.PI * 2)
  ctx.fill()
}
function waves(ctx: Ctx, size: Size, inks: string[], seed: number) {
  const rnd = randomFrom(seed)
  const rows = 9
  for (let i = 0; i < rows; i++) {
    const y = size.height * (0.38 + (i * 0.62) / rows)
    const tall = size.width * (0.03 + rnd() * 0.03)
    const long = size.width * (0.7 + rnd() * 0.5)
    const shift = rnd() * Math.PI * 2
    ctx.fillStyle = inks[i % inks.length]
    ctx.beginPath()
    ctx.moveTo(0, size.height)
    for (let x = 0; x <= size.width; x += size.width / 60) ctx.lineTo(x, y + Math.sin((x / long) * Math.PI * 2 + shift) * tall)
    ctx.lineTo(size.width, size.height)
    ctx.fill()
  }
}

export interface WallpaperOptions {
  size: Size
  paint: Paint
  pattern: Pattern
  seed: number
  cow: HTMLImageElement | null
}

export function drawWallpaper({ size, paint, pattern, seed, cow }: WallpaperOptions): HTMLCanvasElement {
  const canvas = document.createElement('canvas')
  canvas.width = size.width
  canvas.height = size.height
  const ctx = canvas.getContext('2d')
  if (!ctx) throw new Error('This browser can’t draw pictures.')
  const sky = ctx.createLinearGradient(0, 0, 0, size.height)
  sky.addColorStop(0, paint.sky[0])
  sky.addColorStop(1, paint.sky[1])
  ctx.fillStyle = sky
  ctx.fillRect(0, 0, size.width, size.height)
  if (pattern === 'waves') {
    ctx.globalAlpha = 0.28
    waves(ctx, size, paint.inks, seed)
  } else
    for (const s of pattern === 'dots' ? dotRows(size, paint.inks.length, seed) : scatter(size, paint.inks.length, seed)) {
      // Faint at the top, where the clock and the notices are, and stronger further down.
      // Mixed with the background here and not see-through, so a shape's own parts don't show where they meet.
      const down = Math.min(1, Math.max(0, s.y / size.height))
      const ink = mix(mix(paint.sky[0], paint.sky[1], down), paint.inks[s.ink], 0.14 + 0.5 * down)
      ctx.fillStyle = ink
      ctx.strokeStyle = ink
      if (pattern === 'clouds') cloud(ctx, s)
      else if (pattern === 'flowers') flower(ctx, s, paint.sky[0])
      else if (pattern === 'stars') star(ctx, s)
      else if (pattern === 'clovers') clover(ctx, s)
      else if (pattern === 'swallows') swallow(ctx, s)
      else if (pattern === 'dots') {
        ctx.beginPath()
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2)
        ctx.fill()
      } else patch(ctx, s)
    }
  ctx.globalAlpha = 1
  if (cow) {
    // Above the shortcuts at the foot of a lock screen.
    const w = size.width * 0.46
    ctx.drawImage(cow, (size.width - w) / 2, size.height * 0.84 - w * 1.11, w, w * 1.11)
  }
  return canvas
}

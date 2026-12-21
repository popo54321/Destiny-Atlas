// The feng shui compass (羅盤, J9): turning what the phone's motion sensor reports into a compass
// direction, and that direction into the front and back of a house. Pure functions only, so the
// tests can feed them made-up sensor readings. The sensor itself is in sensor.ts.
//
// Two ways a browser gives the direction:
// - iPhone and iPad (Safari, and the home-screen web app): `webkitCompassHeading` on the
//   `deviceorientation` event, already in degrees clockwise from north.
// - Android (Chrome and the Capacitor app's WebView): `alpha` on `deviceorientationabsolute`
//   (or on `deviceorientation` when `absolute` is true), in degrees anticlockwise from north,
//   so the heading is 360 − alpha. A plain `deviceorientation` event with `absolute` false
//   measures from wherever the phone happened to point at the start, so it is no compass.

/** The parts of a DeviceOrientationEvent this file reads. */
export interface OrientationReading {
  alpha: number | null
  beta: number | null
  gamma: number | null
  absolute?: boolean
  /** iPhone only: degrees clockwise from magnetic north. */
  webkitCompassHeading?: number
  /** iPhone only: how far off the heading may be, in degrees; −1 when the compass needs a figure of eight. */
  webkitCompassAccuracy?: number
}

/** Normalise any angle to 0 ≤ a < 360. */
export const norm360 = (a: number) => ((a % 360) + 360) % 360

/**
 * The way the top edge of the phone points, in degrees clockwise from north, or null when the
 * reading holds no compass direction. `screenAngle` is how far the screen is turned
 * (screen.orientation.angle: 0 upright, 90 turned to the left); the top edge of the screen is
 * then that many degrees clockwise from the top of the phone.
 */
export function headingFrom(e: OrientationReading, screenAngle = 0): number | null {
  const ios = e.webkitCompassHeading
  if (typeof ios === 'number' && Number.isFinite(ios)) return norm360(ios + screenAngle)
  if (e.absolute === true && typeof e.alpha === 'number' && Number.isFinite(e.alpha)) return norm360(360 - e.alpha + screenAngle)
  return null
}

/** The phone is close enough to flat for the heading to be right (tilted less than 35° either way). */
export function isFlat(e: OrientationReading): boolean {
  const b = e.beta ?? 0
  const g = e.gamma ?? 0
  return Math.abs(b) < 35 && Math.abs(g) < 35
}

/** The compass says it is unsure: iPhone's accuracy is −1 (needs a figure of eight) or worse than 20°. */
export function needsCalibration(e: OrientationReading): boolean {
  const a = e.webkitCompassAccuracy
  return typeof a === 'number' && (a < 0 || a > 20)
}

/**
 * A steadier heading: moves `k` of the way from the last heading to the new one, the short way
 * round (so 359° and 1° average to 0°, not 180°).
 */
export function smoothHeading(prev: number | null, next: number, k = 0.3): number {
  if (prev === null) return norm360(next)
  let d = norm360(next) - norm360(prev)
  if (d > 180) d -= 360
  if (d < -180) d += 360
  return norm360(prev + d * k)
}

/** Where the person stood when they took the reading. */
export type Stance = 'front' | 'back'

/**
 * The way the house's front faces (its facing direction, 向), from a reading taken either in the
 * front doorway looking out ('front'), or with the back to the front door looking into the
 * house ('back', which reads the sitting direction, 坐). The front and back are opposite.
 */
export function facingFrom(heading: number, stance: Stance): number {
  return norm360(stance === 'front' ? heading : heading + 180)
}

/** The way the back of the house faces (its sitting direction, 坐): opposite the front. */
export const sittingFrom = (facing: number) => norm360(facing + 180)

/** A heading rounded to half a degree, as the house chart's form takes it. */
export const roundHalf = (deg: number) => norm360(Math.round(deg * 2) / 2)

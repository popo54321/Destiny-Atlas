// Reading the phone's compass through the browser alone (no app plugin), for the web app, the
// iPhone home-screen web app and the Android app's WebView alike. iPhone asks permission first,
// and only from a tap, so `startCompass` must be called straight from a button's click handler.
// Computers and phones with no compass never send a usable reading: after `waitMs` the status
// says so, and the page offers to type the direction in.
import { headingFrom, isFlat, needsCalibration, type OrientationReading } from './heading.ts'

export type CompassStatus =
  /** Waiting for the person's answer to the iPhone permission question. */
  | 'asking'
  /** Listening, with no reading yet. */
  | 'waiting'
  /** Readings are coming in. */
  | 'live'
  /** The person (or the phone) said no. */
  | 'denied'
  /** No sensor, or nothing came in time (most computers). */
  | 'none'
  /** Readings came, but none says where north is. */
  | 'relative'

export interface CompassFix {
  heading: number
  flat: boolean
  calibrate: boolean
}

/** The window parts the sensor uses, so the tests can hand in a fake one. */
export interface CompassWindow {
  addEventListener: (type: string, fn: (e: Event) => void) => void
  removeEventListener: (type: string, fn: (e: Event) => void) => void
  setTimeout: (fn: () => void, ms: number) => unknown
  clearTimeout: (id: unknown) => void
  DeviceOrientationEvent?: unknown
  screen?: { orientation?: { angle?: number } }
  ondeviceorientationabsolute?: unknown
}

type Ask = { requestPermission?: () => Promise<string> }

export interface StartOptions {
  onFix: (f: CompassFix) => void
  onStatus: (s: CompassStatus) => void
  /** How long to wait for a first reading before giving up. */
  waitMs?: number
  win?: CompassWindow
}

/**
 * Starts listening. Returns a function that stops it. Call it from a tap: on iPhone the first
 * thing it does is ask permission, which iOS allows only while handling a tap.
 */
export function startCompass({ onFix, onStatus, waitMs = 3000, win = window as unknown as CompassWindow }: StartOptions): () => void {
  let stopped = false
  let listening = false
  let sawAny = false
  let sawHeading = false
  let timer: unknown = null
  const types: string[] = []

  const handler = (ev: Event) => {
    if (stopped) return
    const e = ev as unknown as OrientationReading
    if (e.alpha === null && e.webkitCompassHeading === undefined) return // a computer's empty event
    sawAny = true
    const heading = headingFrom(e, win.screen?.orientation?.angle ?? 0)
    if (heading === null) return
    if (!sawHeading) {
      sawHeading = true
      onStatus('live')
    }
    onFix({ heading, flat: isFlat(e), calibrate: needsCalibration(e) })
  }

  const listen = () => {
    if (stopped) return
    listening = true
    // Android names its compass event apart; iPhone puts the heading on the ordinary one.
    if ('ondeviceorientationabsolute' in win) types.push('deviceorientationabsolute')
    types.push('deviceorientation')
    for (const t of types) win.addEventListener(t, handler)
    onStatus('waiting')
    timer = win.setTimeout(() => {
      if (stopped || sawHeading) return
      onStatus(sawAny ? 'relative' : 'none')
    }, waitMs)
  }

  const DOE = win.DeviceOrientationEvent as Ask | undefined
  if (!DOE) {
    onStatus('none')
  } else if (typeof DOE.requestPermission === 'function') {
    onStatus('asking')
    let asked: Promise<string>
    try {
      asked = DOE.requestPermission()
    } catch {
      asked = Promise.resolve('denied')
    }
    asked.then(
      (answer) => (answer === 'granted' ? listen() : !stopped && onStatus('denied')),
      () => !stopped && onStatus('denied'),
    )
  } else {
    listen()
  }

  return () => {
    stopped = true
    if (timer !== null) win.clearTimeout(timer)
    if (listening) for (const t of types) win.removeEventListener(t, handler)
  }
}

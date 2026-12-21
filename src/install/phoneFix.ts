// The phone layout when a browser lays the page out like a computer screen.
// Po, 21 December 2026: the web app on the home screen showed the desktop site.
// A phone's "Desktop site" (Chrome) or "Request Desktop Website" (Safari) setting
// carries over into the installed web app: the browser then lays the page out
// about 980 px wide and ignores the viewport tag, so none of the phone-width
// styles apply and everything is tiny.
//
// At start-up, and when the phone turns, this checks whether the page is laid
// out much wider than the phone's own screen. If so it first asks again for the
// phone's width in the viewport tag. If the browser still lays it out wide, it
// scales the page up to the phone's width (zoom) and adds the class phone-fix
// to <html>; the build copies every phone-width style rule under html.phone-fix
// (vite.config.ts, phoneFixRules), so the page looks as it does in the browser.
/** The class on <html> while the fix is on. vite.config.ts uses the same name: keep the two in step. */
export const ZOOM_CLASS = 'phone-fix'

export interface ScreenFacts {
  /** How wide the browser lays the page out, in CSS pixels. */
  layoutWidth: number
  screenWidth: number
  screenHeight: number
  /** A touch screen (a phone or tablet, not a mouse). */
  touch: boolean
  landscape: boolean
}

/** Room for scroll bars and rounding before a wide layout counts as the desktop site. */
const SLACK = 40

/** The phone's own width in CSS pixels when the page is laid out wider than the screen, or null when all is well. */
export function phoneWidth(s: ScreenFacts): number | null {
  if (!s.touch) return null
  const long = Math.max(s.screenWidth, s.screenHeight)
  const short = Math.min(s.screenWidth, s.screenHeight)
  if (!long || s.layoutWidth <= long + SLACK) return null
  return s.landscape ? long : short
}

function facts(): ScreenFacts {
  return {
    layoutWidth: document.documentElement.clientWidth,
    screenWidth: screen.width,
    screenHeight: screen.height,
    touch: window.matchMedia?.('(pointer: coarse)').matches ?? false,
    landscape: window.matchMedia?.('(orientation: landscape)').matches ?? false,
  }
}

/** Checks the layout now and whenever the phone turns. */
export function setUpPhoneFix() {
  const html = document.documentElement
  const check = () => {
    // Measure without the earlier fix, so the browser's own width shows.
    html.classList.remove(ZOOM_CLASS)
    html.style.removeProperty('zoom')
    const width = phoneWidth(facts())
    if (!width) return
    document.querySelector('meta[name="viewport"]')?.setAttribute('content', `width=${width}, initial-scale=1`)
    requestAnimationFrame(() => {
      const still = phoneWidth(facts())
      if (!still) return
      html.classList.add(ZOOM_CLASS)
      html.style.setProperty('zoom', String(html.clientWidth / still))
    })
  }
  check()
  window.matchMedia?.('(orientation: landscape)').addEventListener?.('change', () => setTimeout(check, 300))
}

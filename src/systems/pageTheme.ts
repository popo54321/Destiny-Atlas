// The page frame (background, header, tabs, buttons) always wears the app's
// own look (Holy Moo; still named ATLAS in themes.ts). Each art's own sections carry that art's theme and style on
// their wrappers (themeStyle and data-art), so only they change.
import { ATLAS, type ArtTheme } from './themes.ts'

/** Root CSS variables for a theme. */
function themeVars(t: ArtTheme): Record<string, string> {
  return {
    '--accent': t.accent,
    '--gold': t.accent2,
    '--accent3': t.accent3,
    '--bg': t.paper,
    '--card': t.card,
    '--border': t.border,
    '--heading': t.heading,
    '--heading-font': t.font,
    '--serif': t.font,
  }
}

/** A look for the whole page: its name (the root's `data-look`) and its colours. */
export interface PageLook {
  id: string
  theme: ArtTheme
}

/** The app's own look (Holy Moo), worn by the shell's tabs and by both sections today. */
export const ATLAS_LOOK: PageLook = { id: 'atlas', theme: ATLAS }

/** Put a look on the whole document. */
export function applyLook(look: PageLook, doc: Document = document): void {
  const root = doc.documentElement
  for (const [k, v] of Object.entries(themeVars(look.theme))) root.style.setProperty(k, v)
  root.dataset.look = look.id
  const meta = doc.querySelector('meta[name="theme-color"]')
  if (meta) meta.setAttribute('content', look.theme.accent)
}

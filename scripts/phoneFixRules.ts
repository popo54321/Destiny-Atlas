// A PostCSS step for the build (vite.config.ts): the phone layout for phones
// that ask for the desktop site. src/install/phoneFix.ts explains when the
// class html.phone-fix is set.
import type { Plugin as CssPlugin, Rule } from 'postcss'

/** Puts html.phone-fix in front of a selector (":root" and "html" get the class themselves). */
export function phoneFixSelector(sel: string): string {
  const s = sel.trim()
  if (/^html\b/.test(s)) return s.replace(/^html/, 'html.phone-fix')
  if (/^:root\b/.test(s)) return s.replace(/^:root/, ':root.phone-fix')
  return `html.phone-fix ${s}`
}

/**
 * PostCSS: after every phone-width block (@media (max-width: …px)), the same rules again under
 * html.phone-fix, outside the media block. src/install/phoneFix.ts adds that class when a phone
 * lays the page out like a computer screen (its "desktop site" setting), so the phone styles
 * still apply there.
 */
export function phoneFixRules(): CssPlugin {
  return {
    postcssPlugin: 'phone-fix-rules',
    OnceExit(root) {
      root.walkAtRules('media', (at) => {
        if (at.parent?.type !== 'root' || !/^\(max-width:\s*\d+px\)$/.test(at.params.trim())) return
        const copies: Rule[] = []
        at.clone().each((n) => {
          if (n.type !== 'rule') return
          n.selectors = n.selectors.map(phoneFixSelector)
          copies.push(n)
        })
        if (copies.length) at.after(copies)
      })
    },
  }
}

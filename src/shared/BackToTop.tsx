// A round "back to the top" button for phones: it shows once the page has been
// scrolled down a screen and a half, and scrolls back up when tapped (Po,
// 21 December 2026: "it tiring to scroll up"). The CSS keeps it to phone-width
// screens (index.css, .to-top).
import { useEffect, useState } from 'react'
import { pick, useLang } from '../i18n/lang.ts'
import { APP_WORDS } from '../app/words.ts'
import { farDown } from './farDown.ts'

export default function BackToTop() {
  const [lang] = useLang()
  const [show, setShow] = useState(false)
  useEffect(() => {
    const onScroll = () => setShow(farDown(window.scrollY, window.innerHeight))
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])
  if (!show) return null
  const label = pick(APP_WORDS, lang).toTop
  return (
    <button
      type="button"
      className="to-top"
      aria-label={label}
      title={label}
      onClick={() => {
        const smooth = !window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
        window.scrollTo({ top: 0, behavior: smooth ? 'smooth' : 'auto' })
      }}
    >
      <span aria-hidden="true">↑</span>
    </button>
  )
}

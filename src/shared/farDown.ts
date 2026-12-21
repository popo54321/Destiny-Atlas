// When the back-to-the-top button shows (BackToTop.tsx).

/** True once the page is scrolled more than a screen and a half down, far enough for the button to help. */
export const farDown = (scrollY: number, screenHeight: number) => scrollY > screenHeight * 1.5

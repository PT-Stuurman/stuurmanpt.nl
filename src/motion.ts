/**
 * Scroll reveals and image fade-ins, with no animation library.
 * Content below the fold rises in as it scrolls into view, in a short stagger.
 * Nothing is hidden when the visitor prefers reduced motion.
 */
const TARGETS =
  'main section:not(#top) :is(h2, h3, p, article, img, ul, ol, form, blockquote, svg[role="img"], a.chamfer, .reveal-me)'

export function initMotion() {
  if (typeof window === 'undefined') return
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches

  // Images below the fold fade in once loaded.
  const fadeImages = () =>
    document.querySelectorAll<HTMLImageElement>('main img:not([data-fade])').forEach((img) => {
      img.dataset.fade = '1'
      if (reduced || img.complete || img.getBoundingClientRect().top < window.innerHeight) return
      img.classList.add('img-fade')
      img.addEventListener('load', () => img.classList.add('is-loaded'), { once: true })
      img.addEventListener('error', () => img.classList.add('is-loaded'), { once: true })
    })

  if (reduced || !('IntersectionObserver' in window)) {
    fadeImages()
    return
  }

  const io = new IntersectionObserver(
    (entries) => {
      let n = 0
      for (const e of entries) {
        if (!e.isIntersecting) continue
        const el = e.target as HTMLElement
        el.style.setProperty('--d', `${Math.min(n++, 5) * 70}ms`)
        el.classList.add('is-in')
        io.unobserve(el)
      }
    },
    { rootMargin: '0px 0px -6% 0px', threshold: 0.08 },
  )

  const tag = () => {
    fadeImages()
    document.querySelectorAll<HTMLElement>(TARGETS).forEach((el) => {
      if (el.dataset.rv) return
      el.dataset.rv = '1'
      // Animate the outermost match only, never content already on screen or inside dialogs.
      if (el.parentElement?.closest('.reveal') || el.closest('[role="dialog"]')) return
      const r = el.getBoundingClientRect()
      if (r.height === 0 || r.top < window.innerHeight * 0.92) return
      el.classList.add('reveal')
      io.observe(el)
    })
  }

  tag()
  const main = document.querySelector('main')
  if (main) new MutationObserver(tag).observe(main, { childList: true, subtree: true })
}

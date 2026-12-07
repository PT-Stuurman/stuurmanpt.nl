/**
 * Visitor behaviour, sent as Vercel Web Analytics custom events. No cookies, no personal data.
 * One delegated click listener reads what was clicked, plus a one-time "section seen" per section.
 * Custom events show under Analytics > Events (Vercel Pro plan; on Hobby they are dropped).
 */
import { track } from '@vercel/analytics'

type Props = Record<string, string | number | boolean | null>
const send = (name: string, props?: Props) => {
  try {
    track(name, props)
  } catch {
    /* analytics must never break the site */
  }
}

/** Which part of the page an element sits in. */
const area = (el: Element) => el.closest('section[id], header, footer')?.getAttribute('id') || el.closest('header, footer')?.tagName.toLowerCase() || 'page'
const label = (el: Element) => (el.getAttribute('aria-label') || el.textContent || '').replace(/\s+/g, ' ').replace(/[^\w?!.)]+$/, '').trim().slice(0, 60)

function onClick(e: MouseEvent) {
  const el = (e.target as Element | null)?.closest('a, button')
  if (!el) return
  const href = el.getAttribute('href') || ''
  const where = area(el)
  const text = label(el)

  if (href.startsWith('https://wa.me')) return send('contact', { channel: 'whatsapp', where })
  if (href.startsWith('tel:')) return send('contact', { channel: 'phone', where })
  if (href.startsWith('mailto:')) return send('contact', { channel: 'email', where })
  if (href.includes('instagram.com')) return send('contact', { channel: 'instagram', where })
  if (href.includes('google.com/maps')) return send('contact', { channel: 'maps', where })
  if (href === '#intake' || /book/i.test(text)) return send('book click', { where, button: text })
  if (/^choose /.test(text)) return send('plan chosen', { plan: text.replace(/^choose /, '') })
  if (/story$/.test(text) && where !== 'stories') {
    if (el.getAttribute('aria-expanded') === 'false') send('full story opened')
    return
  }
  if (el.closest('#faq') && el.getAttribute('aria-expanded') === 'false') return send('faq opened', { question: text })
  if (el.closest('#plans') && el.tagName === 'BUTTON' && !/close/.test(text)) return send('plan details', { plan: text })
  if (/(next|previous) story/.test(text)) return send('stories arrow', { dir: text.startsWith('next') ? 'next' : 'previous' })
  if (el.closest('header') && el.getAttribute('aria-expanded') === 'false') return send('menu opened')
  if (href.startsWith('#') && el.closest('header')) return send('menu link', { to: href })
}

export function initTracking() {
  if (typeof window === 'undefined') return
  document.addEventListener('click', onClick, { capture: true, passive: true })

  // How far people get: each section counts once per visit when half of it is on screen.
  if (!('IntersectionObserver' in window)) return
  const seen = new Set<string>()
  const io = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        const id = (e.target as HTMLElement).id
        if (!e.isIntersecting || seen.has(id)) continue
        seen.add(id)
        send('section seen', { section: id })
        io.unobserve(e.target)
      }
    },
    { threshold: 0.35 },
  )
  document.querySelectorAll('main section[id]').forEach((s) => io.observe(s))

  // Carousel swipes: one event per visit, the first time someone scrolls the quotes.
  const track = document.querySelector('#stories [aria-roledescription="carousel"] > div')
  track?.addEventListener('scroll', () => send('stories swiped'), { once: true, passive: true })
}

export const trackEvent = send

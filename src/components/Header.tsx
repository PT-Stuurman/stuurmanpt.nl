import { useEffect, useRef, useState } from 'react'
import { LogoPt } from './Logo'
import { ButtonLink } from './Button'
import { contact, plans } from '../content'
import { openPlan } from '../planEvents'

type Sub = { label: string; href: string; onClick?: () => void; external?: boolean }
type Item = { label: string; href: string; subs: Sub[] }

const waText = encodeURIComponent('hi jaap, i would like to book my free intro.')

const items: Item[] = [
  { label: 'home', href: '#top', subs: [] },
  {
    label: 'plans',
    href: '#plans',
    subs: plans.map((p) => ({ label: p.name, href: `#plan-${p.id}`, onClick: () => openPlan(p.id) })),
  },
  {
    label: 'about jaap',
    href: '#about',
    subs: [
      { label: 'my story', href: '#story' },
      { label: 'approach', href: '#approach' },
      { label: 'the studio', href: '#studio' },
    ],
  },
  {
    label: 'contact',
    href: '#intake',
    subs: [
      { label: 'book an intro', href: '#intake' },
      { label: 'whatsapp', href: `https://wa.me/${contact.whatsapp}?text=${waText}`, external: true },
      { label: 'email', href: `mailto:${contact.email}`, external: true },
    ],
  },
]

export function Header() {
  const [open, setOpen] = useState(false)
  const [section, setSection] = useState<string | null>('plans')
  const [scrolled, setScrolled] = useState(false)
  const menuBtn = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false)
        menuBtn.current?.focus()
      }
    }
    if (open) window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  const close = () => setOpen(false)

  return (
    <>
      <header
        className={`sticky top-0 z-40 px-page transition-colors ${scrolled || open ? 'bg-black' : 'bg-black/0'} text-white on-dark`}
      >
        <div className="mx-auto flex h-16 max-w-[1344px] items-center justify-between gap-4">
          <a href="#top" onClick={close} className="flex min-h-[44px] items-center" aria-label="stuurman pt, back to top">
            <LogoPt className="h-[26px] w-auto lg:h-[30px]" title="stuurman pt" />
          </a>

          <nav aria-label="main" className="hidden items-center gap-1 lg:flex">
            {items.slice(1).map((it) => (
              <a key={it.label} href={it.href} className="label px-3 py-3 text-[16px] text-white/80 transition-colors hover:text-white">
                <span className="link-grow pb-0.5">{it.label}</span>
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <ButtonLink href="#intake" size="md" icon={null} onClick={close} className="!px-6">
              <span className="lg:hidden">book</span>
              <span className="hidden lg:inline">book your intro</span>
            </ButtonLink>
            <button
              ref={menuBtn}
              type="button"
              className="flex h-11 w-11 items-center justify-center lg:hidden"
              aria-expanded={open}
              aria-controls="menu"
              aria-label={open ? 'close menu' : 'open menu'}
              onClick={() => setOpen((o) => !o)}
            >
              {open ? (
                <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true">
                  <path d="M3 3l14 14M17 3L3 17" stroke="currentColor" strokeWidth="2" />
                </svg>
              ) : (
                <svg width="24" height="14" viewBox="0 0 24 14" aria-hidden="true">
                  <path d="M0 1h24M6 13h18" stroke="currentColor" strokeWidth="2" />
                </svg>
              )}
            </button>
          </div>
        </div>
      </header>

      {open && (
        <div id="menu" role="dialog" aria-modal="true" aria-label="menu" className="on-dark fixed inset-0 top-16 z-30 flex flex-col bg-black text-white animate-[fade-in_0.25s_ease-out] lg:hidden">
          <ul className="flex-1 overflow-y-auto px-page pt-2">
            {items.map((it, n) => {
              const isOpen = section === it.label
              const hasSubs = it.subs.length > 0
              return (
                <li key={it.label} className="load-rise border-b border-white/15" style={{ ['--d' as string]: `${60 + n * 60}ms` }}>
                  {hasSubs ? (
                    <button
                      type="button"
                      className={`label flex min-h-[52px] w-full items-center justify-between text-[24px] ${isOpen ? 'text-sage' : ''}`}
                      aria-expanded={isOpen}
                      onClick={() => setSection(isOpen ? null : it.label)}
                    >
                      <span>{it.label}</span>
                      <span className="flex items-center gap-4 font-ui text-[14px] font-medium">
                        {!isOpen && <span className="text-white/50">{it.subs.length}</span>}
                        <span aria-hidden="true" className="text-[20px]">{isOpen ? '–' : '+'}</span>
                      </span>
                    </button>
                  ) : (
                    <a href={it.href} onClick={close} className="label flex min-h-[52px] items-center justify-between text-[24px]">
                      <span>{it.label}</span>
                      <span aria-hidden="true" className="font-ui text-[18px]">→</span>
                    </a>
                  )}
                  {hasSubs && isOpen && (
                    <ul className="pb-3 animate-[fade-in_0.3s_ease-out]">
                      {it.subs.map((s) => (
                        <li key={s.label}>
                          <a
                            href={s.href}
                            {...(s.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                            onClick={() => {
                              close()
                              s.onClick?.()
                            }}
                            className="flex min-h-[44px] items-center justify-between pl-4 text-[15px] text-white/85"
                          >
                            <span>{s.label}</span>
                            <span aria-hidden="true">→</span>
                          </a>
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              )
            })}
          </ul>
          <div className="px-page pb-safe pt-4">
            <ButtonLink href="#intake" full onClick={close}>
              book your intro
            </ButtonLink>
            <p className="mt-3 flex justify-center gap-3 text-[12px] text-white/60">
              <a href={`https://wa.me/${contact.whatsapp}`} target="_blank" rel="noopener noreferrer" className="py-2">whatsapp</a>
              <span aria-hidden="true" className="py-2">·</span>
              <a href={`mailto:${contact.email}`} className="py-2">email</a>
              <span aria-hidden="true" className="py-2">·</span>
              <a href={contact.instagramUrl} target="_blank" rel="noopener noreferrer" className="py-2">{contact.instagram}</a>
            </p>
          </div>
        </div>
      )}
    </>
  )
}

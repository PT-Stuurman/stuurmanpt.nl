import { useState } from 'react'
import { RampHeadline } from '../components/RampHeadline'
import { Eyebrow } from '../components/Eyebrow'
import { copy } from '../content'

/** Short FAQ, accordion: one answer open at a time. */
export function Faq() {
  const f = copy.faq
  const [open, setOpen] = useState<number | null>(null)
  return (
    <section id="faq" aria-label="faq" className="px-page mx-auto max-w-[1440px] py-14 lg:py-24">
      <div className="lg:grid lg:grid-cols-12 lg:gap-6">
        <div className="lg:col-span-4">
          <Eyebrow parts={f.eyebrow} />
          <RampHeadline text={f.headline} className="mt-3 text-[clamp(44px,12vw,56px)] lg:text-[clamp(56px,5vw,76px)]" />
        </div>
        <ul className="mt-8 border-t border-black/15 lg:col-span-7 lg:col-start-6 lg:mt-0">
          {f.items.map((it, n) => {
            const isOpen = open === n
            return (
              <li key={it.q} className="border-b border-black/15">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`faq-${n}`}
                  onClick={() => setOpen(isOpen ? null : n)}
                  className="flex min-h-[60px] w-full items-center justify-between gap-6 py-4 text-left text-[17px] font-medium"
                >
                  <span>{it.q}</span>
                  <span aria-hidden="true" className={`text-[22px] leading-none transition-transform duration-300 ${isOpen ? 'rotate-45' : ''}`}>
                    +
                  </span>
                </button>
                <div
                  id={`faq-${n}`}
                  role="region"
                  className={`grid transition-[grid-template-rows] duration-300 ease-out ${isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}
                >
                  <p className={`overflow-hidden pr-10 text-[15px] text-black/80 ${isOpen ? 'pb-5' : ''}`} hidden={!isOpen}>
                    {it.a}
                  </p>
                </div>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}

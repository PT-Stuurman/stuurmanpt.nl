import { useEffect, useRef, useState } from 'react'
import { RampHeadline } from '../components/RampHeadline'
import { Eyebrow } from '../components/Eyebrow'
import { Button } from '../components/Button'
import { copy, planFilters, plans, type Plan, type PlanGroup } from '../content'
import { choosePlan } from '../planEvents'

function Bullets({ items, dark }: { items: string[]; dark?: boolean }) {
  return (
    <ul className={`space-y-1.5 text-[14px] ${dark ? 'text-white/85' : 'text-black/75'}`}>
      {items.map((b) => (
        <li key={b} className="flex gap-3">
          <span aria-hidden="true">—</span>
          <span>{b}</span>
        </li>
      ))}
    </ul>
  )
}

function PlanCard({ plan }: { plan: Plan }) {
  const dark = !!plan.featured
  return (
    <article
      id={`plan-${plan.id}`}
      className={`anchor flex flex-col p-6 transition-transform duration-300 ease-out hover:-translate-y-1.5 lg:p-7 ${dark ? 'chamfer on-dark text-white [--cut:18px] [--fill:var(--colour-black)]' : 'chamfer-line [--cut:18px]'}`}
    >
      <p className="eyebrow flex justify-between">
        <span>{plan.tag}</span>
        {dark && <span className="lg:hidden" />}
      </p>
      <h3 className="label mt-2 text-[26px] leading-tight lg:text-[28px]">{plan.name}</h3>
      <p className="mt-3 flex flex-wrap items-baseline gap-x-2 gap-y-1">
        <span className="whitespace-nowrap font-display text-[34px] leading-none" style={{ fontWeight: 800 }}>
          {plan.price}
        </span>
        <span className={`text-[12px] ${dark ? 'text-white/60' : 'text-black/60'}`}>{plan.priceNote}</span>
      </p>
      <div className={`my-5 h-px ${dark ? 'bg-white/20' : 'bg-black/15'}`} />
      <Bullets items={plan.bullets} dark={dark} />
      <div className="mt-auto pt-6">
        <Button full size="md" onClick={() => choosePlan(plan.intake)} aria-label={`choose ${plan.name}`}>
          choose this plan
        </Button>
      </div>
    </article>
  )
}

function Sheet({ plan, onClose }: { plan: Plan; onClose: () => void }) {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    document.body.style.overflow = 'hidden'
    ref.current?.focus()
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [onClose])
  return (
    <div className="fixed inset-0 z-50 flex items-end bg-black/50 animate-[fade-in_0.25s_ease-out]" onClick={onClose}>
      <div
        ref={ref}
        tabIndex={-1}
        role="dialog"
        aria-modal="true"
        aria-labelledby="sheet-title"
        className="pb-safe max-h-[88vh] w-full overflow-y-auto bg-white px-5 pt-3 outline-none animate-[sheet-up_0.4s_cubic-bezier(0.2,0.8,0.2,1)]"
        onClick={(e) => e.stopPropagation()}
      >
        <div aria-hidden="true" className="mx-auto mb-4 h-1 w-10 bg-black/25" />
        <div className="flex items-start justify-between">
          <p className="eyebrow pt-1">{plan.tag}</p>
          <button type="button" onClick={onClose} aria-label="close details" className="-mr-3 -mt-2 flex h-11 w-11 items-center justify-center">
            <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
              <path d="M2 2l12 12M14 2L2 14" stroke="currentColor" strokeWidth="2" />
            </svg>
          </button>
        </div>
        <RampHeadline as="h3" text={plan.name} className="text-[36px]" />
        <p className="mt-3 flex flex-wrap items-baseline gap-x-2 gap-y-1">
          <span className="whitespace-nowrap font-display text-[44px] leading-none" style={{ fontWeight: 800 }}>
            {plan.price}
          </span>
          <span className="text-[13px] text-black/60">{plan.priceNote}</span>
        </p>
        <div className="my-5 h-px bg-black/15" />
        <Bullets items={plan.bullets} />
        <p className="mt-8 text-[12px] text-black/60">{copy.plans.sheetFootnote}</p>
        <Button
          variant="dark"
          full
          className="mb-2 mt-3"
          icon={<span aria-hidden="true">→</span>}
          onClick={() => {
            onClose()
            choosePlan(plan.intake)
          }}
        >
          choose this plan
        </Button>
      </div>
    </div>
  )
}

export function Plans() {
  const [filter, setFilter] = useState<'all' | PlanGroup>('all')
  const [sheet, setSheet] = useState<Plan | null>(null)
  const p = copy.plans
  const featured = plans.find((x) => x.featured)!
  const groups: { title: string; ids: string[] }[] = [
    { title: 'single sessions', ids: ['1-on-1-session', 'duo-training'] },
    { title: 'alongside your training', ids: ['online-coaching'] },
  ]

  useEffect(() => {
    const onOpen = (e: Event) => {
      const id = (e as CustomEvent<string>).detail
      const plan = plans.find((x) => x.id === id)
      if (plan && window.matchMedia('(max-width: 1023px)').matches && !plan.featured) {
        setTimeout(() => setSheet(plan), 350)
      }
    }
    window.addEventListener('plan:open', onOpen)
    return () => window.removeEventListener('plan:open', onOpen)
  }, [])

  const shown = plans.filter((x) => filter === 'all' || x.group === filter)
  // Desktop order follows the mockup: featured plan in the top-right slot.
  const desktopOrder = ['1-on-1-session', 'duo-training', '12-week-plan', 'online-coaching']
  shown.sort((a, b) => desktopOrder.indexOf(a.id) - desktopOrder.indexOf(b.id))

  return (
    <section id="plans" aria-label="plans" className="px-page mx-auto max-w-[1440px] py-14 lg:py-24">
      <Eyebrow parts={p.eyebrow} />
      <div className="mt-3 lg:flex lg:items-end lg:justify-between">
        <RampHeadline text={p.headline} className="text-[clamp(40px,11vw,56px)] lg:text-[clamp(72px,7vw,110px)]" />
        <p className="mt-3 max-w-[300px] text-[15px] text-black/75 lg:mt-0">
          {p.line}
        </p>
      </div>

      {/* Desktop catalogue */}
      <div className="hidden lg:block">
        <div role="group" aria-label="filter plans" className="mt-10 flex flex-wrap gap-2">
          {planFilters.map((f) => {
            const active = filter === f.id
            return (
              <button
                key={f.id}
                type="button"
                aria-pressed={active}
                onClick={() => setFilter(f.id)}
                className={`label h-11 px-5 text-[15px] ${active ? 'chamfer text-white [--cut:8px] [--fill:var(--colour-black)]' : 'chamfer-line'}`}
              >
                {f.label}
              </button>
            )
          })}
        </div>
        <div className="mt-8 grid grid-cols-2 gap-5 xl:grid-cols-4">
          {shown.map((plan) => (
            <PlanCard key={plan.id} plan={plan} />
          ))}
        </div>
      </div>

      {/* Mobile: featured card + lists */}
      <div className="mt-8 lg:hidden">
        <PlanCard plan={featured} />
        {groups.map((g) => (
          <div key={g.title} className="mt-8">
            <h3 className="eyebrow mb-1">{g.title}</h3>
            <ul>
              {g.ids.map((id) => {
                const plan = plans.find((x) => x.id === id)!
                return (
                  <li key={id} id={`plan-${id}`} className="anchor border-b border-black/15">
                    <button
                      type="button"
                      onClick={() => setSheet(plan)}
                      className="group flex min-h-[64px] w-full items-center gap-3 py-3 text-left transition-colors active:bg-black/5"
                      aria-haspopup="dialog"
                    >
                      <span className="flex-1">
                        <span className="label block text-[20px] leading-tight">{plan.name}</span>
                        <span className="block text-[13px] text-black/60">{plan.sub}</span>
                      </span>
                      <span className="label whitespace-nowrap text-[18px]">{plan.price}</span>
                      <span aria-hidden="true" className="text-[18px] transition-transform duration-200 group-hover:translate-x-1">›</span>
                    </button>
                  </li>
                )
              })}
            </ul>
          </div>
        ))}
        <p className="mt-4 text-[12px] text-black/60">{p.footnote}</p>
      </div>

      {sheet && <Sheet plan={sheet} onClose={() => setSheet(null)} />}
    </section>
  )
}

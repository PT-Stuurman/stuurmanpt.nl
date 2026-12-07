import { useEffect, useRef, useState, type ReactNode } from 'react'
import { ArrowIcon } from '../components/ArrowIcon'
import { RampHeadline } from '../components/RampHeadline'
import { copy } from '../content'

type Story = (typeof copy.stories.items)[number]
const pad = (n: number) => String(n).padStart(2, '0')

/** One slide, as in the Instagram quote carousel: result headline on sand, quote on a chamfer plate (cobalt = strength, sage = mobility). */
function Slide({ s, n, total }: { s: Story; n: number; total: number }) {
  const strength = s.focus !== 'mobility'
  const plate = strength ? 'bg-cobalt text-white' : 'bg-sage text-black'
  return (
    <figure
      className="flex w-[86%] shrink-0 snap-start flex-col sm:w-[60%] lg:w-[calc(50%-12px)]"
      aria-roledescription="slide"
      aria-label={`${n} of ${total}: ${s.name}`}
    >
      <div className="flex items-center justify-between">
        <p className="label text-[13px]">client stories</p>
        <span className={`clip-chamfer label px-2.5 py-1 text-[12px] [--cut:6px] ${plate}`}>
          {pad(n)}/{pad(total)}
        </span>
      </div>
      <RampHeadline as="p" text={s.result} from={200} to={900} className="mt-4 min-h-[2.2em] lg:min-h-0 text-[clamp(34px,9vw,44px)] lg:text-[44px]" />
      <div className={`clip-chamfer mt-6 flex flex-1 flex-col p-6 [--cut:28px] lg:p-7 lg:[--cut:36px] ${plate}`}>
        <span aria-hidden="true" className="font-display text-[56px] leading-[0.6]" style={{ fontWeight: 900 }}>
          “
        </span>
        <blockquote className="mt-4 flex-1 text-[15px] leading-[1.55]">{s.quote}</blockquote>
        <figcaption className="label mt-6 flex flex-wrap items-baseline gap-x-3 text-[13px]">
          <span className="text-[16px]">{s.name}</span>
          <span className="opacity-80">
            {s.focus}
            {s.span && ` · ${s.span}`}
          </span>
        </figcaption>
      </div>
    </figure>
  )
}

/** Client stories as a swipeable quote carousel, with strong / stronger / strongest on the left. Quotes are verbatim. */
export function Stories({ poster }: { poster?: ReactNode }) {
  const c = copy.stories
  // Same order as the Instagram quote carousel, so cobalt and sage plates alternate.
  const order = ['Riley', 'Anderson Vila Nova', 'Kai Jules', 'Ilana Bergstrom', 'Eran Geva', 'Daniel Bell']
  const items = [...c.items].sort((a, b) => order.indexOf(a.name) - order.indexOf(b.name))
  const track = useRef<HTMLDivElement>(null)
  const [at, setAt] = useState(0)
  const [end, setEnd] = useState(false)

  useEffect(() => {
    const el = track.current
    if (!el) return
    const onScroll = () => {
      const w = (el.firstElementChild as HTMLElement | null)?.offsetWidth ?? 1
      setAt(Math.round(el.scrollLeft / (w + 24)))
      setEnd(el.scrollLeft + el.clientWidth >= el.scrollWidth - 4)
    }
    el.addEventListener('scroll', onScroll, { passive: true })
    return () => el.removeEventListener('scroll', onScroll)
  }, [])

  const go = (d: number) => {
    const el = track.current
    if (!el) return
    const w = (el.firstElementChild as HTMLElement | null)?.offsetWidth ?? el.clientWidth
    el.scrollBy({ left: d * (w + 24), behavior: 'smooth' })
  }
  const arrow = 'chamfer-line flex h-11 w-11 items-center justify-center text-[18px] [--cut:8px] [--fill:var(--colour-sand)] disabled:opacity-30'

  return (
    <div id="stories" className="anchor lg:grid lg:grid-cols-12 lg:gap-6">
      {poster && <div className="mb-14 lg:col-span-4 lg:mb-0 lg:self-center">{poster}</div>}
      <div className="min-w-0 lg:col-span-8 lg:col-start-5" role="region" aria-roledescription="carousel" aria-label="client stories">
        <div
          ref={track}
          className="-mx-[var(--page-x,20px)] flex snap-x snap-mandatory gap-6 overflow-x-auto scroll-px-[var(--page-x,20px)] px-[var(--page-x,20px)] pb-2 [scrollbar-width:none] lg:mx-0 lg:scroll-px-0 lg:px-0 [&::-webkit-scrollbar]:hidden"
        >
          {items.map((s, i) => (
            <Slide key={s.name} s={s} n={i + 1} total={items.length} />
          ))}
        </div>
        <div className="mt-6 flex items-center justify-between">
          <p className="label text-[13px]" aria-live="polite">
            {pad(Math.min(at + 1, items.length))}/{pad(items.length)} · swipe for more
          </p>
          <div className="flex gap-2">
            <button type="button" aria-label="previous story" className={arrow} onClick={() => go(-1)} disabled={at <= 0}>
              <ArrowIcon dir="w" />
            </button>
            <button type="button" aria-label="next story" className={arrow} onClick={() => go(1)} disabled={end}>
              <ArrowIcon />
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

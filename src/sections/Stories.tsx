import { useState } from 'react'
import { RampHeadline } from '../components/RampHeadline'
import { Eyebrow } from '../components/Eyebrow'
import { copy } from '../content'

type Story = (typeof copy.stories.items)[number]

const initials = (name: string) =>
  name
    .split(' ')
    .filter(Boolean)
    .map((w) => w[0])
    .slice(0, 2)
    .join('')

function Meta({ s, dark }: { s: Story; dark?: boolean }) {
  // Colour code from "a plan that grows": strength = black, mobility = sage.
  const tag = s.focus === 'mobility' ? 'bg-sage text-black' : dark ? 'bg-white text-black' : 'bg-black text-white'
  return (
    <div className="flex items-center gap-3">
      <span
        aria-hidden="true"
        className={`clip-chamfer flex h-11 w-11 shrink-0 items-center justify-center font-display text-[15px] [--cut:10px] ${dark ? 'bg-white text-black' : 'bg-black text-white'}`}
        style={{ fontWeight: 800 }}
      >
        {initials(s.name)}
      </span>
      <div className="min-w-0">
        <p className="text-[15px] font-medium">{s.name}</p>
        <p className={`label mt-0.5 flex flex-wrap items-center gap-2 text-[12px] ${dark ? 'text-white/70' : 'text-black/60'}`}>
          <span className={`clip-chamfer px-2 py-0.5 [--cut:5px] ${tag}`}>{s.focus}</span>
          {s.span && <span>{s.span}</span>}
        </p>
      </div>
    </div>
  )
}

function Card({ s }: { s: Story }) {
  return (
    <figure className="chamfer-line reveal-me flex flex-col p-6 [--cut:18px] lg:p-7">
      <RampHeadline as="p" text={s.result} from={300} className="text-[30px] lg:text-[34px]" />
      <blockquote className="mt-4 flex-1 text-[15px] text-black/80">“{s.quote}”</blockquote>
      <figcaption className="mt-6">
        <Meta s={s} />
      </figcaption>
    </figure>
  )
}

/** Client stories, shown inside the sage poster under strong / stronger / strongest. Quotes are verbatim. */
export function Stories() {
  const c = copy.stories
  const [featured, ...rest] = c.items
  const [all, setAll] = useState(false)
  return (
    <div id="stories" className="anchor mt-16 lg:mt-28">
      <div className="lg:grid lg:grid-cols-12 lg:gap-6">
        <div className="lg:col-span-3">
          <Eyebrow parts={c.eyebrow} />
          <p className="mt-4 max-w-[34ch] text-[15px] text-black/80">{c.line}</p>
        </div>
        <figure className="chamfer on-dark reveal-me mt-8 p-6 text-white [--cut:24px] [--fill:var(--colour-black)] lg:col-span-9 lg:mt-0 lg:p-10 lg:[--cut:40px]">
          <RampHeadline as="p" text={featured.result} className="text-[clamp(44px,12vw,56px)] lg:text-[clamp(64px,6vw,96px)]" />
          <blockquote className="mt-6 max-w-[60ch] text-[16px] text-white/85 lg:text-[18px]">“{featured.quote}”</blockquote>
          <figcaption className="mt-8">
            <Meta s={featured} dark />
          </figcaption>
        </figure>
      </div>

      <div className="mt-6 gap-6 space-y-4 md:columns-2 md:space-y-6 lg:columns-3">
        {rest.map((s, n) => (
          <div key={s.name} className={`break-inside-avoid ${!all && n >= 2 ? 'hidden md:block' : ''}`}>
            <Card s={s} />
          </div>
        ))}
      </div>
      {rest.length > 2 && (
        <button
          type="button"
          aria-expanded={all}
          onClick={() => setAll(!all)}
          className="label mt-6 min-h-[44px] text-[14px] underline underline-offset-4 md:hidden"
        >
          {all ? c.less : c.more}
        </button>
      )}
    </div>
  )
}

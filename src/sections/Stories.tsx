import { useState, type ReactNode } from 'react'
import { RampHeadline } from '../components/RampHeadline'
import { Eyebrow } from '../components/Eyebrow'
import { copy } from '../content'

type Story = (typeof copy.stories.items)[number]

function Caption({ s }: { s: Story }) {
  return (
    <figcaption className="label mt-5 flex flex-wrap items-center gap-x-3 gap-y-1 text-[13px]">
      <span className="text-[15px]">{s.name}</span>
      <span className="text-black/75">
        {s.focus}
        {s.span && ` · ${s.span}`}
      </span>
    </figcaption>
  )
}

/** Client stories, quiet, inside the sage poster under strong / stronger / strongest. Quotes are verbatim. */
export function Stories({ poster }: { poster?: ReactNode }) {
  const c = copy.stories
  const [featured, ...rest] = c.items
  const [all, setAll] = useState(false)
  return (
    <div id="stories" className="anchor lg:grid lg:grid-cols-12 lg:gap-6">
      {poster && (
        <div className="mb-14 lg:col-span-4 lg:mb-0">
          <div className="lg:sticky lg:top-[120px]">{poster}</div>
        </div>
      )}
      <div className="lg:col-span-7 lg:col-start-6">
        <Eyebrow parts={c.eyebrow} />
        <figure className="reveal-me mt-6">
          <blockquote className="font-display text-[22px] leading-[1.3] lg:text-[28px]" style={{ fontWeight: 300 }}>
            “{featured.quote}”
          </blockquote>
          <Caption s={featured} />
        </figure>

        <div className="mt-12 grid gap-x-6 gap-y-10 md:grid-cols-2 lg:mt-14">
          {rest.map((s, n) => (
            <figure
              key={s.name}
              className={`reveal-me border-t border-black/25 pt-5 ${!all && n >= 2 ? 'hidden md:block' : ''}`}
            >
              <RampHeadline as="p" text={s.result} from={300} to={800} className="text-[22px]" />
              <blockquote className="mt-3 text-[15px] text-black/80">“{s.quote}”</blockquote>
              <Caption s={s} />
            </figure>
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
    </div>
  )
}

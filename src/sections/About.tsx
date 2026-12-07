import { useState } from 'react'
import { ArrowIcon } from '../components/ArrowIcon'
import { RampHeadline } from '../components/RampHeadline'
import { Eyebrow } from '../components/Eyebrow'
import { copy } from '../content'
import { photo } from '../img'
import { ButtonLink } from '../components/Button'

/** Meet Jaap: photo plus a short intro. The rest of the story opens on request. */
const SHORT = [0, 4]

export function About() {
  const f = copy.founder
  const [more, setMore] = useState(false)
  const paras = f.story.paragraphs
  const rest = paras.filter((_, i) => !SHORT.includes(i))
  return (
    <section id="about" aria-label="meet jaap" className="px-page mx-auto max-w-[1440px] py-14 lg:py-24">
      <Eyebrow parts={f.eyebrow} />

      <div id="story" className="anchor mt-6 grid gap-8 lg:grid-cols-12 lg:gap-6">
        <div className="lg:col-span-5">
          <img
            {...photo('seated', [640, 1200, 1800])}
            sizes="(min-width: 1024px) 440px, 100vw"
            alt="Jaap Stuurman, seated, in black and white"
            loading="lazy"
            width={1200}
            height={1799}
            className="clip-chamfer bg-photo-fallback aspect-[4/5] w-full object-cover object-[50%_20%] [--cut:32px] lg:h-[560px] lg:w-full lg:max-w-[440px] lg:[--cut:56px]"
          />
          <div className="mt-5 lg:mt-6">
            <h2 className="label text-[22px] leading-tight lg:text-[28px]">{f.name}</h2>
            <p className="mt-2 text-[12px] text-black/60 lg:text-[13px]">{f.role}</p>
          </div>
        </div>

        <div className="lg:col-span-6 lg:col-start-7 lg:pt-6">
          <RampHeadline text={f.story.headline} className="text-[clamp(44px,12vw,56px)] lg:text-[clamp(56px,5vw,76px)]" />
          <div className="mt-6 max-w-[62ch] space-y-4 text-[16px] text-black/85 lg:mt-8">
            {SHORT.map((i) => (
              <p key={i}>{paras[i]}</p>
            ))}
            {more && (
              <div id="story-more" className="space-y-4 animate-[fade-in_0.4s_ease-out]">
                {rest.map((p) => (
                  <p key={p.slice(0, 24)}>{p}</p>
                ))}
              </div>
            )}
          </div>
          <button
            type="button"
            aria-expanded={more}
            aria-controls="story-more"
            onClick={() => setMore((m) => !m)}
            className="label mt-4 flex min-h-[44px] items-center gap-2 text-[16px]"
          >
            {more ? 'show less' : 'read my full story'}
            <span aria-hidden="true" className={`inline-flex transition-transform duration-200 ${more ? 'rotate-180' : ''}`}><ArrowIcon dir="s" /></span>
          </button>
          <ButtonLink href="#intake" full className="mt-6 lg:w-auto">
            {f.story.cta}
          </ButtonLink>
        </div>
      </div>
    </section>
  )
}

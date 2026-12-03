import { RampHeadline } from '../components/RampHeadline'
import { Eyebrow } from '../components/Eyebrow'
import { copy, contact } from '../content'
import { photo } from '../img'
import { ButtonLink } from '../components/Button'

export function About() {
  const f = copy.founder
  return (
    <section id="about" aria-label="about jaap" className="px-page mx-auto max-w-[1440px] py-14 lg:py-24">
      <Eyebrow parts={f.eyebrow} />

      <div id="story" className="anchor mt-6 grid gap-8 lg:grid-cols-12 lg:gap-6">
        <div className="lg:sticky lg:top-24 lg:col-span-5 lg:self-start">
          <img
            {...photo('seated', [640, 1200, 1800])}
            sizes="(min-width: 1024px) 440px, 100vw"
            alt="jaap stuurman, seated, in black and white"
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
            {f.story.paragraphs.map((p) => (
              <p key={p.slice(0, 24)}>{p}</p>
            ))}
          </div>
          <ButtonLink href="#intake" full className="mt-8 lg:w-auto">
            {f.story.cta}
          </ButtonLink>

          <blockquote className="mt-12 border-l-2 border-cobalt pl-5">
            <p className="font-display text-[22px] leading-snug lg:text-[28px] lg:leading-[1.15]" style={{ fontWeight: 300 }}>
              {f.quote}
            </p>
          </blockquote>

          <div id="approach" className="anchor mt-12">
            <RampHeadline as="h3" text="approach" className="text-[40px] lg:text-[56px]" />
            <ol className="mt-4">
              {f.approach.map((step, i) => (
                <li key={step} className="flex gap-6 border-b border-black/15 py-3 text-[15px]">
                  <span className="eyebrow pt-0.5">0{i + 1}</span>
                  <span>{step}</span>
                </li>
              ))}
            </ol>
          </div>

          <div id="studio" className="anchor mt-12">
            <RampHeadline as="h3" text="the studio" className="text-[40px] lg:text-[56px]" />
            <p className="mt-4 text-[15px] text-black/80">
              one on one at {contact.studio}, {contact.street} in amsterdam west.{' '}
              <a href={contact.mapsUrl} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">
                open in maps →
              </a>
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

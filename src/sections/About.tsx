import { RampHeadline } from '../components/RampHeadline'
import { Eyebrow } from '../components/Eyebrow'
import { copy, contact } from '../content'
import { photo } from '../img'

export function About() {
  const f = copy.founder
  return (
    <section id="about" aria-label="about jaap" className="px-page mx-auto max-w-[1440px] py-14 lg:py-24">
      <Eyebrow parts={f.eyebrow} />

      <div id="story" className="anchor mt-6 grid gap-8 lg:grid-cols-12 lg:gap-6">
        <div className="flex gap-5 lg:col-span-5 lg:block">
          <img
            {...photo('window', [640, 1200, 1800])}
            sizes="(min-width: 1024px) 440px, 120px"
            alt="jaap stuurman in warm window light"
            loading="lazy"
            width={1200}
            height={1799}
            className="clip-chamfer bg-photo-fallback h-[170px] w-[120px] shrink-0 object-cover object-[60%_15%] [--cut:14px] lg:h-[560px] lg:w-full lg:max-w-[440px] lg:[--cut:56px]"
          />
          <div className="lg:mt-6">
            <h2 className="label text-[22px] leading-tight lg:text-[28px]">{f.name}</h2>
            <p className="mt-2 text-[12px] text-black/60 lg:text-[13px]">{f.role}</p>
          </div>
        </div>

        <div className="lg:col-span-6 lg:col-start-7 lg:pt-6">
          <blockquote>
            <p className="font-display text-[20px] leading-snug lg:text-[36px] lg:leading-[1.1]" style={{ fontWeight: 300 }}>
              {f.quote}
            </p>
          </blockquote>
          <div className="mt-6 space-y-1 text-[15px] text-black/80 lg:mt-10 lg:text-[16px]">
            {f.lines.map((l) => (
              <p key={l}>{l}</p>
            ))}
          </div>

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

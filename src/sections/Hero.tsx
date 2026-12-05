import { RampHeadline } from '../components/RampHeadline'
import { ButtonLink, Arrow } from '../components/Button'
import { Eyebrow } from '../components/Eyebrow'
import { copy } from '../content'
import { photo } from '../img'

export function Hero() {
  const h = copy.hero
  return (
    <section id="top" className="on-dark relative -mt-16 overflow-hidden bg-black text-white">
      <img
        {...photo('standing', [640, 1200, 1800])}
        sizes="(min-width: 1024px) 66vw, 100vw"
        alt="jaap stuurman, personal trainer, in the studio"
        width={1200}
        height={1799}
        fetchPriority="high"
        className="photo hero-zoom absolute inset-0 h-full w-full object-cover object-[50%_12%] opacity-70 lg:left-auto lg:right-0 lg:w-[66%] lg:object-[50%_8%] lg:opacity-100 lg:[mask-image:linear-gradient(to_right,transparent,black_35%)]"
      />
      <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-black/40 lg:bg-gradient-to-r lg:from-black/90 lg:via-black/45 lg:to-black/0" />

      <div className="px-page relative mx-auto flex min-h-[640px] max-w-[1440px] flex-col pb-10 pt-28 lg:min-h-[820px] lg:pb-12 lg:pt-40">
        <RampHeadline
          as="h1"
          animate
          text={h.headline}
          className="max-w-[9ch] text-[clamp(64px,17vw,88px)] lg:max-w-[8.5ch] lg:text-[clamp(96px,10.4vw,150px)]"
        />

        <div className="load-rise mt-auto grid gap-8 pt-16 [--d:700ms] lg:grid-cols-[1fr_auto] lg:items-end">
          <div className="max-w-[360px]">
            <Eyebrow parts={h.eyebrow} className="mb-3 !opacity-80" />
            <p className="text-[16px] text-white/90">{h.line}</p>
            <p className="mt-3 text-[14px] font-medium text-sage lg:whitespace-nowrap">{h.badge}</p>
            <div className="mt-6 flex flex-col gap-2 lg:flex-row lg:items-center lg:gap-6">
              <ButtonLink href="#intake" full className="lg:w-auto lg:min-w-[260px]">
                book your intro
              </ButtonLink>
              <a href="#plans" className="flex min-h-[44px] items-center gap-2 whitespace-nowrap text-[14px] text-white/85 underline-offset-4 hover:underline">
                see the plans <Arrow dir="s" />
              </a>
            </div>
          </div>
          <p className="hidden max-w-[220px] text-right text-[13px] text-white/80 lg:block">{h.side}</p>
        </div>
      </div>
    </section>
  )
}

import { RampHeadline } from '../components/RampHeadline'
import { Eyebrow } from '../components/Eyebrow'
import { LogoMain } from '../components/Logo'
import { copy } from '../content'
import { cut } from '../shapes'

function BlockText({ part, className = '' }: { part: 'strength' | 'mobility'; className?: string }) {
  const m = copy.thePlan[part]
  return (
    <div className={className}>
      <h3 className="label text-[24px] leading-tight">{m.headline}</h3>
      <div className="mt-3 space-y-3 text-[15px] lg:text-[16px]">
        {m.paragraphs.map((para) => (
          <p key={para}>{para}</p>
        ))}
      </div>
    </div>
  )
}

function Plate({ letter, light }: { letter: string; light?: boolean }) {
  return (
    <span
      aria-hidden="true"
      className={`chamfer label flex h-10 w-10 shrink-0 items-center justify-center text-[20px] [--cut:10px] ${light ? 'text-cobalt [--fill:var(--colour-white)]' : 'text-white [--fill:var(--colour-black)]'}`}
    >
      {letter}
    </span>
  )
}

export function ThePlan() {
  const t = copy.thePlan
  return (
    <section aria-label="the stuurman plan" className="lg:bg-white">
      {/* Mobile: cobalt half for strength, sage half for mobility (sized to their text). */}
      <div className="grid lg:hidden">
        <div className="on-dark bg-cobalt px-page py-12 text-white">
          <Eyebrow parts={t.eyebrow} className="!opacity-80" />
          <RampHeadline text={t.headline} className="mt-4 text-[clamp(52px,15vw,64px)]" />
          <p className="label mt-3 text-[22px]">{t.subline}</p>
          <div className="mt-8 flex gap-4">
            <Plate letter="K" light />
            <p className="text-[15px]">
              <span className="label mb-1 block text-[18px]">strength</span>
              {t.k}
            </p>
          </div>
          <BlockText part="strength" className="mt-8" />
        </div>
        <div className="flex flex-col justify-center bg-sage px-page py-12">
          <div className="flex gap-4">
            <Plate letter="M" />
            <p className="text-[15px]">
              <span className="label mb-1 block text-[18px]">mobility</span>
              {t.m}
            </p>
          </div>
          <BlockText part="mobility" className="mt-8" />
        </div>
      </div>

      <div className="px-page mx-auto hidden max-w-[1440px] py-24 lg:block">
        <div className="lg:grid lg:grid-cols-12 lg:gap-6">
          <Eyebrow parts={t.eyebrow} className="lg:col-span-4" />
          <div className="lg:col-span-6 lg:col-start-7">
            <RampHeadline text={t.headline} className="text-[clamp(72px,7vw,110px)]" />
            <p className="label mt-4 text-[28px]">{t.subline}</p>
          </div>
        </div>

        <div className="relative mt-32 hidden lg:block" aria-hidden="true">
          <LogoMain className="h-auto w-full text-cobalt" title="" />
          <svg viewBox="0 0 290 210" className="absolute left-[44%] top-[-30%] w-[21%] text-black">
            <path d={cut.sptBlock} fill="currentColor" />
            <text x="150" y="150" textAnchor="middle" className="font-display" fontWeight={900} fontSize="150" fill="currentColor" style={{ fill: 'rgb(var(--colour-white))' }}>
              S
            </text>
            <text x="235" y="70" textAnchor="middle" className="font-display" fontWeight={900} fontSize="44" style={{ fill: 'rgb(var(--colour-white))' }}>
              PT
            </text>
          </svg>
        </div>

        <div className="mt-10 grid gap-8 lg:mt-20 lg:grid-cols-2 lg:gap-6">
          <div className="on-dark bg-cobalt p-12 text-white">
            <div className="flex gap-4">
              <Plate letter="K" light />
              <p className="text-[15px] lg:text-[16px]">
                <span className="label mb-1 block text-[18px]">strength</span>
                {t.k}
              </p>
            </div>
            <BlockText part="strength" className="mt-8 pl-14" />
          </div>
          <div className="bg-sage p-12">
            <div className="flex gap-4">
              <Plate letter="M" />
              <p className="text-[15px] lg:text-[16px]">
                <span className="label mb-1 block text-[18px]">mobility</span>
                {t.m}
              </p>
            </div>
            <BlockText part="mobility" className="mt-8 pl-14" />
          </div>
        </div>
      </div>
    </section>
  )
}

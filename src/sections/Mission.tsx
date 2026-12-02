import { RampHeadline } from '../components/RampHeadline'
import { Eyebrow } from '../components/Eyebrow'
import { copy } from '../content'
import { wide } from '../img'

/** Desktop only: on mobile it repeats the hero. */
export function Mission() {
  const m = copy.mission
  return (
    <section aria-label="our mission" className="on-dark relative hidden overflow-hidden bg-black text-white lg:block">
      <img src={wide('flex')} alt="" loading="lazy" width={1600} height={989} className="photo absolute inset-0 h-full w-full object-cover object-[50%_30%] opacity-45" />
      <div className="px-page relative mx-auto grid min-h-[560px] max-w-[1440px] grid-cols-12 items-center gap-6 py-24">
        <div className="col-span-4 self-start pt-6">
          <Eyebrow parts={['our mission', 'stuurman']} className="mb-4 !opacity-80" />
          <p className="max-w-[300px] text-[15px] text-white/90">{m.line}</p>
        </div>
        <RampHeadline text={m.headline} className="col-span-7 col-start-6 text-right text-[clamp(72px,7.6vw,110px)]" />
      </div>
    </section>
  )
}

import { LogoMain } from '../components/Logo'
import { RampHeadline } from '../components/RampHeadline'
import { photo } from '../img'

/** Desktop only: "jaap" and the main logo frame a photo. */
export function NameTunnel() {
  return (
    <section aria-label="jaap stuurman" className="on-dark relative hidden overflow-hidden bg-black text-white lg:block">
      <div className="px-page relative mx-auto max-w-[1440px] pb-12 pt-16">
        <RampHeadline as="p" text="jaap" className="text-center text-[clamp(200px,24vw,340px)] text-white/15" />
        <div className="relative mx-auto -mt-[12vw] w-[40%] max-w-[560px]">
          <img {...photo('wide')} sizes="40vw" alt="jaap in the studio, standing tall" loading="lazy" width={1200} height={1799} className="photo aspect-[4/5] w-full object-cover object-[50%_20%]" />
          <p className="absolute -left-[28%] top-1/2 text-[13px] text-white/70">strength</p>
          <p className="absolute -right-[28%] top-1/2 text-[13px] text-white/70">mobility</p>
        </div>
        <LogoMain className="mx-auto -mt-[4vw] block h-auto w-full text-white" />
      </div>
    </section>
  )
}

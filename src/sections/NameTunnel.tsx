import { LogoMain } from '../components/Logo'
import { RampHeadline } from '../components/RampHeadline'

/** Desktop only: "jaap" and the main logo frame a photo. */
export function NameTunnel() {
  return (
    <section aria-label="jaap stuurman" className="on-dark relative hidden overflow-hidden bg-black text-white lg:block">
      <div className="px-page relative mx-auto max-w-[1440px] pb-12 pt-16">
        <RampHeadline as="p" text="jaap" className="text-center text-[clamp(200px,24vw,340px)] text-white/15" />
        <div className="relative mx-auto -mt-[12vw] w-[52%] max-w-[720px]">
          <img src={`${import.meta.env.BASE_URL}img/stand.webp`} alt="jaap in the studio, standing tall" loading="lazy" width={803} height={760} className="photo w-full" />
          <p className="absolute -left-[28%] top-1/2 text-[13px] text-white/70">strength</p>
          <p className="absolute -right-[28%] top-1/2 text-[13px] text-white/70">mobility</p>
        </div>
        <LogoMain className="mx-auto -mt-[4vw] block h-auto w-full text-white" />
      </div>
    </section>
  )
}

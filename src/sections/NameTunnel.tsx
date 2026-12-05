import { LogoStrengthMobility } from '../components/Logo'
import { RampHeadline } from '../components/RampHeadline'
import { ButtonLink } from '../components/Button'
import { copy } from '../content'

/** Black band: "strong for the long run", framed by the main logo. */
export function NameTunnel() {
  const t = copy.longRun
  return (
    <section aria-label={t.headline} className="on-dark relative overflow-hidden bg-black text-white">
      <div className="px-page relative mx-auto max-w-[1440px] pb-10 pt-16 lg:pb-12 lg:pt-24">
        <div className="lg:grid lg:grid-cols-12 lg:gap-6">
          <div className="lg:col-span-5">
            <RampHeadline text={t.headline} className="text-[clamp(52px,14vw,64px)] lg:text-[clamp(72px,7vw,110px)]" />
            <p className="font-display mt-6 text-[22px] leading-[1.2] text-sage lg:mt-8 lg:text-[30px]" style={{ fontWeight: 300 }}>
              {t.intro}
            </p>
          </div>
          <div className="mt-10 space-y-5 text-[16px] text-white/85 lg:col-span-6 lg:col-start-7 lg:mt-2 lg:columns-1">
            {t.paragraphs.map((p) => (
              <p key={p.slice(0, 24)}>{p}</p>
            ))}
            <div className="pt-4">
              <p className="label text-[22px] text-white">{t.close}</p>
              <ButtonLink href="#intake" full className="mt-3 lg:w-auto">
                book your intro
              </ButtonLink>
            </div>
          </div>
        </div>
        <LogoStrengthMobility className="mt-16 block h-auto w-full text-white lg:mt-24" />
      </div>
    </section>
  )
}
